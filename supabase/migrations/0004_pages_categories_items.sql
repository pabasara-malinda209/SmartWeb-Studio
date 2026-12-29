-- SmartWeb Studio: pages, hierarchical categories, and items.
-- Additive migration: never changes websites.content; Home remains stored there.
-- Public route convention for the application layer:
--   /site/[username]/[slug]/c/[category]
--   /site/[username]/[slug]/i/[item]
--   /site/[username]/[slug]/p/[page]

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

  -- Sinhala and other non-Latin names can produce an empty ASCII slug.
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

-- Serialize slug allocation per website, then append -2, -3, ... when needed.
-- This avoids ordinary duplicate-slug errors, including concurrent inserts.
create or replace function public.smartweb_unique_slug(
  target_table text,
  target_website_id uuid,
  desired_slug text,
  current_row_id uuid
)
returns text
language plpgsql
volatile
set search_path = ''
as $$
declare
  base_slug text := public.smartweb_make_slug(desired_slug, 'entry');
  candidate text := base_slug;
  suffix_number integer := 2;
  already_used boolean;
begin
  perform 1
  from public.websites w
  where w.id = target_website_id
  for update;

  if not found then
    raise exception 'Website does not exist';
  end if;

  loop
    if target_table = 'pages' then
      select exists (
        select 1 from public.pages p
        where p.website_id = target_website_id
          and p.slug = candidate
          and (current_row_id is null or p.id <> current_row_id)
      ) into already_used;
    elsif target_table = 'categories' then
      select exists (
        select 1 from public.categories c
        where c.website_id = target_website_id
          and c.slug = candidate
          and (current_row_id is null or c.id <> current_row_id)
      ) into already_used;
    elsif target_table = 'items' then
      select exists (
        select 1 from public.items i
        where i.website_id = target_website_id
          and i.slug = candidate
          and (current_row_id is null or i.id <> current_row_id)
      ) into already_used;
    else
      raise exception 'Unsupported slug table: %', target_table;
    end if;

    exit when not already_used;
    candidate := base_slug || '-' || suffix_number::text;
    suffix_number := suffix_number + 1;
  end loop;

  return candidate;
end;
$$;

create or replace function public.smartweb_fill_page_slug()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if tg_op = 'INSERT' or new.slug is distinct from old.slug or new.website_id is distinct from old.website_id then
    new.slug := public.smartweb_unique_slug(
      'pages', new.website_id,
      coalesce(nullif(trim(new.slug), ''), new.title),
      case when tg_op = 'UPDATE' then new.id else null end
    );
  elsif nullif(trim(new.slug), '') is null then
    new.slug := public.smartweb_unique_slug('pages', new.website_id, new.title, new.id);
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
  if tg_op = 'INSERT' or new.slug is distinct from old.slug then
    new.slug := public.smartweb_unique_slug(
      'categories', new.website_id,
      coalesce(nullif(trim(new.slug), ''), new.name),
      case when tg_op = 'UPDATE' then new.id else null end
    );
  elsif nullif(trim(new.slug), '') is null then
    new.slug := public.smartweb_unique_slug('categories', new.website_id, new.name, new.id);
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
  if tg_op = 'INSERT' or new.slug is distinct from old.slug then
    new.slug := public.smartweb_unique_slug(
      'items', new.website_id,
      coalesce(nullif(trim(new.slug), ''), new.title),
      case when tg_op = 'UPDATE' then new.id else null end
    );
  elsif nullif(trim(new.slug), '') is null then
    new.slug := public.smartweb_unique_slug('items', new.website_id, new.title, new.id);
  end if;
  return new;
end;
$$;

drop trigger if exists pages_fill_slug on public.pages;
create trigger pages_fill_slug
before insert or update of slug, website_id on public.pages
for each row execute function public.smartweb_fill_page_slug();

drop trigger if exists categories_fill_slug on public.categories;
create trigger categories_fill_slug
before insert or update of slug, website_id on public.categories
for each row execute function public.smartweb_fill_category_slug();

drop trigger if exists items_fill_slug on public.items;
create trigger items_fill_slug
before insert or update of slug, website_id on public.items
for each row execute function public.smartweb_fill_item_slug();

-- Reject self-parenting and moving a category under one of its descendants.
create or replace function public.smartweb_prevent_category_cycle()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  creates_cycle boolean;
begin
  if new.parent_id is null then
    return new;
  end if;

  if new.parent_id = new.id then
    raise exception 'A category cannot be its own parent';
  end if;

  with recursive ancestors(id, parent_id, path) as (
    select c.id, c.parent_id, array[c.id]
    from public.categories c
    where c.website_id = new.website_id
      and c.id = new.parent_id
    union all
    select parent.id, parent.parent_id, ancestors.path || parent.id
    from public.categories parent
    join ancestors on parent.id = ancestors.parent_id
    where parent.website_id = new.website_id
      and not parent.id = any(ancestors.path)
  )
  select exists (
    select 1 from ancestors where id = new.id
  ) into creates_cycle;

  if creates_cycle then
    raise exception 'A category cannot be moved under its own descendant';
  end if;

  return new;
end;
$$;

drop trigger if exists categories_prevent_cycle on public.categories;
create trigger categories_prevent_cycle
before insert or update of parent_id, website_id on public.categories
for each row execute function public.smartweb_prevent_category_cycle();

-- Keep updated_at current for every edit.
create or replace function public.smartweb_set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists pages_set_updated_at on public.pages;
create trigger pages_set_updated_at
before update on public.pages
for each row execute function public.smartweb_set_updated_at();

drop trigger if exists categories_set_updated_at on public.categories;
create trigger categories_set_updated_at
before update on public.categories
for each row execute function public.smartweb_set_updated_at();

drop trigger if exists items_set_updated_at on public.items;
create trigger items_set_updated_at
before update on public.items
for each row execute function public.smartweb_set_updated_at();

create index if not exists pages_website_order_idx
  on public.pages (website_id, sort_order);
create index if not exists categories_website_parent_order_idx
  on public.categories (website_id, parent_id, sort_order);
create index if not exists items_website_category_order_idx
  on public.items (website_id, category_id, sort_order);

alter table public.pages enable row level security;
alter table public.categories enable row level security;
alter table public.items enable row level security;

-- SECURITY DEFINER avoids recursive RLS evaluation while walking category ancestors.
create or replace function public.smartweb_category_is_public(
  target_website_id uuid,
  target_category_id uuid
)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  with recursive category_chain(id, parent_id, is_visible) as (
    select c.id, c.parent_id, c.is_visible
    from public.categories c
    where c.id = target_category_id
      and c.website_id = target_website_id
    union all
    select parent.id, parent.parent_id, parent.is_visible
    from public.categories parent
    join category_chain child on parent.id = child.parent_id
    where parent.website_id = target_website_id
  )
  select
    exists (
      select 1 from public.websites w
      where w.id = target_website_id and w.status = 'published'
    )
    and exists (select 1 from category_chain)
    and not exists (select 1 from category_chain where is_visible = false);
$$;

-- Pages: owners can read all; visitors only visible pages on published websites.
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

-- A hidden category hides itself, its descendants, and all items assigned below it.
drop policy if exists "Categories are readable by site owners and public visitors" on public.categories;
create policy "Categories are readable by site owners and public visitors"
on public.categories for select to anon, authenticated
using (
  exists (
    select 1 from public.websites w
    where w.id = categories.website_id and w.user_id = auth.uid()
  )
  or public.smartweb_category_is_public(categories.website_id, categories.id)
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

drop policy if exists "Items are readable by site owners and public visitors" on public.items;
create policy "Items are readable by site owners and public visitors"
on public.items for select to anon, authenticated
using (
  exists (
    select 1 from public.websites w
    where w.id = items.website_id and w.user_id = auth.uid()
  )
  or (
    items.is_visible = true
    and public.smartweb_category_is_public(items.website_id, items.category_id)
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
grant execute on function public.smartweb_category_is_public(uuid, uuid) to anon, authenticated;

-- Photo uploads reuse the existing site-media bucket and its owner-folder policies.
