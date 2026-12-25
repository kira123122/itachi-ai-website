# ITACHI AI Official Website (`itachi-ai-website`)

Public static website for **ITACHI AI**, a commercial Windows AI assistant created by **Drex**.

Built with React, Vite, TypeScript, modern responsive CSS, and Lucide icons. Designed for **Cloudflare Pages Free** hosting (`dist` output, zero paid dependencies, zero backend secrets, zero large binaries).

---

## Pages Implemented

1. `/` — **Home**: Cinematic hero, animated Sharingan-inspired mechanical iris, 8 core pillars, interactive product showcase preview, and CTA strip.
2. `/features` — **Features**: Detailed explanations of the 5 v0.9.4 Personal Intelligence Suite modules plus the complete 69-feature inventory organized into 10 searchable categories.
3. `/showcase` — **Showcase**: 4-item gallery (`Cockpit Showcase`, `Eye Showcase`, `Sharingan Cockpit`, `Sharingan Floating Eye`) backed by screenshots in `public/showcase/`.
4. `/download` — **Download**: Current version (`v0.9.4`), verified release date (`2026-12-25`), Windows system requirements, SHA-256 verification (`00a909aed8f4adfad09a9f43619ad08c5e75ef34488a3bb6edf082a11bbb6fd1`), installation/SmartScreen steps, update preservation notes, and configurable `itachi-ai-releases` linking.
5. `/changelog` — **Changelog**: Filterable release timeline starting with `v0.9.4`.
6. `/documentation` — **Documentation**: Quick start, hotkeys table, AI provider setup, v0.9.4 module usage, and connector/MCP guides.
7. `/pricing` — **Pricing**: Commercial licensing structure with owner-configurable placeholders (no fabricated prices or checkout links).
8. `/security` — **Security & Privacy**: Local-first Recall exclusions, Windows DPAPI secret storage, Guardian 4-tier permissions, default-OFF telemetry, cloud consent, Ed25519-signed updates, and customer data preservation.
9. `/support` — **Support**: Searchable FAQ, installation troubleshooting, bug-reporting checklist, and configurable support channels.

---

## Automation-Ready Configuration Structure

Update future releases or branding from centralized config files under `src/config/`:

- `src/config/release.ts` — Version, release date, build timestamp, installer filename, size, verified SHA-256, and `githubOwner` / `directAssetUrl` for `itachi-ai-releases`.
- `src/config/changelog.ts` — Structured `CHANGELOG_ENTRIES` array (`featuresAdded`, `improvements`, `bugFixes`, `securityUpdates`).
- `src/config/features.ts` — 69-feature inventory (`FEATURE_INVENTORY`), 10 categories (`FEATURE_CATEGORIES`), and 5 Personal Intelligence Suite module specs (`SUITE_MODULES`).
- `src/config/pricing.ts` — Configurable plan tiers (`PRICING_CONFIG`).
- `src/config/site.ts` — Site metadata, navigation, and configurable public support channels (`supportChannels`).
- `src/config/showcase.ts` — Showcase gallery items (`SHOWCASE_ITEMS`) referencing assets in `public/showcase/`.
- `src/config/docs.ts` & `src/config/support.ts` — Documentation sections, FAQs, and troubleshooting steps.

> **Important Cloudflare Pages Asset Rule:** Cloudflare Pages Free enforces a **25 MiB** per-file limit. Never place `ItachiAI-Setup.exe` (92 MB) inside `public/` or `dist/`. Always host the installer in GitHub Releases (`itachi-ai-releases`) and link to it via `src/config/release.ts`.

---

## Pre-Publish Owner Checklist

Before deploying publicly:

1. **Configure Release Link (`src/config/release.ts`)**: Set `githubOwner` (the GitHub user/org owning `itachi-ai-releases`) or `directAssetUrl`.
2. **Configure Support Channels (`src/config/site.ts`)**: Set verified public email and community/issue tracker URLs in `supportChannels`.
3. **Configure Pricing (`src/config/pricing.ts`)**: Set `isPricingConfigured: true` and replace placeholder tier pricing/checkout destinations once finalized.
4. **Add Real Showcase Media (`src/config/showcase.ts`)**: Replace placeholder frames with genuine v0.9.4 screenshots/videos when ready.
5. **Update Domain in SEO Files (`public/robots.txt`, `public/sitemap.xml`, `src/config/site.ts`)**: Set your final Cloudflare Pages custom domain.

---

## Local Development & Verification

```powershell
npm install
npm run typecheck
npm run build
npm run preview
```

---

## GitHub & Cloudflare Pages Deployment (Manual After Review)

### 1. Push to a Dedicated GitHub Repository (`itachi-ai-website`)

Keep this repository separate from the ITACHI AI desktop application repository and the `itachi-ai-releases` repository.

```powershell
git remote add origin https://github.com/<YOUR_GITHUB_OWNER>/itachi-ai-website.git
git branch -M main
git push -u origin main
```

### 2. Connect to Cloudflare Pages (Free Tier)

1. Open **Cloudflare Dashboard -> Workers & Pages -> Create -> Pages -> Connect to Git**.
2. Select the `itachi-ai-website` repository.
3. Configure build settings:
   - **Production branch:** `main`
   - **Framework preset:** `Vite` (or `None`)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Click **Save and Deploy**.

SPA routing (`public/_redirects`) and security headers (`public/_headers`) are bundled automatically into `dist/`.
