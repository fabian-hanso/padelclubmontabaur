import type { Metadata } from "next";
import { BookingCta, FaqList } from "@/components/blocks";
import { MoreLink, PageHero, Section } from "@/components/ui";
import { faqGroups } from "@/lib/content";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Häufige Fragen zum Padel Club Montabaur: Buchung über Playtomic, Leihschläger, Duschen, Parken, Schuhe und mehr.",
};

const slug = (s: string) => s.toLowerCase().replace(/&/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Häufige Fragen"
        lead="Alles, was du vor deinem ersten Match wissen musst – rund um Buchung, Ausstattung und deinen Besuch im Padel Club Montabaur."
      >
        {faqGroups.map((g) => (
          <a
            key={g.title}
            href={`#${slug(g.title)}`}
            className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium text-white/85 transition hover:border-white/60 hover:text-white"
          >
            {g.title}
          </a>
        ))}
      </PageHero>

      <Section>
        <div className="space-y-20">
          {faqGroups.map((g) => (
            <div key={g.title} id={slug(g.title)} className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-20">
              <div>
                <h2 className="text-3xl font-medium tracking-tight">{g.title}</h2>
                <p className="mt-2 text-ink/50">{g.items.length} Fragen</p>
              </div>
              <FaqList items={g.items} />
            </div>
          ))}
        </div>
        <div className="mt-20 flex flex-wrap items-center gap-4 rounded-3xl bg-white p-8 sm:p-10">
          <p className="mr-auto text-xl font-medium">Deine Frage war nicht dabei?</p>
          <MoreLink href="/kontakt">Schreib uns</MoreLink>
        </div>
      </Section>

      <BookingCta />
    </>
  );
}
