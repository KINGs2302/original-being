import Link from "next/link";
import { Footer } from "@/components/layout/Footer";

export interface PolicyFallbackSection {
  heading: string;
  body: string;
}

interface PolicyPageViewProps {
  eyebrow: string;
  title: string;
  shopifyHtml?: string | null;
  fallbackSections: PolicyFallbackSection[];
}

export function PolicyPageView({
  eyebrow,
  title,
  shopifyHtml,
  fallbackSections,
}: PolicyPageViewProps) {
  const hasShopifyContent = Boolean(shopifyHtml && shopifyHtml.trim().length > 0);

  return (
    <main className="min-h-screen bg-[#FAF9F6] pt-[68px] text-[#141414]">
      <section className="border-b border-[#D6D3CD] bg-[#EBE6E1]/50 px-5 py-14 md:px-10 lg:px-14">
        <div className="mx-auto max-w-4xl">
          <p className="font-mono-spec text-[10px] uppercase tracking-[0.2em] text-[#7A7A7A]">
            {eyebrow}
          </p>
          <h1 className="font-serif-editorial mt-3 text-4xl md:text-5xl">
            {title}
          </h1>
        </div>
      </section>

      <section className="px-5 py-14 md:px-10 lg:px-14">
        <div className="mx-auto max-w-4xl">
          {hasShopifyContent ? (
            <div
              className="space-y-4 text-sm leading-relaxed text-[#3A3A3A] [&_a]:underline [&_h1]:mt-8 [&_h1]:text-xl [&_h1]:font-medium [&_h1]:text-[#141414] [&_h2]:mt-8 [&_h2]:text-base [&_h2]:font-medium [&_h2]:text-[#141414] [&_h3]:mt-6 [&_h3]:text-sm [&_h3]:font-medium [&_h3]:text-[#141414] [&_li]:ml-5 [&_li]:list-disc [&_p]:mt-2 [&_ul]:mt-2 [&_ul]:space-y-1.5"
              dangerouslySetInnerHTML={{ __html: shopifyHtml as string }}
            />
          ) : (
            <div className="divide-y divide-[#E2DFD7]">
              {fallbackSections.map((section, idx) => (
                <div
                  key={section.heading}
                  className={idx === 0 ? "pb-8" : "py-8"}
                >
                  <h2 className="text-base font-medium text-[#141414]">
                    {section.heading}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#3A3A3A]">
                    {section.body}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="mt-10 border-t border-[#E2DFD7] pt-8 flex flex-wrap gap-4">
            <Link
              href="/shop"
              className="inline-block bg-[#141414] px-8 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#FAF9F6] transition-colors hover:bg-black"
            >
              Shop Drop 01
            </Link>
            <Link
              href="/contact"
              className="inline-block border border-[#141414] px-8 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#141414] transition-colors hover:bg-[#141414] hover:text-[#FAF9F6]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
