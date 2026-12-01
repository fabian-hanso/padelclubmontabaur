import Image from "next/image";
import Link from "next/link";
import logoLight from "@/public/images/logo-light.png";
import { INSTAGRAM_URL, MAIL_INFO, NAV, PLAYTOMIC_URL, WRAP } from "@/lib/site";
import { ArrowUpRight, Instagram } from "./icons";

export function Footer() {
  return (
    <footer className="bg-ink pb-20 text-white sm:pb-0">
      <div>
        <div className={`grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr_1fr] lg:py-20 ${WRAP}`}>
          <div>
            <Image src={logoLight} alt="Padel Club Montabaur" className="h-14 w-auto" />
            <p className="mt-6 max-w-sm text-white/60">
              Modernes Indoor-Padel im Westerwald. Where People Play Together.
            </p>
            <a
              href={PLAYTOMIC_URL}
              target="_blank"
              rel="noopener"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 font-semibold transition hover:bg-brand-light"
            >
              Platz bei Playtomic buchen
              <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-white/40">Navigation</p>
            <ul className="mt-5 space-y-3">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-white/80 transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-white/40">Kontakt</p>
            <address className="mt-5 space-y-3 not-italic text-white/80">
              <p>
                Padel Club Montabaur
                <br />
                Weserstr. 4
                <br />
                56410 Montabaur
              </p>
              <p>
                <a href={`mailto:${MAIL_INFO}`} className="transition hover:text-white">
                  {MAIL_INFO}
                </a>
              </p>
            </address>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm text-white/80 transition hover:border-white/50 hover:text-white"
            >
              <Instagram className="size-4" />
              @padelclub.montabaur
            </a>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div
            className={`flex flex-col gap-3 py-6 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between ${WRAP}`}
          >
            <p>© 2026 Padel Club Montabaur</p>
            <div className="flex gap-6">
              <Link href="/impressum" className="hover:text-white">
                Impressum
              </Link>
              <Link href="/datenschutz" className="hover:text-white">
                Datenschutzerklärung
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
