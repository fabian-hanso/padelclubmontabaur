import type { Metadata } from "next";
import { ContactCards } from "@/components/blocks";
import { PageHero, PlaytomicButton, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Kontakt & Anfahrt",
  description: "Kontakt zum Padel Club Montabaur, Anfahrt zur Weserstr. 4 in Montabaur und Kontaktmöglichkeiten.",
};

export default function KontaktPage() {
  return (
    <>
      <PageHero
        eyebrow="Kontakt"
        title="Fragen? Schreib uns."
        lead="Zur Halle, zu Events, Sponsoring oder allgemeinen Themen – wir melden uns. Für Courtbuchungen nutze bitte direkt Playtomic."
      >
        <PlaytomicButton>Court buchen</PlaytomicButton>
      </PageHero>

      <Section>
        <ContactCards />
      </Section>
    </>
  );
}
