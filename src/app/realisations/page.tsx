import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Gallery from "@/components/Gallery";
import BeforeAfter from "@/components/BeforeAfter";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/CtaBand";
import { img } from "@/lib/images";
import { beforeAfter, projectSteps, projects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Nos réalisations — Projets résidentiels, multilogements et commerciaux",
  description:
    "Photos de chantiers de Groupe AMK : cuisines, salles de bain, escaliers, planchers, rénovations d'immeubles multilogements et aménagements commerciaux, de la démolition à la finition.",
  alternates: { canonical: "/realisations" },
};

export default function RealisationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Nos réalisations"
        title={<>Le travail bien fait<br /><span className="text-brand">se voit</span>.</>}
        intro="Des photos prises sur nos chantiers : projets résidentiels, immeubles multilogements et locaux commerciaux."
        image={img.cuisineArmoires}
      />

      <section className="py-24 sm:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Galerie" title="Nos chantiers en images" />
          <div className="mt-12"><Gallery projects={projects} /></div>
        </div>
      </section>

      <section className="bg-bone py-24 sm:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Avant / Après"
            title={<>De la démolition à la <span className="text-brand">finition</span>.</>}
            intro="Rénovation complète de salles de bain dans un immeuble multilogement : chaque étape est exécutée et vérifiée par notre équipe."
          />
          <ol className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {projectSteps.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 110} className="group">
                <figure>
                  <div className="relative aspect-[3/4] overflow-hidden bg-graphite">
                    <Image
                      src={step.image}
                      alt={`${step.label} — ${step.title}`}
                      fill
                      sizes="(min-width:1024px) 25vw, 50vw"
                      className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105"
                    />
                    <span
                      className={`absolute left-3 top-3 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-white ${
                        i === projectSteps.length - 1 ? "bg-brand" : "bg-ink/85"
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>
                  <figcaption className="mt-4">
                    <span className="font-display text-sm font-bold text-brand">0{i + 1}</span>
                    <span className="mt-1 block font-display text-lg font-extrabold uppercase leading-tight text-ink">{step.title}</span>
                    <span className="mt-2 block text-sm leading-relaxed text-ink/60">{step.text}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </ol>

          {beforeAfter.length > 0 && (
            <div className="mt-20 grid gap-12 lg:grid-cols-2">
              {beforeAfter.map((p, i) => (
                <Reveal key={p.title} delay={i * 120}>
                  <BeforeAfter {...p} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
