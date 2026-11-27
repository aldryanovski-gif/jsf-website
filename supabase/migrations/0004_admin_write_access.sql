-- Права за редакторите: вписаните потребители могат да управляват съдържанието.
-- Посетителите на сайта остават само с четене на публикуваното.
-- Пуска се в Supabase Studio → SQL Editor, веднъж.

-- ВАЖНО: ролята `authenticated` означава „влязъл през Supabase Auth“.
-- Акаунти се създават само от Supabase → Authentication → Users.
-- Публична регистрация няма и не бива да се включва.

-- ---------- Новини ----------
drop policy if exists "editors manage news" on public.news;
create policy "editors manage news"
  on public.news
  for all
  to authenticated
  using (true)
  with check (true);

-- ---------- Галерия ----------
drop policy if exists "editors manage gallery" on public.gallery;
create policy "editors manage gallery"
  on public.gallery
  for all
  to authenticated
  using (true)
  with check (true);

-- ---------- Снимки в хранилището ----------
-- Четенето вече е публично (виж 0001). Тук добавяме качване, подмяна и триене.
drop policy if exists "editors upload gallery" on storage.objects;
create policy "editors upload gallery"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'gallery');

drop policy if exists "editors update gallery" on storage.objects;
create policy "editors update gallery"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'gallery')
  with check (bucket_id = 'gallery');

drop policy if exists "editors delete gallery" on storage.objects;
create policy "editors delete gallery"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'gallery');

-- Проверка: трябва да изброи правилата по таблици.
select tablename, policyname, roles, cmd
from pg_policies
where schemaname in ('public', 'storage')
  and tablename in ('news', 'gallery', 'objects')
order by tablename, policyname;
