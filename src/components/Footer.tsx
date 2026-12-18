import Link from "next/link";
import Logo from "./Logo";
import { nav, site, telHref } from "@/lib/site";
import { services } from "@/lib/content";
import { Mail, Phone, Pin, Shield } from "./Icons";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative bg-ink pb-28 pt-20 text-white/70 lg:pb-10">
      <div className="absolute inset-x-0 top-0 h-[3px] bg-brand" />
      <div className="container-x grid gap-12 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo />
          <p className="mt-6 max-w-sm leading-relaxed">
            {site.legalName} — entrepreneur général en construction et rénovation résidentielle et commerciale, au service des {site.serviceArea}.
          </p>
          <p className="mt-6 inline-flex items-center gap-2 border border-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white">
            <Shield className="h-4 w-4 text-brand" /> Licence RBQ {site.rbq}
          </p>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-white">Navigation</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {nav.map((n) => (
              <li key={n.href}><Link href={n.href} className="transition-colors hover:text-white">{n.label}</Link></li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-white">Services</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {services.map((s) => (
              <li key={s.slug}><Link href={`/services#${s.slug}`} className="transition-colors hover:text-white">{s.title}</Link></li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-white">Nous joindre</h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li>
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 transition-colors hover:text-white">
                <Mail className="h-4 w-4 text-brand" /> {site.email}
              </a>
            </li>
            {site.phone && (
              <li>
                <a href={telHref(site.phone)} className="flex items-center gap-3 transition-colors hover:text-white">
                  <Phone className="h-4 w-4 text-brand" /> {site.phone}
                </a>
              </li>
            )}
            <li className="flex items-start gap-3"><Pin className="mt-0.5 h-4 w-4 shrink-0 text-brand" /> {site.serviceArea}</li>
          </ul>
        </div>
      </div>

      <div className="container-x mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} {site.legalName} Tous droits réservés.</p>
        <div className="flex gap-6">
          <Link href="/politique-de-confidentialite" className="hover:text-white">Politique de confidentialité</Link>
          {process.env.NEXT_PUBLIC_GA_ID && (
            <button type="button" data-open-consent className="hover:text-white">Témoins (cookies)</button>
          )}
        </div>
      </div>
    </footer>
  );
}
