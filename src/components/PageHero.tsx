import Image from "next/image";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  image: string;
  /** Cadrage de la photo (CSS object-position). */
  position?: string;
};

/** Bandeau d'en-tête des pages intérieures. */
export default function PageHero({ eyebrow, title, intro, image, position = "50% 40%" }: Props) {
  return (
    <section className="relative isolate flex min-h-[62vh] items-end overflow-hidden bg-ink pb-16 pt-40 sm:pb-20">
      <Image src={image} alt="" fill priority sizes="100vw" style={{ objectPosition: position }} className="animate-kenburns -z-10 object-cover opacity-55" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/60 to-ink/30" />
      <div className="container-x">
        <span className="eyebrow animate-rise">{eyebrow}</span>
        <h1 className="animate-rise mt-5 max-w-4xl font-display text-4xl font-extrabold uppercase leading-[1.02] tracking-tight text-white [animation-delay:120ms] sm:text-5xl lg:text-7xl">
          {title}
        </h1>
        {intro && (
          <p className="animate-rise mt-6 max-w-2xl text-lg leading-relaxed text-white/70 [animation-delay:240ms]">{intro}</p>
        )}
        <div className="animate-line mt-10 h-[3px] w-24 bg-brand [animation-delay:400ms]" />
      </div>
    </section>
  );
}
