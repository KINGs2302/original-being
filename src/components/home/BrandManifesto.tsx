import Link from "next/link";
import { ArrowRight } from "lucide-react";

const PILLARS = [
  {
    index: "01",
    spec: "280 GSM COMBED JERSEY",
    title: "Architectural Tees",
    description:
      "Knitted from long-staple organic cotton with high-ribbed collars that hold structure through years of wear.",
    href: "/shop?category=T-Shirts",
  },
  {
    index: "02",
    spec: "480 GSM FRENCH TERRY",
    title: "Heavyweight Fleece",
    description:
      "Loopback organic cotton milled for sculptural volume, dropped shoulders, and zero-torque cuffs.",
    href: "/shop?category=Hoodies",
  },
  {
    index: "03",
    spec: "520 GSM ITALIAN WOOL & COTTON",
    title: "Tailored Outerwear",
    description:
      "Water-repellent bonded gabardine and double-faced Melton wool cut for effortless layering over heavy fleece.",
    href: "/shop?category=Jackets",
  },
];

export function BrandManifesto() {
  return (
    <section className="px-3 pt-6 text-ink sm:px-6">
      <div className="ob-glass mx-auto max-w-7xl rounded-3xl p-6 md:p-10">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="font-mono-spec text-[10px] uppercase tracking-[0.2em] text-muted">
              Philosophy · In-House Design &amp; Manufacturing
            </p>
            <h2 className="font-serif-editorial mt-3 text-3xl leading-[1.08] tracking-[-0.01em] md:text-5xl">
              Every piece is designed and manufactured in-house for quiet permanence.
            </h2>
            <p className="mt-4 max-w-xl text-xs leading-relaxed text-body md:text-sm">
              From initial pattern drafting and custom fabric sourcing to cutting,
              stitching, and finishing, all design and manufacturing happens in-house
              in small-batch runs.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 md:col-span-5 md:justify-end">
            <Link
              href="/shop"
              className="ob-btn ob-btn-solid"
            >
              <span>Shop Collection</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/about"
              className="ob-btn ob-btn-glass"
            >
              <span>Read Brand Story</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-14 grid gap-6 border-t border-line pt-10 md:grid-cols-3">
          {PILLARS.map((pillar) => (
            <Link
              key={pillar.index}
              href={pillar.href}
              className="liquid-glass-card group flex flex-col justify-between rounded-3xl p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-muted">
                    {pillar.index} · {pillar.spec}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-medium tracking-tight text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-body">
                  {pillar.description}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 font-mono-spec text-[10px] uppercase tracking-[0.16em] text-ink group-hover:underline">
                Explore Category
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
