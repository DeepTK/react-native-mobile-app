export type SidebarPalette = {
  shellBg: string;
  surface: string;
  card: string;
  cardBorder: string;
  title: string;
  subtitle: string;
  sectionLabel: string;
  icon: string;
  iconActive: string;
  iconChip: string;
  iconChipActive: string;
  activeBg: string;
  activeBorder: string;
  activeTitle: string;
  activeSubtitle: string;
  footer: string;
};

export const sidebarTheme: Record<"light" | "dark", SidebarPalette> = {
  light: {
    shellBg: "#f5f7ff",
    surface: "#ffffff",
    card: "#ffffff",
    cardBorder: "#e2e8f0",
    title: "#0f172a",
    subtitle: "#64748b",
    sectionLabel: "#94a3b8",
    icon: "#334155",
    iconActive: "#1d4ed8",
    iconChip: "#e2e8f0",
    iconChipActive: "#dbeafe",
    activeBg: "#eff6ff",
    activeBorder: "#bfdbfe",
    activeTitle: "#1e3a8a",
    activeSubtitle: "#1d4ed8",
    footer: "#64748b",
  },
  dark: {
    shellBg: "#020617",
    surface: "#0b1220",
    card: "#111827",
    cardBorder: "#1f2937",
    title: "#f8fafc",
    subtitle: "#94a3b8",
    sectionLabel: "#64748b",
    icon: "#e2e8f0",
    iconActive: "#93c5fd",
    iconChip: "#1f2937",
    iconChipActive: "#1e3a8a",
    activeBg: "#1e293b",
    activeBorder: "#334155",
    activeTitle: "#dbeafe",
    activeSubtitle: "#bfdbfe",
    footer: "#94a3b8",
  },
};
