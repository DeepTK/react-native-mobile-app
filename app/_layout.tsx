import { ROUTES } from "@/src/constants/routes";
import { useTheme } from "@/src/hooks/useTheme";
import { useOnboardingStore } from "@/src/store/onboarding.store";
import { subscribeToNotificationEvents } from "@/src/services/device/notifications";
import { router, Stack, useSegments } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import "react-native-reanimated";
import "../global.css";

export default function RootLayout() {
  const { isDark, hydrated: themeHydrated } = useTheme();
  const segments = useSegments();
  const completed = useOnboardingStore((s) => s.completed);
  const hydrated = useOnboardingStore((s) => s.hydrated);
  const hydrate = useOnboardingStore((s) => s.hydrate);

  useEffect(() => {
    if (!hydrated) {
      void hydrate();
    }
  }, [hydrate, hydrated]);

  useEffect(() => {
    return subscribeToNotificationEvents({
      onNotification: (n) => {
        if (__DEV__) {
          const { title, body } = n.request.content;
          console.log("[notifications] received:", title, body);
        }
      },
    });
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    const firstSegment = segments[0];
    const onOnboardingRoute = firstSegment === "onboarding";

    if (!completed && !onOnboardingRoute) {
      router.replace(ROUTES.onboarding);
      return;
    }

    if (completed && onOnboardingRoute) {
      router.replace(ROUTES.tabs.posts);
    }
  }, [completed, hydrated, segments]);

  if (!themeHydrated) {
    return null;
  }

  return (
    <>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="post" options={{ headerShown: false }} />
        <Stack.Screen name="(drawer)" options={{ headerShown: false }} />
        <Stack.Screen name="onboarding/index" options={{ headerShown: false }} />
        <Stack.Screen name="posts/[id]" options={{ headerShown: false }} />
        <Stack.Screen name="users/[id]" options={{ headerShown: false }} />
        <Stack.Screen name="albums/[id]" options={{ headerShown: false }} />
      </Stack>
      <StatusBar style={isDark ? "light" : "dark"} />
    </>
  );
}
