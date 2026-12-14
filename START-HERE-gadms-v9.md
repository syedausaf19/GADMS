# GADMS v9 — Game App Development and Management System (by Branleash)

Upload: GitHub repo `gadms` → all files flat → Commit → Vercel (team locmedic) deploy.
SQL: **no new SQL in v9** (interface redesign only). `gadms-v9.sql` is the v8 SQL, idempotent — run it only if `gadms-v8.sql` was never run.
Verify: open /sw.js — first line must say v9.

New in v9 (interface, top-class redesign on every page):
- One shared design system (`gadms-ui.css`): deep-green Branleash identity, modern type, soft depth, hover lift, focus rings, reduced-motion + print support.
- Public top bar: one row, never wraps/overlaps, duplicate Play/App links removed, sticky glass bar, pill CTA.
- Hero: layered gradient, balanced headline, pill buttons; genre cards lift on hover.
- Sidebar: all 32 tools compact on one screen, group breaks, active page pill, sticky; mobile becomes one horizontal rail (no giant menu).
- Dashboard "What do you want to make?" links are clean chips (no blue underlines); stat cards, panels, inputs, tables restyled.
- Theme bug fixed: saved colour no longer paints a solid bar behind the page title.
- Micro fixes: every button type=button, spelling standardised (Monetise/Monetisation, Coming Soon, Logout) in UI + all 14 dictionaries, service-worker precache de-duplicated, CSS cache header added.

Honest: live multi-user editing, AI image generation, 3D character studio, cloud builds, store publishing, push/ads/IAP = Coming Soon / connection phase. Nothing fake-live.
