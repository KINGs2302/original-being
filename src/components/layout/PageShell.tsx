import React from "react";
import { Footer } from "@/components/layout/Footer";

/** Every text page: glass title panel, content, footer. */
export function PageShell({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen pt-[84px] text-ink sm:pt-[92px]">
      <div className="mx-auto max-w-5xl space-y-4 px-3 pb-10 sm:px-6">
        <header className="ob-glass rounded-3xl p-6 md:p-10">
          <p className="font-mono-spec text-[10px] uppercase tracking-[0.2em] text-muted">{eyebrow}</p>
          <h1 className="font-serif-editorial mt-3 text-4xl leading-[1.06] md:text-5xl">{title}</h1>
          {intro && <p className="mt-4 max-w-2xl text-sm leading-relaxed text-body">{intro}</p>}
        </header>
        {children}
      </div>
      <Footer />
    </main>
  );
}
