"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { projectTypes } from "@/lib/content";
import { site, telHref } from "@/lib/site";
import { trackEvent } from "./Analytics";

type Status = "idle" | "sending" | "success" | "error" | "mailto";

/** Courriel pré-rempli : solution de rechange tant que l'envoi automatique n'est pas configuré. */
function buildMailto(d: Record<string, FormDataEntryValue>) {
  const v = (k: string) => String(d[k] ?? "").trim();
  const subject = `Demande de soumission — ${v("projectType") || "Projet"} — ${v("name")}`;
  const lines = [
    `Nom : ${v("name")}`,
    `Téléphone : ${v("phone")}`,
    `Courriel : ${v("email")}`,
    ...(v("city") ? [`Ville des travaux : ${v("city")}`] : []),
    `Type de projet : ${v("projectType")}`,
    "",
    "Description du projet :",
    v("description").slice(0, 1000),
  ];
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

const field =
  "peer w-full border-0 border-b-2 border-ink/15 bg-transparent px-0 pb-3 pt-6 text-base text-ink outline-none transition-colors placeholder:text-transparent focus:border-brand focus:ring-0";
const label =
  "pointer-events-none absolute left-0 top-6 text-sm text-ink/50 transition-all peer-focus:top-0 peer-focus:text-[11px] peer-focus:font-bold peer-focus:uppercase peer-focus:tracking-[0.2em] peer-focus:text-brand peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:font-bold peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.2em]";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [mailto, setMailto] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/soumission", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (res.status === 503) {
        // Envoi automatique pas encore configuré : on ouvre un courriel déjà rempli.
        const href = buildMailto(data);
        setMailto(href);
        setStatus("mailto");
        trackEvent("generate_lead", { project_type: data.projectType, method: "mailto" });
        window.location.href = href;
        return;
      }
      if (!res.ok) throw new Error(json.error || "Erreur d'envoi");
      setStatus("success");
      form.reset();
      trackEvent("generate_lead", { project_type: data.projectType });
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Erreur d'envoi");
    }
  }

  if (status === "success") {
    return (
      <div className="border-l-4 border-brand bg-bone p-10" role="status">
        <p className="eyebrow">Demande reçue</p>
        <h3 className="mt-4 font-display text-3xl font-extrabold uppercase text-ink">Merci!</h3>
        <p className="mt-4 text-ink/70">
          Votre demande de soumission a bien été envoyée. Un membre de notre équipe communiquera avec vous sous peu.
        </p>
        <button onClick={() => setStatus("idle")} className="mt-8 text-sm font-bold uppercase tracking-[0.18em] text-brand hover:underline">
          Envoyer une autre demande
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8" noValidate={false}>
      {/* Champ piège anti-robots (invisible pour les humains) */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Site web <input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="grid gap-8 sm:grid-cols-2">
        <div className="relative">
          <input id="name" name="name" required minLength={2} maxLength={100} autoComplete="name" placeholder="Nom" className={field} />
          <label htmlFor="name" className={label}>Nom complet *</label>
        </div>
        <div className="relative">
          <input id="phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" pattern="[0-9 ()+.\-]{10,20}" placeholder="Téléphone" className={field} />
          <label htmlFor="phone" className={label}>Téléphone *</label>
        </div>
      </div>

      <div className="grid gap-8 sm:grid-cols-2">
        <div className="relative">
          <input id="email" name="email" type="email" required autoComplete="email" maxLength={150} placeholder="Courriel" className={field} />
          <label htmlFor="email" className={label}>Courriel *</label>
        </div>
        <div className="relative">
          <input id="city" name="city" maxLength={80} autoComplete="address-level2" placeholder="Ville" className={field} />
          <label htmlFor="city" className={label}>Ville des travaux</label>
        </div>
      </div>

      <div>
        <label htmlFor="projectType" className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink/60">Type de projet *</label>
        <select id="projectType" name="projectType" required defaultValue="" className="mt-2 w-full border-0 border-b-2 border-ink/15 bg-transparent px-0 py-3 text-base text-ink outline-none focus:border-brand focus:ring-0">
          <option value="" disabled>Sélectionnez un type de projet</option>
          {projectTypes.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      <div className="relative">
        <textarea id="description" name="description" required minLength={10} maxLength={4000} rows={5} placeholder="Description" className={`${field} resize-y`} />
        <label htmlFor="description" className={label}>Description du projet * (travaux, échéancier, budget approximatif)</label>
      </div>

      <label className="flex items-start gap-3 text-sm text-ink/70">
        <input type="checkbox" name="consent" required className="mt-1 h-4 w-4 accent-[#d0202e]" />
        <span>
          J&apos;accepte que {site.name} utilise ces renseignements pour répondre à ma demande, conformément à la{" "}
          <Link href="/politique-de-confidentialite" className="underline">politique de confidentialité</Link>. *
        </span>
      </label>

      {status === "mailto" && (
        <div role="status" className="border-l-4 border-brand bg-bone p-6 text-ink">
          <p className="font-bold">Dernière étape : envoyez le courriel.</p>
          <p className="mt-2 text-sm text-ink/70">
            Votre application de courriel s&apos;est ouverte avec votre demande déjà remplie. Il ne reste qu&apos;à appuyer sur « Envoyer ».
          </p>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm font-bold uppercase tracking-[0.14em]">
            <a href={mailto} className="text-brand underline">Ouvrir mon courriel</a>
            <a href={telHref(site.phone)} className="text-ink underline">Ou appelez le {site.phone}</a>
          </div>
        </div>
      )}

      {status === "error" && (
        <div role="alert" className="border-l-4 border-brand bg-brand/5 p-4 text-sm text-ink">
          {message} — vous pouvez aussi nous écrire directement à{" "}
          <a href={`mailto:${site.email}`} className="font-semibold underline">{site.email}</a>.
        </div>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="group inline-flex w-full items-center justify-center gap-3 bg-brand px-8 py-5 text-sm font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-brand-dark disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? "Envoi en cours…" : "Envoyer ma demande"}
      </button>
    </form>
  );
}
