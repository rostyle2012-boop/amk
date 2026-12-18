import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import CtaBand from "@/components/CtaBand";
import ButtonLink from "@/components/ButtonLink";
import { Check, ServiceIcon } from "@/components/Icons";
import { img } from "@/lib/images";
import { process, services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Nos services — Construction neuve, rénovation et agrandissement",
  description:
    "Construction neuve, rénovation résidentielle et commerciale, gestion de projets, travaux intérieurs et extérieurs, agrandissement : les services de Groupe AMK dans les Laurentides.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Nos services"
        title={<>Construire. Rénover.<br /><span className="text-brand">Transformer.</span></>}
        intro="Une offre complète d'entrepreneur général pour les projets résidentiels et commerciaux, menée par une équipe qui coordonne chaque étape."
        image={img.salleAManger}
        position="50% 38%"
      />

      <nav aria-label="Services" className="sticky top-[68px] z-30 hidden border-b border-ink/10 bg-white/90 backdrop-blur lg:block">
        <ul className="container-x flex justify-between gap-6 whitespace-nowrap">
          {services.map((s) => (
            <li key={s.slug}>
              <a href={`#${s.slug}`} className="block py-4 text-[11px] font-bold uppercase tracking-[0.18em] text-ink/60 transition-colors hover:text-brand">{s.navLabel}</a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="py-16 sm:py-24">
        {services.map((s, i) => (
          <section key={s.slug} id={s.slug} className="scroll-mt-32 py-12 sm:py-16">
            <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
              <Reveal className={`relative ${i % 2 ? "lg:order-2" : ""}`}>
                <div className="relative aspect-[5/4] overflow-hidden bg-graphite">
                  <Image src={s.image} alt={s.title} fill sizes="(min-width:1024px) 50vw, 100vw" style={s.focus ? { objectPosition: s.focus } : undefined} className="object-cover" />
                </div>
                <span className={`absolute -bottom-5 ${i % 2 ? "-left-3 sm:-left-5" : "-right-3 sm:-right-5"} grid h-20 w-20 place-items-center bg-brand text-white`}>
                  <ServiceIcon name={s.icon} className="h-9 w-9" />
                </span>
              </Reveal>
              <Reveal delay={120}>
                <span className="font-display text-sm font-bold text-brand">0{i + 1} / 0{services.length}</span>
                <h2 className="mt-3 font-display text-3xl font-extrabold uppercase leading-tight text-ink sm:text-4xl">{s.title}</h2>
                <p className="mt-6 text-lg leading-relaxed text-ink/65">{s.description}</p>
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-ink/80">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-brand" /> {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-10"><ButtonLink href="/contact" variant="dark">Obtenir une soumission</ButtonLink></div>
              </Reveal>
            </div>
          </section>
        ))}
      </div>

      <section className="bg-ink py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading dark eyebrow="Notre méthode" title="Comment se déroule votre projet" />
          <ol className="mt-16 grid gap-px bg-white/10 md:grid-cols-5">
            {process.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 90} className="bg-ink p-8">
                <span className="font-display text-5xl font-extrabold text-brand">0{i + 1}</span>
                <h3 className="mt-6 font-display text-lg font-extrabold uppercase text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/55">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
