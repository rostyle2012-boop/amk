import Link from "next/link";
import LogoMark from "./LogoMark";

/** Logo officiel : emblème + nom. `light` = texte blanc (fonds foncés). */
export default function Logo({ light = true }: { light?: boolean }) {
  return (
    <Link href="/" aria-label="Groupe AMK — Accueil" className="group flex shrink-0 items-center gap-3 whitespace-nowrap">
      <LogoMark className="h-11 w-11 transition-transform duration-500 group-hover:scale-[1.04]" />
      <span className={`leading-none ${light ? "text-white" : "text-ink"}`}>
        <span className="block font-display text-lg font-extrabold uppercase tracking-[0.14em]">Groupe AMK</span>
        <span className="mt-1.5 block h-[2px] w-6 bg-brand" />
        <span className={`mt-1.5 block text-[10px] font-semibold uppercase tracking-[0.3em] ${light ? "text-white/65" : "text-smoke"}`}>
          Construction · Rénovation
        </span>
      </span>
    </Link>
  );
}
