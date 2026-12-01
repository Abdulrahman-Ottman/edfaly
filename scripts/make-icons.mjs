#!/usr/bin/env node
/** Publish the prepared v2 character icons; artwork lives in public/brand/. */
import { copyFileSync } from 'node:fs';
for (const size of [192,512]) {
  copyFileSync(new URL(`../public/brand/icon-v2-${size}.png`, import.meta.url), new URL(`../public/icon-${size}.png`, import.meta.url));
  console.log(`  published icon-${size}.png`);
}
