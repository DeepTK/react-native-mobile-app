import { useTheme } from "@/src/hooks/useTheme";
import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
} from "@react-navigation/drawer";
import { Ionicons } from "@expo/vector-icons";
import Constants from "expo-constants";
import { router } from "expo-router";
import { Platform, StatusBar, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AppText } from "@/src/components/common/app-text";
import { DrawerNavItem } from "@/src/components/navigation/drawer-nav-item";
import { DrawerSection } from "@/src/components/navigation/drawer-section";
import {
  AppRoutePath,
  drawerNavItems,
} from "@/src/components/navigation/drawer-nav-config";
import { sidebarTheme } from "@/src/constants/sidebar-theme";

export function CustomDrawerContent(props: DrawerContentComponentProps) {
  const { isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const palette = isDark ? sidebarTheme.dark : sidebarTheme.light;
  const currentRoute = props.state.routeNames[props.state.index];
  const activeDrawerRoute = props.state.routes[props.state.index];
  const nestedState =
    currentRoute === "(tabs)" ? activeDrawerRoute.state : undefined;
  const activeTab =
    nestedState &&
    "index" in nestedState &&
    "routeNames" in nestedState &&
    Array.isArray(nestedState.routeNames) &&
    typeof nestedState.index === "number"
      ? nestedState.routeNames[nestedState.index]
      : null;
  const appVersion = Constants.expoConfig?.version ?? "1.0.0";

  const handleNavigate = (path: AppRoutePath) => {
    props.navigation.closeDrawer();
    setTimeout(() => {
      router.replace(path);
    }, 0);
  };

  const getIsActive = (id: (typeof drawerNavItems)[number]["id"]) => {
    if (id === "tools") {
      return currentRoute === "tools/index";
    }
    return activeTab === id;
  };

  const topInset =
    insets.top > 0
      ? insets.top + 4
      : Platform.OS === "android"
        ? (StatusBar.currentHeight ?? 0) + 6
        : 12;

  return (
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={{
        flexGrow: 1,
        paddingHorizontal: 16,
        paddingTop: topInset + 8,
        paddingBottom: Math.max(insets.bottom, 20) + 8,
      }}
      style={{ backgroundColor: palette.shellBg }}
    >
      <View className="mb-6 rounded-3xl border p-4" style={{ backgroundColor: palette.surface, borderColor: palette.cardBorder }}>
        <View className="mb-3 flex-row items-center justify-between">
          <View className="h-10 w-10 items-center justify-center rounded-xl" style={{ backgroundColor: palette.iconChipActive }}>
            <Ionicons name="sparkles-outline" size={18} color={palette.iconActive} />
          </View>
          <View className="rounded-full border px-3 py-1" style={{ borderColor: palette.activeBorder, backgroundColor: palette.activeBg }}>
            <AppText variant="caption" className="text-xs font-semibold" style={{ color: palette.activeSubtitle }}>
              ACTIVE
            </AppText>
          </View>
        </View>
        <AppText variant="title" style={{ color: palette.title }}>
          Navigation Hub
        </AppText>
        <AppText variant="caption" style={{ color: palette.subtitle }}>
          Quickly jump across app sections with smart shortcuts.
        </AppText>
      </View>

      <DrawerSection label="Explore" labelColor={palette.sectionLabel}>
        {drawerNavItems.slice(0, 3).map((item) => (
          <DrawerNavItem
            key={item.id}
            title={item.title}
            subtitle={item.subtitle}
            icon={item.icon}
            active={getIsActive(item.id)}
            palette={palette}
            onPress={() => handleNavigate(item.path)}
          />
        ))}
      </DrawerSection>

      <DrawerSection label="Utilities" labelColor={palette.sectionLabel}>
        <DrawerNavItem
          title={drawerNavItems[3].title}
          subtitle={drawerNavItems[3].subtitle}
          icon={drawerNavItems[3].icon}
          active={getIsActive(drawerNavItems[3].id)}
          palette={palette}
          onPress={() => handleNavigate(drawerNavItems[3].path)}
        />
      </DrawerSection>

      <View className="mt-auto rounded-2xl border px-3 py-3" style={{ borderColor: palette.cardBorder, backgroundColor: palette.surface }}>
        <AppText variant="caption" style={{ color: palette.footer }}>
          react-native-mobile-app v{appVersion}
        </AppText>
      </View>
    </DrawerContentScrollView>
  );
}
