'use strict';
// node --test functions/test   (needs `npm install` in functions/packages/shop/stripe-webhook)
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.join(__dirname, '..', '..');
const SHOP = path.join(__dirname, '..', 'packages', 'shop');
const { evaluate } = require(path.join(SHOP, 'checkout', 'site.js'));
const { priceCart, CartError } = require(path.join(SHOP, 'checkout', 'cart.js'));
const { orderEmail } = require(path.join(SHOP, 'stripe-webhook', 'email.js'));

const site = evaluate(fs.readFileSync(path.join(ROOT, 'config.js'), 'utf8'),
                      fs.readFileSync(path.join(ROOT, 'products.js'), 'utf8'));
const { CONFIG, PRODUCTS, shippingRappen } = site;

const kit = PRODUCTS.find(p => p.category !== 'candle' && !p.hidden);
const stockCandle = PRODUCTS.find(p => p.category === 'candle' && !p.hidden && (p.stock || []).some(e => e.qty >= 2));
const stockEntry = stockCandle.stock.find(e => e.qty >= 2);
const mtoCandle = PRODUCTS.find(p => p.category === 'candle' && !p.hidden);
const stockLine = (qty, extra = {}) => ({ productId: stockCandle.id, qty, scentId: stockEntry.scent, color: stockEntry.color || null, avail: 'stock', ...extra });
const mtoLine = qty => ({ productId: mtoCandle.id, qty, scentId: CONFIG.madeToOrderScents[0], color: null, avail: 'mto' });
const rejects = body => assert.throws(() => priceCart(body, site), CartError);

test('shipping: CH and LI flat CHF 8, free from CHF 149.00 (Rappen boundary)', () => {
  for (const c of ['CH', 'LI']) {
    assert.equal(shippingRappen(c, 1, 14899), 800);
    assert.equal(shippingRappen(c, 1, 14900), 0);
  }
});

test('shipping: EU tiers switch at 3/4 and 9/10 items, 20+ items free', () => {
  assert.equal(shippingRappen('DE', 3, 1000), 1400);
  assert.equal(shippingRappen('DE', 4, 1000), 1700);
  assert.equal(shippingRappen('FR', 9, 1000), 1700);
  assert.equal(shippingRappen('FR', 10, 1000), 2200);
  assert.equal(shippingRappen('AT', 19, 1000), 2200);
  assert.equal(shippingRappen('AT', 20, 1000), 0);
  assert.equal(shippingRappen('IT', 2, 14900), 0);
});

test('shipping: countries outside CH/LI/EU are not offered', () => {
  for (const c of ['US', 'GB', 'NO', 'ch', '']) assert.equal(shippingRappen(c, 1, 1000), null);
  assert.equal(CONFIG.shipping.eu.countries.length, 27);
});

test('CHF 149.00 cart is free despite float prices', () => {
  // 149.00 made of float prices must not land on 148.99999
  const p = { id: 'x', category: 'kids', price: 49.67, translations: { en: { name: 'x' } } };
  const s = { ...site, PRODUCTS: [p] };
  const r = priceCart({ lines: [{ productId: 'x', qty: 3 }], country: 'CH', lang: 'en' }, s);
  assert.equal(r.subtotal, 14901);
  assert.equal(r.shipping, 0);
});

test('prices come from the catalog, totals add up', () => {
  const r = priceCart({ lines: [{ productId: kit.id, qty: 2 }, mtoLine(1)], country: 'DE', lang: 'de' }, site);
  const expected = Math.round(kit.price * 100) * 2 + Math.round(mtoCandle.price * 100);
  assert.equal(r.subtotal, expected);
  assert.equal(r.items, 3);
  assert.equal(r.total, r.subtotal + r.shipping);
});

test('in-stock quantity is capped across lines of the same piece', () => {
  assert.ok(priceCart({ lines: [stockLine(stockEntry.qty)], country: 'CH', lang: 'en' }, site));
  rejects({ lines: [stockLine(stockEntry.qty + 1)], country: 'CH', lang: 'en' });
  rejects({ lines: [stockLine(stockEntry.qty), stockLine(1)], country: 'CH', lang: 'en' });
});

test('rejects malformed or unexpected input', () => {
  const ok = { lines: [{ productId: kit.id, qty: 1 }], country: 'CH', lang: 'en' };
  rejects({ ...ok, price: 1 });                                         // unknown body field
  rejects({ ...ok, lines: [{ productId: kit.id, qty: 1, price: 0 }] });  // unknown line field
  rejects({ ...ok, lang: 'it' });
  rejects({ ...ok, country: 'US' });
  rejects({ ...ok, lines: [] });
  rejects({ ...ok, lines: Array.from({ length: 21 }, () => ({ productId: kit.id, qty: 1 })) });
  for (const qty of [0, 51, 1.5, '2', -1]) rejects({ ...ok, lines: [{ productId: kit.id, qty }] });
  rejects({ ...ok, lines: [{ productId: 'nope', qty: 1 }] });
  rejects({ ...ok, lines: [{ productId: kit.id, qty: 1, scentId: CONFIG.candleScents[0].id }] }); // kit has no scent
  rejects({ ...ok, lines: [{ productId: mtoCandle.id, qty: 1 }] });                                // candle needs a scent
  rejects({ ...ok, lines: [{ ...mtoLine(1), scentId: 'evening-fireplace' }] });                    // not a made-to-order scent
  rejects({ ...ok, lines: [{ ...mtoLine(1), avail: 'other' }] });
  rejects([]);
  rejects(null);
});

test('hidden products cannot be bought', () => {
  const s = { ...site, PRODUCTS: PRODUCTS.map(p => (p.id === kit.id ? { ...p, hidden: true } : p)) };
  assert.throws(() => priceCart({ lines: [{ productId: kit.id, qty: 1 }], country: 'CH', lang: 'en' }, s), CartError);
});

test('order email: status, lines in order, EUR shown when paid in EUR', () => {
  const session = {
    id: 'cs_test_1', amount_total: 6100, currency: 'chf', payment_status: 'paid',
    presentment_details: { presentment_amount: 6480, presentment_currency: 'eur' },
    customer_details: { email: 'a@b.c', name: 'Ann', phone: '+41' },
    collected_information: { shipping_details: { name: 'Ann B', address: { line1: 'Str 1', postal_code: '8000', city: 'Zürich', country: 'CH' } } },
    metadata: { order_no: '123456', lang: 'de', country: 'CH', items: '2', subtotal_chf: '53.00', shipping_chf: '8.00', l02: 'second', l01: 'first' },
  };
  const p = orderEmail(session, 'PAID', "Emma's Lab");
  assert.match(p.subject, /PAID — Order #123456 — CHF 61\.00/);
  assert.equal(p.order_items, 'first\nsecond');
  assert.match(p.message, /customer paid EUR 64\.80/);
  assert.equal(p.address, 'Str 1, 8000 Zürich, CH');
  assert.equal(p.from_name, 'Ann B');
});

test('webhook rejects a body that is not signed with the secret', async () => {
  process.env.STRIPE_WEBHOOK_SECRET = 'whsec_test_' + crypto.randomBytes(8).toString('hex');
  const { main } = require(path.join(SHOP, 'stripe-webhook', 'index.js'));
  const Stripe = require(path.join(SHOP, 'stripe-webhook', 'node_modules', 'stripe'));
  const payload = JSON.stringify({ id: 'evt_1', type: 'customer.created', data: { object: {} } });
  const forged = Stripe.webhooks.generateTestHeaderString({ payload, secret: 'whsec_other' });
  const r1 = await main({ __ow_method: 'post', __ow_headers: { 'stripe-signature': forged }, __ow_body: payload });
  assert.equal(r1.statusCode, 400);
  const r2 = await main({ __ow_method: 'post', __ow_headers: {}, __ow_body: payload });
  assert.equal(r2.statusCode, 400);
  const good = Stripe.webhooks.generateTestHeaderString({ payload, secret: process.env.STRIPE_WEBHOOK_SECRET });
  const r3 = await main({ __ow_method: 'post', __ow_headers: { 'stripe-signature': good }, __ow_body: payload });
  assert.equal(r3.statusCode, 200);   // signed but not an order event → ignored, no email
});

test('the site loader is the same file in both functions', () => {
  assert.equal(fs.readFileSync(path.join(SHOP, 'checkout', 'site.js'), 'utf8'),
               fs.readFileSync(path.join(SHOP, 'stripe-webhook', 'site.js'), 'utf8'));
});

test('customer email: order number, items in the customer language, EUR when paid in EUR', () => {
  const { customerEmail } = require(path.join(SHOP, 'stripe-webhook', 'email.js'));
  const { customerLine } = require(path.join(SHOP, 'checkout', 'cart.js'));
  const o = { p: mtoCandle, qty: 2, scentId: CONFIG.madeToOrderScents[0], color: null, avail: 'mto' };
  const session = {
    amount_total: 9800, currency: 'chf',
    presentment_details: { presentment_amount: 10400, presentment_currency: 'eur' },
    customer_details: { email: 'a@b.c', name: 'Anna Muster' },
    collected_information: { shipping_details: { name: 'Anna Muster', address: { line1: 'Str 1', postal_code: '10115', city: 'Berlin', country: 'DE' } } },
    metadata: { order_no: '654321', lang: 'de', shipping_chf: '0.00', c01: customerLine(o) },
  };
  const e = customerEmail(session, site);
  assert.equal(e.to_email, 'a@b.c');
  assert.match(e.subject, /#654321/);
  assert.match(e.message, /Hallo Anna,/);
  assert.match(e.message, new RegExp(mtoCandle.translations.de.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  assert.match(e.message, /Auf Bestellung/);
  assert.match(e.message, /Versand: kostenlos/);
  assert.match(e.message, /belastet EUR 104\.00/);
});

test('checkout accepts the site with and without www, rejects other origins', async () => {
  process.env.SITE_ORIGIN = 'https://emmas-lab.ch';
  const { main } = require(path.join(SHOP, 'checkout', 'index.js'));
  const call = o => main({ __ow_method: 'post', __ow_headers: { origin: o }, __ow_body: 'not json' });
  assert.equal((await call('https://evil.example')).statusCode, 403);
  assert.equal((await call('https://www.emmas-lab.ch')).statusCode, 400);   // passed the origin check, then bad JSON
  assert.equal((await call('https://emmas-lab.ch')).statusCode, 400);
});
