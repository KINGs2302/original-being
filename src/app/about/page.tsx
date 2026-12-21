import Link from "next/link";
import { Footer } from "@/components/layout/Footer";

export const metadata = {
  title: "About — ORIGINAL BEING | December 2026 Event",
  description:
    "The philosophy and textile standards behind Original Being Drop 01.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#FAF9F6] pt-[68px] text-[#141414]">
      <section className="border-b border-[#D6D3CD] bg-[#EBE6E1]/60 px-5 py-16 md:px-10 lg:px-14">
        <div className="mx-auto max-w-4xl">
          <p className="font-mono-spec text-[10px] uppercase tracking-[0.2em] text-[#7A7A7A]">
            Brand Story · Est. December 2026
          </p>
          <h1 className="font-serif-editorial mt-4 text-4xl leading-[1.06] md:text-6xl">
            Quiet permanence, cut in ten intentional silhouettes.
          </h1>
        </div>
      </section>

      <section className="px-5 py-16 md:px-10 lg:px-14">
        <div className="mx-auto grid max-w-4xl gap-12 md:grid-cols-12">
          <div className="space-y-6 text-sm leading-relaxed text-[#3A3A3A] md:col-span-8">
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
                className="inline-block bg-[#141414] px-8 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#FAF9F6] transition-colors hover:bg-black"
              >
                Explore Drop 01 Store
              </Link>
            </div>
          </div>

          <aside className="space-y-6 border-t border-[#D6D3CD] pt-6 md:col-span-4 md:border-t-0 md:border-l md:pt-0 md:pl-8">
            <div>
              <p className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[#7A7A7A]">
                Capsule Breakdown
              </p>
              <ul className="mt-3 space-y-2 text-xs text-[#141414]">
                <li>03 · Boxy Heavyweight Tees (280 GSM)</li>
                <li>04 · French Terry Hoodies (480 GSM)</li>
                <li>03 · Tailored Jackets (360–520 GSM)</li>
              </ul>
            </div>
            <div>
              <p className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[#7A7A7A]">
                Studio Inquiries
              </p>
              <p className="mt-2 text-xs text-[#3A3A3A]">getoriginalbeing@gmail.com</p>
            </div>
          </aside>
        </div>
      </section>

      <Footer />
    </main>
  );
}
