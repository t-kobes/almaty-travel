"use client";

import { MessageCircle, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { PHONE, PHONE_HREF, wa } from "@/lib/data";
import { useLang, type Lang } from "@/lib/i18n";
import { Logo } from "./Logo";

const NAV = [
  { href: "#routes", label: { ru: "Маршруты", en: "Routes" } },
  { href: "#included", label: { ru: "Что входит", en: "What’s included" } },
  { href: "#reviews", label: { ru: "Отзывы", en: "Reviews" } },
  { href: "#winter", label: { ru: "Зимой", en: "Winter" } },
  { href: "#faq", label: { ru: "Вопросы", en: "FAQ" } },
];

function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <div role="group" aria-label="Language" className="relative grid shrink-0 grid-cols-2 rounded-full border-2 border-line bg-white p-0.5 text-xs font-extrabold">
      <span
        aria-hidden
        className="absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-full bg-sky transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ transform: lang === "en" ? "translateX(100%)" : "none" }}
      />
      {(["ru", "en"] as Lang[]).map((l) => (
        <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)} className={`relative rounded-full px-2.5 py-1.5 uppercase transition-colors ${lang === l ? "text-white" : "text-ink/60 hover:text-ink"}`}>
          {l}
        </button>
      ))}
    </div>
  );
}

export function Header() {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 16);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "border-b border-line bg-paper/90 backdrop-blur-md" : "bg-transparent"}`}>
      <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#top" aria-label="Kazakhstan Travel — на главную">
          <Logo />
        </a>
        <nav className="hidden items-center gap-7 text-[15px] font-semibold lg:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="text-ink/75 transition-colors hover:text-sky">
              {t(n.label)}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2.5 sm:gap-3">
          <LangSwitch />
          <a href={PHONE_HREF} className="hidden items-center gap-2 text-[15px] font-bold xl:flex">
            <Phone size={16} className="text-sky" /> {PHONE}
          </a>
          <a
            href={wa(t({ ru: "Здравствуйте! Хочу подобрать тур из Алматы.", en: "Hello! I’d like to plan a tour from Almaty." }))}
            target="_blank"
            rel="noopener"
            aria-label="WhatsApp"
            className="press inline-flex shrink-0 items-center gap-2 rounded-full bg-wa px-3 py-2.5 text-sm font-extrabold text-white shadow-[0_8px_20px_-8px_rgb(31_174_85/0.7)] hover:brightness-105 sm:px-4"
          >
            <MessageCircle size={16} /> <span className="hidden sm:inline">{t({ ru: "Написать в", en: "Chat on" })} WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
}
