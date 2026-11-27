export const PHONE = "+7 777 525 98 85";
export const PHONE_HREF = "tel:+77775259885";
export const WHATSAPP = "77775259885";
export const EMAIL = "kztravel@mail.ru";
export const GOOGLE_REVIEWS = "https://maps.app.goo.gl/5MTxgYuDsBBvLiHL9";
export const INSTAGRAM = "https://www.instagram.com/kazakhstan_travel/";
export const SNOW_SCHOOL = "https://snow-school-almaty.vercel.app";

export const wa = (text: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

// Точки на схеме (не в масштабе), viewBox 600×420
export const PLACES = {
  almaty: { x: 110, y: 270, name: "Алматы" },
  bao: { x: 92, y: 345, name: "Большое Алматинское озеро" },
  charyn: { x: 392, y: 236, name: "Чарын" },
  saty: { x: 404, y: 300, name: "Саты" },
  kaindy: { x: 382, y: 338, name: "Каинды" },
  kolsai: { x: 440, y: 350, name: "Кольсай" },
  altyn: { x: 352, y: 120, name: "Алтын-Эмель" },
  dune: { x: 410, y: 92, name: "Поющий бархан" },
} as const;

export type PlaceId = keyof typeof PLACES;

export type Route = {
  id: string;
  days: string;
  title: string;
  note: string;
  stops: PlaceId[];
  photo: string;
};

// Маршруты и описания — с almaty-travel.kz
export const ROUTES: Route[] = [
  {
    id: "express",
    days: "1 день",
    title: "Кольсай, Каинды и Чарын",
    note: "Экспресс на длинный день: с 06:00 до 23:00",
    stops: ["almaty", "charyn", "kaindy", "kolsai"],
    photo: "/photos/kolsay-lake-catamaran.webp",
  },
  {
    id: "two",
    days: "2 дня",
    title: "Чарын, Кольсай и Каинды",
    note: "С ночёвкой в Саты — без спешки",
    stops: ["almaty", "charyn", "saty", "kaindy", "kolsai"],
    photo: "/photos/kaindy-lake-sunken-forest.webp",
  },
  {
    id: "three",
    days: "3 дня",
    title: "Кольсай, Каинды, Чарын и Алтын-Эмель",
    note: "Озёра, каньон и поющий бархан",
    stops: ["almaty", "altyn", "dune", "charyn", "kaindy", "kolsai"],
    photo: "/photos/altyn-emel-singing-dune-ridge-people.webp",
  },
  {
    id: "ring",
    days: "4 дня",
    title: "«Золотое кольцо»",
    note: "Первые два дня — Алтын-Эмель, потом Чарын, Кольсай и Каинды",
    stops: ["almaty", "altyn", "dune", "charyn", "saty", "kolsai", "kaindy"],
    photo: "/photos/charyn-canyon-overlook.webp",
  },
  {
    id: "charyn",
    days: "1 день",
    title: "Чарынский каньон",
    note: "Долина замков и прогулка по каньону",
    stops: ["almaty", "charyn"],
    photo: "/photos/charyn-canyon-walk.webp",
  },
  {
    id: "bao",
    days: "1 день",
    title: "Большое Алматинское озеро",
    note: "Бирюзовое озеро в горах над городом",
    stops: ["almaty", "bao"],
    photo: "/photos/big-almaty-lake-turquoise.webp",
  },
  {
    id: "dune",
    days: "1 день",
    title: "Поющий бархан",
    note: "Дюна в нацпарке Алтын-Эмель",
    stops: ["almaty", "altyn", "dune"],
    photo: "/photos/altyn-emel-singing-dune.webp",
  },
];

export const INCLUDED = [
  "Частный внедорожник 4×4 и все расходы на дорогу",
  "Гид-водитель",
  "Встреча и доставка до отеля в Алматы",
  "Входные билеты в нацпарки и экосборы",
  "Питьевая вода",
];

export const FAQ = [
  { q: "Тур правда частный?", a: "Да, в машине только ваша группа и ваш гид-водитель. Мы никогда не подсаживаем к вам чужих людей." },
  { q: "Где вы встречаете?", a: "В вашем отеле или квартире в Алматы, туда же привозим в конце тура." },
  { q: "Питание входит в стоимость?", a: "Нет, питание и проживание оплачиваются отдельно или пакетом All inclusive." },
  { q: "Как узнать цену?", a: "Напишите в WhatsApp даты, сколько вас и куда хотите поехать — пришлём стоимость для вашей группы." },
];

export const REVIEWS = [
  { text: "We went horse riding near Shymbulak, and it was great!", author: "Kelly L", date: "07.05.2025" },
  { text: "Highly recommend if you want a fun, flexible, and photo-filled adventure!", author: "Peakle R", date: "28.10.2025" },
];
