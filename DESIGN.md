---
version: beta
name: "Original Being"
source_url: "https://originalbeing.com"
captured_at: null
evidence_status: "proposed_design_system_from_video_reference"
quality_tier: "proposed_spec"
usage_scope: "production_target"
layout_status: "proposed_not_measured"
recreation_verified: false
description: |-
  Updated from `refrence_video.mp4` combined with `awesome-design-md-ecommerce` luxury apparel benchmarks (Fear of God, Aimé Leon Dore, Buck Mason, Kith). Original Being uses a full-viewport (`100dvh`) editorial product stage where the canvas dynamically shifts between Cool Mist (`#E7E9EC`) and Warm Stone (`#EBE6E1`) to harmonize with each garment's palette. Oversized, ultra-low-contrast serif category typography (`Cormorant Garamond` / `Instrument Serif`, 110px–160px) sits behind the studio model portrait as a magazine-style watermark, while crisp geometric sans-serif (`Inter` / `Plus Jakarta Sans`) handles product titles, storytelling copy, and underlined pricing. Interactive geometry is strictly architectural (`0px` corners on buttons, thumbnails, and colorway bars), paired with a signature `1px` circular ring (`9999px`) reserved exclusively for the active size indicator (`XS`–`XL`) and top-right bag trigger.

colors:
  primary: "#141414"
  primary-active: "#000000"
  primary-disabled: "#B5B2AA"
  ink: "#141414"
  body: "#3A3A3A"
  muted: "#7A7A7A"
  watermark: "rgba(20, 20, 20, 0.06)"
  hairline: "#D6D3CD"
  canvas-cool: "#E7E9EC"
  canvas-warm: "#EBE6E1"
  canvas-alabaster: "#FAF9F6"
  surface-card: "#F2F0EB"
  surface-dark: "#141414"
  accent-slate: "#36414F"
  accent-terracotta: "#8C3F2B"
  accent-olive: "#5C614E"
  on-primary: "#FAF9F6"
  on-dark: "#FAF9F6"
  status-sale: "#9E2A2B"
  status-success: "#2D6A4F"

typography:
  watermark-serif:
    fontFamily: "'Cormorant Garamond', 'Instrument Serif', Georgia, serif"
    fontSize: 140px
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: -2px
  display-lg:
    fontFamily: "'Cormorant Garamond', 'Instrument Serif', Georgia, serif"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: -0.8px
  product-title:
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.3px
  story-body:
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0px
  price-underlined:
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.2px
  overline-index:
    fontFamily: "'JetBrains Mono', monospace"
    fontSize: 10px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: 1.8px
    textTransform: uppercase
  size-label:
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 1.0
    letterSpacing: 0.8px
    textTransform: uppercase
  button-md:
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 1.0
    letterSpacing: 1.6px
    textTransform: uppercase

rounded:
  none: 0px
  xs: 0px
  sm: 0px
  md: 0px
  lg: 0px
  circle-indicator: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 40px
  xxl: 64px

components:
  editorial-stage:
    height: "100dvh"
    padding: "{spacing.lg} {spacing.xl}"
    transition: "background-color 500ms ease"
  size-rail-item:
    size: "36px"
    activeBorder: "1px solid {colors.ink}"
    activeBorderRadius: "{rounded.circle-indicator}"
  thumbnail-tile:
    width: "56px"
    aspectRatio: "3 / 4"
    borderRadius: "{rounded.none}"
    activeBorder: "1px solid {colors.ink}"
  colorway-bar:
    height: "48px"
    minWidth: "240px"
    borderRadius: "{rounded.none}"
    color: "{colors.on-dark}"
  button-primary:
    background: "{colors.primary}"
    color: "{colors.on-primary}"
    borderRadius: "{rounded.none}"
    minHeight: 44px
    padding: "{spacing.sm} {spacing.lg}"
    typography: "{typography.button-md}"
---

## Components
- **Top Floating Header:** Transparent over the editorial stage. Left: `ORIGINAL BEING` wordmark + `DROP 01` micro-label. Right: Minimal `28px` circular bag indicator (`1px solid #141414`) + item count.
- **Oversized Watermark Title:** Centered behind the model (`z-0`), `140px` serif (`rgba(20, 20, 20, 0.06)`), non-interactive (`pointer-events-none select-none`).
- **Left Vertical Size Rail:** Vertical column of `XS`, `S`, `M`, `L`, `XL`. Active size receives a crisp `1px` circular border (`rounded-full`); inactive sizes stay muted `#7A7A7A`.
- **Editorial Info Block:** Displays `01 / 10 — IN STOCK` mono overline, `26px` Product Title, `13px` 3–4 line fabric/brand story, bold underlined price (`border-b border-[#141414] pb-1`), and sharp `0px`-radius `Add to Bag` button.
- **Right Thumbnail Rail & Arrows:** 4 stacked `3:4` thumbnails (`56×75px`) with `0px` corners; active thumbnail has a `1px` dark border. Below: crisp `<` and `>` icon buttons (`44×44px` hit area).
- **Bottom-Left Colorway / Next-Piece Bar:** Solid garment-matched rectangle (`#36414F` or `#8C3F2B`, `0px` radius) showing `01 — 03 · Colorway Name` to preview or jump to alternate colors/pieces.

## Responsive Behavior
| Breakpoint | Width | Stage Layout | Size Rail | Thumbnails |
|---|---|---|---|---|
| Mobile | `< 768px` (`390px` ref) | Vertical scroll: Hero `3:4` model + story card below | Horizontal row (`44×44px` tap targets) | Horizontal dots / mini strip |
| Tablet | `768px – 1023px` | Compact `100dvh` stage or 2-row split | Left rail | Right rail (`48px` wide) |
| Desktop | `>= 1024px` (`1440px` ref) | Full `100dvh` 3-zone stage (Left rail, Center model+story, Right thumbs) | Left vertical rail | Right vertical 4-thumb stack |

## Known Gaps
- Requires transparent/clean studio-cutout or tonal-matched `3:4` portraits (4 angles per product) for maximum visual fidelity to `refrence_video.mp4`.
- Adaptive background hex per product will be stored as a Shopify Product Metafield (`custom.stage_bg_hex`) with fallback to `#EBE6E1`.
