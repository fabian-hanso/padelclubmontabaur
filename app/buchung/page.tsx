import type { Metadata } from "next";
import type { ComponentType, SVGProps } from "react";
import Image from "next/image";
import { BookingCards, BookingCta, FaqList } from "@/components/blocks";
import { Handshake } from "@/components/icons";
import { MoreLink, PageHero, PlaytomicButton, Section, SectionHeading } from "@/components/ui";
import { amenities, bookingFaqs } from "@/lib/content";
import playtomic from "@/public/images/playtomic-community.jpg";
import racket from "@/public/images/racket-detail.png";

export const metadata: Metadata = {
  title: "Buchung & Preise",
  description:
    "Courts im Padel Club Montabaur buchst du über Playtomic. Peak- und Off-Peak-Zeiten, Monatspass, Leihschläger und Partner wie Egym Wellpass & Hansefit.",
};

const steps = [
  {
    title: "Playtomic öffnen",
    text: "In der kostenlosen App oder im Browser – den Padel Club Montabaur findest du direkt über unseren Link.",
  },
  {
    title: "Slot wählen",
    text: "Freie Zeiten in Echtzeit sehen, Court wählen und 60 oder 90 Minuten buchen.",
  },
  {
    title: "Mitspieler finden",
    text: "Dir fehlt noch jemand? Offene Matches suchen oder selbst eines erstellen – auf deinem Niveau.",
  },
  {
    title: "Spielen",
    text: "10–15 Minuten vorher da sein, ggf. Schläger am Automaten leihen – und los geht’s.",
  },
];

const [racketInfo, balls, drinks] = amenities;

function ExtraCard({
  icon: Icon,
  title,
  text,
  stat,
}: {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  text: string;
  stat?: { value: string; label: string };
}) {
  return (
    <div className="flex flex-col justify-between gap-10 rounded-3xl bg-white p-8 sm:p-10">
      <div>
        <span className="grid size-12 place-items-center rounded-2xl bg-brand/10 text-brand">
          <Icon className="size-6" />
        </span>
        <h3 className="mt-8 text-xl font-semibold">{title}</h3>
        <p className="mt-2 text-ink/65">{text}</p>
      </div>
      {stat && (
        <p className="flex items-baseline gap-2">
          <span className="text-5xl font-semibold tracking-tight text-brand">{stat.value}</span>
          <span className="text-ink/60">{stat.label}</span>
        </p>
      )}
    </div>
  );
}

export default function BuchungPage() {
  return (
    <>
      <PageHero
        eyebrow="Buchung & Preise"
        title="Court buchen in unter einer Minute."
        lead="Die Buchung läuft ausschließlich über Playtomic – dort findest du aktuelle Preise und alle freien Slots in Echtzeit."
        image={playtomic}
        imageAlt="Freunde mit Padelschlägern sitzen zusammen in einer Padel-Lounge"
      >
        <PlaytomicButton>Zu Playtomic</PlaytomicButton>
      </PageHero>

      <Section>
        <BookingCards />
      </Section>

      {/* STEPS */}
      <Section dark>
        <SectionHeading eyebrow="So funktioniert’s" title="In vier Schritten auf den Court." dark />
        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="rounded-3xl border border-white/10 bg-ink-soft p-8">
              <span className="text-5xl font-semibold text-brand">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-6 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-white/60">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* EXTRAS */}
      <Section>
        <SectionHeading eyebrow="Gut zu wissen" title="Leihmaterial, Getränke & Partner." />
        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {/* Racket rental – wide feature card */}
          <div className="grid overflow-hidden rounded-3xl bg-ink text-white sm:grid-cols-2 lg:col-span-2">
            <div className="flex flex-col justify-between gap-10 p-8 sm:p-10">
              <div>
                <span className="grid size-12 place-items-center rounded-2xl bg-brand/15 text-brand">
                  <racketInfo.icon className="size-6" />
                </span>
                <h3 className="mt-8 text-2xl font-semibold">Kein eigener Schläger? Kein Problem.</h3>
                <p className="mt-3 text-white/65">{racketInfo.text}</p>
              </div>
              <p className="flex items-baseline gap-2">
                <span className="text-5xl font-semibold tracking-tight text-brand">3 €</span>
                <span className="text-white/60">pro Buchung</span>
              </p>
            </div>
            <div className="relative min-h-64">
              <Image
                src={racket}
                alt="Padelschläger und Bälle am Rand eines Courts"
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <ExtraCard
            icon={balls.icon}
            title={balls.title}
            text={balls.text}
            stat={{ value: "3", label: "Bälle pro Court gratis" }}
          />
          <ExtraCard icon={drinks.icon} title={drinks.title} text={drinks.text} />

          {/* Partners – wide card */}
          <div className="flex flex-col justify-between gap-8 rounded-3xl bg-white p-8 sm:p-10 lg:col-span-2 lg:flex-row lg:items-end">
            <div className="max-w-md">
              <span className="grid size-12 place-items-center rounded-2xl bg-brand/10 text-brand">
                <Handshake className="size-6" />
              </span>
              <h3 className="mt-8 text-xl font-semibold">Partnerschaften</h3>
              <p className="mt-2 text-ink/65">
                Wir kooperieren mit Egym Wellpass und Hansefit – ideal für Firmen und aktive Teams.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              {["Egym Wellpass", "Hansefit"].map((p) => (
                <span
                  key={p}
                  className="rounded-2xl border border-ink/10 bg-paper px-6 py-4 text-lg font-semibold whitespace-nowrap"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* BOOKING FAQ */}
      <Section dark>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="FAQ" title="Fragen zur Buchung" dark>
              Die häufigsten Fragen rund um Playtomic und deine Buchung.
            </SectionHeading>
            <div className="mt-8">
              <MoreLink href="/faq" dark>
                Alle Fragen ansehen
              </MoreLink>
            </div>
          </div>
          <FaqList items={bookingFaqs} dark />
        </div>
      </Section>

      <BookingCta />
    </>
  );
}
