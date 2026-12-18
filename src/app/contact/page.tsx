import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { Mail, Phone, Pin, Shield } from "@/components/Icons";
import { img } from "@/lib/images";
import { site, telHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Demande de soumission",
  description:
    "Demandez une soumission à Groupe AMK pour votre projet de construction ou de rénovation dans les Laurentides. Appelez au 514 589-5594 ou écrivez à groupeamk@hotmail.com.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=9&output=embed`;
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Demandez votre <span className="text-brand">soumission</span>.</>}
        intro="Remplissez le formulaire ci-dessous : nous communiquerons avec vous rapidement pour discuter de votre projet."
        image={img.sdbPrincipale}
        position="50% 40%"
      />

      <section className="py-20 sm:py-28">
        <div className="container-x grid gap-16 lg:grid-cols-[1.5fr_1fr]">
          <Reveal>
            <span className="eyebrow">Formulaire de soumission</span>
            <h2 className="mt-5 font-display text-3xl font-extrabold uppercase text-ink sm:text-4xl">Parlez-nous de votre projet</h2>
            <p className="mt-4 text-ink/60">Les champs marqués d&apos;un astérisque (*) sont obligatoires.</p>
            <div className="mt-10"><ContactForm /></div>
          </Reveal>

          <Reveal delay={150} as="aside" className="space-y-6">
            <div className="bg-ink p-8 text-white sm:p-10">
              <h2 className="font-display text-xl font-extrabold uppercase">Coordonnées</h2>
              <ul className="mt-8 space-y-6">
                <li>
                  <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-white/50">Courriel</p>
                  <a href={`mailto:${site.email}`} className="mt-1 flex items-center gap-3 text-lg font-semibold hover:text-brand">
                    <Mail className="h-5 w-5 text-brand" /> {site.email}
                  </a>
                </li>
                {site.phone && (
                  <li>
                    <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-white/50">Téléphone</p>
                    <a href={telHref(site.phone)} className="mt-1 flex items-center gap-3 text-lg font-semibold hover:text-brand">
                      <Phone className="h-5 w-5 text-brand" /> {site.phone}
                    </a>
                  </li>
                )}
                <li>
                  <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-white/50">Secteur desservi</p>
                  <p className="mt-1 flex items-center gap-3 text-lg font-semibold"><Pin className="h-5 w-5 text-brand" /> {site.serviceArea}</p>
                </li>
                <li>
                  <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-white/50">Licence</p>
                  <p className="mt-1 flex items-center gap-3 text-lg font-semibold"><Shield className="h-5 w-5 text-brand" /> RBQ {site.rbq}</p>
                </li>
              </ul>
              {site.phone && (
                <a href={telHref(site.phone)} className="mt-10 block border border-white/25 py-4 text-center text-xs font-bold uppercase tracking-[0.2em] transition-colors hover:border-white hover:bg-white hover:text-ink">
                  Appeler le {site.phone}
                </a>
              )}
              <a href={`mailto:${site.email}?subject=${encodeURIComponent("Demande de soumission")}`} className="mt-3 block bg-brand py-4 text-center text-xs font-bold uppercase tracking-[0.2em] transition-colors hover:bg-brand-dark">
                Nous écrire par courriel
              </a>
            </div>
            <div className="border-l-4 border-brand bg-bone p-8">
              <h3 className="font-display text-lg font-extrabold uppercase text-ink">Municipalités desservies</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/65">{site.cities.join(" · ")} et environs.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-label="Carte du secteur desservi" className="relative h-[420px] bg-graphite">
        <iframe
          src={mapSrc}
          title="Carte Google Maps — secteur desservi par Groupe AMK"
          className="h-full w-full grayscale-[60%] contrast-[1.05]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </section>
    </>
  );
}
