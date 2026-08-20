-- Примерно съдържание, за да не изглежда сайтът празен преди истинските материали.
-- Всички редове са маркирани с „(пример)“ в заглавието — изтрий ги, щом дойде
-- истинското съдържание:  delete from public.news where slug like 'primer-%';

insert into public.news (
  slug, title_bg, title_en, excerpt_bg, excerpt_en,
  body_bg, body_en, published, published_at
) values
(
  'primer-obuchenie-media-gramotnost-plovdiv',
  'Обучение по медийна грамотност в Пловдив (пример)',
  'A media literacy workshop in Plovdiv (example)',
  'Четиридесет ученици от три гимназии прекараха два дни в проверка на новини, които вече бяха споделили. Половината от тях не издържаха проверката.',
  'Forty students from three high schools spent two days fact-checking stories they had already shared. Half of them did not survive the check.',
  E'Това е примерна публикация. Текстът се пише на **Markdown**.\n\n## Как мина\n\nЗапочнахме с едно просто упражнение: всеки извади телефона си и намери последната новина, която е препратил на някого.\n\n- проверка на източника\n- проверка на датата\n- проверка на снимката\n\n> Половината материали не издържаха и трите проверки.\n\nВторият ден беше за инструментите — обратно търсене на изображения, архиви на страници, регистри на фирми.',
  E'This is an example post. The text is written in **Markdown**.\n\n## How it went\n\nWe started with a simple exercise: everyone took out their phone and found the last news story they had forwarded to someone.\n\n- check the source\n- check the date\n- check the picture\n\n> Half of the stories failed all three checks.\n\nThe second day was about the tools — reverse image search, page archives, company registers.',
  true,
  '2026-07-28T09:00:00Z'
),
(
  'primer-godishen-doklad-natisk-varhu-zhurnalisti',
  'Годишен доклад: натискът върху журналисти (пример)',
  'Annual report: pressure on journalists (example)',
  'Документирахме деветнадесет случая на съдебен и икономически натиск върху репортери през изминалата година. Докладът е свободен за препечатване.',
  'We documented nineteen cases of legal and economic pressure on reporters over the past year. The report is free to republish.',
  E'Това е примерна публикация.\n\n## Какво съдържа докладът\n\nДеветнадесет случая, подредени по вид натиск, с описание на хода им и на изхода, ако има такъв.\n\n1. съдебни дела срещу публикации\n2. оттеглени реклами след критичен материал\n3. отказан достъп до обществена информация\n\nДокладът може да се препечатва свободно с посочване на източника.',
  E'This is an example post.\n\n## What the report contains\n\nNineteen cases, grouped by type of pressure, with a description of how each developed and how it ended, where it did.\n\n1. lawsuits against publications\n2. advertising pulled after a critical story\n3. refused access to public information\n\nThe report may be republished freely with attribution.',
  true,
  '2026-06-12T09:00:00Z'
),
(
  'primer-kak-se-razpada-edna-manipulaciya',
  'Как се разпада една манипулация (пример)',
  'How a piece of manipulation falls apart (example)',
  'Проследихме един слух от анонимен канал до националния ефир за единадесет дни. Разказваме стъпките, защото следващия път ще изглеждат същите.',
  'We traced a rumour from an anonymous channel to national broadcast in eleven days. We describe the steps, because next time they will look the same.',
  E'Това е примерна публикация.\n\n## Единадесет дни\n\n**Ден 1.** Твърдението се появява в анонимен канал, без източник и без дата.\n\n**Ден 4.** Три страници го препубликуват, вече със снимка — стара, от друго събитие.\n\n**Ден 11.** Въпрос по темата в национален ефир, зададен така, сякаш твърдението е установен факт.\n\n> Механиката е винаги една и съща. Затова я описваме.',
  E'This is an example post.\n\n## Eleven days\n\n**Day 1.** The claim appears in an anonymous channel, with no source and no date.\n\n**Day 4.** Three pages repost it, now with a photo — an old one, from a different event.\n\n**Day 11.** A question on the topic on national broadcast, phrased as if the claim were established fact.\n\n> The mechanics are always the same. That is why we describe them.',
  true,
  '2026-05-03T09:00:00Z'
)
on conflict (slug) do nothing;
