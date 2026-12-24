import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";

export const metadata = {
  alternates: { canonical: "/about" },
  title: "About — ORIGINAL BEING | December 2026 Event",
  description:
    "The philosophy and textile standards behind Original Being Drop 01.",
};

export default function AboutPage() {
  return (
    <PageShell
      eyebrow="Brand Story · Est. December 2026"
      title="Quiet permanence, cut in ten intentional silhouettes."
    >
      <section className="ob-glass rounded-3xl p-6 md:p-10">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="space-y-6 text-sm leading-relaxed text-body md:col-span-8">
            <p>
              Original Being was founded around a single rejection of seasonal noise:
              instead of releasing hundreds of disposable SKUs, Drop 01 debuts at our
              December 2026 event with exactly ten foundational garments.
            </p>
            <p>
              Every piece is anchored by tactile weight and architectural proportion—from
              280 GSM combed organic cotton tees with high-ribbed collars, to 480 GSM
              loopback French terry hoodies, to 520 GSM Italian Melton wool outerwear.
            </p>
            <p>
              Each colorway—Washed Charcoal, Warm Alabaster, Burnt Sienna, Obsidian
              Black, Raw Moss—is garment-dyed or enzyme-washed to develop character over
              years of daily wear.
            </p>

            <div className="pt-4">
              <Link
                href="/shop"
                className="ob-btn ob-btn-solid"
              >
                Explore Drop 01 Store
              </Link>
            </div>
          </div>

          <aside className="space-y-6 border-t border-line pt-6 md:col-span-4 md:border-t-0 md:border-l md:pt-0 md:pl-8">
            <div>
              <p className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-muted">
                Capsule Breakdown
              </p>
              <ul className="mt-3 space-y-2 text-xs text-ink">
                <li>03 · Boxy Heavyweight Tees (280 GSM)</li>
                <li>04 · French Terry Hoodies (480 GSM)</li>
                <li>03 · Tailored Jackets (360–520 GSM)</li>
              </ul>
            </div>
            <div>
              <p className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-muted">
                Studio Inquiries
              </p>
              <p className="mt-2 text-xs text-body">getoriginalbeing@gmail.com</p>
            </div>
          </aside>
        </div>
      </section>
    </PageShell>
  );
}
