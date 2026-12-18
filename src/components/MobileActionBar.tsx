import Link from "next/link";
import { site, telHref } from "@/lib/site";
import { Mail, Phone } from "./Icons";

/** Barre d'action fixe en bas de l'écran sur téléphone. */
export default function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-white/10 bg-ink/95 backdrop-blur-md lg:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
      {site.phone && (
        <a href={telHref(site.phone)} className="flex items-center justify-center gap-2 py-4 text-xs font-bold uppercase tracking-[0.12em] text-white">
          <Phone className="h-4 w-4 text-brand" /> Appeler
        </a>
      )}
      <a href={`mailto:${site.email}`} className={`flex items-center justify-center gap-2 border-l border-white/10 py-4 text-xs font-bold uppercase tracking-[0.12em] text-white ${site.phone ? "" : "col-span-2"}`}>
        <Mail className="h-4 w-4 text-brand" /> Courriel
      </a>
      <Link href="/contact" className="flex items-center justify-center bg-brand py-4 text-xs font-bold uppercase tracking-[0.12em] text-white">
        Soumission
      </Link>
    </div>
  );
}
