import Image from "next/image";
import { ArrowDown, MessageCircle, Quote } from "lucide-react";
import { REVIEWS, wa } from "@/lib/data";

const TRUST = [
  { k: "с 2011", v: "года возим гостей" },
  { k: "700–1000", v: "гостей в год" },
  { k: "4×4", v: "только ваша компания" },
];

export function Hero() {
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
            <span className="size-2 rounded-full bg-sun" /> Летом и зимой · Алматы и окрестности
          </p>
          <h1 className="rise display mt-6 text-[clamp(34px,4.6vw,62px)]" style={{ animationDelay: "0.08s" }}>
            Частные туры из&nbsp;Алматы <span className="text-sky">на&nbsp;внедорожнике с&nbsp;гидом</span>
          </h1>
          <p className="rise mt-6 max-w-[540px] text-lg leading-relaxed text-ink/80" style={{ animationDelay: "0.16s" }}>
            Чарын, Кольсай, Каинды и Алтын-Эмель — только ваша компания. Гид-водитель встречает в отеле и строит день в вашем темпе.
          </p>
          <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "0.24s" }}>
            <a
              href={wa("Здравствуйте! Хочу подобрать тур из Алматы.")}
              target="_blank"
              rel="noopener"
              className="press inline-flex items-center gap-2 rounded-full bg-wa px-7 py-4 text-[17px] font-extrabold text-white shadow-[0_14px_30px_-12px_rgb(31_174_85/0.8)] hover:brightness-105"
            >
              <MessageCircle size={20} /> Подобрать тур в WhatsApp
            </a>
            <a href="#routes" className="press inline-flex items-center gap-2 rounded-full border-2 border-sky/25 bg-white px-7 py-4 text-[17px] font-extrabold text-sky hover:border-sky">
              Смотреть маршруты <ArrowDown size={18} />
            </a>
          </div>
          <dl className="rise mt-10 grid max-w-[540px] grid-cols-3 gap-3" style={{ animationDelay: "0.32s" }}>
            {TRUST.map((t) => (
              <div key={t.k} className="rounded-2xl bg-white/80 px-4 py-3 shadow-sm">
                <dt className="display text-xl text-sky sm:text-2xl">{t.k}</dt>
                <dd className="mt-1 text-xs font-semibold leading-snug text-muted sm:text-sm">{t.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Коллаж: живые лица + места, куда поедете */}
        <div className="relative mx-auto w-full max-w-[560px] pb-10">
          <div className="rise relative aspect-[5/4] overflow-hidden rounded-[32px] shadow-[0_40px_80px_-40px_rgb(18_50_74/0.6)]" style={{ animationDelay: "0.1s" }}>
            <Image src="/photos/friends-lake.jpg" alt="Компания друзей радуется у горного озера" fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
          <div className="float absolute -bottom-2 -left-4 w-[42%] rotate-[-4deg] overflow-hidden rounded-2xl border-[6px] border-white shadow-xl sm:-left-10">
            <div className="relative aspect-[3/4]">
              <Image src="/photos/kolsay-lake-catamaran.webp" alt="Прогулка на катамаране по озеру Кольсай" fill sizes="20vw" className="object-cover" />
            </div>
          </div>
          <div className="rise absolute -right-2 top-6 w-[62%] rounded-2xl bg-white p-4 shadow-xl sm:-right-8" style={{ animationDelay: "0.5s" }}>
            <p className="flex items-center gap-1.5 text-xs font-bold text-muted">
              <Quote size={14} className="text-sun" /> Отзыв в Google
            </p>
            <p className="mt-2 text-sm font-semibold leading-snug">“{REVIEWS[1].text}”</p>
            <p className="mt-1 text-xs text-muted">{REVIEWS[1].author} · {REVIEWS[1].date}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
