-- SmartWeb Studio: pages, hierarchical categories, and items.
-- This migration is additive: it does not alter websites.content or existing published websites.
-- Home continues to use websites.content as its single source.

create or replace function public.smartweb_make_slug(
  input_text text,
  fallback_prefix text
)
returns text
language plpgsql
volatile
set search_path = ''
as $$
declare
  result_slug text;
begin
  result_slug := lower(regexp_replace(coalesce(input_text, ''), '[^a-zA-Z0-9]+', '-', 'g'));
  result_slug := trim(both '-' from result_slug);

  -- Sinhala and other non-Latin names may not produce an ASCII slug.
  -- Generate a stable-format, non-empty fallback for that record.
  if result_slug = '' then
    result_slug := fallback_prefix || '-' || substr(gen_random_uuid()::text, 1, 8);
  end if;

  return result_slug;
end;
$$;

create table if not exists public.pages (
  id uuid primary key default gen_random_uuid(),
  website_id uuid not null references public.websites(id) on delete cascade,
  title text not null check (char_length(trim(title)) between 1 and 120),
  slug text not null default '',
  content jsonb not null default '{"blocks":[]}'::jsonb,
  sort_order integer not null default 0,
  is_visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint pages_website_slug_unique unique (website_id, slug),
  constraint pages_website_id_id_unique unique (website_id, id)
);

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  website_id uuid not null references public.websites(id) on delete cascade,
  parent_id uuid,
  name text not null check (char_length(trim(name)) between 1 and 120),
  slug text not null default '',
  description text not null default '',
  image_url text,
  sort_order integer not null default 0,
  is_visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint categories_website_slug_unique unique (website_id, slug),
  constraint categories_website_id_id_unique unique (website_id, id),
  constraint categories_parent_same_website_fk
    foreign key (website_id, parent_id)
    references public.categories (website_id, id)
    on delete cascade
);

create table if not exists public.items (
  id uuid primary key default gen_random_uuid(),
  website_id uuid not null references public.websites(id) on delete cascade,
  category_id uuid not null,
  title text not null check (char_length(trim(title)) between 1 and 160),
  slug text not null default '',
  description text not null default '',
  price numeric(12,2) check (price is null or price >= 0),
  photo_urls text[] not null default array[]::text[],
  button_text text not null default 'Contact us',
  button_url text,
  sort_order integer not null default 0,
  is_visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint items_website_slug_unique unique (website_id, slug),
  constraint items_website_id_id_unique unique (website_id, id),
  constraint items_category_same_website_fk
    foreign key (website_id, category_id)
    references public.categories (website_id, id)
    on delete cascade,
  constraint items_button_url_valid check (
    button_url is null
    or button_url ~* '^(https?://|mailto:|tel:)'
    or (left(button_url, 1) = '/' and left(button_url, 2) <> '//')
  )
);

-- Generate a non-empty ASCII slug when the supplied slug is blank or non-Latin.
create or replace function public.smartweb_fill_page_slug()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if nullif(trim(new.slug), '') is null then
    new.slug := public.smartweb_make_slug(new.title, 'page');
  else
    new.slug := public.smartweb_make_slug(new.slug, 'page');
  end if;
  return new;
end;
$$;

create or replace function public.smartweb_fill_category_slug()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if nullif(trim(new.slug), '') is null then
    new.slug := public.smartweb_make_slug(new.name, 'category');
  else
    new.slug := public.smartweb_make_slug(new.slug, 'category');
  end if;
  return new;
end;
$$;

create or replace function public.smartweb_fill_item_slug()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if nullif(trim(new.slug), '') is null then
    new.slug := public.smartweb_make_slug(new.title, 'item');
  else
    new.slug := public.smartweb_make_slug(new.slug, 'item');
  end if;
  return new;
end;
$$;

drop trigger if exists pages_fill_slug on public.pages;
create trigger pages_fill_slug
before insert or update of slug on public.pages
for each row execute function public.smartweb_fill_page_slug();

drop trigger if exists categories_fill_slug on public.categories;
create trigger categories_fill_slug
before insert or update of slug on public.categories
for each row execute function public.smartweb_fill_category_slug();

drop trigger if exists items_fill_slug on public.items;
create trigger items_fill_slug
before insert or update of slug on public.items
for each row execute function public.smartweb_fill_item_slug();

create index if not exists pages_website_order_idx
  on public.pages (website_id, sort_order);
create index if not exists categories_website_parent_order_idx
  on public.categories (website_id, parent_id, sort_order);
create index if not exists items_website_category_order_idx
  on public.items (website_id, category_id, sort_order);

alter table public.pages enable row level security;
alter table public.categories enable row level security;
alter table public.items enable row level security;

-- Pages: owners manage their pages; visitors read visible pages on published sites.
drop policy if exists "Pages are readable by site owners and public visitors" on public.pages;
create policy "Pages are readable by site owners and public visitors"
on public.pages for select to anon, authenticated
using (
  exists (
    select 1 from public.websites w
    where w.id = pages.website_id
      and (w.user_id = auth.uid() or (w.status = 'published' and pages.is_visible = true))
  )
);

drop policy if exists "Site owners can insert pages" on public.pages;
create policy "Site owners can insert pages"
on public.pages for insert to authenticated
with check (exists (
  select 1 from public.websites w
  where w.id = pages.website_id and w.user_id = auth.uid()
));

drop policy if exists "Site owners can update pages" on public.pages;
create policy "Site owners can update pages"
on public.pages for update to authenticated
using (exists (
  select 1 from public.websites w
  where w.id = pages.website_id and w.user_id = auth.uid()
))
with check (exists (
  select 1 from public.websites w
  where w.id = pages.website_id and w.user_id = auth.uid()
));

drop policy if exists "Site owners can delete pages" on public.pages;
create policy "Site owners can delete pages"
on public.pages for delete to authenticated
using (exists (
  select 1 from public.websites w
  where w.id = pages.website_id and w.user_id = auth.uid()
));

-- Categories: composite foreign key guarantees a parent belongs to the same website.
drop policy if exists "Categories are readable by site owners and public visitors" on public.categories;
create policy "Categories are readable by site owners and public visitors"
on public.categories for select to anon, authenticated
using (
  exists (
    select 1 from public.websites w
    where w.id = categories.website_id
      and (w.user_id = auth.uid() or (w.status = 'published' and categories.is_visible = true))
  )
);

drop policy if exists "Site owners can insert categories" on public.categories;
create policy "Site owners can insert categories"
on public.categories for insert to authenticated
with check (exists (
  select 1 from public.websites w
  where w.id = categories.website_id and w.user_id = auth.uid()
));

drop policy if exists "Site owners can update categories" on public.categories;
create policy "Site owners can update categories"
on public.categories for update to authenticated
using (exists (
  select 1 from public.websites w
  where w.id = categories.website_id and w.user_id = auth.uid()
))
with check (exists (
  select 1 from public.websites w
  where w.id = categories.website_id and w.user_id = auth.uid()
));

drop policy if exists "Site owners can delete categories" on public.categories;
create policy "Site owners can delete categories"
on public.categories for delete to authenticated
using (exists (
  select 1 from public.websites w
  where w.id = categories.website_id and w.user_id = auth.uid()
));

-- Items: composite foreign key guarantees the assigned category belongs to the same website.
drop policy if exists "Items are readable by site owners and public visitors" on public.items;
create policy "Items are readable by site owners and public visitors"
on public.items for select to anon, authenticated
using (
  exists (
    select 1 from public.websites w
    where w.id = items.website_id
      and (w.user_id = auth.uid() or (w.status = 'published' and items.is_visible = true))
  )
);

drop policy if exists "Site owners can insert items" on public.items;
create policy "Site owners can insert items"
on public.items for insert to authenticated
with check (exists (
  select 1 from public.websites w
  where w.id = items.website_id and w.user_id = auth.uid()
));

drop policy if exists "Site owners can update items" on public.items;
create policy "Site owners can update items"
on public.items for update to authenticated
using (exists (
  select 1 from public.websites w
  where w.id = items.website_id and w.user_id = auth.uid()
))
with check (exists (
  select 1 from public.websites w
  where w.id = items.website_id and w.user_id = auth.uid()
));

drop policy if exists "Site owners can delete items" on public.items;
create policy "Site owners can delete items"
on public.items for delete to authenticated
using (exists (
  select 1 from public.websites w
  where w.id = items.website_id and w.user_id = auth.uid()
));

grant select, insert, update, delete on public.pages to authenticated;
grant select, insert, update, delete on public.categories to authenticated;
grant select, insert, update, delete on public.items to authenticated;
grant select on public.pages to anon;
grant select on public.categories to anon;
grant select on public.items to anon;

-- Note: photo uploads reuse the existing site-media Storage bucket and its owner-folder policies.
