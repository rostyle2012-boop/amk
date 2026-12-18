import ButtonLink from "@/components/ButtonLink";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center bg-ink pt-24">
      <div className="container-x">
        <p className="font-display text-8xl font-extrabold text-brand">404</p>
        <h1 className="mt-4 font-display text-4xl font-extrabold uppercase text-white">Page introuvable</h1>
        <p className="mt-4 max-w-md text-white/60">La page que vous cherchez n&apos;existe pas ou a été déplacée.</p>
        <div className="mt-10"><ButtonLink href="/">Retour à l&apos;accueil</ButtonLink></div>
      </div>
    </section>
  );
}
