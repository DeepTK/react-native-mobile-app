import { Ionicons } from "@expo/vector-icons";
import { Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "@/src/hooks/useTheme";

type ScrollToTopFabProps = {
  visible: boolean;
  onPress: () => void;
};

export function ScrollToTopFab({ visible, onPress }: ScrollToTopFabProps) {
  const insets = useSafeAreaInsets();
  const { isDark } = useTheme();

  if (!visible) {
    return null;
  }

  const bottomPad = Math.max(insets.bottom, 12) + 8;

  return (
    <View
      pointerEvents="box-none"
      className="absolute right-0 z-10"
      style={{ bottom: bottomPad }}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Scroll to top"
        accessibilityHint="Scrolls the list back to the beginning"
        onPress={onPress}
        className={`mr-1 h-12 w-12 items-center justify-center rounded-full shadow-md ${
          isDark ? "bg-indigo-500" : "bg-indigo-600"
        }`}
        style={{ elevation: 8 }}
      >
        <Ionicons name="chevron-up" size={26} color="#ffffff" />
      </Pressable>
    </View>
  );
}
