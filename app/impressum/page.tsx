import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Impressum",
  robots: { index: false },
};

export default function Impressum() {
  return (
    <LegalPage title="Impressum">
      <h2>Angaben gemäß § 5 DDG</h2>
      <p>
        Padel &amp; More GmbH
        <br />
        Sebastian-Kneipp-Str. 7
        <br />
        56179 Vallendar
      </p>
      <p>
        Vertreten durch:
        <br />
        Luca Mohr (Geschäftsführer)
      </p>

      <h2>Kontakt</h2>
      <p>
        Telefon: <a href="tel:+4915170519933">+49 151 7051 9933</a>
        <br />
        E-Mail: <a href="mailto:Luca.Mohr@padelclubmontabaur.com">Luca.Mohr@padelclubmontabaur.com</a>
      </p>

      <h2>Registereintrag</h2>
      <p>
        Eintragung im Handelsregister.
        <br />
        Registergericht: Amtsgericht Koblenz
        <br />
        Registernummer: HRB 32271
      </p>

      <h2>Umsatzsteuer-ID</h2>
      <p>
        Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:
        <br />
        DE465909787
      </p>

      <h2>Verbraucherstreitbeilegung/Universalschlichtungsstelle</h2>
      <p>
        Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle
        teilzunehmen.
      </p>
    </LegalPage>
  );
}
