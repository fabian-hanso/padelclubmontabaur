import type { ReactNode } from "react";
import { WRAP } from "@/lib/site";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <section className="bg-ink text-white">
        <div className={`pt-36 pb-16 lg:pt-44 lg:pb-20 ${WRAP}`}>
          <h1 className="text-5xl font-semibold tracking-tight sm:text-6xl">{title}</h1>
        </div>
      </section>
      <section>
        <div className={WRAP}>
          <div className="legal max-w-3xl py-16 lg:py-24">{children}</div>
        </div>
      </section>
    </>
  );
}
