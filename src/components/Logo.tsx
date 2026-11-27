"use client";

import { useLang } from "@/lib/i18n";

export function Logo({ className = "" }: { className?: string }) {
  const { t } = useLang();
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg width="34" height="34" viewBox="0 0 64 64" aria-hidden>
        <circle cx="32" cy="28" r="13" fill="#f5a524" />
        <path d="M2 54 L20 34 L31 45 L42 30 L62 54 Z" fill="#0a6bb5" />
        <path d="M37 37 L42 30 L47 37 Z" fill="#fbfaf6" />
      </svg>
      <span className="leading-none">
        <span className="display block text-[15px] font-bold tracking-tight">Kazakhstan Travel</span>
        <span className="mt-1 block text-[11px] font-semibold text-muted">{t({ ru: "частные туры · с 2011", en: "private tours · since 2011" })}</span>
      </span>
    </span>
  );
}
