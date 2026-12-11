# Fluid Intimacy - Project Instructions

## Status (LIVE since Nov 19 2026, T-0619: open course + paid PDF guide, merged to main)

- Open course: no login, no accounts, no AI coach. 18+ confirmation kept (stored in the browser). Lesson progress is local only.
- Paid products (live since Nov 19 2026): free 5-question quiz at `/guide`, then a personal PDF guide made from the answers (no AI at run time).
  Prices live in one place, `src/guide/quiz.ts`: guide EUR 12, guide + deep dive + 30-day plan EUR 19, couples edition +EUR 5.
- History: archived 2026-09-15 after the Firebase project `fluid-b6251` was deleted from the Google account (all logins broke). The open course no longer needs Firebase at all.
- Marc's OK Nov 19 2026 (T-0619): keep the name Fluid, repo unarchived, site unpaused, open course live.
- EU withdrawal waiver (Nov 19 2026, T-0633, Marc OK): a required tick box above "Get my PDF" (instant delivery; the 14-day withdrawal right is lost once the download starts), also enforced in `guide-checkout` (400 without `withdrawalWaiver: true`; consent time saved in Stripe metadata `withdrawal_waiver_at`). Seller line under the button: Dizid Web Development, KvK 91308380, VAT NL004437513B72, dev@dizid.com. No business address shown (none is public on Marc's other sites either).
- Security headers (Nov 20 2026, T-0636): `netlify.toml` adds Permissions-Policy and a **report-only** CSP (blocks nothing; everything is same-site, fonts are self-hosted since Nov 20 2026 via `@fontsource`, latin only, imported in `src/main.ts`). Violations: one line each in the `csp-report` function log (`/api/csp-report`). Enforce later by renaming the header to `Content-Security-Policy` once that log stays clean. A new outside host must be added to the policy; `node scripts/csp-hash.mjs` after a build flags inline scripts.
- Security pass (Nov 21 2026, T-0636): `guide-checkout` (server-side prices, enum-only answers, waiver, rate limit), `guide-pdf` (paid + `app=fluid-guide` only, strict session-id format) and `csp-report` checked, no gaps; old `ai-coach`/`create-checkout`/`stripe-webhook` endpoints confirmed 404 live. `/guide/download` sends `X-Robots-Tag: noindex`, `Referrer-Policy: no-referrer`, `no-store` (its link opens the buyer's PDF). Libraries: `npm audit fix` + `@netlify/vite-plugin` 3 (dev only, Node >= 22.12): 56 warnings (1 critical) -> 12 moderate, all in local build/dev tools; `npm audit --omit=dev` = 0. Not done (needs Marc, env vars): the unused old AI key on the Netlify site (listed in AI-COMPANY `output/marc-ok-needed.md`, "close grok leaks").
- Phone pass (Nov 22 2026, T-0636): course cards (home, /modules, module pages) are real links (`BaseCard` `to` prop renders a `router-link`); before, they were click-only divs: no keyboard access and only 3 links in the rendered app. Use `to`, not `@click` + `router.push`, for any new card that navigates. Header links and back buttons have a 24 px tap height (padding cancelled by negative margin, layout unchanged). Card hover lift is off for reduced-motion visitors. Lesson titles on module pages are h2, the lesson Reflection title h3 (no heading-level skips). All checked pixel-identical to the previous build at 320/390/1280 px. Known, not changed (design, needs Marc's OK): at 320 px the lesson-card text column is ~92 px wide, so long words like "Preparation" run a few px into the gap before the arrow; the header's "Personal guide" wraps to 2 lines.
- Phone + tablet pass 2 (Nov 24 2026, T-0636): 237 screens at 320/360/390/768/820/1024 px (18+ gate incl. 568 px tall and landscape phones, all 12 lessons, each quiz step, buy box states, every `/guide/download` state) with sideways-scroll, box-spill, covered-button and trial-click checks: no layout problems. Fixed: keyboard users had to Tab through 4-6 hidden links/buttons behind the 18+ gate (on `/guide` incl. quiz answers) before reaching it, and focus fell back into the hidden page after "Exit". `BaseModal` now makes `#app` inert while open and focuses the dialog box (no outline), so the first Tab lands on the tick box. Pixel-identical on 232 of 237 screens; the other 5 differ only in a spinner's rotation frame. Any new modal gets this for free; keep the modal teleported outside `#app`.
- Keyboard + sideways pass (Dec 7 2026, T-0636 round 8, PR only): Tab/Shift+Tab through 17 screens (home, modules, 2 module pages, 3 lessons, missing lesson/module, quiz q1/q3/result/cancelled, both `/guide/download` states, the 18+ gate) at 320x640, 360x640, 390x844, 667x375 and 1280x900; the 18+ gate and pages at 667x375, 740x360, 568x320, 375x667, 360x640, 390x844. Sideways nothing was cut off (the gate box scrolls). Found: Shift+Tab left focus fully under the sticky header (module/lesson links, "Back to Modules", quiz answers, the withdrawal tick box; 23 of 85 runs), and tapping "Get my PDF" without the tick could focus a box hidden under the header. Fixed: `AppHeader.vue` shares its height as `--header-h` on `<html>` (ResizeObserver: 63 px, 93 px when its links wrap at <= 320 px), `main.css` sets `html { scroll-padding-top: calc(var(--header-h, 4rem) + 8px) }` (focus scrolling only; screens at rest, half-scrolled and after Back are byte-identical). Browser test: `e2e/keyboard.spec.ts`. Left (design, needs a mockup): the lesson Reflection textarea shows focus as a 1 px border colour change, not a ring.
- Money watch (`~/bin/money-pages-watch`, AI-COMPANY, daily): checks `/guide` (quiz text + app script) and `/api/guide-checkout` (405 on GET).

## Deployment

- Netlify site: `fluid33` (site ID `4904bea0-d314-432e-8b5a-42bf8e3084bc`), URL `fluid33.netlify.app`. Unpaused Nov 19 2026 (Netlify API `PUT /api/v1/sites/<id>/enable`; `updateSite {disabled:false}` is ignored). Auto-builds on push to main are still on: put `[skip netlify]` in the newest commit and laptop-deploy.
- Laptop deploy only (no Netlify build minutes). Deploy from a checkout with a REAL `node_modules`: a symlinked one ships broken functions (all 502, Nov 19). Afterwards curl `/api/guide-checkout` (expect 405 on GET). Steps: `npm run build`, then `netlify deploy --no-build --dir dist --site <id>` (netlify-cli 23 builds by default; `--no-build` skips it).
- GitHub repo: `dizid/fluid` (public; archived 2026-09-15, unarchived Nov 19 2026).
- Google Analytics 4 (T-0721, Dec 4 2026, PR #2, not live until merged + deployed): property `522287262` "Fluid 33" in account dizid (`285785`), web stream `13386554735`, measurement ID `G-QQFG35CBE9`. gtag snippet in `index.html` (so every prerendered page + 404.html); no page view on `/guide/download` (its `?session_id=` link opens the buyer's PDF). The CSP holds the inline script's sha256 hash: after editing the snippet, rebuild, run `node scripts/csp-hash.mjs` and update the hash in `netlify.toml`.
- Stripe: Marc's one shared live account. The guide checkout uses inline EUR prices (no Price IDs) and tags sessions with metadata `app=fluid-guide`; only those are served as PDFs. No webhook. Env var: `STRIPE_SECRET_KEY` (already on the Netlify site from the old paywall; checked Nov 19: valid live key of the shared account, it is a secret var so the CLI shows it masked but functions do get it). Old price `price_1Sv9sS8gBja0qkMxhe47jQll` (AI coach, one-time) is no longer used.

## Design Changes

**Always ask for user confirmation before making design/UI changes.**

When modifying styles, layouts, colors, typography, or visual elements, describe the proposed changes and wait for approval before implementing.

## Project Overview

- Vue 3 + Vite + Pinia (persisted state in localStorage), PWA
- Browser tests: `npm run test:e2e` (Playwright, one phone-sized Chromium, builds and previews on port 4175; `e2e/lesson.spec.ts`: 18+ gate → module → lesson → Continue → lesson ticked off after reload). Added Nov 28 2026 (T-0651)
- Netlify Functions: `guide-checkout` (POST /api/guide-checkout), `guide-pdf` (GET /api/guide-pdf?session_id=)
- PDF: pdf-lib, standard fonts (`netlify/lib/pdf-builder.ts`); text blocks in `netlify/lib/guide-text.ts` (server-only), picked by `netlify/lib/guide-assembly.ts`
- SEO: `build/prerender.ts` writes static HTML per page (title, description, canonical, JSON-LD, lesson text), sitemap.xml, robots.txt, llms.txt and 404.html at build. Page list + `SITE_URL`/`SITE_NAME`: `src/seo/pages.ts`.
  - Pages are `dist/<path>.html` (not `<path>/index.html`, Nov 20 2026): Netlify serves them at `/<path>` with 200; `/<path>/` 301s to `/<path>`. The folder layout made every non-home URL a redirect to `/<path>/`, while sitemap/canonicals/app links use no slash.
  - `netlify.toml`: `/guide/download` (Stripe return page, no static file) → `/index.html` 200; everything else unknown → `/404.html` with status 404 (noindex; the app still loads there and its router sends people to `/`). Before, unknown URLs answered 200 with the home page.

## Key Features

- 4 free modules, 12 lessons (`src/content/modules/index.ts`)
- `/guide` quiz with free lesson picks, paid PDF, `/guide/download` (Stripe return page, retries while payment confirms)
- Support address shown to buyers: dev@dizid.com (`src/guide/copy.ts`)
