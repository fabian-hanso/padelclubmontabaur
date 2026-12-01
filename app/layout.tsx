import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { ArrowUpRight } from "@/components/icons";
import { PLAYTOMIC_URL } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.padelclub-montabaur.de"),
  title: {
    default: "Padel Club Montabaur — Where People Play Together.",
    template: "%s · Padel Club Montabaur",
  },
  description:
    "Modernes Indoor-Padel in Montabaur: 4 Double Courts, 2 Single Courts, direkt an A3 und ICE-Bahnhof. Jetzt Platz über Playtomic buchen.",
  openGraph: {
    siteName: "Padel Club Montabaur",
    images: ["/images/community.png"],
    locale: "de_DE",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de" data-scroll-behavior="smooth" className={`${manrope.variable} antialiased`}>
      <body className="min-h-full font-sans">
        <Header />
        <main>{children}</main>
        <Footer />

        {/* Mobile: Playtomic booking always one tap away */}
        <a
          href={PLAYTOMIC_URL}
          target="_blank"
          rel="noopener"
          className="fixed inset-x-3 bottom-3 z-40 flex items-center justify-between rounded-full bg-brand py-2 pr-2 pl-6 font-semibold text-white shadow-xl shadow-brand/30 sm:hidden"
        >
          Court bei Playtomic buchen
          <span className="grid size-10 place-items-center rounded-full bg-white text-brand">
            <ArrowUpRight className="size-4" />
          </span>
        </a>
      </body>
    </html>
  );
}
