import type { Metadata } from "next";
import Image from "next/image";
import { BookingCta, FeaturesSection, StatsRow } from "@/components/blocks";
import { Eyebrow, PageHero, PlaytomicButton, Section, SectionHeading } from "@/components/ui";
import { amenities } from "@/lib/content";
import courts from "@/public/images/courts.png";
import story from "@/public/images/geschichte2.jpg";

export const metadata: Metadata = {
  title: "Der Club",
  description:
    "Padel Club Montabaur: 4 Double Courts, 2 Single Courts, Restaurant & Kegelbahn im Haus. Unsere Geschichte und alles, was dich vor Ort erwartet.",
};

export default function ClubPage() {
  return (
    <>
      <PageHero
        eyebrow="Der Club"
        title="Mehr als nur Padel."
        lead="Ein Treffpunkt für Padel, Freunde, Feierabend-Matches und gemeinsame Abende – mitten im Westerwald."
        image={courts}
        imageAlt="Blick von oben in die Halle mit mehreren Padel-Courts"
      >
        <PlaytomicButton />
      </PageHero>

      {/* ABOUT */}
      <Section>
        <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
          <div>
            <Eyebrow>Über uns</Eyebrow>
          </div>
          <div>
            <h2 className="text-3xl leading-tight font-medium tracking-tight sm:text-4xl lg:text-5xl">
              Modernes Padel, Community und Leidenschaft.{" "}
              <span className="text-ink/40">Where People Play Together.</span>
            </h2>
            <div className="mt-8 grid gap-6 text-lg text-ink/70 sm:grid-cols-2">
              <p>
                Der Padel Club Montabaur steht für modernen Padel-Sport, Community und Leidenschaft. Unser Ziel ist es,
                den Padel-Sport im Westerwald nachhaltig zu etablieren und einen Ort zu schaffen, an dem Anfänger,
                Freizeitspieler und ambitionierte Sportler gleichermaßen willkommen sind.
              </p>
              <p>
                Mit 4 Double Courts, 2 Single Courts und einem klaren Fokus auf Gemeinschaft möchten wir mehr bieten als
                reine Courtvermietung – wir möchten eine lebendige Padel-Community aufbauen.
              </p>
            </div>
          </div>
        </div>
        <div className="mt-24">
          <StatsRow />
        </div>
      </Section>

      {/* STORY */}
      <Section className="pt-0 lg:pt-0">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl lg:aspect-[3/4]">
            <Image
              src={story}
              alt="Gründer des Padel Club Montabaur im Club-Shirt"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-top"
            />
          </div>
          <div>
            <SectionHeading eyebrow="Meine Geschichte" title="Von Schweden in den Westerwald." />
            <div className="mt-8 space-y-5 text-lg text-ink/70">
              <p>
                Die Geschichte des Padel Club Montabaur begann nicht in Deutschland, sondern in Schweden. Während eines
                Auslandssemesters habe ich den Sport kennengelernt – und sofort gemerkt, welches Potenzial er hat.
              </p>
              <p>
                Seitdem ließ mich die Idee nicht mehr los, Padel auch in meine Heimat zu bringen. Nach vielen Planungen
                und mehreren Anläufen freue ich mich, diese Vision nun in Montabaur Wirklichkeit werden zu lassen.
              </p>
            </div>
            <p className="mt-10 text-2xl font-semibold text-brand">Where People Play Together.</p>
          </div>
        </div>
      </Section>

      <FeaturesSection />

      {/* AMENITIES */}
      <Section>
        <SectionHeading eyebrow="Vor Ort" title="Alles da für dein Match.">
          Einfach vorbeikommen und spielen – um Ausrüstung, Erfrischung und Parkplatz musst du dich nicht kümmern.
        </SectionHeading>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {amenities.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-3xl bg-white p-8">
              <Icon className="size-7 text-brand" />
              <h3 className="mt-5 text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-ink/65">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <BookingCta />
    </>
  );
}
