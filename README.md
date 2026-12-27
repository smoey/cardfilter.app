# CardFilter

**CardFilter** — [cardfilter.app](https://cardfilter.app/) — is a free, bilingual (English / Simplified Chinese) directory and comparison platform for crypto cards, stablecoin debit cards and U-cards.

It catalogs **630 global cards** (crypto cards, stablecoin U-cards, neobanks, HK banks, and brokerage cards) with verified conversion fees, FX spreads, cashback caps, annual/virtual-card fees, KYC eligibility and real-world billing results for ChatGPT, Claude, Apple Pay and other subscriptions — alongside opening guides, scenario picks and a set of free calculators.

- English: https://cardfilter.app/
- 中文: https://cardfilter.app/zh

## Features

- **630-card catalog** with fee breakdown, cashback rules, supported networks (Visa, Mastercard, Amex, UnionPay, Discover, JCB), custody model, CN eligibility and AI/SaaS billing matrix
- **True net cost calculator** — see real cost after conversion spread, FX markup and cashback caps
- **Side-by-side comparison** and popular pair pages
- **Scenario picks** and **opening guides**
- **10 free tools** (spend friction, net cashback, deposit calculator, break-even, BIN lookup, address proof, overseas SIM/OTP guides, …)
- **Bilingual routing** — English at the root with no `/en` prefix, Simplified Chinese under `/zh`
- **SEO/AEO ready** — canonical + hreflang, `sitemap.xml`, JSON-LD, `llms.txt` / `llms-full.txt`

## Tech stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS v4
- Fully static data — no database, no user accounts, no cookies required

## Repository layout

```
src/
  app/            # routes, metadata, sitemap, llms.txt, middleware (locale routing)
  components/     # UI: card wall, compare, calculator, guides, favorites, navbar/footer
  data/           # card catalog, guides, tools, scenarios (source of truth)
  config/         # site metadata, affiliate config
  lib/            # i18n, SEO/schema helpers, card catalog, calculators
scripts/          # card-monitor audit script + pricing hash baseline
.github/workflows # weekly catalog & pricing audit
```

## Local development

Requires Node.js 22+.

```bash
npm ci
NEXT_PUBLIC_SITE_URL=https://cardfilter.app npm run build
npm start          # or: npm run dev
```

Optional catalog audit (checks fee pages, broken links and stale Tier-1 cards):

```bash
npm run cards:audit
npm run cards:check-links
```

## Production deployment

[Standalone deployment guide (中文)](docs/deployment.md)

GitHub Actions builds and tests a Linux x64 archive on main. Publishing to a VPS is opt-in. Disable any legacy server-side build hook before switching.

## Data & updates

- Card data lives in `src/data/cards*.ts`; guides and tools live in `src/data/guides.ts` and `src/data/tools.ts`.
- Updates are committed to `main`. English URLs are unprefixed and Chinese pages stay under `/zh`.
- A weekly GitHub Actions workflow (`.github/workflows/weekly-card-audit.yml`) runs `scripts/card-monitor.mjs` to detect fee-page changes, broken links and expired Tier-1 reviews, commits updated pricing hashes and opens/updates an issue labeled `card-audit` when something needs attention.

## Disclaimer

Content on CardFilter is provided for informational purposes only and does not constitute financial, tax or investment advice. Card fees, FX spreads, cashback caps and regional KYC rules change frequently — always confirm current terms with the issuer before applying. Some outbound application links are affiliate links; this never changes the audited fees or rankings shown. See the affiliate disclosure on the site for details.

## Copyright

© 2026 CardFilter (cardfilter.app). All rights reserved. The source code, card catalog data, editorial content and guides in this repository may not be copied, redistributed, scraped for commercial use, or republished without prior written permission. Contact: hello@cardfilter.app
