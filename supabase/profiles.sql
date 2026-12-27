create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null check (
    char_length(btrim(display_name)) between 2 and 40
    and display_name !~ '[<>]'
  ),
  avatar_id text not null check (avatar_id ~ '^cube-(0[1-9]|1[0-9]|2[0-4])$'),
  goal text not null check (
    goal in ('Student', 'Fresher', 'Career switcher', 'Working professional', 'Other')
  ),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
grant select, insert, update on public.profiles to authenticated;

drop policy if exists "Profiles select own" on public.profiles;
create policy "Profiles select own"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "Profiles insert own" on public.profiles;
create policy "Profiles insert own"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "Profiles update own" on public.profiles;
create policy "Profiles update own"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);