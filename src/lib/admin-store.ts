/**
 * Static catalog store for the public storefront (GitHub Pages build).
 * The catalog is bundled from src/data at build time; there is no server,
 * no login and no dashboard in this build. Only public data is exposed,
 * using the same filter the Node API applied (active products, visible FAQ,
 * public custom fields, no saved designs).
 */
import { useSyncExternalStore } from 'react';
import products from '@/data/products.json';
import categories from '@/data/categories.json';
import settings from '@/data/catalog-settings.json';
import { validateCatalog, type CatalogData } from './catalog-validation';
export { appliesTo, blockLabels, fieldValue, validateCatalog } from './catalog-validation';
export type { CatalogData } from './catalog-validation';
export { factoryCard as defaultCard } from '@/config/card-default';

function publicCatalog(data: CatalogData): CatalogData {
  const visible = data.products.filter(p => p.active === true);
  const ids = new Set(visible.map(p => p.id));
  const fields = data.fields.filter(f => f.showOnCard || f.showOnDetail).flatMap(f => {
    if (!f.productIds?.length) return [f];
    const productIds = f.productIds.filter(id => ids.has(id));
    return productIds.length ? [{ ...f, productIds }] : [];
  });
  const fieldIds = new Set(fields.map(f => f.id));
  return {
    ...data,
    products: visible.map(p => ({ ...p, customFields: p.customFields ? Object.fromEntries(Object.entries(p.customFields).filter(([key]) => fieldIds.has(key))) : undefined })),
    fields, designs: [], faq: data.faq.filter(f => f.active),
  };
}

const seed = { version: 2, products, categories, ...settings } as unknown;
validateCatalog(seed);
const snapshot: CatalogData = publicCatalog(seed);

export const getCatalogData = () => snapshot;
const subscribe = () => () => {};
export const useCatalogData = () => useSyncExternalStore(subscribe, getCatalogData, getCatalogData);
/** Kept for API compatibility with the server build; the data is already loaded. */
export async function loadPublicCatalog() { return; }
