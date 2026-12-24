import { createHmac, timingSafeEqual } from "node:crypto";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

/**
 * Shopify calls this when products, stock or collections change, so the site
 * refreshes at once instead of waiting for the next timed refresh.
 */
export async function POST(req: Request) {
  const secret = process.env.SHOPIFY_WEBHOOK_SECRET;
  if (!secret) {
    return NextResponse.json({ error: "Webhook secret is not set." }, { status: 503 });
  }

  // The signature covers the raw bytes, so read them before any parsing
  const body = Buffer.from(await req.arrayBuffer());
  const expected = createHmac("sha256", secret).update(body).digest();
  const received = Buffer.from(req.headers.get("x-shopify-hmac-sha256") ?? "", "base64");
  if (received.length !== expected.length || !timingSafeEqual(received, expected)) {
    return NextResponse.json({ error: "Invalid signature." }, { status: 401 });
  }

  revalidateTag("shopify");
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true, topic: req.headers.get("x-shopify-topic") });
}
