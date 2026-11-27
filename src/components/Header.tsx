"use client";

import { MessageCircle, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { PHONE, PHONE_HREF, wa } from "@/lib/data";
import { Logo } from "./Logo";

const NAV = [
  { href: "#routes", label: "Маршруты" },
  { href: "#included", label: "Что входит" },
  { href: "#reviews", label: "Отзывы" },
  { href: "#winter", label: "Зимой" },
  { href: "#faq", label: "Вопросы" },
];

export function Header() {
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
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href={PHONE_HREF} className="hidden items-center gap-2 text-[15px] font-bold xl:flex">
            <Phone size={16} className="text-sky" /> {PHONE}
          </a>
          <a
            href={wa("Здравствуйте! Хочу подобрать тур из Алматы.")}
            target="_blank"
            rel="noopener"
            className="press inline-flex items-center gap-2 rounded-full bg-wa px-4 py-2.5 text-sm font-extrabold text-white shadow-[0_8px_20px_-8px_rgb(31_174_85/0.7)] hover:brightness-105"
          >
            <MessageCircle size={16} /> <span className="hidden sm:inline">Написать в</span> WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
