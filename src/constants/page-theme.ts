/**
 * Page-level semantic colors for overlays and chips where Tailwind `className`
 * alone is awkward (e.g. LinearGradient / absolute scrims). Prefer Uniwind
 * `className` on normal surfaces; use these for inline `style` accents.
 */
import { tokens } from "@/src/constants/tokens";

export type PagePalette = {
  heroScrim: string;
  heroTitle: string;
  heroSubtitle: string;
  chipBg: string;
  chipText: string;
  errorBg: string;
  errorBorder: string;
  errorText: string;
};

export const pageTheme: Record<"light" | "dark", PagePalette> = {
  light: {
    heroScrim: "rgba(15,23,42,0.45)",
    heroTitle: "#f8fafc",
    heroSubtitle: "rgba(248,250,252,0.85)",
    chipBg: "rgba(79,70,229,0.12)",
    chipText: tokens.color.brand,
    errorBg: "#fef2f2",
    errorBorder: "#fecaca",
    errorText: "#b91c1c",
  },
  dark: {
    heroScrim: "rgba(2,6,23,0.65)",
    heroTitle: "#f8fafc",
    heroSubtitle: "rgba(226,232,240,0.9)",
    chipBg: "rgba(129,140,248,0.18)",
    chipText: tokens.color.brandDark,
    errorBg: "rgba(127,29,29,0.25)",
    errorBorder: "#7f1d1d",
    errorText: "#fecaca",
  },
};
