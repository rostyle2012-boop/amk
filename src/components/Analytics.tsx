"use client";

import Script from "next/script";
import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";

/**
 * Google Analytics 4 + bannière de consentement (Loi 25 du Québec).
 * GA n'est chargé QU'APRÈS l'acceptation de l'utilisateur.
 * Définissez NEXT_PUBLIC_GA_ID (ex. G-XXXXXXXXXX) dans vos variables d'environnement.
 */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const KEY = "amk-consent";
const EVENT = "amk-consent-change";

const subscribe = (cb: () => void) => {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
};
const read = () => {
  try {
    return localStorage.getItem(KEY) ?? "unset";
  } catch {
    return "unset";
  }
};
const write = (v: string | null) => {
  try {
    if (v === null) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, v);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
};

export default function Analytics() {
  // "ssr" pendant le rendu serveur → aucune bannière, aucun script.
  const choice = useSyncExternalStore(subscribe, read, () => "ssr");

  useEffect(() => {
    // Lien « Témoins (cookies) » du pied de page : rouvre la bannière.
    const reopen = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("[data-open-consent]")) write(null);
    };
    document.addEventListener("click", reopen);
    return () => document.removeEventListener("click", reopen);
  }, []);

  const decide = (c: "granted" | "denied") => write(c);

  if (!GA_ID) return null; // Aucun suivi configuré → pas de bannière nécessaire.

  return (
    <>
      {choice === "granted" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
          </Script>
        </>
      )}

      {choice === "unset" && (
        <div role="dialog" aria-live="polite" aria-label="Consentement aux témoins"
          className="fixed inset-x-3 bottom-20 z-[60] mx-auto max-w-xl border-l-4 border-brand bg-white p-6 shadow-2xl sm:bottom-6 lg:inset-x-auto lg:left-6">
          <p className="text-sm leading-relaxed text-ink/80">
            Nous utilisons des témoins de mesure d&apos;audience (Google Analytics) afin d&apos;améliorer notre site.
            Ils ne sont activés qu&apos;avec votre accord. <Link href="/politique-de-confidentialite" className="underline">En savoir plus</Link>
          </p>
          <div className="mt-4 flex gap-3">
            <button onClick={() => decide("granted")} className="bg-ink px-5 py-2.5 text-xs font-bold uppercase tracking-[0.15em] text-white hover:bg-brand">Accepter</button>
            <button onClick={() => decide("denied")} className="border border-ink/20 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.15em] text-ink hover:border-ink">Refuser</button>
          </div>
        </div>
      )}
    </>
  );
}

/** Envoie un événement GA4 si Analytics est actif (ex. soumission de formulaire). */
export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  const w = window as unknown as { gtag?: (...a: unknown[]) => void };
  w.gtag?.("event", name, params);
}
