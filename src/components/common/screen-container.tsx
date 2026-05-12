import { useTheme } from "@/src/hooks/useTheme";
import type { PropsWithChildren, ReactNode, RefObject } from "react";
import { Platform, ScrollView, StatusBar, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { ScrollViewProps } from "react-native";

type ScreenContainerProps = PropsWithChildren<{
  scroll?: boolean;
  scrollProps?: ScrollViewProps;
  scrollRef?: RefObject<ScrollView | null>;
  /** Rendered above the scroll content (e.g. scroll-to-top FAB). Use pointerEvents carefully. */
  floatingOverlay?: ReactNode;
}>;

export function ScreenContainer({
  children,
  scroll = false,
  scrollProps,
  scrollRef,
  floatingOverlay,
}: ScreenContainerProps) {
  const { isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const topInset =
    insets.top > 0
      ? insets.top + 4
      : Platform.OS === "android"
        ? (StatusBar.currentHeight ?? 0) + 6
        : 12;

  return (
    <View
      style={{
        paddingTop: topInset,
      }}
      className={`flex-1 ${isDark ? "bg-slate-950" : "bg-slate-50"}`}
    >
      {scroll ? (
        <View className="relative flex-1">
          <ScrollView ref={scrollRef} className="flex-1 px-4" {...scrollProps}>
            {children}
          </ScrollView>
          {floatingOverlay ? (
            <View pointerEvents="box-none" className="absolute inset-0">
              {floatingOverlay}
            </View>
          ) : null}
        </View>
      ) : (
        <View className="flex-1 px-4">{children}</View>
      )}
    </View>
  );
}
