"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { Project } from "@/lib/content";

/** Galerie filtrable avec visionneuse plein écran (flèches, Échap, balayage). */
export default function Gallery({ projects }: { projects: Project[] }) {
  // Filtres générés à partir des catégories présentes dans les projets
  const filters = ["Tous", ...Array.from(new Set(projects.map((p) => p.category)))];
  const [filter, setFilter] = useState("Tous");
  const [index, setIndex] = useState<number | null>(null);
  const list = filter === "Tous" ? projects : projects.filter((p) => p.category === filter);

  const close = useCallback(() => setIndex(null), []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + list.length) % list.length)), [list.length]);

  useEffect(() => {
    if (index === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [index, close, step]);

  const [touchX, setTouchX] = useState<number | null>(null);
  const current = index !== null ? list[index] : null;

  return (
    <div>
      <div role="tablist" aria-label="Filtrer les projets" className="mb-10 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={filter === f}
            onClick={() => { setFilter(f); setIndex(null); }}
            className={`px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] transition-colors ${
              filter === f ? "bg-ink text-white" : "border border-ink/15 text-ink/70 hover:border-ink hover:text-ink"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <ul className="grid auto-rows-[260px] gap-4 sm:grid-cols-2 sm:auto-rows-[280px] lg:grid-cols-3">
        {list.map((p, i) => (
          <li key={p.title} className={i === 0 ? "sm:col-span-2 lg:row-span-2" : ""}>
            <button
              onClick={() => setIndex(i)}
              className="group relative block h-full w-full overflow-hidden bg-graphite text-left"
              aria-label={`Agrandir : ${p.title}`}
            >
              <Image
                src={p.image}
                alt={`${p.title} — ${p.type}`}
                fill
                sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                className="object-cover object-[50%_40%] transition-transform duration-[1.4s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute bottom-0 left-0 p-6">
                <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-white/75">{p.category} · {p.type}</span>
                <span className="mt-2 block font-display text-xl font-extrabold uppercase text-white">{p.title}</span>
              </span>
              <span className="absolute right-0 top-0 h-0 w-0 border-l-[56px] border-t-[56px] border-l-transparent border-t-brand transition-all duration-500 group-hover:border-l-[72px] group-hover:border-t-[72px]" />
            </button>
          </li>
        ))}
      </ul>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/95 p-4 backdrop-blur"
          onClick={close}
          onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX === null) return;
            const dx = e.changedTouches[0].clientX - touchX;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
            setTouchX(null);
          }}
        >
          <div className="relative h-[75vh] w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
            <Image src={current.image} alt={current.title} fill sizes="100vw" className="object-contain" />
          </div>
          <div className="absolute bottom-6 left-0 right-0 text-center text-white">
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-brand">{current.category} · {current.type}</p>
            <p className="mt-1 font-display text-lg font-bold uppercase">{current.title}</p>
          </div>
          <button onClick={close} aria-label="Fermer" className="absolute right-4 top-4 grid h-12 w-12 place-items-center text-3xl text-white hover:text-brand">×</button>
          <button onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Photo précédente" className="absolute left-2 top-1/2 hidden h-14 w-14 -translate-y-1/2 place-items-center text-4xl text-white hover:text-brand sm:grid">‹</button>
          <button onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Photo suivante" className="absolute right-2 top-1/2 hidden h-14 w-14 -translate-y-1/2 place-items-center text-4xl text-white hover:text-brand sm:grid">›</button>
        </div>
      )}
    </div>
  );
}
