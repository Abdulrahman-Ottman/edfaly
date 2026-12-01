# ادفعلي · Edfaly storefront

Public Arabic storefront for Edfaly, published as a static site on GitHub Pages.
It contains only the public store: the catalog (`src/data/*.json`) is bundled at
build time, and orders go through WhatsApp. There is no server, login or admin
dashboard in this repository.

## Update prices or products

1. Edit `src/data/products.json` (or `pricing-sources.json`, then run `node scripts/apply-pricing.mjs`).
2. Build and publish:

```bash
npm ci
BASE_PATH=/ CNAME=edfaly.tech npm run build   # site is served at https://edfaly.tech
```

Then publish the contents of `dist/` to the `gh-pages` branch.

`BASE_PATH` must match where the site is served (`/<repo>/` for a project page).
Set `CNAME=edfaly.tech` during the build to add a custom-domain file.
