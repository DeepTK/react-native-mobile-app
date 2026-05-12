import { STORAGE_KEYS } from "@/src/constants/storageKeys";
import { getItem, setItem } from "@/src/services/storage/asyncStorage";
import { create } from "zustand";

type OnboardingState = {
  completed: boolean;
  hydrated: boolean;
  hydrate: () => Promise<void>;
  complete: () => Promise<void>;
};

export const useOnboardingStore = create<OnboardingState>((set) => ({
  completed: false,
  hydrated: false,
  hydrate: async () => {
    const completed = await getItem<boolean>(
      STORAGE_KEYS.onboardingDone,
      false,
    );
    set({ completed, hydrated: true });
  },
  complete: async () => {
    set({ completed: true });
    await setItem(STORAGE_KEYS.onboardingDone, true);
  },
}));
