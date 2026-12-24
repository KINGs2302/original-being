import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";

export const metadata = {
  alternates: { canonical: "/size-guide" },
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
    <PageShell
      eyebrow="Client Care · Fit & Proportions"
      title="Drop 01 Size Guide"
      intro="All measurements are taken flat in inches. Take your true size for the intended relaxed silhouette, or size down for a closer tailored fit."
    >
          {TABLES.map((table) => (
            <div key={table.title} className="ob-glass rounded-3xl p-5 md:p-8">
              <h2 className="text-lg font-medium text-ink">{table.title}</h2>
              <p className="mt-1 text-xs text-muted">{table.fit}</p>

              <div className="mt-5 overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-ink font-mono-spec text-[10px] uppercase tracking-[0.16em] text-muted">
                      <th className="py-3 pr-6">Size</th>
                      <th className="py-3 pr-6">Chest (Pit-to-Pit)</th>
                      <th className="py-3 pr-6">Body Length</th>
                      <th className="py-3">Shoulder Width</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line font-mono-spec text-[11px]">
                    {table.rows.map((r) => (
                      <tr key={r.size}>
                        <td className="py-3 pr-6 font-semibold">{r.size}</td>
                        <td className="py-3 pr-6 text-body">{r.chest}</td>
                        <td className="py-3 pr-6 text-body">{r.length}</td>
                        <td className="py-3 text-body">{r.shoulder}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}

          <Link href="/shop" className="ob-btn ob-btn-solid">
            Return to Shopping Store
          </Link>
    </PageShell>
  );
}
