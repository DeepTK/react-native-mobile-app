import { STORAGE_KEYS } from "@/src/constants/storageKeys";
import { getItem, setItem } from "@/src/services/storage/asyncStorage";
import { create } from "zustand";

type ThemeMode = "light" | "dark";

type ThemeState = {
  mode: ThemeMode;
  hydrated: boolean;
  hydrate: () => Promise<void>;
  toggle: () => Promise<void>;
};

export const useThemeStore = create<ThemeState>((set, get) => ({
  mode: "light",
  hydrated: false,
  hydrate: async () => {
    const mode = await getItem<ThemeMode>(STORAGE_KEYS.theme, "light");
    set({ mode, hydrated: true });
  },
  toggle: async () => {
    const next = get().mode === "dark" ? "light" : "dark";
    set({ mode: next });
    await setItem(STORAGE_KEYS.theme, next);
  },
}));
