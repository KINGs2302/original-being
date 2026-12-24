import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";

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
    <PageShell eyebrow={eyebrow} title={title}>
      <section className="ob-glass rounded-3xl p-6 md:p-10">
          {hasShopifyContent ? (
            <div
              className="space-y-4 text-sm leading-relaxed text-body [&_a]:underline [&_h1]:mt-8 [&_h1]:text-xl [&_h1]:font-medium [&_h1]:text-ink [&_h2]:mt-8 [&_h2]:text-base [&_h2]:font-medium [&_h2]:text-ink [&_h3]:mt-6 [&_h3]:text-sm [&_h3]:font-medium [&_h3]:text-ink [&_li]:ml-5 [&_li]:list-disc [&_p]:mt-2 [&_ul]:mt-2 [&_ul]:space-y-1.5"
              dangerouslySetInnerHTML={{ __html: shopifyHtml as string }}
            />
          ) : (
            <div className="divide-y divide-line">
              {fallbackSections.map((section, idx) => (
                <div
                  key={section.heading}
                  className={idx === 0 ? "pb-8" : "py-8"}
                >
                  <h2 className="text-base font-medium text-ink">
                    {section.heading}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-body">
                    {section.body}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="mt-10 flex flex-wrap gap-3 border-t border-line pt-8">
            <Link href="/shop" className="ob-btn ob-btn-solid">
              Shop Drop 01
            </Link>
            <Link href="/contact" className="ob-btn ob-btn-glass">
              Contact Us
            </Link>
          </div>
      </section>
    </PageShell>
  );
}
