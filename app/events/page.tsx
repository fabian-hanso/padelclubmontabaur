import type { Metadata } from "next";
import { BookingCta } from "@/components/blocks";
import { ArrowUpRight, Fork, Handshake, Users } from "@/components/icons";
import { PageHero, Section, SectionHeading } from "@/components/ui";
import { MAIL_INFO } from "@/lib/site";
import community from "@/public/images/community.png";

export const metadata: Metadata = {
  title: "Events & Gruppen",
  description:
    "Firmenevents, Gruppenbuchungen und private Feiern im Padel Club Montabaur – mit Restaurant und Kegelbahn im gleichen Gebäude.",
};

const mailto = `mailto:${MAIL_INFO}?subject=${encodeURIComponent("Anfrage Event / Gruppe")}`;

const occasions = [
  {
    icon: Users,
    title: "Firmen- & Teamevents",
    text: "Sport, Essen und gute Stimmung: Padel verbindet Kolleginnen und Kollegen – ganz egal, ob jemand schon gespielt hat.",
  },
  {
    icon: Handshake,
    title: "Gruppenbuchungen",
    text: "Mehrere Courts für Vereine, Freundeskreise oder Gruppen – wir reservieren euch den passenden Rahmen.",
  },
  {
    icon: Fork,
    title: "Private Feiern",
    text: "Geburtstag oder ein Abend mit Freunden: erst aufs Court, danach ins Restaurant oder auf die Kegelbahn.",
  },
];

function MailButton({ dark = false }: { dark?: boolean }) {
  return (
    <a
      href={mailto}
      className={`group inline-flex items-center gap-3 rounded-full py-2 pr-2 pl-6 font-semibold transition ${
        dark ? "bg-ink text-white hover:bg-ink-soft" : "bg-brand text-white hover:bg-brand-light"
      }`}
    >
      Anfrage per E-Mail stellen
      <span className="grid size-10 place-items-center rounded-full bg-white text-ink transition group-hover:rotate-45">
        <ArrowUpRight className="size-4" />
      </span>
    </a>
  );
}

export default function EventsPage() {
  return (
    <>
      <PageHero
        eyebrow="Events & Gruppen"
        title="Teamevent, Geburtstag oder Abend mit Freunden?"
        lead="Firmenevents, Gruppenbuchungen und private Feiern sind bei uns herzlich willkommen – wir organisieren gerne den passenden Rahmen."
        image={community}
        imageAlt="Gruppe lacht gemeinsam in der Padel-Halle"
      >
        <MailButton />
      </PageHero>

      <Section>
        <SectionHeading eyebrow="Anlässe" title="Für jeden Anlass der passende Court." />
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {occasions.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-3xl bg-white p-8">
              <span className="grid size-12 place-items-center rounded-2xl bg-brand/10 text-brand">
                <Icon className="size-6" />
              </span>
              <h3 className="mt-8 text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-ink/65">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section dark>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading eyebrow="Alles unter einem Dach" title="Padel, Restaurant & Kegelbahn." dark>
            Gastronomie und Kegelbahn befinden sich im gleichen Gebäude – perfekt für den Abend nach dem Match. Eine
            Kooperation mit Restaurant und Kegelbahn ist in Vorbereitung, um Sport und Geselligkeit noch besser zu
            verbinden.
          </SectionHeading>
          <div className="grid gap-4 self-end sm:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-ink-soft p-8">
              <p className="text-sm text-white/50">Restaurant</p>
              <p className="mt-2 text-xl font-semibold">„Back to the Roots“</p>
              <p className="mt-2 text-white/60">Getränke und leckeres Essen direkt nebenan.</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-ink-soft p-8">
              <p className="text-sm text-white/50">Für Firmen</p>
              <p className="mt-2 text-xl font-semibold">Egym Wellpass & Hansefit</p>
              <p className="mt-2 text-white/60">Ideal für Firmen und aktive Teams.</p>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <div className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-white p-8 sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">Lust auf ein Event bei uns?</h2>
            <p className="mt-3 text-ink/70">
              Schreib uns kurz, was ihr plant – Anlass, Personenzahl und Wunschtermin – und wir melden uns mit einem
              Vorschlag.
            </p>
          </div>
          <MailButton dark />
        </div>
      </Section>

      <BookingCta title="Lieber direkt spielen?" />
    </>
  );
}
