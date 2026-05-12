import { useCallback, useRef, useState } from "react";
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
} from "react-native";
import { useTabScrollToTop } from "@/src/hooks/useTabScrollToTop";

const FAB_SCROLL_THRESHOLD = 200;

type UseTabFeedScrollParams = {
  hasMore: boolean;
  onLoadMore: () => void;
};

export function useTabFeedScroll({ hasMore, onLoadMore }: UseTabFeedScrollParams) {
  const scrollRef = useRef<ScrollView>(null);
  const [showScrollTopFab, setShowScrollTopFab] = useState(false);
  const fabShownRef = useRef(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const canAutoLoadRef = useRef(true);

  const scrollToTop = useCallback(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: true });
    fabShownRef.current = false;
    setShowScrollTopFab(false);
  }, []);

  useTabScrollToTop(scrollRef, scrollToTop);

  const updateFabVisibility = useCallback((offsetY: number) => {
    const next = offsetY > FAB_SCROLL_THRESHOLD;
    if (next !== fabShownRef.current) {
      fabShownRef.current = next;
      setShowScrollTopFab(next);
    }
  }, []);

  const onScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const { contentOffset, layoutMeasurement, contentSize } = event.nativeEvent;
      updateFabVisibility(contentOffset.y);

      if (!hasMore || !canAutoLoadRef.current) {
        return;
      }

      const nearBottom =
        layoutMeasurement.height + contentOffset.y >= contentSize.height - 180;
      if (!nearBottom) {
        return;
      }

      canAutoLoadRef.current = false;
      setLoadingMore(true);
      onLoadMore();
      setTimeout(() => {
        canAutoLoadRef.current = true;
        setLoadingMore(false);
      }, 260);
    },
    [hasMore, onLoadMore, updateFabVisibility],
  );

  return {
    scrollRef,
    scrollToTop,
    showScrollTopFab,
    loadingMore,
    onScroll,
  };
}
