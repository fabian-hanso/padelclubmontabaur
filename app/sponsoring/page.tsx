import type { Metadata } from "next";
import { Check, Download, Mail } from "@/components/icons";
import { PageHero, Section, SectionHeading } from "@/components/ui";
import { sponsorBenefits } from "@/lib/content";
import { MAIL_SPONSORING } from "@/lib/site";
import courts from "@/public/images/courts.png";

export const metadata: Metadata = {
  title: "Sponsoring",
  description:
    "Sponsoring im Padel Club Montabaur: Werbeflächen, Partnerwand, Naming Rights und Präsenz bei Turnieren, Ligen und Firmenevents.",
};

const PDF = "/Padel-Club-Montabaur-Sponsoring.pdf";

export default function SponsoringPage() {
  return (
    <>
      <PageHero
        eyebrow="Sponsoring"
        title="Starke Partner für Padel in Montabaur."
        lead="Langfristige, authentische Präsenz in einem modernen Sportumfeld – mit einer sportaffinen, kaufkräftigen und regional verwurzelten Zielgruppe."
        image={courts}
        imageAlt="Blick von oben in die Halle mit mehreren Padel-Courts"
      >
        <a
          href={PDF}
          target="_blank"
          className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold text-ink transition hover:bg-white/90"
        >
          <Download className="size-4" />
          Sponsoring-PDF
        </a>
        <a
          href={`mailto:${MAIL_SPONSORING}`}
          className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 font-semibold text-white transition hover:border-white/60"
        >
          <Mail className="size-4" />
          Partnerschaft anfragen
        </a>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow="Ihre Vorteile" title="Sichtbar, wo gespielt wird.">
              Sponsoren profitieren beim Padel Club Montabaur von einer langfristigen und authentischen Präsenz in einem
              modernen Sportumfeld. Durch die Kombination aus Indoor-Padel, Gastronomie und Firmenevents erreichen
              Unternehmen eine sportaffine, kaufkräftige und regional verwurzelte Zielgruppe.
            </SectionHeading>
          </div>
          <ul className="grid gap-3 self-end">
            {sponsorBenefits.map((b) => (
              <li key={b} className="flex items-center gap-4 rounded-2xl bg-white p-5 font-medium">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
                  <Check className="size-5" />
                </span>
                {b}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section dark>
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <span className="inline-flex rounded-full bg-gradient-to-r from-amber-300 to-yellow-500 px-3.5 py-1.5 text-xs font-bold tracking-wide text-ink">
              GOLD-PARTNER
            </span>
            <h2 className="mt-6 text-4xl leading-tight font-medium tracking-tight sm:text-5xl">Ihr Logo hier.</h2>
            <p className="mt-6 max-w-xl text-lg text-white/70">
              Werden Sie unser exklusiver Gold-Partner und sichern Sie sich maximale Sichtbarkeit in der Halle, auf
              unserer Website und bei allen Events. Sprechen Sie uns an.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <a
              href={PDF}
              target="_blank"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold text-ink transition hover:bg-white/90"
            >
              <Download className="size-4" />
              Sponsoring-PDF herunterladen
            </a>
            <a
              href={`mailto:${MAIL_SPONSORING}`}
              className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 font-semibold transition hover:bg-brand-light"
            >
              <Mail className="size-4" />
              {MAIL_SPONSORING}
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}
