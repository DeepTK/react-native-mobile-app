import { useCallback, useEffect, useState } from "react";
import { View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { ScreenContainer } from "@/src/components/common/screen-container";
import { ScreenHeader } from "@/src/components/common/screen-header";
import { AppCard } from "@/src/components/common/app-card";
import { AppText } from "@/src/components/common/app-text";
import { AsyncStateBlock } from "@/src/components/common/async-state-block";
import { fetchPostById } from "@/src/services/api/posts";
import { Post } from "@/src/types/post";
import { useTheme } from "@/src/hooks/useTheme";
import { pageTheme } from "@/src/constants/page-theme";

export default function PostDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { isDark } = useTheme();
  const [post, setPost] = useState<Post | null>(null);
  const [error, setError] = useState<string | null>(null);

  const postId = Number(id);
  const validId = !Number.isNaN(postId);
  const resolvedError = !validId ? "Invalid post id." : error;
  const loading = validId && post === null && error === null;
  const chip = pageTheme[isDark ? "dark" : "light"];

  const refetch = useCallback(async () => {
    if (!validId) {
      return;
    }
    setError(null);
    setPost(null);
    try {
      const p = await fetchPostById(postId);
      setPost(p);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to load post.");
    }
  }, [postId, validId]);

  useEffect(() => {
    void refetch();
  }, [id, refetch]);

  return (
    <ScreenContainer scroll>
      <ScreenHeader title="Post" subtitle={`Post #${id ?? ""}`} showBack />

      <AsyncStateBlock
        loading={loading}
        error={resolvedError}
        empty={false}
        onRetry={validId ? () => void refetch() : undefined}
      >
        {post ? (
          <AppCard>
            <View className="mb-3 flex-row flex-wrap gap-2">
              <View
                className="rounded-full px-2.5 py-0.5"
                style={{ backgroundColor: chip.chipBg }}
              >
                <AppText variant="caption" className="text-xs font-semibold" style={{ color: chip.chipText }}>
                  Post #{post.id}
                </AppText>
              </View>
              <View
                className="rounded-full px-2.5 py-0.5"
                style={{ backgroundColor: chip.chipBg }}
              >
                <AppText variant="caption" className="text-xs font-semibold" style={{ color: chip.chipText }}>
                  Article
                </AppText>
              </View>
            </View>
            <AppText variant="title" className="text-xl">
              {post.title}
            </AppText>
            <View className="my-4 h-px bg-slate-200 dark:bg-slate-800" />
            <AppText variant="body" className="leading-7">
              {post.body}
            </AppText>
          </AppCard>
        ) : null}
      </AsyncStateBlock>
    </ScreenContainer>
  );
}
