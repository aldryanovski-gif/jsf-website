-- Корици за публикациите и честен етикет за примерното съдържание.
-- Пуска се в Supabase Studio → SQL Editor, веднъж.

-- 1. Отметка за примерно съдържание.
--    Заменя „(пример)“ в заглавието с малък етикет в интерфейса.
alter table public.news
  add column if not exists is_sample boolean not null default false;

-- 2. Махаме „(пример)“ / „(example)“ от заглавията и краткия текст,
--    и първия ред „Това е примерна публикация.“ от текстовете.
update public.news set
  title_bg   = replace(title_bg,   ' (пример)',  ''),
  title_en   = replace(title_en,   ' (example)', ''),
  excerpt_bg = replace(excerpt_bg, ' (пример)',  ''),
  excerpt_en = replace(excerpt_en, ' (example)', '')
where slug like 'primer-%';

update public.news set
  body_bg = regexp_replace(body_bg, '^Това е примерна публикация\.[^\n]*\n\n', ''),
  body_en = regexp_replace(body_en, '^This is an example post\.[^\n]*\n\n', '')
where slug like 'primer-%';

-- 3. Отбелязваме трите като примерни и им слагаме кориците.
update public.news set is_sample = true where slug like 'primer-%';

update public.news set cover_url = '/visuals/news/news-cover-media-literacy.png'
  where slug = 'primer-obuchenie-media-gramotnost-plovdiv';
update public.news set cover_url = '/visuals/news/news-cover-annual-report.png'
  where slug = 'primer-godishen-doklad-natisk-varhu-zhurnalisti';
update public.news set cover_url = '/visuals/news/news-cover-disinformation.png'
  where slug = 'primer-kak-se-razpada-edna-manipulaciya';

-- Проверка: трябва да върне три реда без „(пример)“ и с корица.
select slug, title_bg, is_sample, cover_url from public.news order by published_at desc;
