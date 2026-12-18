'use strict';
// Loads the shop's own config.js + products.js from the live site, so prices, stock and shipping
// have one source: the same files the browser uses. Same file in checkout/ and stripe-webhook/:
// keep them identical (functions/test checks this).
const vm = require('vm');

const TTL_MS = 60 * 1000;
let cached = null;
let cachedAt = 0;

function evaluate(configSrc, productsSrc) {
  const code = `${configSrc}\n;${productsSrc}\n;({ CONFIG, PRODUCTS, TRANSLATIONS, shippingRappen })`;
  return vm.runInNewContext(code, {}, { timeout: 1000 });
}

async function fetchText(url) {
  const res = await fetch(url, { headers: { 'Cache-Control': 'no-cache' } });
  if (!res.ok) throw new Error(`site fetch ${res.status}`);
  return res.text();
}

async function loadSite(origin = process.env.SITE_ORIGIN) {
  if (cached && Date.now() - cachedAt < TTL_MS) return cached;
  const bust = `?fn=${Date.now()}`;   // past the CDN cache: a new deploy is seen at once
  const [configSrc, productsSrc] = await Promise.all([
    fetchText(`${origin}/config.js${bust}`),
    fetchText(`${origin}/products.js${bust}`),
  ]);
  cached = evaluate(configSrc, productsSrc);
  cachedAt = Date.now();
  return cached;
}

module.exports = { loadSite, evaluate };
