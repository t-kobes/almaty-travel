import Image from "next/image";
import { ArrowUpRight, Check, MessageCircle, Plus } from "lucide-react";
import { EMAIL, FAQ, GOOGLE_REVIEWS, INCLUDED, INSTAGRAM, PHONE, PHONE_HREF, REVIEWS, SNOW_SCHOOL, wa } from "@/lib/data";
import { Logo } from "./Logo";

export function Included() {
  return (
    <section id="included" className="mx-auto max-w-[1240px] px-4 py-24 sm:px-6 lg:px-8 lg:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="relative">
          <div className="reveal relative aspect-[4/5] max-w-[480px] overflow-hidden rounded-[32px]">
            <Image src="/photos/charyn-canyon-walk.webp" alt="Гости гуляют по Чарынскому каньону" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <div className="float absolute -bottom-6 right-0 w-[46%] overflow-hidden rounded-2xl border-[6px] border-paper shadow-xl sm:right-6">
            <div className="relative aspect-[4/3]">
              <Image src="/photos/cabin-laugh.jpg" alt="Пара смеётся на привале в горах" fill sizes="25vw" className="object-cover" />
            </div>
          </div>
        </div>
        <div className="reveal">
          <h2 className="display text-[clamp(30px,3.6vw,48px)]">Всё включено, кроме сюрпризов</h2>
          <p className="mt-4 text-lg text-ink/75">Едете только своей компанией на нашем внедорожнике — без сборных автобусов и спешки.</p>
          <ul className="mt-8 space-y-3">
            {INCLUDED.map((t) => (
              <li key={t} className="flex items-start gap-3 rounded-2xl bg-white px-4 py-3.5 shadow-sm">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-sky text-white">
                  <Check size={16} strokeWidth={3} />
                </span>
                <span className="pt-0.5 font-semibold">{t}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 rounded-2xl bg-cream px-4 py-3 text-sm text-ink/80">Питание и проживание — отдельно или пакетом All inclusive.</p>
        </div>
      </div>
    </section>
  );
}

const GALLERY = [
  { src: "/photos/altyn-emel-singing-dune-ridge-people.webp", alt: "Гости поднимаются на Поющий бархан", cls: "row-span-2" },
  { src: "/photos/kolsay-lake-boat-ride.webp", alt: "Лодка на озере Кольсай", cls: "" },
  { src: "/photos/charyn-group-in-canyon.webp", alt: "Группа в Чарынском каньоне", cls: "row-span-2" },
  { src: "/photos/charyn-eagle-handler.webp", alt: "Беркутчи с орлом у Чарына", cls: "" },
  { src: "/photos/saty-guesthouse-dinner.webp", alt: "Домашний ужин в гостевом доме в Саты", cls: "" },
  { src: "/photos/altyn-emel-horses-steppe.webp", alt: "Лошади в степи Алтын-Эмеля", cls: "" },
];

export function Gallery() {
  return (
    <section className="mx-auto max-w-[1240px] px-4 pb-24 sm:px-6 lg:px-8">
      <h2 className="reveal display text-[clamp(30px,3.6vw,48px)]">Так выглядят наши поездки</h2>
      <div className="mt-10 grid auto-rows-[170px] grid-cols-2 gap-3 sm:auto-rows-[210px] lg:grid-cols-4">
        {GALLERY.map((g) => (
          <figure key={g.src} className={`group relative overflow-hidden rounded-2xl ${g.cls}`}>
            <Image src={g.src} alt={g.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
          </figure>
        ))}
      </div>
      <a href={INSTAGRAM} target="_blank" rel="noopener" className="mt-6 inline-flex items-center gap-1 font-bold text-sky hover:underline">
        Больше фото в Instagram @kazakhstan_travel <ArrowUpRight size={16} />
      </a>
    </section>
  );
}

export function Reviews() {
  return (
    <section id="reviews" className="bg-cream">
      <div className="mx-auto max-w-[1240px] px-4 py-24 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="reveal display text-[clamp(30px,3.6vw,48px)]">Что пишут гости</h2>
          <a href={GOOGLE_REVIEWS} target="_blank" rel="noopener" className="press inline-flex w-fit items-center gap-2 rounded-full border-2 border-ink/15 bg-white px-5 py-3 font-extrabold hover:border-sky">
            Все отзывы в Google <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {REVIEWS.map((r, i) => (
            <figure key={r.author} style={{ ["--i" as string]: i }} className="reveal rounded-[28px] bg-white p-7 shadow-sm sm:p-9">
              <blockquote className="display text-[clamp(20px,2vw,26px)] font-semibold leading-snug">“{r.text}”</blockquote>
              <figcaption className="mt-5 text-sm font-semibold text-muted">
                {r.author} · Google · {r.date}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted">Короткие цитаты из отзывов Google. Полные отзывы и актуальный рейтинг — в Google Картах.</p>
      </div>
    </section>
  );
}

export function Winter() {
  return (
    <section id="winter" className="mx-auto max-w-[1240px] px-4 py-24 sm:px-6 lg:px-8">
      <div className="reveal relative overflow-hidden rounded-[32px] bg-[#0b0b0c] text-white">
        <Image src="/photos/winter-ski.jpg" alt="Лыжники на склоне Шымбулака" fill sizes="100vw" className="object-cover opacity-55" />
        <div className="relative grid gap-8 bg-gradient-to-r from-[#0b0b0c] via-[#0b0b0c]/80 to-transparent p-8 sm:p-12 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p className="inline-flex rounded-full bg-[#f1ed0e] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-black">Зимой</p>
            <h2 className="display mt-5 text-[clamp(28px,3.4vw,44px)]">Горы зимой — тоже с нами</h2>
            <p className="mt-4 max-w-lg text-lg text-white/80">
              Зимние туры, Шымбулак и уроки сноуборда и горных лыж с инструктором в нашей школе — Almaty Snowboard School.
            </p>
          </div>
          <a
            href={SNOW_SCHOOL}
            target="_blank"
            rel="noopener"
            className="press inline-flex w-fit items-center gap-2 justify-self-start rounded-full bg-[#f1ed0e] px-7 py-4 font-extrabold text-black lg:justify-self-end"
          >
            Записаться на урок <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="mx-auto grid max-w-[1240px] gap-10 px-4 pb-24 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
      <div className="reveal">
        <h2 className="display text-[clamp(30px,3.6vw,48px)]">Частые вопросы</h2>
        <a href={wa("Здравствуйте! У меня вопрос по туру.")} target="_blank" rel="noopener" className="mt-5 inline-flex items-center gap-2 font-bold text-wa">
          <MessageCircle size={18} /> Спросить в WhatsApp
        </a>
      </div>
      <div className="reveal divide-y divide-line rounded-[28px] bg-white px-6 shadow-sm">
        {FAQ.map((f) => (
          <details key={f.q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-extrabold [&::-webkit-details-marker]:hidden">
              {f.q}
              <Plus size={20} className="shrink-0 text-sky transition-transform group-open:rotate-45" />
            </summary>
            <p className="mt-3 leading-relaxed text-ink/75">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <Logo className="[&_.text-muted]:text-white/60" />
          <p className="mt-4 max-w-xs text-sm text-white/65">Частные туры из Алматы на внедорожнике с гидом-водителем. Работаем с 2011 года, летом и зимой.</p>
        </div>
        <div className="space-y-2 text-sm">
          <a href={PHONE_HREF} className="block text-lg font-extrabold hover:text-sun">
            {PHONE}
          </a>
          <a href={wa("Здравствуйте!")} target="_blank" rel="noopener" className="block text-white/80 hover:text-white">
            WhatsApp
          </a>
          <a href={`mailto:${EMAIL}`} className="block text-white/80 hover:text-white">
            {EMAIL}
          </a>
        </div>
        <div className="space-y-2 text-sm text-white/65">
          <a href={INSTAGRAM} target="_blank" rel="noopener" className="block hover:text-white">
            Instagram @kazakhstan_travel
          </a>
          <a href={SNOW_SCHOOL} target="_blank" rel="noopener" className="block hover:text-white">
            Almaty Snowboard School
          </a>
          <p className="pt-4">© 2011–2026 Kazakhstan Travel</p>
        </div>
      </div>
    </footer>
  );
}
