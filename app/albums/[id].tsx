import { useCallback, useEffect, useState } from "react";
import { Pressable, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ScreenContainer } from "@/src/components/common/screen-container";
import { ScreenHeader } from "@/src/components/common/screen-header";
import { AppText } from "@/src/components/common/app-text";
import { AsyncStateBlock } from "@/src/components/common/async-state-block";
import { DetailHero } from "@/src/components/common/detail-hero";
import { fetchAlbumById } from "@/src/services/api/albums";
import { fetchUserById } from "@/src/services/api/users";
import { Album } from "@/src/types/album";
import { User } from "@/src/types/user";
import { useTheme } from "@/src/hooks/useTheme";
import { ROUTES } from "@/src/constants/routes";
import { pageTheme } from "@/src/constants/page-theme";

export default function AlbumDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { isDark } = useTheme();
  const [album, setAlbum] = useState<Album | null>(null);
  const [owner, setOwner] = useState<User | null>(null);
  const [error, setError] = useState<string | null>(null);

  const albumId = Number(id);
  const validId = !Number.isNaN(albumId);
  const resolvedError = !validId ? "Invalid album id." : error;
  const loading = validId && album === null && error === null;
  const chip = pageTheme[isDark ? "dark" : "light"];

  const refetch = useCallback(async () => {
    if (!validId) {
      return;
    }
    setError(null);
    setAlbum(null);
    setOwner(null);
    try {
      const a = await fetchAlbumById(albumId);
      setAlbum(a);
      const o = await fetchUserById(a.userId);
      setOwner(o);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to load album.");
    }
  }, [albumId, validId]);

  useEffect(() => {
    void refetch();
  }, [id, refetch]);

  return (
    <ScreenContainer scroll>
      <ScreenHeader title="Album" subtitle={`Album #${id ?? ""}`} showBack />

      <AsyncStateBlock
        loading={loading}
        error={resolvedError}
        empty={false}
        onRetry={validId ? () => void refetch() : undefined}
      >
        {album ? (
          <>
            <DetailHero
              imageUri={`https://picsum.photos/seed/album-detail-${album.id}/1100/600`}
              title={album.title}
              subtitle={owner ? `Curated by ${owner.name}` : "Loading owner…"}
            />

            {owner ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Open profile of ${owner.name}`}
                accessibilityHint="Navigates to the owner user profile"
                onPress={() => router.push(ROUTES.details.user(owner.id))}
                className="mb-2 flex-row items-center self-start rounded-full border border-slate-200 bg-white px-3 py-2 active:opacity-90 dark:border-slate-700 dark:bg-slate-900"
              >
                <View
                  className="mr-2 rounded-full px-2 py-0.5"
                  style={{ backgroundColor: chip.chipBg }}
                >
                  <AppText variant="caption" className="text-xs font-semibold" style={{ color: chip.chipText }}>
                    Owner
                  </AppText>
                </View>
                <AppText variant="subtitle" className="text-base">
                  {owner.name}
                </AppText>
                <AppText variant="caption" className="ml-1">
                  @{owner.username}
                </AppText>
              </Pressable>
            ) : null}
          </>
        ) : null}
      </AsyncStateBlock>
    </ScreenContainer>
  );
}
