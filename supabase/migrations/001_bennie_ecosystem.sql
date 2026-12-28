-- BENNIE-001: Bennie the Cat Ecosystem — Master Canon & Studio Schema
-- Namespaced with `bennie_` in `public` for instant Supabase PostgREST compatibility.

create table if not exists public.bennie_canon_characters (
  id text primary key,
  name text not null,
  role text not null,
  species text not null,
  character_group text not null check (character_group in ('family', 'village-guide', 'friend')),
  relationship text,
  home_location_id text,
  work_location_id text,
  appearance text,
  personality text not null,
  emotional_role text,
  reading_trait text not null,
  signature_item text not null,
  color text not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.bennie_canon_locations (
  id text primary key,
  name text not null,
  block text not null check (block in ('core', 'expansion-ii', 'estates', 'transit')),
  category text not null,
  district_id text not null,
  district_label text not null,
  location_type text not null,
  summary text not null,
  emotional_purpose text not null,
  coords_x integer not null,
  coords_y integer not null,
  estate_json jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.bennie_canon_emotions (
  id text primary key,
  emotion_number integer not null unique,
  emotion text not null,
  category text not null,
  blue_bow_expression text not null,
  accent_color text not null,
  affirmation text not null,
  coping_strategy text not null,
  paws_page_activity text not null,
  status text not null check (status in ('identified-in-plans', 'proposed-expansion')),
  updated_at timestamptz not null default now()
);

create table if not exists public.bennie_books (
  book_number integer primary key check (book_number between 1 and 250),
  code text not null unique,
  volume_number integer not null check (volume_number between 1 and 10),
  title text not null,
  theme text not null,
  status text not null check (status in ('approved', 'in-production', 'proposed', 'needs-revision')),
  revision_note text,
  updated_at timestamptz not null default now()
);

create table if not exists public.bennie_owner_approvals (
  id text primary key,
  title text not null,
  category text not null,
  tier text not null check (tier in ('GREEN', 'YELLOW', 'RED')),
  status text not null check (status in ('pending-owner', 'approved', 'changes-requested')),
  selected_option text,
  description text not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.bennie_orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  product_edition text not null,
  volume_number integer,
  selling_price numeric(10, 2) not null,
  direct_expenses numeric(10, 2) not null,
  contribution numeric(10, 2) not null,
  channel text not null default 'direct-store',
  status text not null default 'simulated',
  created_at timestamptz not null default now()
);

-- Enable Row Level Security on all Bennie tables
alter table public.bennie_canon_characters enable row level security;
alter table public.bennie_canon_locations enable row level security;
alter table public.bennie_canon_emotions enable row level security;
alter table public.bennie_books enable row level security;
alter table public.bennie_owner_approvals enable row level security;
alter table public.bennie_orders enable row level security;

-- Explicit table grants for PostgREST / Supabase API roles
grant usage on schema public to anon, authenticated;
grant select on public.bennie_canon_characters, public.bennie_canon_locations, public.bennie_canon_emotions, public.bennie_books to anon, authenticated;
grant select, insert, update, delete on public.bennie_books, public.bennie_owner_approvals, public.bennie_orders to authenticated;

-- Public read-only access for canon & book catalog
drop policy if exists "Public can read Bennie characters" on public.bennie_canon_characters;
create policy "Public can read Bennie characters"
  on public.bennie_canon_characters for select
  to anon, authenticated
  using (true);

drop policy if exists "Public can read Bennie locations" on public.bennie_canon_locations;
create policy "Public can read Bennie locations"
  on public.bennie_canon_locations for select
  to anon, authenticated
  using (true);

drop policy if exists "Public can read Bennie emotions" on public.bennie_canon_emotions;
create policy "Public can read Bennie emotions"
  on public.bennie_canon_emotions for select
  to anon, authenticated
  using (true);

drop policy if exists "Public can read Bennie books" on public.bennie_books;
create policy "Public can read Bennie books"
  on public.bennie_books for select
  to anon, authenticated
  using (true);

-- Owner-only access for Master Studio management (requires app_metadata.role = 'bennie_owner')
drop policy if exists "Authenticated owner manages Bennie books" on public.bennie_books;
create policy "Authenticated owner manages Bennie books"
  on public.bennie_books for all
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'bennie_owner')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'bennie_owner');

drop policy if exists "Authenticated owner manages Bennie approvals" on public.bennie_owner_approvals;
create policy "Authenticated owner manages Bennie approvals"
  on public.bennie_owner_approvals for all
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'bennie_owner')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'bennie_owner');

drop policy if exists "Authenticated owner manages Bennie orders" on public.bennie_orders;
create policy "Authenticated owner manages Bennie orders"
  on public.bennie_orders for all
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'bennie_owner')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'bennie_owner');
