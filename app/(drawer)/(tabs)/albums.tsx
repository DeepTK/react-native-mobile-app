import { useCallback, useEffect, useState } from "react";
import { Pressable, RefreshControl } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { fetchAlbums } from "@/src/services/api/albums";
import { Album } from "@/src/types/album";
import { ScreenContainer } from "@/src/components/common/screen-container";
import { ScreenHeader } from "@/src/components/common/screen-header";
import { AlbumsGrid } from "@/src/components/features/albums/albums-grid";
import { BottomLoadingIndicator } from "@/src/components/common/bottom-loading-indicator";
import { AsyncStateBlock } from "@/src/components/common/async-state-block";
import { AppText } from "@/src/components/common/app-text";
import { ScrollToTopFab } from "@/src/components/common/scroll-to-top-fab";
import { useTheme } from "@/src/hooks/useTheme";
import { useTabFeedScroll } from "@/src/hooks/useTabFeedScroll";

export default function AlbumsScreen() {
  const { isDark } = useTheme();
  const [allAlbums, setAllAlbums] = useState<Album[]>([]);
  const [visibleCount, setVisibleCount] = useState(18);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const albums = allAlbums.slice(0, visibleCount);
  const hasMore = visibleCount < allAlbums.length;

  const loadMore = useCallback(() => {
    setVisibleCount((prev) => prev + 18);
  }, []);

  const { scrollRef, scrollToTop, showScrollTopFab, loadingMore, onScroll } = useTabFeedScroll({
    hasMore,
    onLoadMore: loadMore,
  });

  const load = useCallback(async (fromPull = false) => {
    if (fromPull) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError(null);
    try {
      const result = await fetchAlbums();
      setAllAlbums(result);
      setVisibleCount(18);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load albums.");
    } finally {
      if (fromPull) {
        setRefreshing(false);
      } else {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    void load(false);
  }, [load]);

  const iconColor = isDark ? "#e2e8f0" : "#334155";

  return (
    <ScreenContainer
      scroll
      scrollRef={scrollRef}
      floatingOverlay={
        <ScrollToTopFab visible={showScrollTopFab && !loading} onPress={scrollToTop} />
      }
      scrollProps={{
        onScroll,
        scrollEventThrottle: 16,
        refreshControl: (
          <RefreshControl refreshing={refreshing} onRefresh={() => void load(true)} />
        ),
      }}
    >
      <ScreenHeader
        title="Albums"
        subtitle="Visual collections"
        showMenu
        rightSlot={
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Refresh albums"
            disabled={loading || refreshing}
            onPress={() => void load(true)}
            className="min-h-[44px] min-w-[44px] items-center justify-center rounded-full active:opacity-70"
          >
            <Ionicons name="refresh-outline" size={22} color={iconColor} />
          </Pressable>
        }
      />

      {!loading && !error && albums.length > 0 ? (
        <AppText variant="caption" className="mb-2 px-0.5">
          {hasMore
            ? `Showing ${albums.length} of ${allAlbums.length} albums`
            : `${allAlbums.length} albums`}
        </AppText>
      ) : null}

      <AsyncStateBlock
        loading={loading}
        error={error}
        empty={!loading && !error && albums.length === 0}
        onRetry={() => void load(false)}
        emptyTitle="No albums found"
        emptyCaption="Please retry."
      >
        <>
          <AlbumsGrid albums={albums} />
          {loadingMore ? <BottomLoadingIndicator /> : null}
        </>
      </AsyncStateBlock>
    </ScreenContainer>
  );
}
