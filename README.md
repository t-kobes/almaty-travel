# Kazakhstan Travel — редизайн almaty-travel.kz

[![CI](https://github.com/t-kobes/almaty-travel/actions/workflows/ci.yml/badge.svg)](https://github.com/t-kobes/almaty-travel/actions/workflows/ci.yml)

**Сайт:** https://almaty-travel-redesign.vercel.app · английская версия: [?lang=en](https://almaty-travel-redesign.vercel.app/?lang=en)

> **EN:** Redesign of almaty-travel.kz — private 4×4 tours from Almaty with a driver-guide. Built at the DC HACK 2026 hackathon. Interactive route map, a trip builder that turns choices into a ready WhatsApp request, RU/EN with automatic language detection. Next.js 16, TypeScript, Tailwind CSS 4.

![Первый экран](docs/hero.jpg)

## О проекте

Сделан на хакатоне **DC HACK 2026** (Digital College × KazGASA College, Алматы, 27 ноября 2026) — задача «AlmatyTravel.kz» для реальной компании Kazakhstan Travel, которая с 2011 года возит гостей по Казахстану.

Требования заказчика: похож на старый сайт и в тех же цветах, лёгкий и быстрый, радостные лица без сгенерированных картинок, простой и продающий, вызывает доверие. Компания продаёт через WhatsApp — сайт не ломает этот процесс, а приводит в него клиента с готовой заявкой.

## Возможности

- **Узнаваемый стиль** — небо, солнце и светлый фон старого сайта, логотип с солнцем над горами.
- **Первый экран** — направление в заголовке сменяется («на Чарын → на Кольсай → на Каинды → в Алтын-Эмель»), за фото восходит солнце, на фото — карточка маршрута с бегущей дорогой.
- **Схема маршрутов** — выбираете тур, и путь из Алматы прорисовывается на схеме (SVG, `pathLength`-анимация).
- **Конструктор поездки** — маршрут, дата, сколько человек и пожелания складываются в готовое сообщение, кнопка открывает WhatsApp.
- **RU / EN** — сайт в первую очередь для иностранцев: язык определяется по браузеру, выбор запоминается, сообщение в WhatsApp тоже уходит на языке гостя.
- **Доверие** — «с 2011 года», реальные отзывы из Google, что входит в стоимость, частые вопросы.
- **Ещё можно** — дополнительные услуги компании (вертолёты, багги, верховая езда, юрты, переводчик), каждая открывает WhatsApp с вопросом.
- **Зимой** — переход на сайт школы сноуборда и лыж [Snow School](https://github.com/t-kobes/snow-school): два сайта продают друг друга.

| Схема маршрутов | Телефон, EN |
|---|---|
| ![Маршруты](docs/routes.jpg) | ![Мобильная версия](docs/mobile-en.jpg) |

## Стек

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Vercel. Сайт полностью статический: без базы и без ключей.

## Структура

```
src/
  app/            страница, шрифты, стили
  components/     секции: первый экран, маршруты, конструктор поездки, отзывы, зимой, вопросы
  lib/
    data.ts       маршруты, точки схемы, услуги, вопросы — на двух языках
    i18n.tsx      переключатель RU/EN с автоопределением языка
```

## Запуск локально

```bash
npm install
npm run dev
```

## Фото

Только реальные фотографии: снимки маршрутов с сайта Kazakhstan Travel (заказчик задачи) и Unsplash (по лицензии Unsplash). Сгенерированных изображений нет.

## Лицензия

Код — [MIT](LICENSE). Фотографии принадлежат их авторам и под лицензию не попадают.

## Автор

Тамерлан Кобес — [github.com/t-kobes](https://github.com/t-kobes) · [портфолио](https://tamerlan-portfolio.vercel.app)
