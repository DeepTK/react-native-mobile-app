import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { DrawerActions, useNavigation } from "@react-navigation/native";
import type { ReactNode } from "react";
import { Pressable, View } from "react-native";
import { AppText } from "@/src/components/common/app-text";
import { useTheme } from "@/src/hooks/useTheme";

const hitSlop = { top: 10, bottom: 10, left: 10, right: 10 } as const;

type ScreenHeaderProps = {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  showMenu?: boolean;
  rightSlot?: ReactNode;
};

export function ScreenHeader({ title, subtitle, showBack, showMenu, rightSlot }: ScreenHeaderProps) {
  const router = useRouter();
  const navigation = useNavigation();
  const { isDark } = useTheme();

  return (
    <View className="mb-4 mt-0 flex-row items-start justify-between gap-2">
      <View className="min-h-[44px] flex-1 flex-row items-center gap-2">
        {showBack ? (
          <Pressable
            hitSlop={hitSlop}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={() => router.back()}
            className="min-h-[44px] min-w-[44px] items-center justify-center rounded-full"
          >
            <Ionicons name="chevron-back" size={22} color={isDark ? "#f8fafc" : "#0f172a"} />
          </Pressable>
        ) : null}
        {showMenu ? (
          <Pressable
            hitSlop={hitSlop}
            accessibilityRole="button"
            accessibilityLabel="Open menu"
            onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
            className="min-h-[44px] min-w-[44px] items-center justify-center rounded-full"
          >
            <Ionicons name="menu" size={22} color={isDark ? "#f8fafc" : "#0f172a"} />
          </Pressable>
        ) : null}
        <View className="min-h-[44px] flex-1 justify-center py-1">
          <AppText variant="title">{title}</AppText>
          {subtitle ? (
            <AppText variant="caption">{subtitle}</AppText>
          ) : null}
        </View>
      </View>
      {rightSlot ? <View className="min-h-[44px] justify-center">{rightSlot}</View> : null}
    </View>
  );
}
