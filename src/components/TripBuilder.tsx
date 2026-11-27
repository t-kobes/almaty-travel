"use client";

import { MessageCircle, Minus, Phone, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { PHONE, PHONE_HREF, ROUTES, wa } from "@/lib/data";
import { useLang } from "@/lib/i18n";
import { ROUTE_EVENT } from "./Routes";

const field = "w-full rounded-2xl border-2 border-line bg-white px-4 py-3.5 text-ink outline-none transition-colors focus:border-sky";

// Конструктор поездки: собирает готовую заявку и открывает WhatsApp — как вы и продаёте сейчас
export function TripBuilder() {
  const [routeId, setRouteId] = useState(ROUTES[0].id);
  const [date, setDate] = useState("");
  const [people, setPeople] = useState(2);
  const { lang, t } = useLang();
  const [extra, setExtra] = useState({ meals: false, english: false, kids: false });
  const [comment, setComment] = useState("");

  useEffect(() => {
    const on = (e: Event) => setRouteId((e as CustomEvent<string>).detail);
    window.addEventListener(ROUTE_EVENT, on);
    return () => window.removeEventListener(ROUTE_EVENT, on);
  }, []);

  const route = ROUTES.find((r) => r.id === routeId)!;
  const dateText = date ? new Date(`${date}T12:00:00`).toLocaleDateString(lang === "ru" ? "ru-RU" : "en-GB", { day: "numeric", month: "long" }) : "";
  const extras = [
    extra.meals && t({ ru: "питание и проживание пакетом", en: "meals and accommodation package" }),
    extra.english && t({ ru: "нужен переводчик", en: "we need a translator" }),
    extra.kids && t({ ru: "едем с детьми", en: "travelling with kids" }),
  ].filter(Boolean);
  const text =
    lang === "ru"
      ? `Здравствуйте! Хочу частный тур: ${route.days.ru} — ${route.title.ru}. ${dateText ? `Дата: ${dateText}. ` : ""}Нас ${people} чел.${extras.length ? ` Важно: ${extras.join(", ")}.` : ""}${comment ? ` ${comment}` : ""} Сколько будет стоить?`
      : `Hello! I’d like a private tour: ${route.days.en} — ${route.title.en}. ${dateText ? `Date: ${dateText}. ` : ""}We are ${people} people.${extras.length ? ` Please note: ${extras.join(", ")}.` : ""}${comment ? ` ${comment}` : ""} How much would it cost?`;

  const toggle = (k: keyof typeof extra) => setExtra((v) => ({ ...v, [k]: !v[k] }));

  return (
    <section id="trip" className="bg-sky text-white">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-4 py-24 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:py-28">
        <div className="reveal">
          <h2 className="display text-[clamp(30px,3.6vw,48px)]">{t({ ru: "Соберите поездку — пришлём цену", en: "Build your trip — we’ll send a price" })}</h2>
          <p className="mt-5 max-w-md text-lg text-white/85">
            {t({
              ru: "Стоимость считаем под ваши даты и группу. Заполните три поля — в WhatsApp уйдёт готовое сообщение, останется нажать «Отправить».",
              en: "We price every trip for your dates and group. Fill in three fields — a ready message opens in WhatsApp, just hit Send.",
            })}
          </p>
          <a href={PHONE_HREF} className="mt-8 inline-flex items-center gap-2 text-lg font-extrabold">
            <Phone size={18} className="text-sun" /> {PHONE}
          </a>
        </div>

        <div className="reveal rounded-[28px] bg-white p-5 text-ink shadow-[0_40px_80px_-40px_rgb(0_0_0/0.6)] sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block sm:col-span-2">
              <span className="mb-2 block text-sm font-bold text-muted">{t({ ru: "Маршрут", en: "Route" })}</span>
              <select value={routeId} onChange={(e) => setRouteId(e.target.value)} className={field}>
                {ROUTES.map((r) => (
                  <option key={r.id} value={r.id}>
                    {t(r.days)} — {t(r.title)}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-muted">{t({ ru: "Дата", en: "Date" })}</span>
              <input type="date" value={date} onFocus={(e) => (e.currentTarget.min = new Date().toISOString().slice(0, 10))} onChange={(e) => setDate(e.target.value)} className={field} />
            </label>
            <div>
              <span className="mb-2 block text-sm font-bold text-muted">{t({ ru: "Сколько вас", en: "Travellers" })}</span>
              <div className="flex items-center justify-between rounded-2xl border-2 border-line px-2 py-1.5">
                <button type="button" aria-label="Меньше" onClick={() => setPeople((p) => Math.max(1, p - 1))} className="grid size-10 place-items-center rounded-full hover:bg-sky-soft">
                  <Minus size={16} />
                </button>
                <span className="text-lg font-extrabold tabular-nums">{people}</span>
                <button type="button" aria-label="Больше" onClick={() => setPeople((p) => Math.min(50, p + 1))} className="grid size-10 place-items-center rounded-full hover:bg-sky-soft">
                  <Plus size={16} />
                </button>
              </div>
            </div>
            <fieldset className="sm:col-span-2">
              <legend className="mb-2 text-sm font-bold text-muted">{t({ ru: "Пожелания", en: "Extras" })}</legend>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    ["meals", t({ ru: "Питание и проживание пакетом", en: "Meals & accommodation" })],
                    ["english", t({ ru: "Нужен переводчик", en: "Translator" })],
                    ["kids", t({ ru: "Едем с детьми", en: "With kids" })],
                  ] as const
                ).map(([k, label]) => (
                  <button
                    key={k}
                    type="button"
                    aria-pressed={extra[k]}
                    onClick={() => toggle(k)}
                    className={`press rounded-full border-2 px-4 py-2 text-sm font-bold ${extra[k] ? "border-sky bg-sky text-white" : "border-line hover:border-sky/40"}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>
            <label className="block sm:col-span-2">
              <span className="mb-2 block text-sm font-bold text-muted">{t({ ru: "Комментарий", en: "Comment" })}</span>
              <input value={comment} onChange={(e) => setComment(e.target.value)} placeholder={t({ ru: "Например: хотим рассвет на Чарыне", en: "E.g. we’d love sunrise at Charyn" })} className={field} />
            </label>
          </div>

          <div className="mt-6 rounded-2xl bg-cream p-4 text-sm leading-relaxed text-ink/80">
            <span className="mb-1 block text-xs font-extrabold uppercase tracking-wider text-muted">{t({ ru: "Сообщение", en: "Message" })}</span>
            {text}
          </div>

          <a
            href={wa(text)}
            target="_blank"
            rel="noopener"
            className="press mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-wa py-4 text-[17px] font-extrabold text-white shadow-[0_14px_30px_-12px_rgb(31_174_85/0.8)] hover:brightness-105"
          >
            <MessageCircle size={20} /> {t({ ru: "Узнать цену в WhatsApp", en: "Get a price on WhatsApp" })}
          </a>
        </div>
      </div>
    </section>
  );
}
