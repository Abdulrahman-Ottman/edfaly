import { readFileSync } from 'node:fs';
import ts from 'typescript';

// Compile the same pure validator the dashboard uses, so exported schema and
// card settings cannot bypass validation during a production build.
const source = readFileSync(new URL('../src/lib/catalog-validation.ts', import.meta.url), 'utf8');
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ES2020, target: ts.ScriptTarget.ES2020 } }).outputText;
export const validation = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString('base64')}`);
export const shippedCatalog = {
  version: 2,
  products: JSON.parse(readFileSync(new URL('../src/data/products.json', import.meta.url), 'utf8')),
  categories: JSON.parse(readFileSync(new URL('../src/data/categories.json', import.meta.url), 'utf8')),
  ...JSON.parse(readFileSync(new URL('../src/data/catalog-settings.json', import.meta.url), 'utf8')),
};
validation.validateCatalog(shippedCatalog);
console.log('  OK — custom fields, product values, and card designs are valid.');
