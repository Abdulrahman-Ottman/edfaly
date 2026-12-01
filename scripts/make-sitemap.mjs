#!/usr/bin/env node
/**
 * Generates public/sitemap.xml from the real catalog, so adding a product
 * updates the sitemap automatically instead of leaving a stale hand-written
 * file behind. Runs as part of `prebuild`.
 *
 * The site URL is read from src/config/site.ts (plain text match — the config
 * is TypeScript and this script stays dependency-free).
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');

const configSource = readFileSync(join(root, 'src', 'config', 'site.ts'), 'utf8');
const urlMatch = configSource.match(/url:\s*'([^']+)'/);
const baseUrl = (urlMatch?.[1] ?? 'https://edfaly.tech').replace(/\/$/, '');

const products = JSON.parse(readFileSync(join(root, 'src', 'data', 'products.json'), 'utf8'));

/* Only published products have public detail pages. */
const visible = products.filter(
  (product) => product.active === true,
);

const today = new Date().toISOString().slice(0, 10);

const staticRoutes = [
  { path: '/', priority: '1.0', changefreq: 'daily' },
  { path: '/products', priority: '0.9', changefreq: 'daily' },
  { path: '/how-it-works', priority: '0.7', changefreq: 'monthly' },
  { path: '/faq', priority: '0.6', changefreq: 'monthly' },
  { path: '/contact', priority: '0.6', changefreq: 'monthly' },
];

const entries = [
  ...staticRoutes,
  ...visible.map((product) => ({
    path: `/products/${product.slug}`,
    priority: '0.8',
    changefreq: 'weekly',
  })),
];

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...entries.map((entry) =>
    [
      '  <url>',
      `    <loc>${baseUrl}${entry.path}</loc>`,
      `    <lastmod>${today}</lastmod>`,
      `    <changefreq>${entry.changefreq}</changefreq>`,
      `    <priority>${entry.priority}</priority>`,
      '  </url>',
    ].join('\n'),
  ),
  '</urlset>',
  '',
].join('\n');

writeFileSync(join(root, 'public', 'sitemap.xml'), xml, 'utf8');
console.log(`  wrote public/sitemap.xml (${entries.length} urls, base ${baseUrl})`);
