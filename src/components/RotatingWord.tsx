"use client";

import { useEffect, useState } from "react";

// Направление в заголовке сменяется снизу вверх; ширина держится по самому длинному слову
export function RotatingWord({ words, interval = 2400 }: { words: string[]; interval?: number }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % words.length), interval);
    return () => clearInterval(t);
  }, [words.length, interval]);

  return (
    <span className="relative inline-grid overflow-hidden pb-[0.12em] align-bottom">
      {words.map((w, k) => (
        <span
          key={w}
          aria-hidden={k !== i}
          className="col-start-1 row-start-1 whitespace-nowrap transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            transform: k === i ? "none" : k === (i - 1 + words.length) % words.length ? "translateY(-105%)" : "translateY(105%)",
            opacity: k === i ? 1 : 0,
          }}
        >
          {w}
        </span>
      ))}
    </span>
  );
}
