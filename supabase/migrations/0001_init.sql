-- Журналистически площад — начална схема.
-- Пуска се веднъж в Supabase Studio → SQL Editor.

create table if not exists public.news (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title_bg text not null,
  title_en text not null,
  excerpt_bg text,
  excerpt_en text,
  body_bg text,          -- markdown
  body_en text,          -- markdown
  cover_url text,
  published boolean not null default false,
  published_at timestamptz default now(),
  created_at timestamptz not null default now()
);

create table if not exists public.gallery (
  id uuid primary key default gen_random_uuid(),
  image_url text not null,       -- публичен адрес от Supabase Storage
  caption_bg text,
  caption_en text,
  sort_order int not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

-- Подредба по дата и по ръчния ред — заявките на сайта минават през тях.
create index if not exists news_published_at_idx
  on public.news (published_at desc)
  where published;

create index if not exists gallery_sort_idx
  on public.gallery (sort_order asc, created_at desc)
  where published;

alter table public.news enable row level security;
alter table public.gallery enable row level security;

-- Сайтът чете само публикуваното и само с anon ключа.
-- Писането става в Supabase Studio, не през сайта.
drop policy if exists "public read published news" on public.news;
create policy "public read published news"
  on public.news for select using (published = true);

drop policy if exists "public read published gallery" on public.gallery;
create policy "public read published gallery"
  on public.gallery for select using (published = true);

-- Публично хранилище за снимките на галерията.
insert into storage.buckets (id, name, public)
values ('gallery', 'gallery', true)
on conflict (id) do update set public = true;

drop policy if exists "public read gallery bucket" on storage.objects;
create policy "public read gallery bucket"
  on storage.objects for select
  using (bucket_id = 'gallery');
