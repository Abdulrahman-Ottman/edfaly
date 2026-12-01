import { shippedCatalog } from './validate-shipped.mjs';
console.log(`  Edfaali catalog: ${shippedCatalog.products.length} products, ${shippedCatalog.products.filter(p => p.active).length} published, ${shippedCatalog.categories.length} categories.`);
