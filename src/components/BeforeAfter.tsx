"use client";

import Image from "next/image";
import { useState } from "react";

/** Comparateur avant/après avec curseur glissant (souris, tactile et clavier). */
export default function BeforeAfter({ before, after, title }: { before: string; after: string; title: string }) {
  const [pos, setPos] = useState(50);

  return (
    <figure className="group">
      <div className="relative aspect-[4/3] select-none overflow-hidden bg-graphite sm:aspect-[16/10]">
        <Image src={after} alt={`${title} — après`} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image src={before} alt={`${title} — avant`} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover grayscale-[35%]" />
        </div>

        <span className="absolute left-4 top-4 bg-ink/80 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-white">Avant</span>
        <span className="absolute right-4 top-4 bg-brand px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-white">Après</span>

        <div className="pointer-events-none absolute inset-y-0 w-[2px] bg-white" style={{ left: `${pos}%` }}>
          <div className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white bg-ink/70 text-white shadow-xl backdrop-blur">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 6-6 6 6 6M15 6l6 6-6 6" /></svg>
          </div>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`Comparer avant et après : ${title}`}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <figcaption className="mt-4 flex items-center justify-between">
        <span className="font-display text-lg font-bold uppercase text-ink">{title}</span>
        <span className="text-xs uppercase tracking-[0.2em] text-smoke">Glissez pour comparer</span>
      </figcaption>
    </figure>
  );
}
