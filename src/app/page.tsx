import Image from "next/image";
import Link from "next/link";
import ButtonLink from "@/components/ButtonLink";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import CtaBand from "@/components/CtaBand";
import { Arrow, Check, Phone, ServiceIcon, Shield } from "@/components/Icons";
import { img } from "@/lib/images";
import { process, projects, services, values } from "@/lib/content";
import { site, telHref } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink pb-[60px] lg:pb-0">
        <Image
          src={img.hero}
          alt="Aire ouverte lumineuse d'une maison neuve : cuisine, salle à manger et escalier"
          fill
          priority
          sizes="100vw"
          className="animate-kenburns -z-10 object-cover object-[50%_40%]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/95 via-ink/70 to-ink/20" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-transparent to-ink/50" />

        <div className="container-x pb-14 pt-36 sm:pb-20">
          <span className="eyebrow animate-rise">Entrepreneur général · {site.region}</span>
          <h1 className="mt-6 max-w-5xl font-display text-[2.6rem] font-extrabold uppercase leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-[5.5rem]">
            <span className="animate-rise block [animation-delay:120ms]">Bâtir avec vision.</span>
            <span className="animate-rise block text-brand [animation-delay:260ms]">Rénover avec excellence.</span>
          </h1>
          <p className="animate-rise mt-8 max-w-xl text-lg leading-relaxed text-white/75 [animation-delay:420ms]">
            Construction neuve, rénovation résidentielle et commerciale, agrandissement et gestion de projets clé en main — partout dans les {site.serviceArea}.
          </p>
          <div className="animate-rise mt-10 flex flex-col gap-3 [animation-delay:560ms] sm:flex-row">
            <ButtonLink href="/contact">Demander une soumission</ButtonLink>
            <ButtonLink href="/realisations" variant="outline">Voir nos réalisations</ButtonLink>
          </div>
          {site.phone && (
            <a href={telHref(site.phone)} className="animate-rise mt-6 inline-flex items-center gap-3 text-sm text-white/70 transition-colors [animation-delay:640ms] hover:text-white">
              <Phone className="h-4 w-4 text-brand" /> Ou appelez-nous : <span className="font-semibold text-white">{site.phone}</span>
            </a>
          )}
        </div>

        <div className="animate-rise border-t border-white/10 bg-ink/60 backdrop-blur-md [animation-delay:700ms]">
          <div className="container-x grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {[
              ["Licence RBQ", site.rbq],
              ["Résidentiel & commercial", "Construction · Rénovation"],
              ["Territoire", site.serviceArea],
            ].map(([k, v]) => (
              <div key={k} className="py-5 sm:px-8 sm:first:pl-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-brand">{k}</p>
                <p className="mt-1 font-display text-base font-bold uppercase text-white">{v}</p>
              </div>
            ))}
          </div>
        </div>

        <div aria-hidden className="absolute bottom-32 right-8 hidden h-12 w-7 justify-center rounded-full border-2 border-white/40 pt-2 lg:flex">
          <span className="animate-scroll-dot h-2 w-1 rounded-full bg-white" />
        </div>
      </section>

      {/* ── BANDEAU DÉFILANT ─────────────────────────────── */}
      <div className="overflow-hidden bg-brand py-5" aria-hidden>
        <div className="animate-marquee flex w-max gap-12 whitespace-nowrap">
          {[...services, ...services].map((s, i) => (
            <span key={i} className="flex items-center gap-12 font-display text-xl font-extrabold uppercase tracking-wide text-white">
              {s.title} <span className="h-2 w-2 rotate-45 bg-ink" />
            </span>
          ))}
        </div>
      </div>

      {/* ── PRÉSENTATION ─────────────────────────────────── */}
      <section className="py-24 sm:py-32">
        <div className="container-x grid items-center gap-16 lg:grid-cols-2">
          <Reveal className="relative">
            <div className="absolute -left-4 -top-4 h-2/3 w-2/3 border-2 border-brand sm:-left-6 sm:-top-6" />
            <div className="relative aspect-[4/5] overflow-hidden bg-graphite">
              <Image src={img.cuisineComptoir} alt="Cuisine aux armoires bicolores avec comptoir blanc, dans une maison neuve" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover object-[50%_40%]" />
            </div>
            <div className="absolute -bottom-8 -right-2 max-w-[260px] bg-ink p-7 text-white shadow-2xl sm:-right-8">
              <Shield className="h-8 w-8 text-brand" />
              <p className="mt-4 font-display text-lg font-extrabold uppercase leading-tight">Entrepreneur licencié</p>
              <p className="mt-1 text-sm text-white/60">RBQ {site.rbq}</p>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              eyebrow="Groupe AMK"
              title={<>Votre partenaire de confiance, <span className="text-brand">du plan à la clé</span>.</>}
              intro={`${site.legalName} accompagne propriétaires, investisseurs et commerçants dans la réalisation de projets de construction et de rénovation exigeants. Notre force : une planification rigoureuse, des équipes qualifiées et un souci constant du détail.`}
            />
            <Reveal delay={150}>
              <ul className="mt-10 grid gap-5 sm:grid-cols-2">
                {values.map((v) => (
                  <li key={v.title} className="flex gap-4">
                    <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center bg-brand text-white"><Check className="h-3.5 w-3.5" /></span>
                    <span>
                      <span className="block font-bold uppercase tracking-wide text-ink">{v.title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-ink/60">{v.text}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-12"><ButtonLink href="/a-propos" variant="dark">Découvrir l&apos;entreprise</ButtonLink></div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── SERVICES ─────────────────────────────────────── */}
      <section className="relative bg-ink py-24 sm:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading dark eyebrow="Nos services" title={<>Une expertise complète,<br />un seul entrepreneur.</>} />
            <Reveal className="shrink-0"><Link href="/services" className="group inline-flex shrink-0 items-center gap-3 whitespace-nowrap text-sm font-bold uppercase tracking-[0.18em] text-white hover:text-brand">Tous nos services <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link></Reveal>
          </div>

          <div className="mt-16 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 100} className="bg-ink">
                <Link href={`/services#${s.slug}`} className="group relative flex h-full flex-col overflow-hidden p-6 sm:p-10">
                  <Image src={s.image} alt="" fill sizes="(min-width:1024px) 33vw, 50vw" style={s.focus ? { objectPosition: s.focus } : undefined} className="object-cover opacity-0 transition-all duration-700 group-hover:scale-105 group-hover:opacity-25" />
                  <span className="relative flex items-start justify-between">
                    <ServiceIcon name={s.icon} className="h-10 w-10 text-brand" />
                    <span className="font-display text-sm font-bold text-white/30">0{i + 1}</span>
                  </span>
                  <h3 className="relative mt-10 font-display text-2xl font-extrabold uppercase text-white">{s.title}</h3>
                  <p className="relative mt-4 flex-1 leading-relaxed text-white/60">{s.short}</p>
                  <span className="relative mt-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-white/80 group-hover:text-brand">
                    En savoir plus <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                  <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-brand transition-all duration-500 group-hover:w-full" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── RÉALISATIONS ─────────────────────────────────── */}
      <section className="py-24 sm:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Nos réalisations" title={<>Des projets qui <span className="text-brand">parlent</span> d&apos;eux-mêmes.</>} />
            <Reveal className="shrink-0"><ButtonLink href="/realisations" variant="dark">Voir la galerie</ButtonLink></Reveal>
          </div>
          <div className="mt-16 grid auto-rows-[240px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {projects.slice(0, 4).map((p, i) => (
              <Reveal key={p.title} delay={i * 80} className={`${i === 0 ? "sm:col-span-2 sm:row-span-2" : ""} ${i === 3 ? "sm:col-span-2" : ""}`}>
                <Link href="/realisations" className="group relative block h-full overflow-hidden bg-graphite">
                  <Image src={p.image} alt={`${p.title} — ${p.type}`} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover object-[50%_40%] transition-transform duration-[1.4s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110" />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                  <span className="absolute bottom-0 p-6">
                    <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-white/75">{p.category}</span>
                    <span className="mt-1 block font-display text-lg font-extrabold uppercase text-white">{p.title}</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESSUS ────────────────────────────────────── */}
      <section className="bg-bone py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="Notre méthode" title="Un processus clair, du premier appel à la livraison." />
          <ol className="mt-16 grid gap-10 md:grid-cols-5 md:gap-6">
            {process.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 100} className="relative">
                <span className="font-display text-6xl font-extrabold text-brand/15">0{i + 1}</span>
                <span className="mt-2 block h-[3px] w-10 bg-brand" />
                <h3 className="mt-5 font-display text-lg font-extrabold uppercase text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ── TERRITOIRE ───────────────────────────────────── */}
      <section className="py-24 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <SectionHeading eyebrow="Territoire desservi" title={<>Au service des <span className="text-brand">Laurentides</span> et des environs.</>} intro="Nos équipes se déplacent dans l'ensemble de la région, notamment :" />
          <Reveal delay={120}>
            <ul className="flex flex-wrap gap-2">
              {site.cities.map((c) => (
                <li key={c} className="border border-ink/10 px-4 py-2 text-sm font-medium text-ink/80 transition-colors hover:border-brand hover:text-brand">{c}</li>
              ))}
              <li className="bg-ink px-4 py-2 text-sm font-medium text-white">et environs</li>
            </ul>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
