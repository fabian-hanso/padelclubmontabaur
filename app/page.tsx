import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { BookingCards, ContactCards, FaqList, FeaturesSection, StatsRow } from "@/components/blocks";
import { ArrowDown, ArrowUpRight, Court } from "@/components/icons";
import { Eyebrow, MoreLink, PlaytomicButton, Section, SectionHeading } from "@/components/ui";
import { topFaqs } from "@/lib/content";
import { PLAYTOMIC_URL, WRAP } from "@/lib/site";
import community from "@/public/images/community.png";
import courts from "@/public/images/courts.png";
import story from "@/public/images/geschichte2.jpg";
import hero from "@/public/images/hero-padel.jpg";
import racket from "@/public/images/racket-detail.png";

const explore: { href: string; image: StaticImageData; alt: string; label: string; title: string; text: string }[] = [
  {
    href: "/club",
    image: story,
    alt: "Gründer des Padel Club Montabaur im Club-Shirt",
    label: "Der Club",
    title: "Von Schweden in den Westerwald",
    text: "Unsere Geschichte, die Halle und alles, was dich vor Ort erwartet.",
  },
  {
    href: "/events",
    image: community,
    alt: "Gruppe lacht gemeinsam in der Padel-Halle",
    label: "Events & Gruppen",
    title: "Teamevent, Geburtstag oder Abend mit Freunden",
    text: "Firmenevents, Gruppenbuchungen und private Feiern – wir organisieren den Rahmen.",
  },
  {
    href: "/sponsoring",
    image: racket,
    alt: "Padelschläger und Bälle am Court",
    label: "Sponsoring",
    title: "Starke Partner für Padel in Montabaur",
    text: "Sichtbarkeit in der Halle, online und bei allen Events.",
  },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-svh flex-col overflow-hidden bg-ink text-white">
        <Image
          src={hero}
          alt="Spieler mit Padelschläger auf einem blauen Indoor-Court im Padel Club Montabaur"
          fill
          preload
          placeholder="blur"
          sizes="100vw"
          className="object-cover object-[40%_center] lg:object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/55 to-ink/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/40" />

        <div className={`relative flex flex-1 flex-col justify-center pt-32 pb-12 ${WRAP}`}>
          <span className="inline-flex items-center gap-2 text-sm text-white/80">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-brand" />
            </span>
            Indoor Padel · Montabaur · Westerwald
          </span>
          <h1 className="mt-6 max-w-3xl text-5xl leading-[1.02] font-semibold tracking-tight sm:text-7xl lg:text-8xl">
            Dein Match
            <br />
            startet <span className="text-brand">hier.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/75">
            4 Double Courts · 2 Single Courts · Montabaur. Modernes Indoor-Padel für Anfänger, Freizeitspieler und
            ambitionierte Sportler.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <PlaytomicButton />
            <Link
              href="/club"
              className="rounded-full border border-white/25 px-6 py-3.5 font-medium text-white/90 transition hover:border-white/60 hover:text-white"
            >
              Den Club entdecken
            </Link>
          </div>
        </div>

        <div className={`relative ${WRAP}`}>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 py-6">
            <a href="#intro" className="inline-flex items-center gap-3 text-sm text-white/80 hover:text-white">
              Scroll Down
              <span className="grid size-8 place-items-center rounded-full border border-white/30">
                <ArrowDown className="size-4" />
              </span>
            </a>
            <a
              href={PLAYTOMIC_URL}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-3 rounded-full bg-white/10 py-1.5 pr-4 pl-1.5 text-sm backdrop-blur-md transition hover:bg-white/20"
            >
              <span className="rounded-full bg-white px-3 py-1 text-xs font-bold tracking-wide text-ink">
                PLAYTOMIC
              </span>
              Freie Slots in Echtzeit ansehen
            </a>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <Section id="intro">
        <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
          <div>
            <Eyebrow>Über uns</Eyebrow>
          </div>
          <div>
            <h2 className="text-3xl leading-tight font-medium tracking-tight sm:text-4xl lg:text-5xl">
              Mehr als nur Padel. Ein Treffpunkt für Padel, Freunde, Feierabend-Matches und{" "}
              <span className="text-ink/40">gemeinsame Abende.</span>
            </h2>
            <div className="mt-8">
              <MoreLink href="/club">Mehr über den Club</MoreLink>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          <div className="flex min-h-80 flex-col justify-between rounded-3xl bg-ink p-8 text-white">
            <Court className="h-10 w-auto text-white/40" />
            <div>
              <h3 className="text-xl font-semibold text-brand">6 Indoor Courts</h3>
              <p className="mt-3 text-white/70">
                4 Double Courts und 2 Single Courts – beheizt im Winter, gut belüftet im Sommer. Ganzjährig komfortabel
                spielen.
              </p>
              <a
                href={PLAYTOMIC_URL}
                target="_blank"
                rel="noopener"
                className="mt-6 inline-flex items-center gap-2 font-semibold hover:text-brand"
              >
                <span className="inline-flex h-5 w-9 items-center rounded-full border-2 border-white p-0.5">
                  <span className="size-2.5 rounded-full bg-white" />
                </span>
                Game On
              </a>
            </div>
          </div>
          <div className="group relative min-h-80 overflow-hidden rounded-3xl">
            <Image
              src={community}
              alt="Gruppe von Padel-Spielerinnen und -Spielern lacht gemeinsam in der Halle"
              fill
              placeholder="blur"
              sizes="(min-width: 768px) 33vw, 100vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/20 px-5 py-2.5 text-sm font-medium whitespace-nowrap text-white backdrop-blur-md">
              Where People Play Together.
            </span>
          </div>
          <div className="group relative min-h-80 overflow-hidden rounded-3xl">
            <Image
              src={courts}
              alt="Blick von oben in die Halle mit mehreren Padel-Courts"
              fill
              placeholder="blur"
              sizes="(min-width: 768px) 33vw, 100vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
            <span className="absolute bottom-5 left-5 rounded-full bg-white/20 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-md">
              Die Halle in Montabaur
            </span>
          </div>
        </div>

        <div className="mt-24">
          <StatsRow />
        </div>
      </Section>

      {/* BOOKING */}
      <Section className="pt-0 lg:pt-0">
        <SectionHeading
          eyebrow="Buchung & Preise"
          title="Court buchen in unter einer Minute."
          action={<MoreLink href="/buchung">Alle Infos zur Buchung</MoreLink>}
        />
        <div className="mt-14">
          <BookingCards />
        </div>
      </Section>

      <FeaturesSection />

      {/* EXPLORE SUB PAGES */}
      <Section>
        <SectionHeading eyebrow="Entdecken" title="Mehr vom Padel Club Montabaur." />
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {explore.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative flex min-h-[30rem] flex-col justify-end overflow-hidden rounded-3xl bg-ink p-8 text-white"
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                placeholder="blur"
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover object-top transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
              <div className="relative">
                <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium backdrop-blur-md">
                  {item.label}
                </span>
                <h3 className="mt-4 text-2xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-white/70">{item.text}</p>
                <span className="mt-6 grid size-11 place-items-center rounded-full bg-white text-ink transition group-hover:rotate-45 group-hover:bg-brand group-hover:text-white">
                  <ArrowUpRight className="size-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section dark>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="FAQ" title="Häufige Fragen" dark>
              Die wichtigsten Antworten vor deinem ersten Match.
            </SectionHeading>
            <div className="mt-8">
              <MoreLink href="/faq" dark>
                Alle Fragen ansehen
              </MoreLink>
            </div>
          </div>
          <FaqList items={topFaqs} dark />
        </div>
      </Section>

      {/* CONTACT */}
      <Section>
        <ContactCards />
      </Section>
    </>
  );
}
