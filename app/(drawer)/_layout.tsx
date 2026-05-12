import { useTheme } from "@/src/hooks/useTheme";
import { CustomDrawerContent } from "@/src/components/navigation/custom-drawer-content";
import { Drawer } from "expo-router/drawer";
import { sidebarTheme } from "@/src/constants/sidebar-theme";

export default function DrawerLayout() {
  const { isDark } = useTheme();

  return (
    <Drawer
      initialRouteName="(tabs)"
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerType: "front",
        drawerStyle: {
          backgroundColor: isDark ? sidebarTheme.dark.shellBg : sidebarTheme.light.shellBg,
          width: 280,
        },
      }}
    >
      <Drawer.Screen
        name="(tabs)"
        options={{
          drawerItemStyle: { display: "none" },
          title: "Tabs",
        }}
      />
      <Drawer.Screen
        name="tools/index"
        options={{ drawerItemStyle: { display: "none" }, title: "Tools" }}
      />
    </Drawer>
  );
}
