import type { ReactNode } from "react";
import { features, playtomicLink, stats, type Faq } from "@/lib/content";
import {
  ADDRESS,
  INSTAGRAM_URL,
  MAIL_INFO,
  MAIL_SPONSORING,
  NEWSLETTER_URL,
  PLAYTOMIC_URL,
  ROUTE_URL,
  WRAP,
} from "@/lib/site";
import {
  ArrowUpRight,
  Check,
  Clock,
  Instagram,
  Mail,
  Pin,
  Plus,
  Tag,
} from "./icons";
import { OpeningHours } from "./opening-hours";
import { Eyebrow, PlaytomicButton, Section, SectionHeading } from "./ui";

/* ---------- Booking ---------- */

const bookingPoints = [
  "Freie Slots in Echtzeit",
  "60 oder 90 Minuten buchen",
  "Offene Matches & Mitspieler finden",
  "Keine Mitgliedschaft nötig",
];

function TimeBar({
  children,
  className,
}: {
  children: ReactNode;
  className: string;
}) {
  return (
    <div
      className={`flex h-11 items-center justify-center px-3 text-xs font-semibold whitespace-nowrap sm:text-sm ${className}`}
    >
      {children}
    </div>
  );
}

export function BookingCards() {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.15fr_1fr]">
      {/* Playtomic */}
      <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-ink p-8 text-white sm:p-10">
        <svg
          aria-hidden
          viewBox="0 0 48 32"
          className="pointer-events-none absolute -right-16 -bottom-10 w-[26rem] text-white/[0.035]"
        >
          <rect
            x="1.5"
            y="1.5"
            width="45"
            height="29"
            rx="2"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.6"
          />
          <path
            d="M24 1.5v29M11 1.5v29M37 1.5v29M11 16h26"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.6"
          />
        </svg>
        <div className="relative">
          <span className="rounded-full bg-white px-3 py-1 text-xs font-bold tracking-wide text-ink">
            PLAYTOMIC
          </span>
          <h3 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
            Buchung über Playtomic
          </h3>
          <p className="mt-3 max-w-md text-white/70">
            Buchung ausschließlich über Playtomic – aktuelle Preise und
            verfügbare Slots findest du dort in Echtzeit.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {bookingPoints.map((p) => (
              <li key={p} className="flex items-center gap-3 text-white/85">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand/20 text-brand">
                  <Check className="size-3.5" />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
          <PlaytomicButton>Jetzt buchen</PlaytomicButton>
          <span className="text-sm text-white/50">
            Support vor Ort verfügbar
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {/* Peak / Off-Peak timeline */}
        <div className="rounded-3xl bg-white p-8 sm:p-10">
          <div className="flex items-center gap-3">
            <Clock className="size-6 text-brand" />
            <h3 className="text-xl font-semibold">Peak & Off-Peak</h3>
          </div>

          <div className="mt-8">
            <p className="text-sm font-semibold">Montag – Freitag</p>
            <div className="mt-3 flex overflow-hidden rounded-full">
              <TimeBar className="w-1/2 bg-paper text-ink/70">Off-Peak</TimeBar>
              <TimeBar className="w-1/2 bg-brand text-white">Peak</TimeBar>
            </div>
            <div className="mt-2 flex justify-between text-xs text-ink/50 tabular-nums">
              <span>6 Uhr</span>
              <span>15 Uhr</span>
              <span>24 Uhr</span>
            </div>
          </div>

          <div className="mt-6">
            <p className="text-sm font-semibold">Wochenende & Feiertage</p>
            <div className="mt-3 overflow-hidden rounded-full">
              <TimeBar className="bg-brand text-white">
                Peak · ganztägig
              </TimeBar>
            </div>
          </div>
        </div>

        {/* Offers */}
        <div className="flex flex-1 items-start gap-5 rounded-3xl bg-white p-8 sm:p-10">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand/10 text-brand">
            <Tag className="size-6" />
          </span>
          <div>
            <h3 className="text-xl font-semibold">Aktionen & Monatspass</h3>
            <p className="mt-2 text-ink/65">
              Regelmäßige Aktionen, Events und Gutscheine. Monatspass verfügbar,
              Club-Mitgliedschaft in Planung.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Stats ---------- */

export function StatsRow({ title = "Der Club in Zahlen" }: { title?: string }) {
  return (
    <div className="text-center">
      <h3 className="text-2xl font-medium tracking-tight sm:text-3xl">
        {title}
      </h3>
      <dl className="mt-10 grid grid-cols-2 gap-y-10 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse">
            <dt className="mt-2 text-sm text-ink/60">{s.label}</dt>
            <dd className="text-5xl font-semibold tracking-tight sm:text-6xl">
              {s.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* ---------- Features (dark) ---------- */

export function FeaturesSection({ action }: { action?: ReactNode }) {
  return (
    <Section dark>
      <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
        <div>
          <Eyebrow dark>Das macht uns aus</Eyebrow>
          <h2 className="mt-6 text-4xl leading-tight font-medium tracking-tight sm:text-5xl">
            Was macht den Padel Club Montabaur besonders?
          </h2>
        </div>
        <div>
          <p className="text-white/65">
            Neben 4 Double Courts und 2 Single Courts profitieren unsere Gäste
            von einer hervorragenden Erreichbarkeit in Montabaur sowie der
            direkten Anbindung an Restaurant und Kegelbahn. Dadurch eignet sich
            der Club nicht nur für das Feierabendmatch, sondern auch für längere
            Aufenthalte, Firmenevents oder gemeinsame Abende mit Freunden.
          </p>
          {action && <div className="mt-6">{action}</div>}
        </div>
      </div>
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="group rounded-3xl border border-white/10 bg-ink-soft p-8 transition hover:border-brand/50"
          >
            <span className="grid size-12 place-items-center rounded-2xl bg-brand/15 text-brand transition group-hover:bg-brand group-hover:text-white">
              <Icon className="size-6" />
            </span>
            <h3 className="mt-8 text-xl font-semibold">{title}</h3>
            <p className="mt-2 text-white/60">{text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------- FAQ ---------- */

export function FaqList({
  items,
  dark = false,
}: {
  items: Faq[];
  dark?: boolean;
}) {
  return (
    <div
      className={`divide-y border-y ${dark ? "divide-white/10 border-white/10" : "divide-ink/10 border-ink/10"}`}
    >
      {items.map((f) => (
        <details key={f.q} className="group py-1">
          <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 text-lg font-medium transition hover:text-brand">
            {f.q}
            <span
              className={`faq-icon grid size-8 shrink-0 place-items-center rounded-full border transition group-open:border-brand group-open:bg-brand group-open:text-white ${
                dark ? "border-white/20" : "border-ink/15"
              }`}
            >
              <Plus className="size-4" />
            </span>
          </summary>
          <div
            className={`pr-14 pb-6 ${dark ? "text-white/65 [&_a]:text-brand-light" : "text-ink/70"}`}
          >
            {f.a}
          </div>
        </details>
      ))}
    </div>
  );
}

/* ---------- Contact & directions ---------- */

function ContactRow({
  href,
  icon,
  label,
  hint,
  external = false,
}: {
  href: string;
  icon: ReactNode;
  label: string;
  hint: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
      className="flex items-center justify-between gap-4 rounded-2xl bg-paper p-5 transition hover:bg-ink hover:text-white"
    >
      <span className="flex items-center gap-3 font-semibold break-all">
        {icon}
        {label}
      </span>
      <span className="hidden text-sm opacity-60 sm:inline">{hint}</span>
    </a>
  );
}

export function ContactCards() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="rounded-3xl bg-white p-8 sm:p-12">
        <Eyebrow>Kontakt</Eyebrow>
        <h2 className="mt-6 text-4xl leading-tight font-medium tracking-tight">
          Fragen? Schreib uns.
        </h2>
        <p className="mt-4 text-ink/70">
          Du hast Fragen zum Padel Club Montabaur, zur Halle, zu Sponsoring oder
          zu allgemeinen Themen? Dann melde dich gerne. Für Courtbuchungen nutze
          bitte direkt {playtomicLink}.
        </p>
        <div className="mt-8 space-y-3">
          <ContactRow
            href={`mailto:${MAIL_INFO}`}
            icon={<Mail className="size-5 shrink-0 text-brand" />}
            label={MAIL_INFO}
            hint="Allgemein"
          />
          <ContactRow
            href={`mailto:${MAIL_SPONSORING}`}
            icon={<Mail className="size-5 shrink-0 text-brand" />}
            label={MAIL_SPONSORING}
            hint="Sponsoring"
          />
          <ContactRow
            href={INSTAGRAM_URL}
            external
            icon={<Instagram className="size-5 shrink-0 text-brand" />}
            label="@padelclub.montabaur"
            hint="Instagram"
          />
        </div>
      </div>

      <div className="relative flex min-h-[28rem] flex-col justify-between overflow-hidden rounded-3xl bg-court p-8 text-white sm:p-12">
        <svg
          aria-hidden
          viewBox="0 0 400 300"
          className="pointer-events-none absolute inset-0 size-full text-white/[0.07]"
          preserveAspectRatio="xMidYMid slice"
        >
          <rect
            x="40"
            y="30"
            width="320"
            height="240"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          />
          <path
            d="M200 30v240M100 30v240M300 30v240M100 150h200"
            stroke="currentColor"
            strokeWidth="3"
          />
        </svg>
        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/30 px-3.5 py-1.5 text-xs font-medium">
            Anfahrt
          </span>
          <h2 className="mt-6 text-4xl leading-tight font-medium tracking-tight">
            So findest du uns.
          </h2>
          <p className="mt-4 max-w-md text-white/80">
            Gut mit dem Auto erreichbar, Parkplätze direkt am Gebäude. Über die
            A3 und den ICE-Bahnhof Montabaur bist du schnell bei uns.
          </p>
        </div>
        <div className="relative mt-10">
          <p className="flex items-center gap-3 text-2xl font-semibold">
            <Pin className="size-7 text-brand-light" />
            {ADDRESS}
          </p>
          <a
            href={ROUTE_URL}
            target="_blank"
            rel="noopener"
            className="group mt-6 inline-flex items-center gap-2 rounded-full bg-white py-2 pr-2 pl-6 font-semibold text-ink"
          >
            Route planen
            <span className="grid size-9 place-items-center rounded-full bg-brand text-white transition group-hover:rotate-45">
              <ArrowUpRight className="size-4" />
            </span>
          </a>
          <p className="mt-6 text-sm text-white/60">
            Weitere Padel Club Standorte & „Coming soon“-Orte folgen in Kürze.
          </p>
        </div>
      </div>

      <OpeningHours />
    </div>
  );
}

/* ---------- Newsletter (currently not used on any page – re-add <NewsletterSection /> to enable) ---------- */

export function NewsletterSection() {
  return (
    <Section id="newsletter">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading eyebrow="Newsletter" title="Bleib auf dem Laufenden.">
            Keine Events, Aktionen oder Neuigkeiten rund um den Padel Club
            Montabaur mehr verpassen. Wir informieren dich über neue Termine,
            besondere Aktionen, Community-Events, Sponsoren-News und alles, was
            in der Halle passiert.
          </SectionHeading>
          <ul className="mt-8 space-y-3 text-sm text-ink/65">
            {[
              "Frequenz: ca. alle 2 Wochen bis 1× pro Monat",
              "Abmeldung jederzeit möglich",
              "Nach der Anmeldung erhältst du ggf. eine E-Mail zur Bestätigung (Double Opt-in)",
            ].map((t) => (
              <li key={t} className="flex gap-3">
                <Check className="size-5 shrink-0 text-brand" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="overflow-hidden rounded-3xl bg-[#f7f6f2] ring-1 ring-ink/5">
          <iframe
            title="Newsletter-Anmeldung Padel Club Montabaur"
            src={NEWSLETTER_URL}
            loading="lazy"
            className="block h-[520px] w-full border-0"
          />
        </div>
      </div>
    </Section>
  );
}

/* ---------- Closing call to action ---------- */

export function BookingCta({
  title = "Bereit für dein nächstes Match?",
  text = "Freie Courts siehst du in Echtzeit bei Playtomic – buchen dauert keine Minute.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-brand text-white">
      <svg
        aria-hidden
        viewBox="0 0 200 200"
        className="pointer-events-none absolute -top-24 -right-10 size-[30rem] text-white/10 lg:right-0"
      >
        <circle
          cx="100"
          cy="100"
          r="98"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle
          cx="100"
          cy="100"
          r="70"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle
          cx="100"
          cy="100"
          r="42"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
      <div
        className={`relative grid gap-8 py-16 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:py-20 ${WRAP}`}
      >
        <div>
          <h2 className="text-4xl leading-tight font-medium tracking-tight sm:text-5xl">
            {title}
          </h2>
          <p className="mt-4 max-w-xl text-white/85">{text}</p>
        </div>
        <div className="lg:justify-self-end">
          <a
            href={PLAYTOMIC_URL}
            target="_blank"
            rel="noopener"
            className="group inline-flex items-center gap-3 rounded-full bg-ink py-2 pr-2 pl-6 font-semibold transition hover:bg-ink-soft"
          >
            Court bei Playtomic buchen
            <span className="grid size-10 place-items-center rounded-full bg-white text-ink transition group-hover:rotate-45">
              <ArrowUpRight className="size-4" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
