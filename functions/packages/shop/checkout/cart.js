'use strict';
// Checks the cart the browser sends against the catalog and prices it on the server.
// Nothing from the browser is trusted except ids and quantities; all amounts are in Rappen.

const LANGS = ['en', 'de', 'fr', 'ru'];
const MAX_LINES = 20;   // Stripe allows 50 metadata keys: 6 + 2 per line (owner line + customer line)
const MAX_QTY = 50;
const BODY_KEYS = new Set(['lines', 'country', 'lang']);
const LINE_KEYS = new Set(['productId', 'qty', 'scentId', 'color', 'avail']);

class CartError extends Error {}
function bad(what) { throw new CartError(what); }

const rappen = chf => Math.round(chf * 100);
const isPlainObject = v => v !== null && typeof v === 'object' && !Array.isArray(v);
const sameStockPiece = (a, b) => a.p === b.p && a.avail === 'stock' && b.avail === 'stock'
  && a.scentId === b.scentId && a.color === b.color;

function stockEntry(p, scentId, color) {
  return (p.stock || []).find(e => e.scent === scentId && (e.color || null) === color);
}

function priceCart(body, site) {
  const { CONFIG, PRODUCTS, shippingRappen } = site;
  if (!isPlainObject(body)) bad('body');
  for (const k of Object.keys(body)) if (!BODY_KEYS.has(k)) bad(`field ${k}`);
  const { lines, country, lang } = body;
  if (!LANGS.includes(lang)) bad('lang');
  if (typeof country !== 'string') bad('country');
  if (!Array.isArray(lines) || lines.length < 1 || lines.length > MAX_LINES) bad('lines');

  const out = lines.map(l => {
    if (!isPlainObject(l)) bad('line');
    for (const k of Object.keys(l)) if (!LINE_KEYS.has(k)) bad(`line field ${k}`);
    const p = PRODUCTS.find(x => x.id === l.productId && !x.hidden);
    if (!p) bad('product');
    if (!Number.isInteger(l.qty) || l.qty < 1 || l.qty > MAX_QTY) bad('qty');
    const scentId = l.scentId ?? null;
    const color = l.color ?? null;
    const avail = l.avail ?? null;
    if (p.category === 'candle') {
      if (!CONFIG.candleScents.some(s => s.id === scentId)) bad('scent');
      if (avail === 'stock') {
        if (!stockEntry(p, scentId, color)) bad('stock');
      } else if (avail === 'mto') {
        if (color !== null || !CONFIG.madeToOrderScents.includes(scentId)) bad('mto');
      } else {
        bad('avail');
      }
    } else if (scentId !== null || color !== null || avail !== null) {
      bad('options');
    }
    return { p, qty: l.qty, scentId, color, avail };
  });

  // The same in-stock piece may sit in several lines: the sum must not exceed the stock
  for (const o of out) {
    if (o.avail !== 'stock') continue;
    const inCart = out.filter(x => sameStockPiece(x, o)).reduce((n, x) => n + x.qty, 0);
    if (inCart > stockEntry(o.p, o.scentId, o.color).qty) bad('stock qty');
  }

  const subtotal = out.reduce((n, o) => n + rappen(o.p.price) * o.qty, 0);
  const items = out.reduce((n, o) => n + o.qty, 0);
  const shipping = shippingRappen(country, items, subtotal);
  if (shipping === null) bad('country');
  return { lines: out, lang, country, subtotal, items, shipping, total: subtotal + shipping };
}

// Scent · colour in the customer's language (for the Stripe page)
function variantLabel(o, site, lang) {
  if (!o.scentId) return '';
  const { CONFIG, TRANSLATIONS } = site;
  const s = CONFIG.candleScents.find(x => x.id === o.scentId);
  const c = o.color && CONFIG.candleColors[o.color];
  const name = (s[lang] || s.en) + (c ? ` · ${c[lang] || c.en}` : '');
  const tr = TRANSLATIONS[lang] || TRANSLATIONS.en;
  return `${name} — ${tr[o.avail === 'stock' ? 'scent.instock' : 'scent.mto']}`;
}

// One line of the owner's order email (English, same format as the request form)
function emailLine(o, site) {
  const p = o.p;
  const chf = n => `CHF ${(n / 100).toFixed(2)}`;
  let variant = '';
  if (o.scentId) {
    const s = site.CONFIG.candleScents.find(x => x.id === o.scentId);
    variant = ` [Scent: ${s.en}${o.color ? ', ' + o.color : ''}] [${o.avail === 'stock' ? 'IN STOCK' : 'MADE TO ORDER'}]`;
  }
  return `• ${p.translations.en.name}${variant} × ${o.qty} = ${chf(rappen(p.price) * o.qty)}`;
}

// Compact line for the customer's email: productId|scentId|color|avail|qty|unit Rappen
function customerLine(o) {
  return [o.p.id, o.scentId || '', o.color || '', o.avail || '', o.qty, rappen(o.p.price)].join('|');
}

module.exports = { priceCart, variantLabel, emailLine, customerLine, CartError, rappen, MAX_LINES };
