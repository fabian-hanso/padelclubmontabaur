"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import logoLight from "@/public/images/logo-light.png";
import { INSTAGRAM_URL, MAIL_INFO, NAV, PLAYTOMIC_URL, WRAP } from "@/lib/site";
import { ArrowUpRight, Close, Instagram, Mail, Menu } from "./icons";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => desktop.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        open
          ? "bottom-0 flex flex-col border-white/10 bg-ink"
          : scrolled
            ? "border-white/10 bg-ink/90 shadow-lg shadow-black/10 backdrop-blur-xl"
            : "border-transparent bg-transparent"
      }`}
    >
      <div className={`flex h-[72px] shrink-0 items-center justify-between lg:h-20 ${WRAP}`}>
        <Link href="/" aria-label="Padel Club Montabaur – Startseite" onClick={() => setOpen(false)}>
          <Image src={logoLight} alt="Padel Club Montabaur" className="h-9 w-auto sm:h-11" preload />
        </Link>

        <nav aria-label="Hauptnavigation" className="hidden items-center gap-7 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className="relative py-2 text-sm font-medium text-white/75 transition hover:text-white aria-[current=page]:text-white aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-0 aria-[current=page]:after:-bottom-0.5 aria-[current=page]:after:h-0.5 aria-[current=page]:after:rounded-full aria-[current=page]:after:bg-brand"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={PLAYTOMIC_URL}
            target="_blank"
            rel="noopener"
            className="group inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-light sm:px-5"
          >
            Jetzt buchen
            <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Menü schließen" : "Menü öffnen"}
            className="grid size-10 place-items-center rounded-full border border-white/20 text-white lg:hidden"
          >
            {open ? <Close className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className={`flex flex-1 flex-col overflow-y-auto pt-6 pb-8 lg:hidden ${WRAP}`}>
          <nav aria-label="Mobile Navigation" className="flex-1">
            <ul>
              {NAV.map((item, i) => (
                <li key={item.href} className="menu-item" style={{ animationDelay: `${60 + i * 45}ms` }}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className="group flex items-baseline gap-4 border-b border-white/10 py-4 text-white transition hover:text-brand aria-[current=page]:text-brand"
                  >
                    <span className="w-6 text-xs font-medium text-white/35 tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 text-3xl font-medium tracking-tight sm:text-4xl">{item.label}</span>
                    <ArrowUpRight className="size-5 self-center text-white/30 transition group-hover:rotate-45 group-hover:text-brand" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="menu-item mt-10 space-y-6" style={{ animationDelay: `${60 + NAV.length * 45}ms` }}>
            <a
              href={PLAYTOMIC_URL}
              target="_blank"
              rel="noopener"
              className="flex items-center justify-between rounded-full bg-brand py-2 pr-2 pl-6 text-lg font-semibold text-white"
            >
              Court bei Playtomic buchen
              <span className="grid size-11 place-items-center rounded-full bg-white text-brand">
                <ArrowUpRight className="size-4" />
              </span>
            </a>
            <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/60">
              <a href={`mailto:${MAIL_INFO}`} className="inline-flex items-center gap-2 hover:text-white">
                <Mail className="size-4" />
                {MAIL_INFO}
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 hover:text-white"
              >
                <Instagram className="size-4" />
                @padelclub.montabaur
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
