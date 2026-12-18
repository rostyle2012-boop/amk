"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { nav, site, telHref } from "@/lib/site";
import { Phone } from "./Icons";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Ferme le menu mobile lors d'un changement de page
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* La barre porte le flou ; le menu mobile reste hors de cet élément (sinon il serait mal positionné). */}
      <div
        className={`transition-all duration-500 ${
          scrolled || open ? "bg-ink/95 py-3 shadow-[0_10px_40px_-15px_rgba(0,0,0,.6)] backdrop-blur-md" : "bg-transparent py-6"
        }`}
      >
      <div className="container-x flex items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Navigation principale" className="hidden items-center gap-7 lg:flex xl:gap-9">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`group relative whitespace-nowrap py-2 text-[13px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                isActive(item.href) ? "text-white" : "text-white/70 hover:text-white"
              }`}
            >
              {item.label}
              <span
                className={`absolute -bottom-0.5 left-0 h-[2px] bg-brand transition-all duration-300 ${
                  isActive(item.href) ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {site.phone && (
            <a href={telHref(site.phone)} className="hidden items-center gap-2 whitespace-nowrap text-sm font-semibold text-white 2xl:flex">
              <Phone className="h-4 w-4 text-brand" /> {site.phone}
            </a>
          )}
          <Link
            href="/contact"
            className="hidden whitespace-nowrap bg-brand px-5 py-3 text-xs md:inline-block lg:hidden xl:inline-block font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-brand-dark"
          >
            Demander une soumission
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className="relative grid h-11 w-11 place-items-center text-white lg:hidden"
          >
            <span className={`absolute h-[2px] w-6 bg-current transition-all duration-300 ${open ? "rotate-45" : "-translate-y-[7px]"}`} />
            <span className={`absolute h-[2px] w-6 bg-current transition-all duration-300 ${open ? "opacity-0" : ""}`} />
            <span className={`absolute h-[2px] w-6 bg-current transition-all duration-300 ${open ? "-rotate-45" : "translate-y-[7px]"}`} />
          </button>
        </div>
      </div>
      </div>

      {/* Menu mobile */}
      <div
        id="menu-mobile"
        className={`fixed inset-x-0 bottom-0 top-[68px] bg-ink transition-all duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Navigation mobile" className="container-x flex h-full flex-col justify-between pb-10 pt-8">
          <ul className="space-y-1">
            {nav.map((item, i) => (
              <li
                key={item.href}
                className={`transition-all duration-500 ${open ? "translate-x-0 opacity-100" : "-translate-x-6 opacity-0"}`}
                style={{ transitionDelay: open ? `${80 + i * 60}ms` : "0ms" }}
              >
                <Link
                  href={item.href}
                  className={`flex items-baseline gap-4 border-b border-white/10 py-5 font-display text-3xl font-extrabold uppercase ${
                    isActive(item.href) ? "text-brand" : "text-white"
                  }`}
                >
                  <span className="text-xs font-semibold text-white/40">0{i + 1}</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="space-y-3">
            <Link href="/contact" className="block bg-brand py-4 text-center text-sm font-bold uppercase tracking-[0.18em] text-white">
              Demander une soumission
            </Link>
            <a href={`mailto:${site.email}`} className="block text-center text-sm text-white/60">{site.email}</a>
          </div>
        </nav>
      </div>
    </header>
  );
}
