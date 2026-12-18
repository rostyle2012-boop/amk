import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Gallery from "@/components/Gallery";
import BeforeAfter from "@/components/BeforeAfter";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/CtaBand";
import { img } from "@/lib/images";
import { beforeAfter, projects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Nos réalisations — Cuisines, salles de bain, escaliers et planchers",
  description:
    "Photos de projets terminés par Groupe AMK : cuisines, salles de bain, escaliers, planchers et espaces de vie, en construction neuve et en rénovation dans les Laurentides.",
  alternates: { canonical: "/realisations" },
};

export default function RealisationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Nos réalisations"
        title={<>Le travail bien fait<br /><span className="text-brand">se voit</span>.</>}
        intro="Quelques projets terminés : cuisines, salles de bain, escaliers, planchers et espaces de vie."
        image={img.cuisineIlot}
        position="50% 38%"
      />

      <section className="py-24 sm:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Galerie" title="Nos projets en images" />
          <div className="mt-12"><Gallery projects={projects} /></div>
        </div>
      </section>

      {beforeAfter.length > 0 && (
        <section className="bg-bone py-24 sm:py-28">
          <div className="container-x">
            <SectionHeading
              eyebrow="Avant / Après"
              title={<>La transformation, <span className="text-brand">en un coup d&apos;œil</span>.</>}
              intro="Glissez le curseur pour comparer l'état des lieux avant et après nos travaux."
            />
            <div className="mt-14 grid gap-12 lg:grid-cols-2">
              {beforeAfter.map((p, i) => (
                <Reveal key={p.title} delay={i * 120}>
                  <BeforeAfter {...p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
