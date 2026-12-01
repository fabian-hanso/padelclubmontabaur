import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { PLAYTOMIC_URL, WRAP } from "@/lib/site";
import { ArrowUpRight } from "./icons";

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium ${
        dark ? "border-white/15 text-white/70" : "border-ink/10 bg-white text-ink/60"
      }`}
    >
      <span className="size-1.5 rounded-full bg-brand" />
      {children}
    </span>
  );
}

export function PlaytomicButton({
  children = "Jetzt Platz buchen",
  className = "",
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={PLAYTOMIC_URL}
      target="_blank"
      rel="noopener"
      className={`group inline-flex items-center gap-2 rounded-full bg-brand py-2 pr-2 pl-6 font-semibold text-white transition hover:bg-brand-light ${className}`}
    >
      {children}
      <span className="grid size-9 place-items-center rounded-full bg-white text-brand transition group-hover:rotate-45">
        <ArrowUpRight className="size-4" />
      </span>
    </a>
  );
}

/** Text link to an internal page, e.g. "Alle Fragen ansehen →". */
export function MoreLink({ href, children, dark = false }: { href: string; children: ReactNode; dark?: boolean }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 rounded-full border px-5 py-3 font-semibold transition ${
        dark
          ? "border-white/20 text-white hover:border-white/60"
          : "border-ink/15 text-ink hover:border-ink hover:bg-ink hover:text-white"
      }`}
    >
      {children}
      <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}

export function Section({
  id,
  dark = false,
  className = "",
  children,
}: {
  id?: string;
  dark?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={dark ? "bg-ink text-white" : ""}>
      <div className={`${WRAP} py-20 lg:py-28 ${className}`}>{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  dark = false,
  action,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  dark?: boolean;
  action?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div className="max-w-3xl">
        <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
        <h2 className="mt-6 text-4xl leading-tight font-medium tracking-tight sm:text-5xl">{title}</h2>
        {children && <div className={`mt-6 text-lg ${dark ? "text-white/65" : "text-ink/70"}`}>{children}</div>}
      </div>
      {action}
    </div>
  );
}

/** Dark header band for sub pages, optionally with a background photo. */
export function PageHero({
  eyebrow,
  title,
  lead,
  image,
  imageAlt = "",
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  image?: StaticImageData;
  imageAlt?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      {image && (
        <>
          <Image src={image} alt={imageAlt} fill preload placeholder="blur" sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/50" />
        </>
      )}
      <div className={`relative flex min-h-[26rem] flex-col justify-end pt-36 pb-16 lg:min-h-[34rem] lg:pb-20 ${WRAP}`}>
        <span className="inline-flex items-center gap-2 text-sm text-white/70">
          <Link href="/" className="hover:text-white">
            Start
          </Link>
          <span className="text-white/30">/</span>
          <span className="text-white">{eyebrow}</span>
        </span>
        <h1 className="mt-6 max-w-4xl text-5xl leading-[1.05] font-semibold tracking-tight sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        {lead && <p className="mt-6 max-w-2xl text-lg text-white/75">{lead}</p>}
        {children && <div className="mt-10 flex flex-wrap items-center gap-4">{children}</div>}
      </div>
    </section>
  );
}
