import { Ionicons } from "@expo/vector-icons";
import { Pressable, View } from "react-native";
import { AppText } from "@/src/components/common/app-text";
import { useTheme } from "@/src/hooks/useTheme";

type LinkActionRowProps = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
  accessibilityHint?: string;
};

export function LinkActionRow({ icon, label, onPress, accessibilityHint }: LinkActionRowProps) {
  const { isDark } = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      hitSlop={{ top: 6, bottom: 6, left: 0, right: 0 }}
      onPress={onPress}
      className={`mb-2 min-h-[48px] flex-row items-center rounded-2xl border px-3 py-3 active:opacity-90 ${
        isDark ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
      }`}
      style={({ pressed }) => ({ transform: [{ scale: pressed ? 0.99 : 1 }] })}
    >
      <View
        className={`mr-3 h-10 w-10 items-center justify-center rounded-xl ${
          isDark ? "bg-slate-800" : "bg-slate-100"
        }`}
      >
        <Ionicons name={icon} size={20} color={isDark ? "#e2e8f0" : "#334155"} />
      </View>
      <AppText variant="subtitle" className="flex-1 text-base">
        {label}
      </AppText>
      <Ionicons name="chevron-forward" size={18} color={isDark ? "#64748b" : "#94a3b8"} />
    </Pressable>
  );
}
