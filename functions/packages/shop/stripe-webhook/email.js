'use strict';
// Template params for the owner's order email, from a Stripe Checkout session.
// Values are plain text: the EmailJS template must use {{ }} (escaped), never {{{ }}}.

const LANG_NAMES = { en: 'English', de: 'Deutsch', fr: 'Français', ru: 'Русский' };

function money(amountMinor, currency) {
  return amountMinor == null ? '—' : `${String(currency || '').toUpperCase()} ${(amountMinor / 100).toFixed(2)}`;
}

function formatAddress(a) {
  if (!a) return '—';
  return [a.line1, a.line2, [a.postal_code, a.city].filter(Boolean).join(' '), a.state, a.country]
    .filter(Boolean).join(', ');
}

function orderEmail(session, status, siteName) {
  const m = session.metadata || {};
  const orderNo = m.order_no || '—';
  const customer = session.customer_details || {};
  const ship = (session.collected_information && session.collected_information.shipping_details)
    || session.shipping_details || {};
  const lines = Object.keys(m).filter(k => /^l\d\d$/.test(k)).sort().map(k => m[k]);
  const total = money(session.amount_total, session.currency);
  const pd = session.presentment_details;   // Adaptive Pricing: what the customer actually paid (e.g. EUR)
  const paidAs = pd && pd.presentment_currency && pd.presentment_currency !== session.currency
    ? ` (customer paid ${money(pd.presentment_amount, pd.presentment_currency)})` : '';
  const siteLang = `${LANG_NAMES[m.lang] || m.lang || '—'} (${m.lang || '—'})`;
  const sentAt = new Date().toLocaleString('de-CH', { timeZone: 'Europe/Zurich' });
  const name = ship.name || customer.name || '—';
  const email = customer.email || '—';
  const phone = customer.phone || '—';
  const address = formatAddress(ship.address || customer.address);

  const message = [
    `ONLINE ORDER #${orderNo} — ${status}`,
    '',
    `Language: ${siteLang}`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    `Ship to: ${address}`,
    '',
    ...lines,
    '',
    `Subtotal: CHF ${m.subtotal_chf || '—'}`,
    `Shipping (${m.country || '—'}, ${m.items || '—'} items): CHF ${m.shipping_chf || '—'}`,
    `Total: ${total}${paidAs}`,
    '',
    `Stripe session: ${session.id}`,
  ].join('\n');

  return {
    site_name: siteName,
    order_no: orderNo,
    site_lang: siteLang,
    from_name: name,
    from_email: email,
    phone,
    city: (ship.address && ship.address.city) || '—',
    address,
    notes: `Paid online via Stripe — ${status}`,
    order_items: lines.join('\n'),
    total,
    sent_at: sentAt,
    name,
    email,
    time: sentAt,
    subject: `[${siteName}] ${status} — Order #${orderNo} — ${total}`,
    message,
  };
}

module.exports = { orderEmail };
