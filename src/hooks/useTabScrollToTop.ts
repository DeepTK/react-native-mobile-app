import { useEffect } from "react";
import type { RefObject } from "react";
import type { ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";

/**
 * When the user taps the same bottom tab again (already on that screen),
 * scroll the main list back to the top.
 */
export function useTabScrollToTop(
  scrollRef: RefObject<ScrollView | null>,
  onScrolledToTop?: () => void,
): void {
  const navigation = useNavigation();

  useEffect(() => {
    const unsub = navigation.addListener("tabPress", () => {
      scrollRef.current?.scrollTo({ y: 0, animated: true });
      onScrolledToTop?.();
    });
    return unsub;
  }, [navigation, scrollRef, onScrolledToTop]);
}
