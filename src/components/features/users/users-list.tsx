import { Text, View } from "react-native";
import { router } from "expo-router";
import { ROUTES } from "@/src/constants/routes";
import { User } from "@/src/types/user";
import { AppCard } from "@/src/components/common/app-card";
import { AppText } from "@/src/components/common/app-text";
import { useTheme } from "@/src/hooks/useTheme";

type UsersListProps = {
  users: User[];
};

function initialsFromName(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const a = parts[0]?.[0] ?? "?";
  const b = parts[1]?.[0] ?? "";
  return `${a}${b}`.toUpperCase();
}

export function UsersList({ users }: UsersListProps) {
  const { isDark } = useTheme();

  return (
    <>
      {users.map((user) => (
        <AppCard
          key={user.id}
          showChevron
          accessibilityLabel={`${user.name}, @${user.username}`}
          onPress={() =>
            router.push(ROUTES.details.user(user.id))
          }
        >
          <View className="flex-row items-center">
            <View
              className={`mr-3 h-11 w-11 items-center justify-center rounded-2xl ${
                isDark ? "bg-indigo-950" : "bg-indigo-100"
              }`}
            >
              <Text
                className={`text-sm font-bold ${isDark ? "text-indigo-200" : "text-indigo-700"}`}
                accessibilityElementsHidden
              >
                {initialsFromName(user.name)}
              </Text>
            </View>
            <View className="min-w-0 flex-1">
              <AppText variant="subtitle" className="text-base" numberOfLines={1}>
                {user.name}
              </AppText>
              <AppText variant="caption" numberOfLines={1}>
                @{user.username}
              </AppText>
            </View>
          </View>
        </AppCard>
      ))}
    </>
  );
}
