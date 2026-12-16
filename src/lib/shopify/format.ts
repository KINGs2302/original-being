export function formatPrice(amount: number, currency = "INR"): string {
  const code = currency || "INR";
  try {
    return new Intl.NumberFormat(code === "INR" ? "en-IN" : "en-US", {
      style: "currency",
      currency: code,
      maximumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    }).format(amount);
  } catch {
    return `${code} ${amount.toFixed(2)}`;
  }
}

export function isDarkHex(hex: string): boolean {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  // Relative luminance threshold for crisp light/dark text switching
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.5;
}

export function deriveStageGlowHex(hex: string): string {
  const clean = hex.trim().replace("#", "");
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) {
    return "rgba(255, 255, 255, 0.35)";
  }
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const blend = isDarkHex(hex) ? 0.22 : 0.55;
  const mix = (channel: number) =>
    Math.min(255, Math.round(channel + (255 - channel) * blend))
      .toString(16)
      .padStart(2, "0");
  return `#${mix(r)}${mix(g)}${mix(b)}`;
}

function shiftHexTone(hex: string, amount: number): string {
  const clean = hex.trim().replace("#", "");
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return "#3A3A3A";
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const adjust = (c: number) =>
    Math.max(0, Math.min(255, Math.round(c + amount)))
      .toString(16)
      .padStart(2, "0");
  return `#${adjust(r)}${adjust(g)}${adjust(b)}`;
}

export function buildColorGradient(primaryHex: string, secondaryHex?: string): string {
  const first = /^#[0-9a-fA-F]{6}$/.test(primaryHex) ? primaryHex : "#2C2A29";
  const second =
    secondaryHex && /^#[0-9a-fA-F]{6}$/.test(secondaryHex)
      ? secondaryHex
      : shiftHexTone(first, isDarkHex(first) ? 38 : -34);
  return `linear-gradient(135deg, ${first} 0%, ${second} 100%)`;
}

const NAMED_COLOR_SWATCHES: Array<{ pattern: RegExp; hex: string; hex2?: string }> = [
  { pattern: /\b(black|obsidian|noir|pitch|charcoal)\b/i, hex: "#1B1C1E", hex2: "#45484F" },
  { pattern: /\b(navy|midnight|indigo)\b/i, hex: "#1B2A4A", hex2: "#3B5482" },
  { pattern: /\b(blue|cobalt|royal|slate|steel|denim)\b/i, hex: "#2A547E", hex2: "#5F8AB5" },
  { pattern: /\b(maroon|burgundy|wine|oxblood)\b/i, hex: "#5E1E28", hex2: "#913845" },
  { pattern: /\b(red|crimson|scarlet|sienna|rust|terracotta)\b/i, hex: "#8C3F2B", hex2: "#BA644C" },
  { pattern: /\b(green|forest|olive|moss|sage|emerald)\b/i, hex: "#2E4736", hex2: "#5A7D63" },
  { pattern: /\b(cream|alabaster|ivory|ecru|off[- ]?white|butter)\b/i, hex: "#EFE8D2", hex2: "#D4C9A8" },
  { pattern: /\b(white|snow|chalk)\b/i, hex: "#FAF9F6", hex2: "#DCDAD3" },
  { pattern: /\b(beige|sand|stone|putty|khaki|oat)\b/i, hex: "#D6CBB8", hex2: "#AE9F88" },
  { pattern: /\b(brown|espresso|mocha|coffee|chocolate|camel)\b/i, hex: "#4E3629", hex2: "#82614E" },
  { pattern: /\b(grey|gray|ash|heather|silver)\b/i, hex: "#7A7E85", hex2: "#B2B6BD" },
  { pattern: /\b(purple|violet|plum|lavender|lilac)\b/i, hex: "#573D73", hex2: "#8F71AD" },
  { pattern: /\b(pink|rose|blush|mauve|coral)\b/i, hex: "#C26D7A", hex2: "#E39FA8" },
  { pattern: /\b(yellow|mustard|gold|ochre)\b/i, hex: "#C89B3C", hex2: "#E5C16C" },
];

const FALLBACK_GRADIENT_POOL: Array<[string, string]> = [
  ["#1E2024", "#454A54"],
  ["#EFE8D2", "#CFC3A4"],
  ["#223B54", "#476F95"],
  ["#6A242E", "#9C4652"],
  ["#2E4736", "#587D64"],
  ["#7A7D82", "#B0B4BA"],
  ["#5A4336", "#8C6D5B"],
];

export function deriveColorSwatch(
  colorName: string,
  idx: number,
  tags: string[] = [],
  shopifySwatchHex?: string | null
): { hex: string; gradient: string } {
  // 1. Check explicit Shopify tag override (e.g. "swatch:#141414-#8C3F2B" or "color:#1E3A5F")
  for (const tag of tags) {
    const match = tag.trim().match(/^(?:swatch|color)\s*:\s*(#[0-9a-fA-F]{6})(?:\s*[-/,]\s*(#[0-9a-fA-F]{6}))?$/i);
    if (match) {
      return {
        hex: match[1],
        gradient: buildColorGradient(match[1], match[2]),
      };
    }
  }

  // 2. Check native Shopify swatch color if present
  if (shopifySwatchHex && /^#[0-9a-fA-F]{6}$/.test(shopifySwatchHex.trim())) {
    const hex = shopifySwatchHex.trim();
    return { hex, gradient: buildColorGradient(hex) };
  }

  // 3. Match common color words in label
  for (const entry of NAMED_COLOR_SWATCHES) {
    if (entry.pattern.test(colorName)) {
      return {
        hex: entry.hex,
        gradient: buildColorGradient(entry.hex, entry.hex2),
      };
    }
  }

  // 4. Distinct luxury fallback by index (for "Color 1..7" before canvas sampling runs)
  const [c1, c2] = FALLBACK_GRADIENT_POOL[idx % FALLBACK_GRADIENT_POOL.length];
  return { hex: c1, gradient: buildColorGradient(c1, c2) };
}
