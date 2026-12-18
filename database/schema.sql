create table if not exists events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  pillar text not null, -- e.g. 'platform', 'pulse-run'
  starts_at timestamptz not null,
  location text,
  created_at timestamptz default now()
);

create table if not exists podcast_episodes (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  guest_category text not null,
  audio_url text,
  published_at timestamptz,
  created_at timestamptz default now()
);

create table if not exists founders (
  id uuid primary key default gen_random_uuid(),
  business_name text not null,
  founder_name text not null,
  description text,
  logo_url text,
  website_url text,
  created_at timestamptz default now()
);

create table if not exists newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  subscribed_at timestamptz default now()
);

-- ---------------------------------------------------------------------------
-- Admin access
-- ---------------------------------------------------------------------------
-- Who may use /admin. Add someone by inserting their auth user id, e.g.:
--   insert into admins (user_id)
--   select id from auth.users where email = 'you@example.com';
create table if not exists admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz default now()
);

-- True when the signed-in user is in `admins`. SECURITY DEFINER so it can read
-- the admins table without exposing that table to clients.
create or replace function is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from admins where user_id = auth.uid());
$$;

revoke all on function is_admin() from public;
grant execute on function is_admin() to authenticated, anon;

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
-- Without RLS, anyone holding the public anon key could read or change every
-- table directly, regardless of the /admin page gate.
alter table admins enable row level security;            -- no policies: clients can't touch it
alter table events enable row level security;
alter table podcast_episodes enable row level security;
alter table founders enable row level security;
alter table newsletter_subscribers enable row level security;

-- ---------------------------------------------------------------------------
-- Table privileges
-- ---------------------------------------------------------------------------
-- Newer Supabase projects don't expose new tables to the API automatically.
-- These grants let the API reach the tables at all; the RLS policies below
-- still decide which rows each visitor can actually read or change.
-- `admins` is deliberately not granted to anyone.
grant select on events, podcast_episodes, founders to anon, authenticated;
grant insert, update, delete on events, podcast_episodes, founders to authenticated;
grant insert on newsletter_subscribers to anon, authenticated;
grant select, update, delete on newsletter_subscribers to authenticated;

-- Public site content: anyone can read, only admins can write.
drop policy if exists "public read" on events;
create policy "public read" on events for select using (true);
drop policy if exists "admin write" on events;
create policy "admin write" on events for all to authenticated using (is_admin()) with check (is_admin());

drop policy if exists "public read" on podcast_episodes;
create policy "public read" on podcast_episodes for select using (true);
drop policy if exists "admin write" on podcast_episodes;
create policy "admin write" on podcast_episodes for all to authenticated using (is_admin()) with check (is_admin());

drop policy if exists "public read" on founders;
create policy "public read" on founders for select using (true);
drop policy if exists "admin write" on founders;
create policy "admin write" on founders for all to authenticated using (is_admin()) with check (is_admin());

-- Newsletter: anyone can subscribe, only admins can see or manage the list.
drop policy if exists "public subscribe" on newsletter_subscribers;
create policy "public subscribe" on newsletter_subscribers for insert with check (true);
drop policy if exists "admin manage" on newsletter_subscribers;
create policy "admin manage" on newsletter_subscribers for all to authenticated using (is_admin()) with check (is_admin());
