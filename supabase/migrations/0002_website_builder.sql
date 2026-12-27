-- SmartWeb Studio website builder schema
create table if not exists public.websites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 80),
  slug text not null check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  template text not null default 'business' check (template in ('portfolio','business','landing')),
  status text not null default 'draft' check (status in ('draft','published')),
  content jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz,
  unique(user_id, slug)
);
create index if not exists websites_user_id_idx on public.websites(user_id);
create index if not exists websites_public_idx on public.websites(status, slug);
alter table public.websites enable row level security;
drop policy if exists "Owners can read their websites" on public.websites;
create policy "Owners can read their websites" on public.websites
  for select to authenticated using (auth.uid() = user_id);
drop policy if exists "Owners can create websites" on public.websites;
create policy "Owners can create websites" on public.websites
  for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "Owners can update websites" on public.websites;
create policy "Owners can update websites" on public.websites
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "Owners can delete websites" on public.websites;
create policy "Owners can delete websites" on public.websites
  for delete to authenticated using (auth.uid() = user_id);
drop policy if exists "Anyone can read published websites" on public.websites;
create policy "Anyone can read published websites" on public.websites
  for select to anon using (status = 'published');

-- Private-by-default storage bucket. Uploads are scoped to the authenticated user folder.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('site-media', 'site-media', true, 5242880, array['image/jpeg','image/png','image/webp','image/gif'])
on conflict (id) do update set file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;
drop policy if exists "Users upload their own site media" on storage.objects;
create policy "Users upload their own site media" on storage.objects for insert to authenticated
with check (bucket_id = 'site-media' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "Users update their own site media" on storage.objects;
create policy "Users update their own site media" on storage.objects for update to authenticated
using (bucket_id = 'site-media' and (storage.foldername(name))[1] = auth.uid()::text)
with check (bucket_id = 'site-media' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "Users delete their own site media" on storage.objects;
create policy "Users delete their own site media" on storage.objects for delete to authenticated
using (bucket_id = 'site-media' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "Public can view site media" on storage.objects;
create policy "Public can view site media" on storage.objects for select to anon, authenticated
using (bucket_id = 'site-media');