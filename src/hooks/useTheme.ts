import { useEffect } from 'react';
import { useThemeStore } from '@/src/store/theme.store';

export function useTheme() {
  const mode = useThemeStore((s) => s.mode);
  const hydrated = useThemeStore((s) => s.hydrated);
  const hydrate = useThemeStore((s) => s.hydrate);
  const toggle = useThemeStore((s) => s.toggle);

  useEffect(() => {
    if (!hydrated) {
      void hydrate();
    }
  }, [hydrate, hydrated]);

  return {
    mode,
    hydrated,
    isDark: mode === 'dark',
    toggle,
  };
}
