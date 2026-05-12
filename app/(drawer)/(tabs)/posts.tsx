import { useCallback, useEffect, useState } from "react";
import { Pressable, RefreshControl } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { fetchPosts } from "@/src/services/api/posts";
import { Post } from "@/src/types/post";
import { ScreenContainer } from "@/src/components/common/screen-container";
import { ScreenHeader } from "@/src/components/common/screen-header";
import { PostsList } from "@/src/components/features/posts/posts-list";
import { BottomLoadingIndicator } from "@/src/components/common/bottom-loading-indicator";
import { AsyncStateBlock } from "@/src/components/common/async-state-block";
import { AppText } from "@/src/components/common/app-text";
import { ScrollToTopFab } from "@/src/components/common/scroll-to-top-fab";
import { useTheme } from "@/src/hooks/useTheme";
import { useTabFeedScroll } from "@/src/hooks/useTabFeedScroll";

export default function PostsScreen() {
  const { isDark } = useTheme();
  const [allPosts, setAllPosts] = useState<Post[]>([]);
  const [visibleCount, setVisibleCount] = useState(12);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const posts = allPosts.slice(0, visibleCount);
  const hasMore = visibleCount < allPosts.length;

  const loadMore = useCallback(() => {
    setVisibleCount((prev) => prev + 12);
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
      const result = await fetchPosts();
      setAllPosts(result);
      setVisibleCount(12);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load posts.");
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
        title="Posts"
        subtitle="Modern reading feed"
        showMenu
        rightSlot={
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Refresh posts"
            disabled={loading || refreshing}
            onPress={() => void load(true)}
            className="min-h-[44px] min-w-[44px] items-center justify-center rounded-full active:opacity-70"
          >
            <Ionicons name="refresh-outline" size={22} color={iconColor} />
          </Pressable>
        }
      />

      {!loading && !error && posts.length > 0 ? (
        <AppText variant="caption" className="mb-2 px-0.5">
          {hasMore
            ? `Showing ${posts.length} of ${allPosts.length} posts`
            : `${allPosts.length} posts`}
        </AppText>
      ) : null}

      <AsyncStateBlock
        loading={loading}
        error={error}
        empty={!loading && !error && posts.length === 0}
        onRetry={() => void load(false)}
        emptyTitle="No posts found"
        emptyCaption="Try refreshing in a moment."
      >
        <>
          <PostsList posts={posts} />
          {loadingMore ? <BottomLoadingIndicator /> : null}
        </>
      </AsyncStateBlock>
    </ScreenContainer>
  );
}
