import { NextResponse } from "next/server";
import { createShopifyCheckout, isShopifyConfigured } from "@/lib/shopify/client";

interface CheckoutLineInput {
  merchandiseId?: unknown;
  quantity?: unknown;
}

export async function POST(req: Request) {
  if (!isShopifyConfigured()) {
    return NextResponse.json(
      {
        error:
          "Shopify credentials are missing. Add NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN and NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN to .env.local.",
      },
      { status: 503 }
    );
  }

  let body: { lines?: CheckoutLineInput[] };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const rawLines = Array.isArray(body?.lines) ? body.lines : [];
  const lines = rawLines
    .filter(
      (l): l is { merchandiseId: string; quantity: number } =>
        typeof l?.merchandiseId === "string" &&
        l.merchandiseId.startsWith("gid://shopify/ProductVariant/") &&
        typeof l.quantity === "number" &&
        Number.isInteger(l.quantity) &&
        l.quantity > 0
    );

  if (lines.length === 0) {
    return NextResponse.json(
      {
        error:
          "No valid Shopify variant IDs in bag. Make sure products are loaded from Shopify.",
      },
      { status: 400 }
    );
  }

  try {
    const checkoutUrl = await createShopifyCheckout(lines);
    return NextResponse.json({ checkoutUrl });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Checkout creation failed.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
