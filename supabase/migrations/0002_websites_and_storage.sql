-- SmartWeb Studio: websites, publishing, and user-owned media
create table if not exists public.websites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 80),
  slug text not null,
  template text not null check (template in ('portfolio','business','landing')),
  status text not null default 'draft' check (status in ('draft','published')),
  content jsonb not null default '{"theme":{"background":"#ffffff","foreground":"#111827","accent":"#5b8068","font":"Arial"},"blocks":[]}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz,
  constraint websites_user_slug_unique unique (user_id, slug)
);

create index if not exists websites_user_updated_idx
  on public.websites (user_id, updated_at desc);
create index if not exists websites_published_lookup_idx
  on public.websites (user_id, slug) where status = 'published';

alter table public.websites enable row level security;

drop policy if exists "Owners can view their websites" on public.websites;
create policy "Owners can view their websites"
  on public.websites for select to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Public can view published websites" on public.websites;
create policy "Public can view published websites"
  on public.websites for select to anon, authenticated
  using (status = 'published');

drop policy if exists "Owners can create websites" on public.websites;
create policy "Owners can create websites"
  on public.websites for insert to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Owners can update websites" on public.websites;
create policy "Owners can update websites"
  on public.websites for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Owners can delete websites" on public.websites;
create policy "Owners can delete websites"
  on public.websites for delete to authenticated
  using (auth.uid() = user_id);

grant select, insert, update, delete on public.websites to authenticated;
grant select on public.websites to anon;

-- Public image bucket; writes are restricted to the authenticated owner's folder.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('site-media', 'site-media', true, 5242880, array['image/jpeg','image/png','image/webp','image/gif'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public can view site media" on storage.objects;
create policy "Public can view site media"
  on storage.objects for select to anon, authenticated
  using (bucket_id = 'site-media');

drop policy if exists "Owners can upload site media" on storage.objects;
create policy "Owners can upload site media"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'site-media'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "Owners can update site media" on storage.objects;
create policy "Owners can update site media"
  on storage.objects for update to authenticated
  using (
    bucket_id = 'site-media'
    and (storage.foldername(name))[1] = auth.uid()::text
  )
  with check (
    bucket_id = 'site-media'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "Owners can delete site media" on storage.objects;
create policy "Owners can delete site media"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'site-media'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
