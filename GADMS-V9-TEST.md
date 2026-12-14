# GADMS v9 — micro check (42 pages)

Checked every page: interface, sidebar, top bar, buttons, links, labels, spelling, language.

## Found in v8 → fixed in v9
1. Public top bar wrapped to 2–3 rows, "Start Free Trial" overlapped links; Play Templates + App Builder duplicated. → one-row sticky bar, duplicates removed (source + runtime guard).
2. Sidebar 32 links at 15px/12px padding ran far past one screen. → compact 13.5px rows, group breaks, sticky 100dvh, active pill; mobile = horizontal rail.
3. Saved theme colour painted a solid bar behind the Dashboard title (cyan bar in owner screenshot). → theme script no longer paints `.topbar` on any page.
4. Dashboard make-links were raw blue underlined text. → chips.
5. Arial everywhere, flat cards, no hover/focus states. → shared design system, focus-visible rings, reduced-motion, print rules.
6. Spelling mix: Monetize/Monetisation, "Coming soon", "Log out". → standardised everywhere incl. dictionary keys (translations preserved).
7. ~290 buttons had no type. → type="button" on all.
8. Service worker precache listed gadms-v8.js twice; CSS had no cache header. → de-duplicated, v9 cache, CSS added to cache rule.

## Verified pass
- JS syntax: all .js files + 118 inline scripts, 0 fail.
- Duplicate IDs 0, broken internal links 0, undefined onclick handlers 0 (42 pages).
- Admin reference 0 (Owner Panel stays separate).
- Language 15: 14 dictionaries × 4,445 keys each, equal; v9 added no new visible strings, missing 0.
- manifest.json + vercel.json valid JSON; security headers unchanged.
- Status page labels honest (Live = setup UI where stated; store/payout/multiplayer = guided/connection/Coming Soon).

## Still remaining (honest, not interface)
- Connection phase: company registration → payment processor → store accounts (Play/App Store) → cloud Android/iOS builds, push, ads/IAP, live multiplayer, online leaderboard/cloud save.
- Live multi-user editing + AI image generation + 3D character studio = Coming Soon.
- SQL not executed here; v9 needs no new SQL.
