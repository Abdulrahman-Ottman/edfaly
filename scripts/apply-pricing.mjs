// يعيد حساب أسعار البيع في src/data/products.json من src/data/pricing-sources.json:
// سعر البيع = السعر الرسمي للشركة × (1 + commissionPct / 100)، مقرّباً إلى سنتين.
// المنتجات المسعّرة رسمياً باليورو (currency: "EUR") تُحوَّل بسعر fx.EURUSD أولاً.
// الاستخدام: node scripts/apply-pricing.mjs   (ثم npm run validate)
import { readFileSync, writeFileSync } from 'node:fs';
const url = name => new URL(`../src/data/${name}`, import.meta.url);
const sources = JSON.parse(readFileSync(url('pricing-sources.json'), 'utf8'));
const products = JSON.parse(readFileSync(url('products.json'), 'utf8'));
const factor = 1 + sources.commissionPct / 100;
let changed = 0;
for (const product of products) {
  const entry = sources.products[product.id];
  if (!entry) continue;
  for (const variant of product.variants) {
    const base = entry.variants[variant.id];
    if (typeof base !== 'number') continue;
    const fx = entry.currency === 'EUR' ? sources.fx.EURUSD : 1;
    const usd = Math.round(base * fx * factor * 100 + 1e-6) / 100;
    if (variant.usd !== usd) { variant.usd = usd; changed++; }
  }
}
writeFileSync(url('products.json'), JSON.stringify(products, null, 2) + '\n');
console.log(`  Pricing: commission ${sources.commissionPct}% · ${changed} variant price(s) updated.`);
