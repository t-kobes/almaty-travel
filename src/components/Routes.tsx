"use client";

import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { useState } from "react";
import { PLACES, ROUTES, type PlaceId, type Route } from "@/lib/data";
import { useLang } from "@/lib/i18n";

export const ROUTE_EVENT = "trip:route";

// Плавная дуга через все остановки маршрута
function pathFor(stops: PlaceId[]) {
  const pts = stops.map((s) => PLACES[s]);
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    const mx = (a.x + b.x) / 2;
    const my = (a.y + b.y) / 2;
    const nx = -(b.y - a.y) * 0.18;
    const ny = (b.x - a.x) * 0.18;
    d += ` Q ${mx + nx} ${my + ny} ${b.x} ${b.y}`;
  }
  return d;
}

// Смещения подписей, чтобы они не наезжали на путь и друг на друга
const LABEL: Partial<Record<PlaceId, [number, number, "start" | "end" | "middle"]>> = {
  almaty: [-16, 5, "end"],
  bao: [0, 26, "middle"],
  altyn: [-14, 5, "end"],
  kaindy: [-14, 5, "end"],
  kolsai: [12, 18, "start"],
  saty: [14, 5, "start"],
};

function Map({ route }: { route: Route }) {
  const { t } = useLang();
  const active = new Set(route.stops);
  return (
    <svg viewBox="0 0 600 420" className="h-auto w-full" role="img" aria-label={`${t({ ru: "Схема маршрута", en: "Route map" })}: ${route.stops.map((s) => t(PLACES[s].name)).join(" → ")}`}>
      {/* горы Заилийского Алатау и пустыня Алтын-Эмеля — схематично */}
      <path d="M20 360 L70 318 L110 344 L160 300 L210 340 L260 306 L320 348 L380 312 L440 340 L500 300 L580 350 L580 420 L20 420 Z" fill="#dcefff" />
      <path d="M300 80 Q 360 50 470 70 Q 520 110 470 140 Q 380 160 320 130 Z" fill="#fff0cc" />
      <path d="M60 220 Q 220 190 330 210 T 580 200" fill="none" stroke="#b9dcf5" strokeWidth="6" strokeLinecap="round" />
      <text x="470" y="210" className="fill-[#7fb4d9] text-[11px] font-semibold">{t({ ru: "р. Или", en: "Ili River" })}</text>

      <path key={route.id} d={pathFor(route.stops)} pathLength={1} fill="none" stroke="#0a6bb5" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" className="route-path" style={{ ["--len" as string]: 1 }} />

      {(Object.keys(PLACES) as PlaceId[]).map((id) => {
        const p = PLACES[id];
        const on = active.has(id);
        const idx = route.stops.indexOf(id);
        return (
          <g key={`${route.id}-${id}`}>
            {id === "almaty" ? (
              <circle cx={p.x} cy={p.y} r="11" fill="#f5a524" stroke="#fff" strokeWidth="3" className="stop" />
            ) : (
              <circle cx={p.x} cy={p.y} r={on ? 8 : 5} fill={on ? "#0a6bb5" : "#9fb6c6"} stroke="#fff" strokeWidth="2.5" className={on ? "stop" : ""} style={{ animationDelay: `${0.25 + idx * 0.15}s` }} />
            )}
            <text
              x={p.x + (LABEL[id]?.[0] ?? 14)}
              y={p.y + (LABEL[id]?.[1] ?? 5)}
              textAnchor={LABEL[id]?.[2] ?? "start"}
              className={`text-[13px] ${on || id === "almaty" ? "fill-[#12324a] font-extrabold" : "fill-[#8aa0b0] font-semibold"}`}
            >
              {t(p.name)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function Routes() {
  const { t } = useLang();
  const [route, setRoute] = useState<Route>(ROUTES[0]);

  return (
    <section id="routes" className="mx-auto max-w-[1240px] px-4 py-24 sm:px-6 lg:px-8 lg:py-28">
      <div className="reveal max-w-2xl">
        <h2 className="display text-[clamp(30px,3.6vw,48px)]">{t({ ru: "Куда поедем?", en: "Where shall we go?" })}</h2>
        <p className="mt-4 text-lg text-ink/75">{t({ ru: "Выберите маршрут — на схеме видно, где побываете. Любой маршрут можно изменить под вас.", en: "Pick a route to see it on the map. Any route can be tailored to you." })}</p>
      </div>

      <div className="mt-10 grid items-start gap-6 lg:grid-cols-[1fr_1.05fr]">
        <ul className="min-w-0 space-y-2.5">
          {ROUTES.map((r) => {
            const on = r.id === route.id;
            return (
              <li key={r.id}>
                <button
                  type="button"
                  onClick={() => setRoute(r)}
                  aria-pressed={on}
                  className={`press group flex w-full items-center gap-4 rounded-2xl border-2 p-3 text-left ${
                    on ? "border-sky bg-white shadow-[0_18px_40px_-24px_rgb(10_107_181/0.7)]" : "border-transparent bg-white/70 hover:border-sky/30 hover:bg-white"
                  }`}
                >
                  <span className="relative size-16 shrink-0 overflow-hidden rounded-xl">
                    <Image src={r.photo} alt="" fill sizes="64px" className="object-cover" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-extrabold ${on ? "bg-sun text-ink" : "bg-cream text-ink/80"}`}>{t(r.days)}</span>
                    <span className="mt-1 block truncate font-extrabold">{t(r.title)}</span>
                    <span className="block truncate text-sm text-muted">{t(r.note)}</span>
                  </span>
                  <ArrowRight size={18} className={`shrink-0 transition-transform ${on ? "translate-x-0 text-sky" : "-translate-x-1 text-ink/30 group-hover:translate-x-0"}`} />
                </button>
              </li>
            );
          })}
        </ul>

        <div className="min-w-0 lg:sticky lg:top-24">
          <div className="overflow-hidden rounded-[28px] border border-line bg-white shadow-[0_30px_60px_-40px_rgb(18_50_74/0.5)]">
            <div className="relative aspect-[16/9]">
              <Image key={route.photo} src={route.photo} alt={t(route.title)} fill sizes="(min-width: 1024px) 50vw, 100vw" className="rise object-cover" />
              <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-sm font-extrabold">{t(route.days)}</span>
            </div>
            <div className="bg-cream/60 p-4">
              <Map route={route} />
            </div>
            <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-start gap-2 text-sm font-semibold text-ink/80">
                <MapPin size={18} className="mt-0.5 shrink-0 text-sky" />
                {route.stops.map((s) => t(PLACES[s].name)).join(" → ")}
              </p>
              <button
                type="button"
                onClick={() => {
                  window.dispatchEvent(new CustomEvent(ROUTE_EVENT, { detail: route.id }));
                  document.getElementById("trip")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="press shrink-0 rounded-full bg-sky px-6 py-3 font-extrabold text-white hover:brightness-110"
              >
                {t({ ru: "Узнать цену", en: "Get a price" })}
              </button>
            </div>
          </div>
          <p className="mt-2 text-xs text-muted">{t({ ru: "Схема не в масштабе.", en: "Map not to scale." })}</p>
        </div>
      </div>
    </section>
  );
}
