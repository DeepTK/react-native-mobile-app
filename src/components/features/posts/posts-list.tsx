import { View } from "react-native";
import { router } from "expo-router";
import { ROUTES } from "@/src/constants/routes";
import { Post } from "@/src/types/post";
import { AppCard } from "@/src/components/common/app-card";
import { AppText } from "@/src/components/common/app-text";
import { useTheme } from "@/src/hooks/useTheme";
import { pageTheme } from "@/src/constants/page-theme";

type PostsListProps = {
  posts: Post[];
};

export function PostsList({ posts }: PostsListProps) {
  const { isDark } = useTheme();
  const chip = pageTheme[isDark ? "dark" : "light"];

  return (
    <>
      {posts.map((post) => (
        <AppCard
          key={post.id}
          showChevron
          accessibilityLabel={`Post: ${post.title}`}
          onPress={() =>
            router.push(ROUTES.details.post(post.id))
          }
        >
          <View className="mb-2 flex-row flex-wrap items-center gap-2">
            <View
              className="self-start rounded-full px-2.5 py-0.5"
              style={{ backgroundColor: chip.chipBg }}
            >
              <AppText variant="caption" className="text-xs font-semibold" style={{ color: chip.chipText }}>
                Post #{post.id}
              </AppText>
            </View>
            <AppText variant="caption" className={isDark ? "text-slate-500" : "text-slate-400"}>
              Tap to read
            </AppText>
          </View>
          <AppText variant="subtitle" className="text-base">
            {post.title}
          </AppText>
          <AppText
            variant="caption"
            className={`mt-2 ${isDark ? "text-slate-400" : "text-slate-600"}`}
            numberOfLines={3}
          >
            {post.body}
          </AppText>
        </AppCard>
      ))}
    </>
  );
}
