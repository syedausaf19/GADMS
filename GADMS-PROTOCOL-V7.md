# GADMS Protocol — Analysis → Competition PHD → Demand & Gaps → Plan → Execution (v7, 14 Dec 2026)

**GADMS = Game App Development and Management System.** Branleash is the head
brand; GADMS sits under it. Games and iOS/Android apps are one system.
Owner protocol for every software: (1) complete analysis in every factor,
(2) competition PHD, (3) customer demand and market gaps, (4) plan,
(5) execution. This document is that protocol applied to GADMS, ending in
the v7 build. Prices are approximate public figures checked Dec 2026 —
verify officially before hard-coding; GADMS prices stay owner-adjustable.

## 1. Complete analysis — every factor

**Product today (v6):** browser shell, 40 pages, shared Branleash core
(login/KYC, wallet pattern, 15 languages missing 0, Command Center, guide).
Playable in browser: 5 mini-game templates (runner, platformer, match-3,
racing, shooter), App Builder templates with tappable phone preview, Level
Builder (drag tiles, undo/redo, logic blocks that run in playtest), assets,
characters/story, builds queue, publishing checklist, monetisation
calculator, AI tools queue. Database: 35 `gadms_*` tables, RLS on all.
Honest Coming Soon: cloud builds, packaged Android/iOS/PC, store
publishing, push sending, ads/IAP revenue, multiplayer, heavy AI generation.

**Hard truth:** v6 was a management shell + demos. It did not produce an
exportable product a customer could ship. Every competitor, even the
weakest, crosses that line. That was the single biggest gap — bigger than
any feature list. v7 exists to cross it in the browser.

**Factors:** customer (beginner/business, Pakistan first, low-end Android,
company/shared laptop, Urdu/Roman Urdu + English); technology (browser-only
today, Supabase + Vercel, no paid infra at start); money (prepaid wallet,
calculation + approval before spend, customer credits fund paid AI/builds);
legal (own/CC0 templates only, no copied assets, store policies, privacy);
operations (company registration → bank → payment processor → store
accounts, in that order); brand (Branleash on top, one account/wallet/
language across SCMS, SCCMS, BMS, CMS, GADMS); risk (never fake live,
never promise store approval or revenue).

## 2. Competition PHD

| Competitor | Best at | Price (approx.) | Weakness we use |
|---|---|---|---|
| Unity | Pro cross-platform engine, Asset Store, Gaming Services | Personal free <$200K revenue; Pro $2,310/seat/yr | C# required, heavy, business/marketing separate |
| Unreal | AAA 3D, Nanite/Lumen, Blueprints | Free to $1M, then 5% royalty | Heavy, weak 2D, no beginner path — ceiling benchmark, do not chase |
| GDevelop | Free no-code 2D/3D, event sheets, behaviors, cloud builds, gd.games hosting | Free; Silver $7.99/mo; Gold $13.99; Pro $39.99 | JS performance ceiling, watermark free, weak ads/IAP/live-ops |
| Construct 3 | Most polished browser no-code 2D, event sheets, debugger | Personal $129.99/yr; Business $469.99/seat/yr | Subscription only, business price jump, closed |
| Buildbox | Hyper-casual fast, templates, built-in ads/IAP setup | Classic Pro ~$199.99/yr; BB4 Pro ~$274.99/yr (promo-volatile) | 3 fragmented products, confusing pricing, hard ceiling |
| FlutterFlow | Visual app builder, real Flutter code export, store deploy | Basic $39/mo; Pro $80; Max $150 (backend extra) | Not a game engine, per-seat cost, Dart needed |
| Adalo | Easiest native app for non-technical founders, built-in DB | Builder $65/mo; Business $200/mo | No code export (lock-in), scale ceiling, no games |

**Missing vs each:** vs Unity/Unreal — the whole engine layer (scene editor,
physics, animation, profiler, asset store, backend services, console/XR).
vs GDevelop/Construct — mature event/behavior runtime, physics, particles,
cloud builds, hosting, leaderboards, multiplayer, version history. vs
Buildbox — template depth, smart assets, node logic, ads/IAP config. vs
FlutterFlow/Adalo — real database/auth/API, code ownership, working push,
store deployment. v7 closes the first, existential slice (exportable
product + store kit + total cost); the rest stays honestly queued.

## 3. Customer demand and market gaps

**Who wants this:** solo beginners who want a first shipped game; small
businesses (shop, restaurant, clinic, salon, school, gym) who want an app
without hiring a developer; agencies/freelancers managing many clients;
students/teachers. In Pakistan/South Asia: Android-first, low-end phones,
price-sensitive, WhatsApp is distribution, English-only tools are a wall.

**Their pain:** engines need code + heavy installs; no-code tools stop at
export and leave store listing, privacy policy, screenshots, age rating,
rejection fixes and marketing to the beginner; total cost is hidden (seats
+ backend + AI credits + $25 Play / $99 Apple + ad spend vs realistic
revenue); AI generates a draft and leaves debugging/signing/monetisation.

**Gaps nobody fills:** (1) one window build → publish → market → earn →
manage (Branleash structural advantage: GADMS + SCMS + SCCMS + BMS);
(2) done-for-you store compliance kit; (3) honest total cost before
starting, with break-even; (4) non-English, voice, low-bandwidth beginner
first; (5) AI that finishes, not starts; (6) no-code live-ops; (7)
predictable-cost backend/multiplayer; (8) ready-to-publish template
businesses + agency model; (9) game + business-app hybrid in one project;
(10) distribution built in (web link, WhatsApp share, playable demo).

## 4. Plan

- **Now (v7, browser, no paid infra):** Ship Studio — export playable
  single-file HTML5 game (5 genres, custom name/hero/colour/difficulty,
  offline, best score), export standalone HTML5 app (items, cart/booking,
  device save), store kit generator (title/short/full description, privacy
  policy, screenshot PNG), total-cost & profit planner (store fees, backend,
  AI credits, cost per install, buyers %, price, ads → total, net after 15%
  store commission estimate, break-even installs), local leaderboard +
  backup/restore JSON, 30-day launch plan download, WhatsApp share.
- **Next (connection phase):** company → bank → payment processor → store
  accounts → cloud Android build → Play/App Store publishing → push →
  ads/IAP → server-enforced wallet. Each labelled Coming Soon until live.
- **Later:** behavior/event depth, physics, licensed asset library, online
  leaderboards/cloud save, live-ops, agency template marketplace.
- **Never chase:** Unreal-grade 3D, Unity-grade breadth, FlutterFlow code
  export. Win on one-window, language/voice, honest total cost, agency.

## 5. Execution — v7 delivered

`finalize-gadms-v7.zip` (flat) + `gadms-v7.sql` (same 35-table schema,
idempotent; run only if v6 SQL was not run). New `gadms-v7.js` Ship Studio
panel on Projects, Play, Apps, Builder, Publishing, Monetisation and
Dashboard. Language 15, new strings translated in all 14 dictionaries.
Service worker `gadms-v7`, cache-bust `?v=gadms7`.

**Honest baaki:** packaged Android/iOS builds, store publishing, push
sending, ad/IAP revenue, multiplayer, online leaderboard/cloud save and
heavy AI generation are Coming Soon until the connection phase. Exported
HTML5 game/app, store kit, cost planner, local leaderboard, backup/restore
and launch plan work in the browser today. Revenue figures are estimates,
never guarantees.

## Audit + demand findings folded in (14 Dec 2026)
Code audit verdict: v6 was two products stitched — 30 inherited Supabase
shell pages + 10 localStorage studio pages, duplication without data flow
(two project systems, two publish pages, two monetisation pages), studio
data device-bound, no auth guard on studio pages, templates not
customisable, nothing shareable containing the customer's work, FAQ/guide
overclaim vs status page. v7 Ship Studio answers the export/share/store-kit/
backup slice and makes templates customisable (name/hero/colour/difficulty,
app items). Still open for next pass: one project model + autosave sync to
the existing SQL tables, level-builder rules all executing, real asset
upload (IndexedDB), sound pack, seed-data labelling, FAQ/guide claim
alignment. Quiz genre added to exported games; service worker now precaches
the shell so offline fallback is real.
Demand verdict: demand is for a finished publishable result + help after
building (store approval, monetisation, marketing, honest cost), not
another engine. Separate entry doors (Game / Business App / Branded
Marketing Game / School), first paying wedge agencies/freelancers + small
businesses, volume wedge Pakistan indie/student Android-first Urdu-guided,
price estimates Creator $7-15/mo, Business $29-49, Agency $79-199 (owner
decides, never hard-coded). Rejection-proof publishing gate and
"do you even need an app?" honesty are differentiators. Market-size figures
vary by definition — directional only, never sales facts.
