'use strict';
// POST /api/shop/stripe-webhook — Stripe events about Checkout sessions.
// The signature is checked on the raw body (web: raw); anything unsigned gets 400 and no email.
// The order email goes to the owner through the EmailJS REST API (same template as the request form).
const Stripe = require('stripe');
const { loadSite } = require('./site');
const { orderEmail, customerEmail } = require('./email');

const STATUS_BY_EVENT = {
  'checkout.session.completed': s => (s.payment_status === 'paid' ? 'PAID' : 'PAYMENT PENDING'),
  'checkout.session.async_payment_succeeded': () => 'PAID',
  'checkout.session.async_payment_failed': () => 'PAYMENT FAILED',
};

function reply(statusCode, text) {
  return { statusCode, headers: { 'Content-Type': 'text/plain' }, body: text };
}

function rawBody(args) {
  const b = args.__ow_body || '';
  return b.trimStart().startsWith('{') ? b : Buffer.from(b, 'base64').toString('utf8');
}

async function sendEmail(config, templateId, params) {
  const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      service_id: config.emailjs.serviceId,
      template_id: templateId,
      user_id: config.emailjs.publicKey,
      accessToken: process.env.EMAILJS_PRIVATE_KEY,
      template_params: params,
    }),
  });
  if (!res.ok) throw new Error(`emailjs ${res.status}`);
}

async function handle(args) {
  if ((args.__ow_method || '').toLowerCase() !== 'post') return reply(405, 'method');
  const signature = (args.__ow_headers || {})['stripe-signature'];
  let event;
  try {
    // constructEvent only needs the signing secret; no API key is used here
    event = Stripe.webhooks.constructEvent(rawBody(args), signature, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (e) {
    return reply(400, 'bad signature');
  }

  const statusOf = STATUS_BY_EVENT[event.type];
  if (!statusOf) return reply(200, 'ignored');
  const session = event.data.object;

  const site = await loadSite();
  const status = statusOf(session);
  // A failed owner email → 500, so Stripe retries the event (a duplicate email is acceptable)
  await sendEmail(site.CONFIG, site.CONFIG.emailjs.templateId, orderEmail(session, status, site.CONFIG.siteName));

  // Customer's confirmation with the order number, only once the money is in. A failure here is only
  // logged: a retry would send the owner's email again, and a bad address would fail on every retry.
  const tpl = site.CONFIG.emailjs.customerTemplateId;
  const toCustomer = customerEmail(session, site);
  if (status === 'PAID' && tpl && toCustomer.to_email) {
    try {
      await sendEmail(site.CONFIG, tpl, toCustomer);
    } catch (e) {
      console.error('customer email failed:', e && e.message);
    }
  }
  return reply(200, 'ok');
}

// Errors are logged without request data (no PII, no keys) and answered with 500;
// for the webhook that makes Stripe retry the event.
async function main(args) {
  try {
    return await handle(args);
  } catch (e) {
    console.error('stripe-webhook failed:', e && e.message);
    return reply(500, 'error');
  }
}

module.exports = { main };
