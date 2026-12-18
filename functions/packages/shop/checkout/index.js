'use strict';
// POST /api/shop/checkout  {lines:[{productId,qty,scentId?,color?,avail?}], country, lang}
// → {url} of a Stripe Checkout page. Prices, stock and shipping come from the site's own
// config.js / products.js (see site.js); the browser only says what and how many.
const crypto = require('crypto');
const Stripe = require('stripe');
const { loadSite } = require('./site');
const { priceCart, variantLabel, emailLine, customerLine, CartError, rappen } = require('./cart');

const MAX_BODY = 20000;

function reply(statusCode, body) {
  return { statusCode, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }, body };
}

function rawBody(args) {
  const b = args.__ow_body || '';
  return b.trimStart().startsWith('{') ? b : Buffer.from(b, 'base64').toString('utf8');
}

function productImage(p, origin) {
  const img = (p.images || [p.image]).find(s => s && !/\.(mp4|webm|mov)$/i.test(s));
  return img ? [encodeURI(`${origin}/${img}`)] : undefined;
}

async function handle(args) {
  const origin = process.env.SITE_ORIGIN;
  const headers = args.__ow_headers || {};
  if ((args.__ow_method || '').toLowerCase() !== 'post') return reply(405, { error: 'method' });
  // Only our own pages may start a payment (the site is served on both emmas-lab.ch and www.emmas-lab.ch)
  const allowed = [origin, origin.replace('://', '://www.')];
  if (headers.origin && !allowed.includes(headers.origin)) return reply(403, { error: 'origin' });
  const returnTo = allowed.includes(headers.origin) ? headers.origin : origin;

  const raw = rawBody(args);
  if (raw.length > MAX_BODY) return reply(413, { error: 'too_large' });
  let body;
  try { body = JSON.parse(raw); } catch (e) { return reply(400, { error: 'json' }); }

  const site = await loadSite();
  let cart;
  try {
    cart = priceCart(body, site);
  } catch (e) {
    if (e instanceof CartError) return reply(400, { error: 'invalid_cart' });
    throw e;
  }

  const tr = site.TRANSLATIONS[cart.lang] || site.TRANSLATIONS.en;
  const orderNo = String(crypto.randomInt(100000, 1000000));
  const metadata = {
    order_no: orderNo,
    lang: cart.lang,
    country: cart.country,
    items: String(cart.items),
    subtotal_chf: (cart.subtotal / 100).toFixed(2),
    shipping_chf: (cart.shipping / 100).toFixed(2),
  };
  cart.lines.forEach((o, i) => {
    const n = String(i + 1).padStart(2, '0');
    metadata[`l${n}`] = emailLine(o, site).slice(0, 500);   // owner's email (English)
    metadata[`c${n}`] = customerLine(o);                    // customer's email (their language)
  });

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    currency: 'chf',
    locale: cart.lang,
    line_items: cart.lines.map(o => {
      const name = (o.p.translations[cart.lang] || o.p.translations.en).name;
      const description = variantLabel(o, site, cart.lang);
      return {
        quantity: o.qty,
        price_data: {
          currency: 'chf',
          unit_amount: rappen(o.p.price),
          product_data: { name, ...(description ? { description } : {}), ...(productImage(o.p, origin) ? { images: productImage(o.p, origin) } : {}) },
        },
      };
    }),
    shipping_address_collection: { allowed_countries: [cart.country] },
    shipping_options: [{
      shipping_rate_data: {
        type: 'fixed_amount',
        fixed_amount: { amount: cart.shipping, currency: 'chf' },
        display_name: cart.shipping === 0 ? `${tr['pay.shipping']}: ${tr['pay.free']}` : tr['pay.shipping'],
      },
    }],
    phone_number_collection: { enabled: true },
    metadata,
    payment_intent_data: { description: `${site.CONFIG.siteName} order #${orderNo}`, metadata: { order_no: orderNo } },
    // back to the same host the customer started on: the cart lives in that host's localStorage
    success_url: `${returnTo}/?checkout=success&lang=${cart.lang}`,
    cancel_url: `${returnTo}/?checkout=cancel&lang=${cart.lang}`,
  });
  return reply(200, { url: session.url });
}

// Errors are logged without request data (no PII, no keys) and answered with 500;
// for the webhook that makes Stripe retry the event.
async function main(args) {
  try {
    return await handle(args);
  } catch (e) {
    console.error('checkout failed:', e && e.message);
    return reply(500, { error: 'server' });
  }
}

module.exports = { main };
