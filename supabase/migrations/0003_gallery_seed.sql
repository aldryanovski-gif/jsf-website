-- Шестте кадъра за галерията.
--
-- ВАЖНО: пуска се СЛЕД като файловете са качени в Storage → бъкет `gallery`.
-- Файловете са в supabase/gallery-upload/ на проекта. Имената трябва да
-- съвпадат точно, иначе адресите по-долу няма да сочат наникъде.
--
-- Това са временни геометрични визуали. Заменят се със снимки от реални
-- събития — тогава се сменя само image_url на съответния ред.

insert into public.gallery (image_url, caption_bg, caption_en, sort_order, published) values
(
  'https://frhwqqvadbggsddsimkw.supabase.co/storage/v1/object/public/gallery/gallery-01-obuchenie-plovdiv.png',
  'Обучение по медийна грамотност, Пловдив',
  'Media literacy training, Plovdiv',
  1, true
),
(
  'https://frhwqqvadbggsddsimkw.supabase.co/storage/v1/object/public/gallery/gallery-02-rabotilnica-uchiteli.png',
  'Работилница за учители, София',
  'Workshop for teachers, Sofia',
  2, true
),
(
  'https://frhwqqvadbggsddsimkw.supabase.co/storage/v1/object/public/gallery/gallery-03-godishen-doklad.png',
  'Представяне на годишния доклад',
  'Presenting the annual report',
  3, true
),
(
  'https://frhwqqvadbggsddsimkw.supabase.co/storage/v1/object/public/gallery/gallery-04-diskusiya-doverie.png',
  'Дискусия „Медиите и доверието“',
  'Discussion “Media and Trust”',
  4, true
),
(
  'https://frhwqqvadbggsddsimkw.supabase.co/storage/v1/object/public/gallery/gallery-05-regionalni-zhurnalisti.png',
  'Среща на регионални журналисти',
  'Meeting of regional journalists',
  5, true
),
(
  'https://frhwqqvadbggsddsimkw.supabase.co/storage/v1/object/public/gallery/gallery-06-proverka-na-fakti.png',
  'Проверка на факти на живо',
  'Live fact-checking session',
  6, true
);

-- Проверка: трябва да върне шест реда по ред 1..6.
select sort_order, caption_bg, image_url from public.gallery order by sort_order;
