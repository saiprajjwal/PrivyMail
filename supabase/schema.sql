-- PrivyMail Schema — private personal-use, approved users only
-- Run this in: https://supabase.com/dashboard/project/tgrcyjufwwdxixrfmpwc/editor

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ─── Tables ───────────────────────────────────────────────────────────────────

-- Profiles (extends auth.users)
-- is_approved must be set to true manually before a user can access the app
create table public.profiles (
  id          uuid references auth.users(id) on delete cascade primary key,
  email       text not null,
  full_name   text,
  is_approved boolean default false not null,  -- set true manually to grant access
  created_at  timestamptz default now() not null,
  updated_at  timestamptz default now() not null
);

-- Aliases
create table public.aliases (
  id              uuid default uuid_generate_v4() primary key,
  user_id         uuid references public.profiles(id) on delete cascade not null,
  alias           text unique not null,
  label           text,
  is_active       boolean default true not null,
  emails_received integer default 0 not null,
  created_at      timestamptz default now() not null,
  updated_at      timestamptz default now() not null
);

-- Emails
create table public.emails (
  id          uuid default uuid_generate_v4() primary key,
  alias_id    uuid references public.aliases(id) on delete cascade not null,
  user_id     uuid references public.profiles(id) on delete cascade not null,
  from_email  text not null,
  from_name   text,
  subject     text not null,
  body_text   text,
  body_html   text,
  received_at timestamptz default now() not null,
  is_read     boolean default false not null,
  raw_payload jsonb
);

-- ─── Indexes ──────────────────────────────────────────────────────────────────

create index aliases_user_id_idx      on public.aliases(user_id);
create index aliases_alias_idx        on public.aliases(alias);
create index emails_alias_id_idx      on public.emails(alias_id);
create index emails_user_id_idx       on public.emails(user_id);
create index emails_received_at_idx   on public.emails(received_at desc);

-- ─── RLS ──────────────────────────────────────────────────────────────────────

alter table public.profiles enable row level security;
alter table public.aliases   enable row level security;
alter table public.emails    enable row level security;

-- Helper: returns true only when the calling user is approved
create or replace function public.is_approved()
returns boolean as $$
  select coalesce(
    (select is_approved from public.profiles where id = auth.uid()),
    false
  );
$$ language sql security definer stable;

-- Profiles
create policy "Approved users can view their own profile"
  on public.profiles for select
  using (auth.uid() = id and public.is_approved());

create policy "Approved users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id and public.is_approved());

-- Aliases
create policy "Approved users can view their own aliases"
  on public.aliases for select
  using (auth.uid() = user_id and public.is_approved());

create policy "Approved users can create aliases"
  on public.aliases for insert
  with check (auth.uid() = user_id and public.is_approved());

create policy "Approved users can update aliases"
  on public.aliases for update
  using (auth.uid() = user_id and public.is_approved());

create policy "Approved users can delete aliases"
  on public.aliases for delete
  using (auth.uid() = user_id and public.is_approved());

-- Emails
create policy "Approved users can view their own emails"
  on public.emails for select
  using (auth.uid() = user_id and public.is_approved());

-- Webhook inserts go through service role key — no anon policy needed for insert
-- (service role bypasses RLS entirely)

create policy "Approved users can update their own emails"
  on public.emails for update
  using (auth.uid() = user_id and public.is_approved());

create policy "Approved users can delete their own emails"
  on public.emails for delete
  using (auth.uid() = user_id and public.is_approved());

-- ─── Triggers & Functions ─────────────────────────────────────────────────────

-- Auto-create profile row on auth.users insert (is_approved defaults to false)
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data->>'full_name'
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Increment alias email counter when a new email arrives
create or replace function public.increment_alias_email_count()
returns trigger as $$
begin
  update public.aliases
  set emails_received = emails_received + 1,
      updated_at = now()
  where id = new.alias_id;
  return new;
end;
$$ language plpgsql security definer;

create trigger on_email_received
  after insert on public.emails
  for each row execute procedure public.increment_alias_email_count();

-- ─── Approve yourself (run this after signing up) ─────────────────────────────
-- Replace the UUID with your user ID from:
-- https://supabase.com/dashboard/project/tgrcyjufwwdxixrfmpwc/auth/users
--
-- update public.profiles set is_approved = true where id = 'YOUR-USER-UUID';
