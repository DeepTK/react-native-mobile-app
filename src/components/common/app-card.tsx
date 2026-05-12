import { PropsWithChildren } from "react";
import { Pressable, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/src/hooks/useTheme";

type AppCardProps = PropsWithChildren<{
  onPress?: () => void;
  showChevron?: boolean;
  variant?: "default" | "media";
  accessibilityLabel?: string;
}>;

export function AppCard({
  children,
  onPress,
  showChevron = false,
  variant = "default",
  accessibilityLabel,
}: AppCardProps) {
  const { isDark } = useTheme();
  const base =
    isDark
      ? "border-slate-800 bg-slate-900"
      : "border-slate-200 bg-white";
  const padding = variant === "media" ? "overflow-hidden p-0" : "p-4";

  if (onPress) {
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        onPress={onPress}
        className={`mb-3 rounded-2xl border active:opacity-90 ${base} ${padding}`}
        style={({ pressed }) => ({
          transform: [{ scale: pressed ? 0.985 : 1 }],
        })}
      >
        {variant === "media" ? (
          children
        ) : (
          <View className="min-h-[44px] flex-row items-stretch">
            <View className="flex-1">{children}</View>
            {showChevron ? (
              <View className="ml-2 min-w-[28px] items-center justify-center self-center">
                <Ionicons
                  name="chevron-forward"
                  size={20}
                  color={isDark ? "#94a3b8" : "#64748b"}
                />
              </View>
            ) : null}
          </View>
        )}
      </Pressable>
    );
  }

  return (
    <View className={`mb-3 rounded-2xl border ${base} ${padding}`}>{children}</View>
  );
}
