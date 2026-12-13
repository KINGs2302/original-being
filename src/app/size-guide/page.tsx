import Link from "next/link";
import { Footer } from "@/components/layout/Footer";

export const metadata = {
  title: "Size Guide — ORIGINAL BEING | Drop 01",
  description:
    "Flat garment measurements and fit notes for Original Being Drop 01 tees, hoodies, and jackets.",
};

const TABLES = [
  {
    title: "Boxy Heavyweight Tees (280 GSM)",
    fit: "Relaxed boxy drape with dropped shoulders and high-ribbed collar.",
    rows: [
      { size: "XS", chest: '21.5"', length: '26.5"', shoulder: '20.0"' },
      { size: "S", chest: '22.5"', length: '27.5"', shoulder: '21.0"' },
      { size: "M", chest: '23.5"', length: '28.5"', shoulder: '22.0"' },
      { size: "L", chest: '24.5"', length: '29.5"', shoulder: '23.0"' },
      { size: "XL", chest: '25.5"', length: '30.5"', shoulder: '24.0"' },
    ],
  },
  {
    title: "480 GSM French Terry Hoodies",
    fit: "Structured cropped-waist volume designed to layer cleanly under jackets.",
    rows: [
      { size: "XS", chest: '23.0"', length: '25.5"', shoulder: '22.0"' },
      { size: "S", chest: '24.0"', length: '26.5"', shoulder: '23.0"' },
      { size: "M", chest: '25.0"', length: '27.5"', shoulder: '24.0"' },
      { size: "L", chest: '26.5"', length: '28.5"', shoulder: '25.0"' },
      { size: "XL", chest: '27.5"', length: '29.5"', shoulder: '26.0"' },
    ],
  },
  {
    title: "Tailored Outerwear & Jackets",
    fit: "Roomy architectural cut engineered to fit over 480 GSM fleece.",
    rows: [
      { size: "XS", chest: '23.5"', length: '26.5"', shoulder: '20.5"' },
      { size: "S", chest: '24.5"', length: '27.5"', shoulder: '21.5"' },
      { size: "M", chest: '25.5"', length: '28.5"', shoulder: '22.5"' },
      { size: "L", chest: '26.5"', length: '29.5"', shoulder: '23.5"' },
      { size: "XL", chest: '27.5"', length: '30.5"', shoulder: '24.5"' },
    ],
  },
];

export default function SizeGuidePage() {
  return (
    <main className="min-h-screen bg-[#FAF9F6] pt-[68px] text-[#141414]">
      <section className="border-b border-[#D6D3CD] bg-[#E7E9EC]/60 px-5 py-14 md:px-10 lg:px-14">
        <div className="mx-auto max-w-5xl">
          <p className="font-mono-spec text-[10px] uppercase tracking-[0.2em] text-[#7A7A7A]">
            Client Care · Fit &amp; Proportions
          </p>
          <h1 className="font-serif-editorial mt-3 text-4xl md:text-5xl">
            Drop 01 Size Guide
          </h1>
          <p className="mt-3 max-w-xl text-xs leading-relaxed text-[#3A3A3A]">
            All measurements are taken flat in inches. Take your true size for the
            intended relaxed silhouette, or size down for a closer tailored fit.
          </p>
        </div>
      </section>

      <section className="px-5 py-14 md:px-10 lg:px-14">
        <div className="mx-auto max-w-5xl space-y-14">
          {TABLES.map((table) => (
            <div key={table.title} className="border-b border-[#E2DFD7] pb-12 last:border-b-0">
              <h2 className="text-lg font-medium text-[#141414]">{table.title}</h2>
              <p className="mt-1 text-xs text-[#7A7A7A]">{table.fit}</p>

              <div className="mt-5 overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#141414] font-mono-spec text-[10px] uppercase tracking-[0.16em] text-[#7A7A7A]">
                      <th className="py-3 pr-6">Size</th>
                      <th className="py-3 pr-6">Chest (Pit-to-Pit)</th>
                      <th className="py-3 pr-6">Body Length</th>
                      <th className="py-3">Shoulder Width</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2DFD7] font-mono-spec text-[11px]">
                    {table.rows.map((r) => (
                      <tr key={r.size}>
                        <td className="py-3 pr-6 font-semibold">{r.size}</td>
                        <td className="py-3 pr-6 text-[#3A3A3A]">{r.chest}</td>
                        <td className="py-3 pr-6 text-[#3A3A3A]">{r.length}</td>
                        <td className="py-3 text-[#3A3A3A]">{r.shoulder}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}

          <div className="pt-2">
            <Link
              href="/shop"
              className="inline-block border border-[#141414] px-7 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#141414] transition-colors hover:bg-[#141414] hover:text-[#FAF9F6]"
            >
              Return to Shopping Store
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
