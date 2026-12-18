import Link from "next/link";
import { Arrow } from "./Icons";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "dark";
  className?: string;
};

const styles = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  outline: "border border-white/40 text-white hover:border-white hover:bg-white hover:text-ink",
  dark: "bg-ink text-white hover:bg-brand",
};

export default function ButtonLink({ href, children, variant = "primary", className = "" }: Props) {
  const isExternal = /^(tel:|mailto:|https?:)/.test(href);
  const cls = `group inline-flex items-center justify-center gap-3 whitespace-nowrap px-7 py-4 text-sm font-semibold uppercase tracking-[0.16em] transition-all duration-300 ${styles[variant]} ${className}`;
  const inner = (
    <>
      {children}
      <Arrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    </>
  );
  return isExternal ? (
    <a href={href} className={cls}>{inner}</a>
  ) : (
    <Link href={href} className={cls}>{inner}</Link>
  );
}
