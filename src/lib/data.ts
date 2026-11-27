import type { L } from "./i18n";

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
  almaty: { x: 110, y: 270, name: { ru: "Алматы", en: "Almaty" } },
  bao: { x: 92, y: 345, name: { ru: "Большое Алматинское озеро", en: "Big Almaty Lake" } },
  charyn: { x: 392, y: 236, name: { ru: "Чарын", en: "Charyn" } },
  saty: { x: 404, y: 300, name: { ru: "Саты", en: "Saty" } },
  kaindy: { x: 382, y: 338, name: { ru: "Каинды", en: "Kaindy" } },
  kolsai: { x: 440, y: 350, name: { ru: "Кольсай", en: "Kolsai" } },
  altyn: { x: 352, y: 120, name: { ru: "Алтын-Эмель", en: "Altyn-Emel" } },
  dune: { x: 410, y: 92, name: { ru: "Поющий бархан", en: "Singing Dune" } },
} as const;

export type PlaceId = keyof typeof PLACES;

export type Route = { id: string; days: L; title: L; note: L; stops: PlaceId[]; photo: string };

// Маршруты и описания — с almaty-travel.kz
export const ROUTES: Route[] = [
  {
    id: "express",
    days: { ru: "1 день", en: "1 day" },
    title: { ru: "Кольсай, Каинды и Чарын", en: "Kolsai, Kaindy & Charyn" },
    note: { ru: "Экспресс на длинный день: с 06:00 до 23:00", en: "Express long day: 6 am to 11 pm" },
    stops: ["almaty", "charyn", "kaindy", "kolsai"],
    photo: "/photos/kolsay-lake-catamaran.webp",
  },
  {
    id: "two",
    days: { ru: "2 дня", en: "2 days" },
    title: { ru: "Чарын, Кольсай и Каинды", en: "Charyn, Kolsai & Kaindy" },
    note: { ru: "С ночёвкой в Саты — без спешки", en: "Overnight in Saty — no rush" },
    stops: ["almaty", "charyn", "saty", "kaindy", "kolsai"],
    photo: "/photos/kaindy-lake-sunken-forest.webp",
  },
  {
    id: "three",
    days: { ru: "3 дня", en: "3 days" },
    title: { ru: "Кольсай, Каинды, Чарын и Алтын-Эмель", en: "Kolsai, Kaindy, Charyn & Altyn-Emel" },
    note: { ru: "Озёра, каньон и поющий бархан", en: "Lakes, a canyon and the Singing Dune" },
    stops: ["almaty", "altyn", "dune", "charyn", "kaindy", "kolsai"],
    photo: "/photos/altyn-emel-singing-dune-ridge-people.webp",
  },
  {
    id: "ring",
    days: { ru: "4 дня", en: "4 days" },
    title: { ru: "«Золотое кольцо»", en: "The “Golden Ring”" },
    note: { ru: "Первые два дня — Алтын-Эмель, потом Чарын, Кольсай и Каинды", en: "Two days in Altyn-Emel, then Charyn, Kolsai and Kaindy" },
    stops: ["almaty", "altyn", "dune", "charyn", "saty", "kolsai", "kaindy"],
    photo: "/photos/charyn-canyon-overlook.webp",
  },
  {
    id: "charyn",
    days: { ru: "1 день", en: "1 day" },
    title: { ru: "Чарынский каньон", en: "Charyn Canyon" },
    note: { ru: "Долина замков и прогулка по каньону", en: "Valley of Castles and a canyon walk" },
    stops: ["almaty", "charyn"],
    photo: "/photos/charyn-canyon-walk.webp",
  },
  {
    id: "bao",
    days: { ru: "1 день", en: "1 day" },
    title: { ru: "Большое Алматинское озеро", en: "Big Almaty Lake" },
    note: { ru: "Бирюзовое озеро в горах над городом", en: "A turquoise lake in the mountains above the city" },
    stops: ["almaty", "bao"],
    photo: "/photos/big-almaty-lake-turquoise.webp",
  },
  {
    id: "dune",
    days: { ru: "1 день", en: "1 day" },
    title: { ru: "Поющий бархан", en: "Singing Dune" },
    note: { ru: "Дюна в нацпарке Алтын-Эмель", en: "A dune in Altyn-Emel National Park" },
    stops: ["almaty", "altyn", "dune"],
    photo: "/photos/altyn-emel-singing-dune.webp",
  },
];

export const INCLUDED: L[] = [
  { ru: "Частный внедорожник 4×4 и все расходы на дорогу", en: "Private 4×4 SUV and all road costs" },
  { ru: "Гид-водитель", en: "Driver-guide" },
  { ru: "Встреча и доставка до отеля в Алматы", en: "Pick-up and drop-off at your hotel in Almaty" },
  { ru: "Входные билеты в нацпарки и экосборы", en: "National park tickets and eco fees" },
  { ru: "Питьевая вода", en: "Drinking water" },
];

// Другие услуги компании — с almaty-travel.kz
export const EXTRAS: L[] = [
  { ru: "Прогулки на вертолётах и самолётах", en: "Helicopter & plane flights" },
  { ru: "Багги и квадроциклы", en: "Buggies & quad bikes" },
  { ru: "Верховая езда", en: "Horse riding" },
  { ru: "Юрты и проживание в юртах", en: "Yurt stays" },
  { ru: "Услуги переводчика", en: "Translator" },
  { ru: "Частный водитель-гид по городу", en: "Private driver-guide in the city" },
];

export const FAQ: { q: L; a: L }[] = [
  {
    q: { ru: "Тур правда частный?", en: "Is the tour really private?" },
    a: { ru: "Да, в машине только ваша группа и ваш гид-водитель. Мы никогда не подсаживаем к вам чужих людей.", en: "Yes — only your group and your driver-guide in the car. We never add strangers." },
  },
  {
    q: { ru: "Где вы встречаете?", en: "Where do you pick us up?" },
    a: { ru: "В вашем отеле или квартире в Алматы, туда же привозим в конце тура.", en: "At your hotel or apartment in Almaty, and we bring you back there at the end." },
  },
  {
    q: { ru: "Питание входит в стоимость?", en: "Are meals included?" },
    a: { ru: "Нет, питание и проживание оплачиваются отдельно или пакетом All inclusive.", en: "No, meals and accommodation are paid separately or as an all-inclusive package." },
  },
  {
    q: { ru: "Как узнать цену?", en: "How do I get a price?" },
    a: { ru: "Напишите в WhatsApp даты, сколько вас и куда хотите поехать — пришлём стоимость для вашей группы.", en: "Send your dates, group size and destination on WhatsApp — we’ll reply with the price for your group." },
  },
];

export const REVIEWS = [
  { text: "We went horse riding near Shymbulak, and it was great!", author: "Kelly L", date: "07.05.2025" },
  { text: "Highly recommend if you want a fun, flexible, and photo-filled adventure!", author: "Peakle R", date: "28.10.2025" },
];
