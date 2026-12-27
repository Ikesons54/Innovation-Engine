-- FWXplus Innovation Engine — Supabase schema (ready to run, NOT yet connected)
-- v1 of the product is local-first. Run this in a Supabase project SQL editor when
-- accounts/sync are approved, then set VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY.
-- Row Level Security is ON for every table: users can only touch their own rows.

create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  market text check (market in ('Ghana', 'UAE', 'Both')),
  plan text not null default 'free' check (plan in ('free', 'pro', 'team')),
  created_at timestamptz not null default now()
);

create table if not exists public.evaluations (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users (id) on delete cascade,
  idea_name text not null default '',
  market text not null default 'Ghana' check (market in ('Ghana', 'UAE', 'Both')),
  input jsonb not null,               -- AuditInput from src/types.ts
  sprint_tasks jsonb not null default '[]'::jsonb,
  tracker jsonb not null default '{}'::jsonb,  -- counts only; never customer PII
  is_sample boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists evaluations_owner_idx on public.evaluations (owner_id, updated_at desc);

alter table public.profiles enable row level security;
alter table public.evaluations enable row level security;

create policy "profiles: own row" on public.profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);

create policy "evaluations: own rows" on public.evaluations
  for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);

-- Keep updated_at honest.
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists evaluations_touch on public.evaluations;
create trigger evaluations_touch
  before update on public.evaluations
  for each row execute function public.touch_updated_at();
