-- GADMS v9: interface redesign only — NO new tables. This file is the v8 SQL,
-- idempotent; run it only if gadms-v8.sql was never run.
-- ============================================================
-- GADMS v6 — Game App Development and Management System (HiFive Matrix)
-- Branleash is the head brand; GADMS sits under it. Games AND iOS/Android
-- apps are one system here — there is no separate apps software.
-- gadms-v6.sql — SAFE TO RE-RUN (idempotent)
-- Run in Supabase SQL Editor (SAME project as Branleash:
--   "marketing-outreach"), then reload the GADMS app.
-- Uses the same per-business RLS pattern as Branleash:
--   public.my_business_ids() — owner's businesses + team businesses.
-- Prices are NEVER hard-coded here: the owner sets them in Owner Panel
-- (settings keys gadms_base_price_usd, gadms_advance_price_usd,
--  gadms_pro_price_usd, gadms_publish_fee_usd).
-- KEEPS ALL v2 TABLES (18): gadms_games, gadms_gdd, gadms_builds,
--   gadms_playtests, gadms_bugs, gadms_publishes, gadms_players,
--   gadms_leaderboard, gadms_economy, gadms_iap_items, gadms_revenue,
--   gadms_events, gadms_offers, gadms_analytics_events, gadms_tickets,
--   gadms_reviews, gadms_ab_tests, gadms_assets.
-- ADDS v3 TABLES (8): gadms_scenes, gadms_characters, gadms_dialogue,
--   gadms_logic_blocks, gadms_versions, gadms_store_listings,
--   gadms_ai_jobs, gadms_template_catalog.
--   Total: 26 tables (25 per-business + 1 public-read catalog).
-- NOTE on templates: shared genre templates live in
--   gadms_template_catalog (no business_id, public-read,
--   owner/service-role writes only). A studio copies a catalog
--   template into its own gadms_games row when it uses it.
-- WALLET SERVER-ENFORCED: wallet/credit deduction, publish fees
--   and AI-job charging must be enforced server-side (Edge
--   Function / service_role) before real money moves. The browser
--   must never deduct credits or approve its own AI job.
-- HONEST STATUS: schema-ready does not mean engine-live. Cloud
--   builds, store publishing, ad networks, live IAP payments and
--   heavy AI generation are only live when connected;
--   gadms_ai_jobs.status includes 'not_connected' and
--   gadms_store_listings.status includes 'not_connected' so the UI
--   never fakes a running build or a live store.
-- Public surface (playtest links, no login needed):
--   * published games are publicly readable
--   * approved reviews are publicly readable; anyone may submit a
--     review, but it is always created unapproved (owner approves first)
--   * play events + leaderboard scores may be recorded for published games
-- ============================================================

-- 1) Helper function (create or replace: safe to re-run)
create or replace function public.my_business_ids()
returns setof uuid
language sql
security definer
stable
set search_path = public
as $$
  select id from public.businesses where auth_user_id = auth.uid()
  union
  select business_id from public.team_members where auth_user_id = auth.uid()
$$;

-- ============================================================
-- 2) TABLES — create if not exists, then add any missing column
-- ============================================================

-- Games (one row per game project)
create table if not exists public.gadms_games (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null,
  name text not null,
  genre text,
  mode text,
  stage text,
  description text,
  status text default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.gadms_games add column if not exists business_id uuid;
alter table public.gadms_games add column if not exists name text;
alter table public.gadms_games add column if not exists genre text;
alter table public.gadms_games add column if not exists mode text;
alter table public.gadms_games add column if not exists stage text;
alter table public.gadms_games add column if not exists description text;
alter table public.gadms_games add column if not exists status text default 'draft';
alter table public.gadms_games add column if not exists created_at timestamptz default now();
alter table public.gadms_games add column if not exists updated_at timestamptz default now();

-- Game Design Documents (AI Game Designer output + policy checklist)
create table if not exists public.gadms_gdd (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null,
  game_id uuid,
  title text,
  content text,
  policy_flags jsonb default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.gadms_gdd add column if not exists business_id uuid;
alter table public.gadms_gdd add column if not exists game_id uuid;
alter table public.gadms_gdd add column if not exists title text;
alter table public.gadms_gdd add column if not exists content text;
alter table public.gadms_gdd add column if not exists policy_flags jsonb default '{}'::jsonb;
alter table public.gadms_gdd add column if not exists created_at timestamptz default now();
alter table public.gadms_gdd add column if not exists updated_at timestamptz default now();

-- Builds (web / Android / iOS / PC build records)
create table if not exists public.gadms_builds (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null,
  game_id uuid,
  version text,
  platform text,
  status text default 'building',
  build_url text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.gadms_builds add column if not exists business_id uuid;
alter table public.gadms_builds add column if not exists game_id uuid;
alter table public.gadms_builds add column if not exists version text;
alter table public.gadms_builds add column if not exists platform text;
alter table public.gadms_builds add column if not exists status text default 'building';
alter table public.gadms_builds add column if not exists build_url text;
alter table public.gadms_builds add column if not exists notes text;
alter table public.gadms_builds add column if not exists created_at timestamptz default now();
alter table public.gadms_builds add column if not exists updated_at timestamptz default now();

-- Playtests (invited testers + playtest links)
create table if not exists public.gadms_playtests (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null,
  game_id uuid,
  tester_name text,
  tester_email text,
  device text,
  status text default 'invited',
  play_link text,
  feedback text,
  rating integer,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.gadms_playtests add column if not exists business_id uuid;
alter table public.gadms_playtests add column if not exists game_id uuid;
alter table public.gadms_playtests add column if not exists tester_name text;
alter table public.gadms_playtests add column if not exists tester_email text;
alter table public.gadms_playtests add column if not exists device text;
alter table public.gadms_playtests add column if not exists status text default 'invited';
alter table public.gadms_playtests add column if not exists play_link text;
alter table public.gadms_playtests add column if not exists feedback text;
alter table public.gadms_playtests add column if not exists rating integer;
alter table public.gadms_playtests add column if not exists created_at timestamptz default now();
alter table public.gadms_playtests add column if not exists updated_at timestamptz default now();

-- Bugs (from playtests; AI balance check produces the fix list)
create table if not exists public.gadms_bugs (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null,
  game_id uuid,
  title text,
  severity text,
  status text default 'open',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.gadms_bugs add column if not exists business_id uuid;
alter table public.gadms_bugs add column if not exists game_id uuid;
alter table public.gadms_bugs add column if not exists title text;
alter table public.gadms_bugs add column if not exists severity text;
alter table public.gadms_bugs add column if not exists status text default 'open';
alter table public.gadms_bugs add column if not exists created_at timestamptz default now();
alter table public.gadms_bugs add column if not exists updated_at timestamptz default now();

-- Publishes (web link + QR, Android / iOS / PC store listings)
create table if not exists public.gadms_publishes (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null,
  game_id uuid,
  store text,
  status text default 'pending',
  listing_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.gadms_publishes add column if not exists business_id uuid;
alter table public.gadms_publishes add column if not exists game_id uuid;
alter table public.gadms_publishes add column if not exists store text;
alter table public.gadms_publishes add column if not exists status text default 'pending';
alter table public.gadms_publishes add column if not exists listing_url text;
alter table public.gadms_publishes add column if not exists created_at timestamptz default now();
alter table public.gadms_publishes add column if not exists updated_at timestamptz default now();

-- Players & playtesters (opt-in only for announcements)
create table if not exists public.gadms_players (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null,
  game_id uuid,
  name text,
  email text,
  segment text,
  opt_in boolean default false,
  last_seen timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.gadms_players add column if not exists business_id uuid;
alter table public.gadms_players add column if not exists game_id uuid;
alter table public.gadms_players add column if not exists name text;
alter table public.gadms_players add column if not exists email text;
alter table public.gadms_players add column if not exists segment text;
alter table public.gadms_players add column if not exists opt_in boolean default false;
alter table public.gadms_players add column if not exists last_seen timestamptz;
alter table public.gadms_players add column if not exists created_at timestamptz default now();
alter table public.gadms_players add column if not exists updated_at timestamptz default now();

-- Leaderboard (best scores per game)
create table if not exists public.gadms_leaderboard (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null,
  game_id uuid,
  player_id text,
  player_name text,
  score numeric default 0,
  created_at timestamptz not null default now()
);
alter table public.gadms_leaderboard add column if not exists business_id uuid;
alter table public.gadms_leaderboard add column if not exists game_id uuid;
alter table public.gadms_leaderboard add column if not exists player_id text;
alter table public.gadms_leaderboard add column if not exists player_name text;
alter table public.gadms_leaderboard add column if not exists score numeric default 0;
alter table public.gadms_leaderboard add column if not exists created_at timestamptz default now();

-- Economy designer (earn / spend rates per game)
create table if not exists public.gadms_economy (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null,
  game_id uuid,
  coins_per_level numeric default 0,
  coins_per_upgrade numeric default 0,
  currencies jsonb default '["coins"]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.gadms_economy add column if not exists business_id uuid;
alter table public.gadms_economy add column if not exists game_id uuid;
alter table public.gadms_economy add column if not exists coins_per_level numeric default 0;
alter table public.gadms_economy add column if not exists coins_per_upgrade numeric default 0;
alter table public.gadms_economy add column if not exists currencies jsonb default '["coins"]'::jsonb;
alter table public.gadms_economy add column if not exists created_at timestamptz default now();
alter table public.gadms_economy add column if not exists updated_at timestamptz default now();

-- In-app purchase items
create table if not exists public.gadms_iap_items (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null,
  game_id uuid,
  name text,
  price numeric default 0,
  item_type text,
  status text default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.gadms_iap_items add column if not exists business_id uuid;
alter table public.gadms_iap_items add column if not exists game_id uuid;
alter table public.gadms_iap_items add column if not exists name text;
alter table public.gadms_iap_items add column if not exists price numeric default 0;
alter table public.gadms_iap_items add column if not exists item_type text;
alter table public.gadms_iap_items add column if not exists status text default 'active';
alter table public.gadms_iap_items add column if not exists created_at timestamptz default now();
alter table public.gadms_iap_items add column if not exists updated_at timestamptz default now();

-- Revenue (ads / IAP / subscription income per game; money in only)
create table if not exists public.gadms_revenue (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null,
  game_id uuid,
  amount numeric default 0,
  source text,
  note text,
  created_at timestamptz not null default now()
);
alter table public.gadms_revenue add column if not exists business_id uuid;
alter table public.gadms_revenue add column if not exists game_id uuid;
alter table public.gadms_revenue add column if not exists amount numeric default 0;
alter table public.gadms_revenue add column if not exists source text;
alter table public.gadms_revenue add column if not exists note text;
alter table public.gadms_revenue add column if not exists created_at timestamptz default now();

-- Live ops: events, seasons, challenges, daily rewards
create table if not exists public.gadms_events (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null,
  game_id uuid,
  name text,
  event_type text,
  starts_at timestamptz,
  ends_at timestamptz,
  status text default 'scheduled',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.gadms_events add column if not exists business_id uuid;
alter table public.gadms_events add column if not exists game_id uuid;
alter table public.gadms_events add column if not exists name text;
alter table public.gadms_events add column if not exists event_type text;
alter table public.gadms_events add column if not exists starts_at timestamptz;
alter table public.gadms_events add column if not exists ends_at timestamptz;
alter table public.gadms_events add column if not exists status text default 'scheduled';
alter table public.gadms_events add column if not exists created_at timestamptz default now();
alter table public.gadms_events add column if not exists updated_at timestamptz default now();

-- Offers (limited-time offers / starter packs)
create table if not exists public.gadms_offers (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null,
  game_id uuid,
  title text,
  item text,
  price numeric default 0,
  starts_at timestamptz,
  ends_at timestamptz,
  status text default 'scheduled',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.gadms_offers add column if not exists business_id uuid;
alter table public.gadms_offers add column if not exists game_id uuid;
alter table public.gadms_offers add column if not exists title text;
alter table public.gadms_offers add column if not exists item text;
alter table public.gadms_offers add column if not exists price numeric default 0;
alter table public.gadms_offers add column if not exists starts_at timestamptz;
alter table public.gadms_offers add column if not exists ends_at timestamptz;
alter table public.gadms_offers add column if not exists status text default 'scheduled';
alter table public.gadms_offers add column if not exists created_at timestamptz default now();
alter table public.gadms_offers add column if not exists updated_at timestamptz default now();

-- Analytics events (plays, installs, sessions — per game, per player)
create table if not exists public.gadms_analytics_events (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null,
  game_id uuid,
  event_type text,
  player_id text,
  value numeric default 0,
  created_at timestamptz not null default now()
);
alter table public.gadms_analytics_events add column if not exists business_id uuid;
alter table public.gadms_analytics_events add column if not exists game_id uuid;
alter table public.gadms_analytics_events add column if not exists event_type text;
alter table public.gadms_analytics_events add column if not exists player_id text;
alter table public.gadms_analytics_events add column if not exists value numeric default 0;
alter table public.gadms_analytics_events add column if not exists created_at timestamptz default now();

-- Player support tickets
create table if not exists public.gadms_tickets (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null,
  game_id uuid,
  player_name text,
  subject text,
  message text,
  status text default 'open',
  replies jsonb default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.gadms_tickets add column if not exists business_id uuid;
alter table public.gadms_tickets add column if not exists game_id uuid;
alter table public.gadms_tickets add column if not exists player_name text;
alter table public.gadms_tickets add column if not exists subject text;
alter table public.gadms_tickets add column if not exists message text;
alter table public.gadms_tickets add column if not exists status text default 'open';
alter table public.gadms_tickets add column if not exists replies jsonb default '[]'::jsonb;
alter table public.gadms_tickets add column if not exists created_at timestamptz default now();
alter table public.gadms_tickets add column if not exists updated_at timestamptz default now();

-- Player reviews (public only after the studio approves)
create table if not exists public.gadms_reviews (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null,
  game_id uuid,
  player_name text,
  stars integer default 5,
  text text,
  approved boolean default false,
  created_at timestamptz not null default now()
);
alter table public.gadms_reviews add column if not exists business_id uuid;
alter table public.gadms_reviews add column if not exists game_id uuid;
alter table public.gadms_reviews add column if not exists player_name text;
alter table public.gadms_reviews add column if not exists stars integer default 5;
alter table public.gadms_reviews add column if not exists text text;
alter table public.gadms_reviews add column if not exists approved boolean default false;
alter table public.gadms_reviews add column if not exists created_at timestamptz default now();

-- A/B tests (icon, difficulty, prices, offers)
create table if not exists public.gadms_ab_tests (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null,
  game_id uuid,
  name text,
  status text default 'running',
  result text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.gadms_ab_tests add column if not exists business_id uuid;
alter table public.gadms_ab_tests add column if not exists game_id uuid;
alter table public.gadms_ab_tests add column if not exists name text;
alter table public.gadms_ab_tests add column if not exists status text default 'running';
alter table public.gadms_ab_tests add column if not exists result text;
alter table public.gadms_ab_tests add column if not exists created_at timestamptz default now();
alter table public.gadms_ab_tests add column if not exists updated_at timestamptz default now();

-- AI assets (art / sound briefs generated from a description)
create table if not exists public.gadms_assets (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null,
  game_id uuid,
  name text,
  kind text,
  description text,
  license text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.gadms_assets add column if not exists business_id uuid;
alter table public.gadms_assets add column if not exists game_id uuid;
alter table public.gadms_assets add column if not exists name text;
alter table public.gadms_assets add column if not exists kind text;
alter table public.gadms_assets add column if not exists description text;
alter table public.gadms_assets add column if not exists license text;
alter table public.gadms_assets add column if not exists created_at timestamptz default now();
alter table public.gadms_assets add column if not exists updated_at timestamptz default now();


-- ============================================================
-- 2b) v3 TABLES — create if not exists, then add any missing column
-- ============================================================

-- v3: Levels / scenes (Level Builder output)
create table if not exists public.gadms_scenes (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null,
  game_id uuid,
  name text,
  level_no integer default 1,
  tiles jsonb default '[]'::jsonb,
  difficulty text,
  status text default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.gadms_scenes add column if not exists business_id uuid not null;
alter table public.gadms_scenes add column if not exists game_id uuid;
alter table public.gadms_scenes add column if not exists name text;
alter table public.gadms_scenes add column if not exists level_no integer;
alter table public.gadms_scenes add column if not exists tiles jsonb;
alter table public.gadms_scenes add column if not exists difficulty text;
alter table public.gadms_scenes add column if not exists status text;
alter table public.gadms_scenes add column if not exists created_at timestamptz default now();
alter table public.gadms_scenes add column if not exists updated_at timestamptz default now();
-- v3: Characters (hero / enemy / helper / boss)
create table if not exists public.gadms_characters (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null,
  game_id uuid,
  name text,
  role text,
  power integer default 50,
  asset_id uuid,
  status text default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.gadms_characters add column if not exists business_id uuid not null;
alter table public.gadms_characters add column if not exists game_id uuid;
alter table public.gadms_characters add column if not exists name text;
alter table public.gadms_characters add column if not exists role text;
alter table public.gadms_characters add column if not exists power integer;
alter table public.gadms_characters add column if not exists asset_id uuid;
alter table public.gadms_characters add column if not exists status text;
alter table public.gadms_characters add column if not exists created_at timestamptz default now();
alter table public.gadms_characters add column if not exists updated_at timestamptz default now();
-- v3: Story dialogue lines (localised per language)
create table if not exists public.gadms_dialogue (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null,
  game_id uuid,
  speaker text,
  line text,
  language text default 'en',
  sort_order integer default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.gadms_dialogue add column if not exists business_id uuid not null;
alter table public.gadms_dialogue add column if not exists game_id uuid;
alter table public.gadms_dialogue add column if not exists speaker text;
alter table public.gadms_dialogue add column if not exists line text;
alter table public.gadms_dialogue add column if not exists language text;
alter table public.gadms_dialogue add column if not exists sort_order integer;
alter table public.gadms_dialogue add column if not exists created_at timestamptz default now();
alter table public.gadms_dialogue add column if not exists updated_at timestamptz default now();
-- v3: Visual logic blocks (when / then rules, no code)
create table if not exists public.gadms_logic_blocks (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null,
  game_id uuid,
  when_event text,
  then_action text,
  params jsonb default '{}'::jsonb,
  enabled boolean default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.gadms_logic_blocks add column if not exists business_id uuid not null;
alter table public.gadms_logic_blocks add column if not exists game_id uuid;
alter table public.gadms_logic_blocks add column if not exists when_event text;
alter table public.gadms_logic_blocks add column if not exists then_action text;
alter table public.gadms_logic_blocks add column if not exists params jsonb;
alter table public.gadms_logic_blocks add column if not exists enabled boolean;
alter table public.gadms_logic_blocks add column if not exists created_at timestamptz default now();
alter table public.gadms_logic_blocks add column if not exists updated_at timestamptz default now();
-- v3: Project version history / rollback snapshots
create table if not exists public.gadms_versions (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null,
  game_id uuid,
  version text,
  notes text,
  snapshot jsonb default '{}'::jsonb,
  status text default 'saved',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.gadms_versions add column if not exists business_id uuid not null;
alter table public.gadms_versions add column if not exists game_id uuid;
alter table public.gadms_versions add column if not exists version text;
alter table public.gadms_versions add column if not exists notes text;
alter table public.gadms_versions add column if not exists snapshot jsonb;
alter table public.gadms_versions add column if not exists status text;
alter table public.gadms_versions add column if not exists created_at timestamptz default now();
alter table public.gadms_versions add column if not exists updated_at timestamptz default now();
-- v3: Store listings (web / Google Play / App Store / Steam / Roblox)
create table if not exists public.gadms_store_listings (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null,
  game_id uuid,
  store text,
  status text default 'not_connected',
  listing_url text,
  age_rating text,
  checklist jsonb default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.gadms_store_listings add column if not exists business_id uuid not null;
alter table public.gadms_store_listings add column if not exists game_id uuid;
alter table public.gadms_store_listings add column if not exists store text;
alter table public.gadms_store_listings add column if not exists status text;
alter table public.gadms_store_listings add column if not exists listing_url text;
alter table public.gadms_store_listings add column if not exists age_rating text;
alter table public.gadms_store_listings add column if not exists checklist jsonb;
alter table public.gadms_store_listings add column if not exists created_at timestamptz default now();
alter table public.gadms_store_listings add column if not exists updated_at timestamptz default now();
-- v3: AI jobs (designer / builder / art / balance / QA - server-charged)
create table if not exists public.gadms_ai_jobs (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null,
  game_id uuid,
  job_type text,
  status text default 'not_connected',
  credits numeric default 0,
  result jsonb default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.gadms_ai_jobs add column if not exists business_id uuid not null;
alter table public.gadms_ai_jobs add column if not exists game_id uuid;
alter table public.gadms_ai_jobs add column if not exists job_type text;
alter table public.gadms_ai_jobs add column if not exists status text;
alter table public.gadms_ai_jobs add column if not exists credits numeric;
alter table public.gadms_ai_jobs add column if not exists result jsonb;
alter table public.gadms_ai_jobs add column if not exists created_at timestamptz default now();
alter table public.gadms_ai_jobs add column if not exists updated_at timestamptz default now();
-- v3: Shared genre template catalog (public-read; owner/service-role writes only)
create table if not exists public.gadms_template_catalog (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  genre text,
  icon text,
  description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.gadms_template_catalog add column if not exists slug text;
alter table public.gadms_template_catalog add column if not exists name text;
alter table public.gadms_template_catalog add column if not exists genre text;
alter table public.gadms_template_catalog add column if not exists icon text;
alter table public.gadms_template_catalog add column if not exists description text;
alter table public.gadms_template_catalog add column if not exists created_at timestamptz default now();
alter table public.gadms_template_catalog add column if not exists updated_at timestamptz default now();

insert into public.gadms_template_catalog (slug, name, genre, icon, description) values
  ('puzzle-starter','Puzzle Starter','Puzzle','🧩','Match and clear levels with coins and lives.'),
  ('runner-starter','Runner Starter','Runner','🏃','Endless runner with obstacles and rewards.'),
  ('quiz-starter','Quiz Starter','Quiz','❓','Questions, timer and leaderboard.'),
  ('platformer-starter','Platformer Starter','Platformer','🍄','Jump, collect coins, reach the door.'),
  ('racing-starter','Racing Starter','Racing','🏎️','Casual laps with upgrades.'),
  ('tycoon-starter','Tycoon Starter','Tycoon','🏙️','Idle income, upgrades and offers.'),
  ('board-starter','Board Starter','Board','🎲','Turn-based board with dice and cards.'),
  ('casual3d-starter','3D Casual Starter','3D Casual','🧊','Light 3D levels for mobile and web.')
on conflict (slug) do nothing;

-- ============================================================
-- 3) INDEXES (if not exists — safe to re-run)
-- ============================================================
create index if not exists gadms_games_business_idx on public.gadms_games (business_id);
create index if not exists gadms_gdd_game_idx on public.gadms_gdd (game_id);
create index if not exists gadms_gdd_business_idx on public.gadms_gdd (business_id);
create index if not exists gadms_builds_game_idx on public.gadms_builds (game_id);
create index if not exists gadms_playtests_game_idx on public.gadms_playtests (game_id);
create index if not exists gadms_bugs_game_idx on public.gadms_bugs (game_id);
create index if not exists gadms_publishes_game_idx on public.gadms_publishes (game_id);
create index if not exists gadms_players_game_idx on public.gadms_players (game_id);
create index if not exists gadms_players_business_idx on public.gadms_players (business_id);
create index if not exists gadms_leaderboard_game_idx on public.gadms_leaderboard (game_id);
create index if not exists gadms_leaderboard_score_idx on public.gadms_leaderboard (game_id, score desc);
create index if not exists gadms_economy_game_idx on public.gadms_economy (game_id);
create index if not exists gadms_iap_items_game_idx on public.gadms_iap_items (game_id);
create index if not exists gadms_revenue_game_idx on public.gadms_revenue (game_id);
create index if not exists gadms_revenue_business_idx on public.gadms_revenue (business_id);
create index if not exists gadms_events_game_idx on public.gadms_events (game_id);
create index if not exists gadms_offers_game_idx on public.gadms_offers (game_id);
create index if not exists gadms_analytics_game_idx on public.gadms_analytics_events (game_id, event_type);
create index if not exists gadms_analytics_business_idx on public.gadms_analytics_events (business_id);
create index if not exists gadms_tickets_game_idx on public.gadms_tickets (game_id);
create index if not exists gadms_reviews_game_idx on public.gadms_reviews (game_id, approved);
create index if not exists gadms_ab_tests_game_idx on public.gadms_ab_tests (game_id);
create index if not exists gadms_assets_game_idx on public.gadms_assets (game_id);
create index if not exists gadms_scenes_game_idx on public.gadms_scenes (game_id);
create index if not exists gadms_scenes_business_idx on public.gadms_scenes (business_id);
create index if not exists gadms_characters_game_idx on public.gadms_characters (game_id);
create index if not exists gadms_characters_business_idx on public.gadms_characters (business_id);
create index if not exists gadms_dialogue_game_idx on public.gadms_dialogue (game_id);
create index if not exists gadms_dialogue_business_idx on public.gadms_dialogue (business_id);
create index if not exists gadms_logic_blocks_game_idx on public.gadms_logic_blocks (game_id);
create index if not exists gadms_logic_blocks_business_idx on public.gadms_logic_blocks (business_id);
create index if not exists gadms_versions_game_idx on public.gadms_versions (game_id);
create index if not exists gadms_versions_business_idx on public.gadms_versions (business_id);
create index if not exists gadms_store_listings_game_idx on public.gadms_store_listings (game_id);
create index if not exists gadms_store_listings_business_idx on public.gadms_store_listings (business_id);
create index if not exists gadms_ai_jobs_game_idx on public.gadms_ai_jobs (game_id);
create index if not exists gadms_ai_jobs_business_idx on public.gadms_ai_jobs (business_id);

-- ============================================================
-- 4) ROW LEVEL SECURITY
-- Every GADMS table: only the owning studio (owner + team) may
-- read / write its own rows. Public rules are narrow on purpose.
-- ============================================================
alter table public.gadms_games enable row level security;
alter table public.gadms_gdd enable row level security;
alter table public.gadms_builds enable row level security;
alter table public.gadms_playtests enable row level security;
alter table public.gadms_bugs enable row level security;
alter table public.gadms_publishes enable row level security;
alter table public.gadms_players enable row level security;
alter table public.gadms_leaderboard enable row level security;
alter table public.gadms_economy enable row level security;
alter table public.gadms_iap_items enable row level security;
alter table public.gadms_revenue enable row level security;
alter table public.gadms_events enable row level security;
alter table public.gadms_offers enable row level security;
alter table public.gadms_analytics_events enable row level security;
alter table public.gadms_tickets enable row level security;
alter table public.gadms_reviews enable row level security;
alter table public.gadms_ab_tests enable row level security;
alter table public.gadms_assets enable row level security;
alter table public.gadms_scenes enable row level security;
alter table public.gadms_characters enable row level security;
alter table public.gadms_dialogue enable row level security;
alter table public.gadms_logic_blocks enable row level security;
alter table public.gadms_versions enable row level security;
alter table public.gadms_store_listings enable row level security;
alter table public.gadms_ai_jobs enable row level security;
alter table public.gadms_template_catalog enable row level security;

-- Owner / team access: one policy per table (all actions).
drop policy if exists "own gadms_games" on public.gadms_games;
create policy "own gadms_games" on public.gadms_games for all
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));
drop policy if exists "own gadms_gdd" on public.gadms_gdd;
create policy "own gadms_gdd" on public.gadms_gdd for all
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));
drop policy if exists "own gadms_builds" on public.gadms_builds;
create policy "own gadms_builds" on public.gadms_builds for all
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));
drop policy if exists "own gadms_playtests" on public.gadms_playtests;
create policy "own gadms_playtests" on public.gadms_playtests for all
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));
drop policy if exists "own gadms_bugs" on public.gadms_bugs;
create policy "own gadms_bugs" on public.gadms_bugs for all
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));
drop policy if exists "own gadms_publishes" on public.gadms_publishes;
create policy "own gadms_publishes" on public.gadms_publishes for all
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));
drop policy if exists "own gadms_players" on public.gadms_players;
create policy "own gadms_players" on public.gadms_players for all
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));
drop policy if exists "own gadms_leaderboard" on public.gadms_leaderboard;
create policy "own gadms_leaderboard" on public.gadms_leaderboard for all
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));
drop policy if exists "own gadms_economy" on public.gadms_economy;
create policy "own gadms_economy" on public.gadms_economy for all
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));
drop policy if exists "own gadms_iap_items" on public.gadms_iap_items;
create policy "own gadms_iap_items" on public.gadms_iap_items for all
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));
drop policy if exists "own gadms_revenue" on public.gadms_revenue;
create policy "own gadms_revenue" on public.gadms_revenue for all
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));
drop policy if exists "own gadms_events" on public.gadms_events;
create policy "own gadms_events" on public.gadms_events for all
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));
drop policy if exists "own gadms_offers" on public.gadms_offers;
create policy "own gadms_offers" on public.gadms_offers for all
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));
drop policy if exists "own gadms_analytics_events" on public.gadms_analytics_events;
create policy "own gadms_analytics_events" on public.gadms_analytics_events for all
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));
drop policy if exists "own gadms_tickets" on public.gadms_tickets;
create policy "own gadms_tickets" on public.gadms_tickets for all
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));
drop policy if exists "own gadms_reviews" on public.gadms_reviews;
create policy "own gadms_reviews" on public.gadms_reviews for all
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));
drop policy if exists "own gadms_ab_tests" on public.gadms_ab_tests;
create policy "own gadms_ab_tests" on public.gadms_ab_tests for all
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));
drop policy if exists "own gadms_assets" on public.gadms_assets;
create policy "own gadms_assets" on public.gadms_assets for all
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));

drop policy if exists "own gadms_scenes" on public.gadms_scenes;
create policy "own gadms_scenes" on public.gadms_scenes for all
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));
drop policy if exists "own gadms_characters" on public.gadms_characters;
create policy "own gadms_characters" on public.gadms_characters for all
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));
drop policy if exists "own gadms_dialogue" on public.gadms_dialogue;
create policy "own gadms_dialogue" on public.gadms_dialogue for all
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));
drop policy if exists "own gadms_logic_blocks" on public.gadms_logic_blocks;
create policy "own gadms_logic_blocks" on public.gadms_logic_blocks for all
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));
drop policy if exists "own gadms_versions" on public.gadms_versions;
create policy "own gadms_versions" on public.gadms_versions for all
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));
drop policy if exists "own gadms_store_listings" on public.gadms_store_listings;
create policy "own gadms_store_listings" on public.gadms_store_listings for all
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));
drop policy if exists "own gadms_ai_jobs" on public.gadms_ai_jobs;
create policy "own gadms_ai_jobs" on public.gadms_ai_jobs for all
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));
drop policy if exists "public reads template catalog" on public.gadms_template_catalog;
create policy "public reads template catalog" on public.gadms_template_catalog for select
  using (true);

-- Public surface (no login needed — playtest links, public reviews, play events).
-- Published games are publicly readable (drafts stay private).
drop policy if exists "public reads published games" on public.gadms_games;
create policy "public reads published games" on public.gadms_games for select
  using (status = 'published');
-- Approved reviews are publicly readable.
drop policy if exists "public reads approved reviews" on public.gadms_reviews;
create policy "public reads approved reviews" on public.gadms_reviews for select
  using (approved = true);
-- Anyone may submit a review, but it is always created unapproved.
drop policy if exists "public submits reviews" on public.gadms_reviews;
create policy "public submits reviews" on public.gadms_reviews for insert
  with check (approved = false);
-- Play events + leaderboard scores may be recorded for published games only.
drop policy if exists "public records plays" on public.gadms_analytics_events;
create policy "public records plays" on public.gadms_analytics_events for insert
  with check (exists (select 1 from public.gadms_games g where g.id = game_id and g.status = 'published'));
drop policy if exists "public records scores" on public.gadms_leaderboard;
create policy "public records scores" on public.gadms_leaderboard for insert
  with check (exists (select 1 from public.gadms_games g where g.id = game_id and g.status = 'published'));


-- ============================================================
-- v4 ADDITIONS — playable templates, apps, push, live-ops
-- KEEPS all 26 earlier tables. ADDS 9 = 35 tables total.
-- Honest status: push sending, store publishing, cloud builds,
-- ad networks and live payments stay 'not_connected' /
-- 'queued' until the connection phase really connects them.
-- The browser never deducts credits or approves its own spend:
-- wallet/credit charging is server-enforced before real money.
-- Owner Panel is separate software; no owner controls live in
-- this public schema surface beyond owner-set price settings.
-- ============================================================
alter table public.gadms_games add column if not exists kind text default 'Game';
alter table public.gadms_template_catalog add column if not exists kind text default 'Game';
alter table public.gadms_template_catalog add column if not exists price_badge text default 'Free';
alter table public.gadms_template_catalog add column if not exists playable boolean default false;

insert into public.gadms_template_catalog (slug, name, genre, icon, description, kind, price_badge, playable) values
  ('runner-playable','Runner','Runner','🏃','Playable in browser: jump, dodge, collect coins.','Game','Free',true),
  ('platformer-playable','Platformer','Platformer','🍄','Playable in browser: move, jump, collect coins, reach the door.','Game','Free',true),
  ('puzzle-playable','Puzzle','Puzzle','🧩','Playable in browser: match-3 fruit puzzle.','Game','Free',true),
  ('racing-playable','Racing','Racing','🏎️','Playable in browser: lane racing, dodge traffic.','Game','Credits',true),
  ('shooter-playable','Shooter','Shooter','🚀','Playable in browser: move and shoot invaders.','Game','Premium',true),
  ('business-app','Business App','Business App','🏢','Business app template: home, shop, booking, cart, profile.','App','Free',true),
  ('ecommerce-app','E-commerce App','E-commerce App','🛒','E-commerce app template with cart and checkout flow.','App','Premium',true),
  ('booking-app','Booking App','Booking App','📅','Booking app template with time slots.','App','Credits',true),
  ('restaurant-app','Restaurant App','Restaurant App','🍽️','Restaurant app: menu, cart, booking.','App','Credits',true),
  ('education-app','Education App','Education App','🎓','Education app template.','App','Free',true),
  ('fitness-app','Fitness App','Fitness App','💪','Fitness app template.','App','Premium',true)
on conflict (slug) do update set kind = excluded.kind,
  price_badge = excluded.price_badge, playable = excluded.playable;

create table if not exists public.gadms_apps (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null, game_id uuid, name text not null,
  template text, platform text, status text default 'draft',
  price_badge text default 'Free', config jsonb default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now());
create table if not exists public.gadms_app_screens (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null, app_id uuid, screen text, sort_order int default 0,
  config jsonb default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now());
create table if not exists public.gadms_push_campaigns (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null, app_id uuid, title text, body text,
  audience text, status text default 'not_connected',
  estimated_credits numeric default 0, approved boolean default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now());
create table if not exists public.gadms_app_events (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null, app_id uuid, event_type text,
  payload jsonb default '{}'::jsonb,
  created_at timestamptz not null default now());
create table if not exists public.gadms_play_sessions (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null, game_id uuid, genre text,
  score int default 0, device text,
  created_at timestamptz not null default now());
create table if not exists public.gadms_levels (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null, game_id uuid, name text,
  cells jsonb default '[]'::jsonb, rules jsonb default '[]'::jsonb,
  version int default 1,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now());
create table if not exists public.gadms_publish_checklists (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null, game_id uuid, store text,
  items jsonb default '{}'::jsonb, status text default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now());
create table if not exists public.gadms_monetisation_plans (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null, game_id uuid,
  assumptions jsonb default '{}'::jsonb, estimate jsonb default '{}'::jsonb,
  status text default 'estimate_only',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now());
create table if not exists public.gadms_template_uses (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null, template_slug text, price_badge text,
  estimated_credits numeric default 0, approved boolean default false,
  status text default 'approved_local',
  created_at timestamptz not null default now());

create index if not exists gadms_apps_business_idx on public.gadms_apps (business_id);
create index if not exists gadms_app_screens_app_idx on public.gadms_app_screens (app_id);
create index if not exists gadms_push_business_idx on public.gadms_push_campaigns (business_id);
create index if not exists gadms_app_events_app_idx on public.gadms_app_events (app_id, event_type);
create index if not exists gadms_play_sessions_business_idx on public.gadms_play_sessions (business_id);
create index if not exists gadms_levels_game_idx on public.gadms_levels (game_id);
create index if not exists gadms_publish_checklists_game_idx on public.gadms_publish_checklists (game_id);
create index if not exists gadms_monetisation_plans_game_idx on public.gadms_monetisation_plans (game_id);
create index if not exists gadms_template_uses_business_idx on public.gadms_template_uses (business_id);

alter table public.gadms_apps enable row level security;
drop policy if exists "own gadms_apps" on public.gadms_apps;
create policy "own gadms_apps" on public.gadms_apps for all
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));
alter table public.gadms_app_screens enable row level security;
drop policy if exists "own gadms_app_screens" on public.gadms_app_screens;
create policy "own gadms_app_screens" on public.gadms_app_screens for all
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));
alter table public.gadms_push_campaigns enable row level security;
drop policy if exists "own gadms_push_campaigns" on public.gadms_push_campaigns;
create policy "own gadms_push_campaigns" on public.gadms_push_campaigns for all
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));
alter table public.gadms_app_events enable row level security;
drop policy if exists "own gadms_app_events" on public.gadms_app_events;
create policy "own gadms_app_events" on public.gadms_app_events for all
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));
alter table public.gadms_play_sessions enable row level security;
drop policy if exists "own gadms_play_sessions" on public.gadms_play_sessions;
create policy "own gadms_play_sessions" on public.gadms_play_sessions for all
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));
alter table public.gadms_levels enable row level security;
drop policy if exists "own gadms_levels" on public.gadms_levels;
create policy "own gadms_levels" on public.gadms_levels for all
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));
alter table public.gadms_publish_checklists enable row level security;
drop policy if exists "own gadms_publish_checklists" on public.gadms_publish_checklists;
create policy "own gadms_publish_checklists" on public.gadms_publish_checklists for all
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));
alter table public.gadms_monetisation_plans enable row level security;
drop policy if exists "own gadms_monetisation_plans" on public.gadms_monetisation_plans;
create policy "own gadms_monetisation_plans" on public.gadms_monetisation_plans for all
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));
alter table public.gadms_template_uses enable row level security;
drop policy if exists "own gadms_template_uses" on public.gadms_template_uses;
create policy "own gadms_template_uses" on public.gadms_template_uses for all
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));

-- ============================================================
-- 5) GRANTS
-- ============================================================
grant select, insert, update, delete on all tables in schema public to authenticated;
grant select on public.gadms_games to anon;
grant select, insert on public.gadms_reviews to anon;
grant insert on public.gadms_analytics_events to anon;
grant insert on public.gadms_leaderboard to anon;
grant select on public.gadms_template_catalog to anon;

-- ============================================================
-- Done. Verify with:
--   select tablename from pg_tables where schemaname='public' and tablename like 'gadms\_%';
-- Expected: 35 tables (26 earlier + 9 v4). Then reload the GADMS app — the
-- "Game tables are not set up yet" message should be gone.
-- ============================================================


-- ============================================================
-- v5 HARDENING (micro-check fixes, safe to re-run)
-- 1) Public review submit: only for a PUBLISHED game (was: any
--    game/business id, unapproved) — stops review spam rows
--    against draft games. Still always created unapproved.
-- 2) Stars must be 1-5; leaderboard score must be sane
--    (0 to 1,000,000) so a fake huge score cannot be inserted.
-- ============================================================
drop policy if exists "public submits reviews" on public.gadms_reviews;
create policy "public submits reviews" on public.gadms_reviews for insert
  with check (
    approved = false
    and exists (
      select 1 from public.gadms_games g
      where g.id = game_id and g.status = 'published'
    )
  );

do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'gadms_reviews_stars_chk') then
    alter table public.gadms_reviews
      add constraint gadms_reviews_stars_chk check (stars between 1 and 5);
  end if;
  if not exists (select 1 from pg_constraint where conname = 'gadms_leaderboard_score_chk') then
    alter table public.gadms_leaderboard
      add constraint gadms_leaderboard_score_chk check (score >= 0 and score <= 1000000);
  end if;
end $$;

-- ============================================================
-- v8: Character design + Graphics + Team collaboration
-- Character design JSON (skin/hair/kit/build/stats), overall,
-- team task board, comments/activity, version snapshots.
-- Safe to re-run. RLS: own business only, anon revoked.
-- ============================================================
alter table public.gadms_characters add column if not exists design jsonb;
alter table public.gadms_characters add column if not exists overall integer;
alter table public.gadms_characters add column if not exists stats jsonb;

create table if not exists public.gadms_team_tasks (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null,
  game_id uuid,
  title text not null,
  assignee text,
  status text not null default 'todo' check (status in ('todo','in_progress','review','done')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.gadms_team_comments (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null,
  game_id uuid,
  author text,
  body text not null,
  created_at timestamptz not null default now()
);
create table if not exists public.gadms_versions (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null,
  game_id uuid,
  name text,
  snapshot jsonb,
  created_at timestamptz not null default now()
);
alter table public.gadms_team_tasks enable row level security;
alter table public.gadms_team_comments enable row level security;
alter table public.gadms_versions enable row level security;
drop policy if exists "own gadms_team_tasks" on public.gadms_team_tasks;
create policy "own gadms_team_tasks" on public.gadms_team_tasks for all
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));
drop policy if exists "own gadms_team_comments" on public.gadms_team_comments;
create policy "own gadms_team_comments" on public.gadms_team_comments for all
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));
drop policy if exists "own gadms_versions" on public.gadms_versions;
create policy "own gadms_versions" on public.gadms_versions for all
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));
revoke all on public.gadms_team_tasks from anon;
revoke all on public.gadms_team_comments from anon;
revoke all on public.gadms_versions from anon;
