"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "ru" | "en";
export type L = { ru: string; en: string };

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (s: L) => string };

const TITLES: L = {
  ru: "Kazakhstan Travel — частные туры из Алматы на внедорожнике с гидом",
  en: "Kazakhstan Travel — private tours from Almaty by 4×4 with a driver-guide",
};

const apply = (l: Lang) => {
  document.documentElement.lang = l;
  document.title = TITLES[l];
};

const LangContext = createContext<Ctx>({ lang: "ru", setLang: () => {}, t: (s) => s.ru });

// Сайт прежде всего для иностранцев: язык берём из выбора гостя, затем из браузера
export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("ru");

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("lang");
    } catch {}
    const fromUrl = new URLSearchParams(location.search).get("lang");
    const next = (fromUrl ?? saved ?? (navigator.language.toLowerCase().startsWith("ru") ? "ru" : "en")) as Lang;
    if (next === "en" || next === "ru") {
      apply(next);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- язык известен только в браузере
      setLangState(next);
    }
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    apply(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  };

  return <LangContext.Provider value={{ lang, setLang, t: (s) => s[lang] }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
