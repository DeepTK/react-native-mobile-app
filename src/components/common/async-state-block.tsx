import type { ReactNode } from "react";
import { View } from "react-native";
import { AppButton } from "@/src/components/common/app-button";
import { AppText } from "@/src/components/common/app-text";
import { EmptyState } from "@/src/components/common/empty-state";
import { SkeletonLine } from "@/src/components/common/skeleton-line";
import { useTheme } from "@/src/hooks/useTheme";
import { pageTheme } from "@/src/constants/page-theme";

type AsyncStateBlockProps = {
  loading: boolean;
  error: string | null;
  empty: boolean;
  onRetry?: () => void;
  emptyTitle?: string;
  emptyCaption?: string;
  skeleton?: "lines" | "none";
  children: ReactNode;
};

export function AsyncStateBlock({
  loading,
  error,
  empty,
  onRetry,
  emptyTitle = "Nothing here",
  emptyCaption = "Try again in a moment.",
  skeleton = "lines",
  children,
}: AsyncStateBlockProps) {
  const { isDark } = useTheme();
  const err = pageTheme[isDark ? "dark" : "light"];

  if (loading && skeleton === "lines") {
    return (
      <View className="py-1">
        <SkeletonLine height={18} />
        <SkeletonLine width="82%" />
        <SkeletonLine />
        <SkeletonLine width="64%" />
      </View>
    );
  }

  if (loading) {
    return (
      <AppText variant="caption" className="py-2">
        Loading…
      </AppText>
    );
  }

  if (error) {
    return (
      <View
        className="mb-3 rounded-2xl border p-4"
        style={{ backgroundColor: err.errorBg, borderColor: err.errorBorder }}
      >
        <AppText variant="subtitle" style={{ color: err.errorText }}>
          Something went wrong
        </AppText>
        <AppText variant="caption" className="mt-1" style={{ color: err.errorText }}>
          {error}
        </AppText>
        {onRetry ? (
          <View className="mt-3">
            <AppButton label="Retry" onPress={onRetry} />
          </View>
        ) : null}
      </View>
    );
  }

  if (empty) {
    return <EmptyState title={emptyTitle} caption={emptyCaption} />;
  }

  return <>{children}</>;
}
