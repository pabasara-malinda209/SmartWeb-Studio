-- SmartWeb Studio: user profiles and row-level security
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique,
  full_name text not null default '',
  avatar_url text,
  created_at timestamptz not null default now(),
  constraint profiles_username_format check (username ~ '^[a-z0-9][a-z0-9_-]{2,29}$')
);

alter table public.profiles enable row level security;

-- Safe to re-run: remove policies created by an earlier attempt before recreating them.
drop policy if exists "Profiles are publicly readable" on public.profiles;
drop policy if exists "Users can insert their own profile" on public.profiles;
drop policy if exists "Users can update their own profile" on public.profiles;

create policy "Profiles are publicly readable"
  on public.profiles for select
  using (true);

create policy "Users can insert their own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  requested_username text;
  safe_username text;
begin
  requested_username := coalesce(new.raw_user_meta_data ->> 'username', split_part(new.email, '@', 1));
  safe_username := lower(regexp_replace(requested_username, '[^a-zA-Z0-9_-]', '', 'g'));
  safe_username := trim(both '_-' from safe_username);

  if length(safe_username) < 3 then
    safe_username := 'user_' || substr(new.id::text, 1, 8);
  end if;

  insert into public.profiles (id, username, full_name)
  values (
    new.id,
    substr(safe_username, 1, 23) || '_' || substr(new.id::text, 1, 5),
    coalesce(new.raw_user_meta_data ->> 'full_name', '')
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

grant select, insert, update on public.profiles to authenticated;
grant select on public.profiles to anon;
