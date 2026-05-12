import { useCallback, useEffect, useState } from "react";
import { Pressable, RefreshControl, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { fetchUsers } from "@/src/services/api/users";
import { User } from "@/src/types/user";
import { ScreenContainer } from "@/src/components/common/screen-container";
import { ScreenHeader } from "@/src/components/common/screen-header";
import { UsersList } from "@/src/components/features/users/users-list";
import { useInfiniteUsers } from "@/src/hooks/useInfiniteUsers";
import { BottomLoadingIndicator } from "@/src/components/common/bottom-loading-indicator";
import { AsyncStateBlock } from "@/src/components/common/async-state-block";
import { AppText } from "@/src/components/common/app-text";
import { ScrollToTopFab } from "@/src/components/common/scroll-to-top-fab";
import { useTheme } from "@/src/hooks/useTheme";
import { useTabFeedScroll } from "@/src/hooks/useTabFeedScroll";

export default function UsersScreen() {
  const { isDark } = useTheme();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { visibleUsers, hasMore, loadMore } = useInfiniteUsers(users);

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
      const base = await fetchUsers();
      const expanded = Array.from({ length: 5 }, (_, idx) =>
        base.map((u) => ({ ...u, id: u.id + idx * base.length })),
      ).flat();
      setUsers(expanded);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load users.");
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
        title="Users"
        subtitle="People directory"
        showMenu
        rightSlot={
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Refresh users"
            disabled={loading || refreshing}
            onPress={() => void load(true)}
            className="min-h-[44px] min-w-[44px] items-center justify-center rounded-full active:opacity-70"
          >
            <Ionicons name="refresh-outline" size={22} color={iconColor} />
          </Pressable>
        }
      />

      {!loading && !error && visibleUsers.length > 0 ? (
        <AppText variant="caption" className="mb-2 px-0.5">
          {hasMore
            ? `Showing ${visibleUsers.length} of ${users.length} people`
            : `${users.length} people`}
        </AppText>
      ) : null}

      <AsyncStateBlock
        loading={loading}
        error={error}
        empty={!loading && !error && visibleUsers.length === 0}
        onRetry={() => void load(false)}
        emptyTitle="No users found"
        emptyCaption="Try again in a moment."
      >
        <View className="pb-10">
          <UsersList users={visibleUsers} />
          {loadingMore ? <BottomLoadingIndicator /> : null}
        </View>
      </AsyncStateBlock>
    </ScreenContainer>
  );
}
