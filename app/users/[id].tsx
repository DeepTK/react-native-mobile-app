import { useCallback, useEffect, useState } from "react";
import { Linking, Text, View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { ScreenContainer } from "@/src/components/common/screen-container";
import { ScreenHeader } from "@/src/components/common/screen-header";
import { AppCard } from "@/src/components/common/app-card";
import { AppText } from "@/src/components/common/app-text";
import { AsyncStateBlock } from "@/src/components/common/async-state-block";
import { DetailSection } from "@/src/components/common/detail-section";
import { LinkActionRow } from "@/src/components/common/link-action-row";
import { fetchUserById } from "@/src/services/api/users";
import { User } from "@/src/types/user";
import { useTheme } from "@/src/hooks/useTheme";

function initialsFromName(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const a = parts[0]?.[0] ?? "?";
  const b = parts[1]?.[0] ?? "";
  return `${a}${b}`.toUpperCase();
}

export default function UserDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { isDark } = useTheme();
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState<string | null>(null);

  const userId = Number(id);
  const validId = !Number.isNaN(userId);
  const resolvedError = !validId ? "Invalid user id." : error;
  const loading = validId && user === null && error === null;
  const sourceId = validId ? ((userId - 1) % 10) + 1 : 0;

  const refetch = useCallback(async () => {
    if (!validId) {
      return;
    }
    setError(null);
    setUser(null);
    try {
      const u = await fetchUserById(sourceId);
      setUser(u);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to load user.");
    }
  }, [sourceId, validId]);

  useEffect(() => {
    void refetch();
  }, [id, refetch]);

  return (
    <ScreenContainer scroll>
      <ScreenHeader title="Profile" subtitle={`User #${id ?? ""}`} showBack />

      <AsyncStateBlock
        loading={loading}
        error={resolvedError}
        empty={false}
        onRetry={validId ? () => void refetch() : undefined}
      >
        {user ? (
          <>
            <AppCard>
              <View className="flex-row items-center">
                <View
                  className={`mr-4 h-16 w-16 items-center justify-center rounded-3xl ${
                    isDark ? "bg-indigo-950" : "bg-indigo-100"
                  }`}
                >
                  <Text
                    className={`text-xl font-bold ${isDark ? "text-indigo-200" : "text-indigo-700"}`}
                    accessibilityElementsHidden
                  >
                    {initialsFromName(user.name)}
                  </Text>
                </View>
                <View className="min-w-0 flex-1">
                  <AppText variant="title" className="text-2xl">
                    {user.name}
                  </AppText>
                  <AppText variant="caption" className="mt-1 text-base">
                    @{user.username}
                  </AppText>
                </View>
              </View>
            </AppCard>

            <AppText variant="caption" className="mb-2 mt-1 px-0.5 uppercase tracking-wide">
              Quick actions
            </AppText>
            <LinkActionRow
              icon="mail-outline"
              label="Email"
              accessibilityHint="Opens your email app"
              onPress={() => void Linking.openURL(`mailto:${user.email}`)}
            />
            <LinkActionRow
              icon="call-outline"
              label="Call"
              accessibilityHint="Opens the phone dialer"
              onPress={() => void Linking.openURL(`tel:${user.phone}`)}
            />
            <LinkActionRow
              icon="globe-outline"
              label="Website"
              accessibilityHint="Opens the website in the browser"
              onPress={() =>
                void Linking.openURL(
                  user.website.startsWith("http") ? user.website : `https://${user.website}`,
                )
              }
            />

            <AppCard>
              <DetailSection title="Contact">
                <AppText variant="body">Email: {user.email}</AppText>
                <AppText variant="body" className="mt-2">
                  Phone: {user.phone}
                </AppText>
                <AppText variant="body" className="mt-2">
                  Website: {user.website}
                </AppText>
              </DetailSection>
              <DetailSection title="Address">
                <AppText variant="body">
                  {user.address.street} {user.address.suite}, {user.address.city}
                </AppText>
                <AppText variant="body" className="mt-2">
                  Zip: {user.address.zipcode}
                </AppText>
                <AppText variant="body" className="mt-2">
                  Geo: {user.address.geo.lat}, {user.address.geo.lng}
                </AppText>
              </DetailSection>
              <DetailSection title="Company" last>
                <AppText variant="body">{user.company.name}</AppText>
                <AppText variant="body" className="mt-2">
                  {user.company.catchPhrase}
                </AppText>
              </DetailSection>
            </AppCard>
          </>
        ) : null}
      </AsyncStateBlock>
    </ScreenContainer>
  );
}
