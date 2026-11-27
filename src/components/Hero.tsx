"use client";

import Image from "next/image";
import { ArrowDown, MessageCircle, Quote } from "lucide-react";
import { REVIEWS, wa } from "@/lib/data";
import { useLang } from "@/lib/i18n";
import { RotatingWord } from "./RotatingWord";

const TRUST = [
  { k: { ru: "с 2011", en: "since 2011" }, v: { ru: "года возим гостей", en: "hosting guests" } },
  { k: { ru: "700–1000", en: "700–1000" }, v: { ru: "гостей в год", en: "guests a year" } },
  { k: { ru: "4×4", en: "4×4" }, v: { ru: "только ваша компания", en: "your group only" } },
];

export function Hero() {
  const { lang, t } = useLang();
  return (
    <section id="top" className="relative overflow-hidden bg-[linear-gradient(180deg,#d7ecff_0%,#eef7ff_45%,var(--paper)_100%)] pt-28 lg:pt-32">
      {/* силуэт гор, как в шапке старого сайта */}
      <svg aria-hidden viewBox="0 0 1440 220" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[180px] w-full text-paper">
        <path d="M0 160 L120 96 L210 140 L330 52 L450 128 L560 80 L690 150 L810 70 L930 132 L1050 60 L1180 136 L1300 90 L1440 140 L1440 220 L0 220 Z" fill="#c7e0f5" opacity="0.6" />
        <path d="M0 190 L150 130 L260 170 L400 110 L520 168 L660 120 L790 180 L940 118 L1080 176 L1220 126 L1440 178 L1440 220 L0 220 Z" fill="currentColor" />
      </svg>

      <div className="relative mx-auto grid max-w-[1240px] items-center gap-12 px-4 pb-24 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:px-8 lg:pb-32">
        <div>
          <p className="rise inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-bold text-sky shadow-sm">
            <span className="size-2 rounded-full bg-sun" /> {t({ ru: "Летом и зимой · Алматы и окрестности", en: "Summer & winter · Almaty and beyond" })}
          </p>
          <h1 className="rise display mt-6 text-[clamp(36px,4.6vw,64px)] font-semibold leading-[1.02] tracking-[-0.035em]" style={{ animationDelay: "0.08s" }}>
            <span className="block">{t({ ru: "Частные туры из\u00a0Алматы", en: "Private tours from\u00a0Almaty" })}</span>
            <span className="relative block text-sky">
              <RotatingWord key={lang} words={lang === "ru" ? ["на Чарын", "на Кольсай", "на Каинды", "в Алтын-Эмель"] : ["to Charyn", "to Kolsai", "to Kaindy", "to Altyn-Emel"]} />
              {/* «от руки» солнечная черта под направлением */}
              <svg aria-hidden viewBox="0 0 320 18" preserveAspectRatio="none" className="absolute -bottom-[0.22em] left-0 h-[0.24em] w-[min(100%,7.2em)]">
                <path d="M4 12 C 70 4, 150 4, 316 9" fill="none" stroke="#f5a524" strokeWidth="7" strokeLinecap="round" pathLength={1} className="underline-draw" />
              </svg>
            </span>
          </h1>
          <p className="rise mt-6 max-w-[540px] text-lg leading-relaxed text-ink/80" style={{ animationDelay: "0.16s" }}>
            {t({ ru: "На внедорожнике 4×4 с гидом-водителем. Встретим в отеле и поедем только вашей компанией — в вашем темпе.", en: "By 4×4 with a driver-guide. We pick you up at your hotel and travel with your group only — at your pace." })}
          </p>
          <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "0.24s" }}>
            <a
              href={wa(t({ ru: "Здравствуйте! Хочу подобрать тур из Алматы.", en: "Hello! I’d like to plan a tour from Almaty." }))}
              target="_blank"
              rel="noopener"
              className="press inline-flex items-center gap-2 rounded-full bg-wa px-7 py-4 text-[17px] font-extrabold text-white shadow-[0_14px_30px_-12px_rgb(31_174_85/0.8)] hover:brightness-105"
            >
              <MessageCircle size={20} /> {t({ ru: "Подобрать тур в WhatsApp", en: "Plan my tour on WhatsApp" })}
            </a>
            <a href="#routes" className="press inline-flex items-center gap-2 rounded-full border-2 border-sky/25 bg-white px-7 py-4 text-[17px] font-extrabold text-sky hover:border-sky">
              {t({ ru: "Смотреть маршруты", en: "See routes" })} <ArrowDown size={18} />
            </a>
          </div>
          <dl className="rise mt-10 grid max-w-[540px] grid-cols-3 gap-3" style={{ animationDelay: "0.32s" }}>
            {TRUST.map((x) => (
              <div key={x.k.ru} className="rounded-2xl bg-white/80 px-4 py-3 shadow-sm">
                <dt className="display text-xl text-sky sm:text-2xl">{t(x.k)}</dt>
                <dd className="mt-1 text-xs font-semibold leading-snug text-muted sm:text-sm">{t(x.v)}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Коллаж: живые лица + места, куда поедете */}
        <div className="relative mx-auto w-full max-w-[560px] pb-10">
          <div aria-hidden className="sunrise pointer-events-none absolute -right-16 -top-20 size-[380px] rounded-full bg-[radial-gradient(circle,#ffd98a_0%,#f5a524_45%,rgba(245,165,36,0)_70%)] opacity-80 blur-[6px]" />
          <div className="rise relative aspect-[5/4] overflow-hidden rounded-[32px] shadow-[0_40px_80px_-40px_rgb(18_50_74/0.6)]" style={{ animationDelay: "0.1s" }}>
            <Image src="/photos/friends-lake.jpg" alt={t({ ru: "Компания друзей радуется у горного озера", en: "Friends having fun by a mountain lake" })} fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
          <div className="float absolute -bottom-2 -left-4 w-[42%] rotate-[-4deg] overflow-hidden rounded-2xl border-[6px] border-white shadow-xl sm:-left-10">
            <div className="relative aspect-[3/4]">
              <Image src="/photos/kolsay-lake-catamaran.webp" alt={t({ ru: "Прогулка на катамаране по озеру Кольсай", en: "A pedal boat ride on Kolsai Lake" })} fill sizes="20vw" className="object-cover" />
            </div>
          </div>
          <div className="rise absolute -bottom-4 right-2 z-10 w-[58%] rounded-2xl bg-white p-4 shadow-xl sm:-right-6" style={{ animationDelay: "0.7s" }}>
            <div className="flex items-center justify-between text-sm font-extrabold">
              <span>{t({ ru: "Алматы", en: "Almaty" })}</span>
              <span className="text-sky">{t({ ru: "Чарын", en: "Charyn" })}</span>
            </div>
            <svg aria-hidden viewBox="0 0 200 24" className="mt-2 h-6 w-full">
              <path d="M8 16 Q 100 -4 192 16" fill="none" stroke="#dcefff" strokeWidth="4" strokeLinecap="round" />
              <path d="M8 16 Q 100 -4 192 16" fill="none" stroke="#0a6bb5" strokeWidth="4" strokeLinecap="round" strokeDasharray="2 10" className="road-run" />
              <circle cx="8" cy="16" r="5" fill="#f5a524" />
              <circle cx="192" cy="16" r="5" fill="#0a6bb5" />
            </svg>
            <p className="mt-2 text-xs font-semibold text-muted">{t({ ru: "1 день · внедорожник 4×4 · гид-водитель", en: "1 day · 4×4 SUV · driver-guide" })}</p>
          </div>
          <div className="rise absolute -right-2 top-6 w-[62%] rounded-2xl bg-white p-4 shadow-xl sm:-right-8" style={{ animationDelay: "0.5s" }}>
            <p className="flex items-center gap-1.5 text-xs font-bold text-muted">
              <Quote size={14} className="text-sun" /> {t({ ru: "Отзыв в Google", en: "Google review" })}
            </p>
            <p className="mt-2 text-sm font-semibold leading-snug">“{REVIEWS[1].text}”</p>
            <p className="mt-1 text-xs text-muted">{REVIEWS[1].author} · {REVIEWS[1].date}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
