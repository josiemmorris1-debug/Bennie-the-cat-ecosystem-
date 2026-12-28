-- BENNIE-002: Parent Newsletter Club + Bookshop Commerce Columns
-- Safe to re-run (idempotent).

alter table public.bennie_books
  add column if not exists amazon_kdp_url text,
  add column if not exists stripe_checkout_url text;

create table if not exists public.bennie_newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  family_name text,
  source text not null default 'bookshop-free-printable-club',
  status text not null default 'pending_confirmation'
    check (status in ('pending_confirmation', 'confirmed', 'unsubscribed')),
  created_at timestamptz not null default now()
);

alter table public.bennie_newsletter_subscribers
  add column if not exists status text not null default 'pending_confirmation';

alter table public.bennie_newsletter_subscribers enable row level security;

grant usage on schema public to anon, authenticated;
grant insert on public.bennie_newsletter_subscribers to anon, authenticated;
grant select, delete on public.bennie_newsletter_subscribers to authenticated;

drop policy if exists "Public can join Bennie newsletter" on public.bennie_newsletter_subscribers;
create policy "Public can join Bennie newsletter"
  on public.bennie_newsletter_subscribers for insert
  to anon, authenticated
  with check (
    email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
    and status = 'pending_confirmation'
  );

drop policy if exists "Owner can read Bennie newsletter subscribers" on public.bennie_newsletter_subscribers;
create policy "Owner can read Bennie newsletter subscribers"
  on public.bennie_newsletter_subscribers for select
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'bennie_owner');

drop policy if exists "Owner can delete Bennie newsletter subscribers" on public.bennie_newsletter_subscribers;
create policy "Owner can delete Bennie newsletter subscribers"
  on public.bennie_newsletter_subscribers for delete
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'bennie_owner');
