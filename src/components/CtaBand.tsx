import Image from "next/image";
import ButtonLink from "./ButtonLink";
import Reveal from "./Reveal";
import { img } from "@/lib/images";
import { site, telHref } from "@/lib/site";

export default function CtaBand() {
  return (
    <section className="relative isolate overflow-hidden bg-ink py-24 sm:py-32">
      <Image src={img.cuisineComptoir} alt="" fill sizes="100vw" className="-z-10 object-cover object-[50%_40%] opacity-30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-brand/40" />
      <div className="container-x flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
        <Reveal className="max-w-3xl">
          <span className="eyebrow">Votre projet commence ici</span>
          <h2 className="mt-5 font-display text-4xl font-extrabold uppercase leading-[1.02] text-white sm:text-5xl lg:text-6xl">
            Parlons de votre <span className="text-brand">projet</span>.
          </h2>
          <p className="mt-6 text-lg text-white/70">
            Décrivez-nous vos travaux : nous vous recontacterons pour planifier une visite et vous remettre une soumission détaillée.
          </p>
        </Reveal>
        <Reveal delay={150} className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/contact">Demander une soumission</ButtonLink>
          {site.phone ? (
            <ButtonLink href={telHref(site.phone)} variant="outline">{site.phone}</ButtonLink>
          ) : (
            <ButtonLink href={`mailto:${site.email}`} variant="outline">Écrivez-nous</ButtonLink>
          )}
        </Reveal>
      </div>
    </section>
  );
}
