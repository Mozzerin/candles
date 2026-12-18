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

// ── Customer's confirmation (sent only for PAID orders) ────────────────────────────
const CUSTOMER_TEXT = {
  en: {
    subject: n => `Emma's Lab — your order #${n}`,
    hello: name => (name ? `Hello ${name},` : 'Hello,'),
    thanks: 'thank you for your order! We have received your payment.',
    order: 'Order number', items: 'Your order', shipping: 'Shipping', free: 'free', total: 'Total paid',
    paidAs: 'charged', to: 'Delivery to',
    dispatch: 'Dispatch: items in stock within 2–5 business days, made-to-order candles within 5–14 days. We will email you when your parcel is on its way.',
    questions: 'Questions? Just reply to this email and mention your order number.',
  },
  de: {
    subject: n => `Emma's Lab — Ihre Bestellung #${n}`,
    hello: name => (name ? `Hallo ${name},` : 'Hallo,'),
    thanks: 'vielen Dank für Ihre Bestellung! Ihre Zahlung ist bei uns eingegangen.',
    order: 'Bestellnummer', items: 'Ihre Bestellung', shipping: 'Versand', free: 'kostenlos', total: 'Bezahlt',
    paidAs: 'belastet', to: 'Lieferung an',
    dispatch: 'Versand: Artikel ab Lager innerhalb von 2–5 Werktagen, Kerzen auf Bestellung innerhalb von 5–14 Tagen. Wir schreiben Ihnen, sobald Ihr Paket unterwegs ist.',
    questions: 'Fragen? Antworten Sie einfach auf diese E-Mail und nennen Sie Ihre Bestellnummer.',
  },
  fr: {
    subject: n => `Emma's Lab — votre commande n° ${n}`,
    hello: name => (name ? `Bonjour ${name},` : 'Bonjour,'),
    thanks: 'merci pour votre commande ! Nous avons bien reçu votre paiement.',
    order: 'Numéro de commande', items: 'Votre commande', shipping: 'Livraison', free: 'offerte', total: 'Total payé',
    paidAs: 'débité', to: 'Livraison à',
    dispatch: 'Expédition : articles en stock sous 2–5 jours ouvrables, bougies sur commande sous 5–14 jours. Nous vous écrirons dès que votre colis sera en route.',
    questions: 'Des questions ? Répondez simplement à cet e-mail en indiquant votre numéro de commande.',
  },
  ru: {
    subject: n => `Emma's Lab — ваш заказ №${n}`,
    hello: name => (name ? `Здравствуйте, ${name}!` : 'Здравствуйте!'),
    thanks: 'Спасибо за заказ! Оплата получена.',
    order: 'Номер заказа', items: 'Ваш заказ', shipping: 'Доставка', free: 'бесплатно', total: 'Оплачено',
    paidAs: 'списано', to: 'Адрес доставки',
    dispatch: 'Отправка: товары в наличии — в течение 2–5 рабочих дней, свечи под заказ — 5–14 дней. Мы напишем вам, когда посылка будет в пути.',
    questions: 'Вопросы? Просто ответьте на это письмо и укажите номер заказа.',
  },
};

// One item line in the customer's language from the compact metadata line (see checkout/cart.js customerLine)
function customerItem(line, site, lang) {
  const [pid, scentId, color, avail, qty, unit] = line.split('|');
  const tr = site.TRANSLATIONS[lang] || site.TRANSLATIONS.en;
  const p = site.PRODUCTS.find(x => x.id === pid);
  const name = p ? (p.translations[lang] || p.translations.en).name : pid;
  const s = scentId && site.CONFIG.candleScents.find(x => x.id === scentId);
  const c = color && site.CONFIG.candleColors[color];
  const variant = s ? ` (${s[lang] || s.en}${c ? ', ' + (c[lang] || c.en) : ''}; ${tr[avail === 'stock' ? 'ship.instock' : 'ship.mto']})` : '';
  const n = Number(qty);
  return `• ${name}${variant} × ${n} = CHF ${((Number(unit) * n) / 100).toFixed(2)}`;
}

function customerEmail(session, site) {
  const m = session.metadata || {};
  const lang = CUSTOMER_TEXT[m.lang] ? m.lang : 'en';
  const T = CUSTOMER_TEXT[lang];
  const customer = session.customer_details || {};
  const ship = (session.collected_information && session.collected_information.shipping_details)
    || session.shipping_details || {};
  const firstName = ((customer.name || ship.name || '').trim().split(/\s+/)[0]) || '';
  const items = Object.keys(m).filter(k => /^c\d\d$/.test(k)).sort().map(k => customerItem(m[k], site, lang));
  const pd = session.presentment_details;
  const paidAs = pd && pd.presentment_currency && pd.presentment_currency !== session.currency
    ? ` (${T.paidAs} ${money(pd.presentment_amount, pd.presentment_currency)})` : '';
  const shipping = m.shipping_chf === '0.00' ? T.free : `CHF ${m.shipping_chf}`;
  const message = [
    T.hello(firstName),
    '',
    T.thanks,
    '',
    `${T.order}: #${m.order_no}`,
    '',
    `${T.items}:`,
    ...items,
    `${T.shipping}: ${shipping}`,
    `${T.total}: ${money(session.amount_total, session.currency)}${paidAs}`,
    '',
    `${T.to}: ${[ship.name, formatAddress(ship.address)].filter(Boolean).join(', ')}`,
    '',
    T.dispatch,
    '',
    T.questions,
    '',
    "Emma's Lab · https://emmas-lab.ch",
  ].join('\n');
  return { to_email: customer.email, to_name: customer.name || ship.name || '', subject: T.subject(m.order_no), message };
}

module.exports = { orderEmail, customerEmail };
