import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Politique de confidentialité et de protection des renseignements personnels de Groupe AMK (Loi 25).",
  alternates: { canonical: "/politique-de-confidentialite" },
};

/** Modèle de politique conforme à l'esprit de la Loi 25 — à faire valider par l'entreprise. */
export default function PolitiquePage() {
  return (
    <>
      <section className="bg-ink pb-16 pt-40">
        <div className="container-x">
          <span className="eyebrow">Loi 25</span>
          <h1 className="mt-5 font-display text-4xl font-extrabold uppercase text-white sm:text-5xl">Politique de confidentialité</h1>
        </div>
      </section>
      <article className="container-x max-w-3xl py-20 text-ink/75 [&_h2]:mt-12 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-extrabold [&_h2]:uppercase [&_h2]:text-ink [&_li]:mt-2 [&_p]:mt-4 [&_p]:leading-relaxed [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6">
        <p>
          {site.legalName} (« {site.name} ») accorde une grande importance à la protection de vos renseignements personnels. La présente politique explique quels renseignements nous recueillons sur le site {site.url.replace("https://", "")}, pourquoi et comment nous les protégeons.
        </p>
        <h2>Renseignements recueillis</h2>
        <ul>
          <li>Les renseignements que vous nous transmettez par le formulaire de soumission : nom, téléphone, courriel, ville et description de votre projet.</li>
          <li>Si vous y consentez, des données de navigation anonymisées via Google Analytics (pages visitées, durée de visite, type d&apos;appareil).</li>
        </ul>
        <h2>Utilisation</h2>
        <p>Vos renseignements servent uniquement à répondre à votre demande, à préparer une soumission et à assurer le suivi de votre projet. Ils ne sont jamais vendus.</p>
        <h2>Communication à des tiers</h2>
        <p>Certains fournisseurs techniques traitent des données pour notre compte (hébergement du site, service d&apos;envoi de courriels, Google Analytics). Ces services peuvent être situés à l&apos;extérieur du Québec.</p>
        <h2>Témoins (cookies)</h2>
        <p>Les témoins de mesure d&apos;audience ne sont activés qu&apos;après votre consentement. Vous pouvez modifier votre choix en tout temps à l&apos;aide du lien « Témoins (cookies) » au bas de chaque page.</p>
        <h2>Conservation et sécurité</h2>
        <p>Nous conservons vos renseignements le temps nécessaire aux fins pour lesquelles ils ont été recueillis et prenons des mesures raisonnables pour les protéger.</p>
        <h2>Vos droits</h2>
        <p>Vous pouvez demander l&apos;accès à vos renseignements, leur rectification ou leur suppression, ou retirer votre consentement.</p>
        <h2>Responsable de la protection des renseignements personnels</h2>
        <p>
          Pour toute question ou demande : <a className="font-semibold text-brand underline" href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
        <p className="text-sm text-ink/50">Dernière mise à jour : décembre 2026.</p>
      </article>
    </>
  );
}
