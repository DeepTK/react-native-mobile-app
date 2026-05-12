import { Ionicons } from "@expo/vector-icons";
import { Pressable, View } from "react-native";
import { AppText } from "@/src/components/common/app-text";
import { SidebarPalette } from "@/src/constants/sidebar-theme";

type DrawerNavItemProps = {
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  active?: boolean;
  palette: SidebarPalette;
  onPress: () => void;
};

export function DrawerNavItem({
  title,
  subtitle,
  icon,
  active = false,
  palette,
  onPress,
}: DrawerNavItemProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityHint={`Open ${title} screen`}
      onPress={onPress}
      className="mb-2 rounded-2xl border p-3"
      style={({ pressed }) => ({
        backgroundColor: active ? palette.activeBg : palette.card,
        borderColor: active ? palette.activeBorder : palette.cardBorder,
        opacity: pressed ? 0.85 : 1,
        transform: [{ scale: pressed ? 0.985 : 1 }],
      })}
    >
      <View className="flex-row items-center">
        <View
          className="mr-3 h-10 w-10 items-center justify-center rounded-xl"
          style={{
            backgroundColor: active ? palette.iconChipActive : palette.iconChip,
          }}
        >
          <Ionicons
            name={icon}
            size={18}
            color={active ? palette.iconActive : palette.icon}
          />
        </View>
        <View className="flex-1">
          <AppText
            variant="subtitle"
            className="text-base"
            style={{ color: active ? palette.activeTitle : palette.title }}
          >
            {title}
          </AppText>
          <AppText
            variant="caption"
            style={{ color: active ? palette.activeSubtitle : palette.subtitle }}
          >
            {subtitle}
          </AppText>
        </View>
      </View>
    </Pressable>
  );
}
