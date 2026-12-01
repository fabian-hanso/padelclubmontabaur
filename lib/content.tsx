import type { ReactNode } from "react";
import { Ball, Building, Calendar, Cup, Fork, Pin, Racket, Shower, Train, Users } from "@/components/icons";
import { MAIL_INFO, PLAYTOMIC_URL } from "./site";

export const features = [
  {
    icon: Fork,
    title: "Restaurant & Kegelbahn",
    text: "Gastronomie und Kegelbahn im gleichen Gebäude – perfekt für den Abend nach dem Match.",
  },
  {
    icon: Pin,
    title: "Aus der Region",
    text: "Keine große Kette, Spieler aus der Region für die Region – mit echter Leidenschaft.",
  },
  {
    icon: Users,
    title: "Firmenevents",
    text: "Ideal für Teamevents, Gruppen und private Feiern mit Sport, Essen und guter Stimmung.",
  },
  {
    icon: Calendar,
    title: "Monatspass",
    text: "Flexibler Monatspass für alle, die regelmäßig aufschlagen wollen.",
  },
  {
    icon: Train,
    title: "Gute Anbindung",
    text: "Direkt an der A3 und am ICE-Bahnhof Montabaur – schnell erreichbar von überall.",
  },
  {
    icon: Building,
    title: "Direkt neben 1&1",
    text: "Zentrale Lage direkt neben 1&1 im Gewerbegebiet Montabaur.",
  },
];

export const amenities = [
  {
    icon: Racket,
    title: "Leihschläger",
    text: "Schläger leihst du über unseren Automaten für 3 € pro Buchung und gibst sie dort auch wieder zurück.",
  },
  {
    icon: Ball,
    title: "Bälle inklusive",
    text: "Bälle gibt es zu Beginn kostenlos (max. 3 pro Court, bitte zurückgeben oder weitergeben). Neue Bälle sind käuflich erhältlich.",
  },
  {
    icon: Cup,
    title: "Getränke & Snacks",
    text: "Vitamingetränke, Sportgetränke, Wasser, Softdrinks, Bier und Snacks am Automaten. Essen gibt’s im Restaurant „Back to the Roots“ nebenan.",
  },
  {
    icon: Shower,
    title: "Duschen & Umkleiden",
    text: "Duschen, Umkleiden und Toiletten stehen dir vor und nach dem Spiel zur Verfügung.",
  },
  {
    icon: Pin,
    title: "Kostenlos parken",
    text: "Ausreichend kostenfreie Parkplätze direkt am Gebäude.",
  },
  {
    icon: Building,
    title: "Ganzjährig spielen",
    text: "Im Winter beheizt, im Sommer gut belüftet – angenehme Bedingungen das ganze Jahr über.",
  },
];

export const stats = [
  { value: "4", label: "Double Courts" },
  { value: "2", label: "Single Courts" },
  { value: "3 €", label: "Leihschläger pro Buchung" },
  { value: "0 €", label: "Parken direkt am Gebäude" },
];

export const sponsorBenefits = [
  "Werbeflächen an Courts und in der Halle",
  "Partnerwand im Eingangsbereich",
  "Logo auf Website und Social Media",
  "Integration bei Turnieren, Ligen & Firmenevents",
  "Newsletter, Flyer und weitere Kanäle",
  "Exklusive Naming Rights für Courts oder Bereiche",
];

const link = "font-semibold text-brand underline underline-offset-4";

export const playtomicLink = (
  <a href={PLAYTOMIC_URL} target="_blank" rel="noopener" className={link}>
    Playtomic
  </a>
);

export type Faq = { q: string; a: ReactNode };

export const faqGroups: { title: string; items: Faq[] }[] = [
  {
    title: "Buchung & Playtomic",
    items: [
      {
        q: "Wie buche ich einen Platz?",
        a: (
          <>
            Unsere Courts buchst du online über {playtomicLink}. Dort siehst du in Echtzeit alle freien Zeiten und
            kannst deinen Wunschtermin direkt reservieren. Bei Fragen helfen wir dir gerne auch vor Ort weiter.
          </>
        ),
      },
      {
        q: "Brauche ich die Playtomic-App?",
        a: "Ja, die Buchung läuft über Playtomic. Du kannst entweder die kostenlose App nutzen oder die Web-Version im Browser. Die App macht es besonders einfach, offene Matches zu finden und Mitspieler zu organisieren.",
      },
      {
        q: "Wie lange dauert eine Buchung?",
        a: "Üblich sind Buchungen von 60 oder 90 Minuten. Die genaue Dauer wählst du bei der Buchung in Playtomic selbst aus.",
      },
      {
        q: "Kann ich meine Buchung stornieren?",
        a: "Stornierungen sind gemäß den Playtomic-Bedingungen möglich. Die jeweiligen Fristen siehst du direkt bei deiner Buchung in der App.",
      },
      {
        q: "Ist der Club auch für Nicht-Mitglieder geöffnet?",
        a: "Ja, für die Buchung ist keine Mitgliedschaft nötig. Jeder kann jederzeit über Playtomic einen Platz buchen und bei uns spielen.",
      },
      {
        q: "Kann ich einen Court für Firmenevents oder Gruppen reservieren?",
        a: (
          <>
            Ja, sehr gerne. Für Firmenevents, Gruppen und private Feiern reservieren wir dir gerne Courts. Schreib uns
            einfach eine kurze Anfrage per{" "}
            <a href={`mailto:${MAIL_INFO}`} className={link}>
              E-Mail
            </a>
            .
          </>
        ),
      },
    ],
  },
  {
    title: "Spielen",
    items: [
      {
        q: "Kann ich auch als Anfänger spielen?",
        a: "Ja. Padel ist sehr einsteigerfreundlich und macht von der ersten Minute an Spaß. Die Regeln sind schnell erklärt und dank der Wände bleiben lange Ballwechsel auch für Anfänger möglich.",
      },
      {
        q: "Wie viele Personen braucht man für Padel?",
        a: "Meistens spielt man zu viert, zwei gegen zwei. Auf unseren Single Courts ist auch ein Spiel eins gegen eins möglich. Für ein Doppel benötigst du also idealerweise drei Mitspieler. Natürlich dürft ihr euch aber auch einen Doppel-Court zu zweit buchen.",
      },
      {
        q: "Was mache ich, wenn ich nicht genug Mitspieler habe?",
        a: "Kein Problem – über Playtomic kannst du offene Matches suchen oder selbst eines erstellen. So findest du schnell Mitspieler auf deinem Niveau, auch wenn dir noch jemand fehlt.",
      },
      {
        q: "Bietet ihr Training an?",
        a: "Aktuell bieten wir noch kein eigenes Training an. Wir arbeiten aber daran, in Zukunft Kurse und Trainingsangebote zu ergänzen – Infos dazu gibt es auf unserem Instagram-Kanal @padelclub.montabaur.",
      },
      {
        q: "Gibt es ein Mindestalter?",
        a: "Padel eignet sich für nahezu jedes Alter. Kinder dürfen gerne spielen, sollten aber ggf. in Begleitung einer aufsichtsberechtigten Person sein.",
      },
      {
        q: "Welche Schuhe sollte ich tragen?",
        a: "Am besten Hallen- oder Tennisschuhe mit heller, nicht abfärbender Sohle. Schuhe mit Stollen sind auf den Courts nicht erlaubt.",
      },
    ],
  },
  {
    title: "Vor Ort",
    items: [
      {
        q: "Kann ich Schläger leihen?",
        a: "Ja, Leihschläger sind vor Ort verfügbar. Über unseren Automaten leihst du Schläger für 3 € pro Buchung und gibst sie dort auch wieder zurück.",
      },
      {
        q: "Gibt es Duschen?",
        a: "Ja, Duschen, Umkleiden und Toiletten stehen dir vor Ort zur Verfügung, damit du dich vor und nach dem Spiel frisch machen kannst.",
      },
      {
        q: "Gibt es Parkplätze?",
        a: "Ja, direkt am Gebäude stehen ausreichend Parkplätze kostenfrei zur Verfügung.",
      },
      {
        q: "Gibt es Getränke vor Ort?",
        a: "In dem Automaten werden Vitamingetränke, Sportgetränke, Wasser, Softdrinks und Bier zur Verfügung stehen. Zudem Snacks verschiedener Art. Weitere Getränke und leckeres Essen erhaltet ihr im anliegenden Restaurant „Back to the Roots“. Schaut dort gerne vorbei!",
      },
      {
        q: "Muss ich früher da sein?",
        a: "Wir empfehlen, 10–15 Minuten vor Spielbeginn da zu sein, damit du in Ruhe ankommen, dich umziehen und ggf. Leihmaterial holen kannst.",
      },
      {
        q: "Ist die Halle klimatisiert oder beheizt?",
        a: "Im Winter ist die Halle beheizt und im Sommer sorgt eine gute Belüftung für angenehme Bedingungen – so kannst du das ganze Jahr über komfortabel spielen.",
      },
      {
        q: "Darf ich Essen und Getränke mitbringen?",
        a: "Eigene Getränke sind erlaubt. Wir bitten dich lediglich, die Anlage sauber zu hinterlassen und den Müll ordnungsgemäß zu entsorgen.",
      },
    ],
  },
];

const allFaqs = faqGroups.flatMap((g) => g.items);
const pick = (...qs: string[]) => qs.map((q) => allFaqs.find((f) => f.q === q)!);

/** The handful of questions shown on the home page. */
export const topFaqs = pick(
  "Wie buche ich einen Platz?",
  "Brauche ich die Playtomic-App?",
  "Kann ich auch als Anfänger spielen?",
  "Wie viele Personen braucht man für Padel?",
  "Kann ich Schläger leihen?",
);

export const bookingFaqs = faqGroups[0].items.slice(0, 5);
