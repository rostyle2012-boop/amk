import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/CtaBand";
import { Shield } from "@/components/Icons";
import { img } from "@/lib/images";
import { values } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "À propos — Entrepreneur général licencié RBQ",
  description:
    "Découvrez Groupe AMK (Construction et rénovation AMK Inc.), entrepreneur général licencié RBQ dans les Laurentides : expérience, professionnalisme et satisfaction client.",
  alternates: { canonical: "/a-propos" },
};

const pillars = [
  { n: "01", title: "Expérience", text: "Une connaissance approfondie des techniques de construction, des matériaux et des exigences du climat québécois, mise au service de chaque chantier." },
  { n: "02", title: "Professionnalisme", text: "Soumissions détaillées, échéanciers respectés, chantiers propres et communication constante : nous traitons chaque projet avec rigueur." },
  { n: "03", title: "Qualité", text: "Des finitions soignées et des sous-traitants sélectionnés pour leur savoir-faire. Nous ne livrons que ce dont nous sommes fiers." },
];

export default function AProposPage() {
  return (
    <>
      <PageHero
        eyebrow="À propos"
        title={<>Une entreprise bâtie sur la <span className="text-brand">confiance</span>.</>}
        intro={`${site.legalName} — entrepreneur général en construction et rénovation, au service des ${site.serviceArea}.`}
        image={img.hallEntree}
        position="50% 40%"
      />

      <section className="py-24 sm:py-32">
        <div className="container-x grid gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading eyebrow="Qui sommes-nous" title={<>Groupe AMK, <span className="text-brand">bâtisseur</span> de projets durables.</>} />
            <Reveal delay={120} className="mt-8 space-y-5 text-lg leading-relaxed text-ink/70">
              <p>
                Groupe AMK est une entreprise de construction et de rénovation qui réalise des projets résidentiels et commerciaux dans les Laurentides et les environs. De la construction neuve à la rénovation complète, nous offrons un service clé en main à nos clients.
              </p>
              <p>
                Notre équipe coordonne l&apos;ensemble des intervenants — sous-traitants spécialisés, fournisseurs, professionnels — pour que chaque projet soit livré selon les plans, le budget et l&apos;échéancier convenus.
              </p>
              <p>
                Titulaire d&apos;une licence d&apos;entrepreneur général de la Régie du bâtiment du Québec (RBQ {site.rbq}), nous exerçons avec le sérieux et la transparence que nos clients sont en droit d&apos;attendre.
              </p>
            </Reveal>
          </div>
          <Reveal className="relative">
            <div className="relative aspect-[4/5] overflow-hidden bg-graphite">
              <Image src={img.escalier} alt="Escalier avec barreaux noirs et planchers dans une maison neuve" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-2 bg-brand p-8 text-white sm:-left-8">
              <Shield className="h-8 w-8" />
              <p className="mt-3 text-xs font-bold uppercase tracking-[0.2em] text-white/80">Licence RBQ</p>
              <p className="font-display text-2xl font-extrabold">{site.rbq}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading dark eyebrow="Nos piliers" title="Expérience, professionnalisme et qualité." />
          <div className="mt-16 grid gap-px bg-white/10 md:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal key={p.n} delay={i * 120} className="group bg-ink p-10 transition-colors hover:bg-coal">
                <span className="font-display text-6xl font-extrabold text-white/10 transition-colors group-hover:text-brand">{p.n}</span>
                <h3 className="mt-6 font-display text-2xl font-extrabold uppercase text-white">{p.title}</h3>
                <p className="mt-4 leading-relaxed text-white/60">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="container-x grid gap-16 lg:grid-cols-2">
          <SectionHeading
            eyebrow="Notre approche"
            title={<>La satisfaction du client au <span className="text-brand">cœur</span> de chaque décision.</>}
            intro="Chaque projet est unique. Nous prenons le temps de comprendre vos besoins, nous vous conseillons avec honnêteté et nous vous tenons informé à chaque étape, jusqu'à l'inspection finale réalisée avec vous."
          />
          <div className="grid gap-6 sm:grid-cols-2">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 90} className="border-t-[3px] border-brand bg-bone p-8">
                <h3 className="font-display text-lg font-extrabold uppercase text-ink">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
