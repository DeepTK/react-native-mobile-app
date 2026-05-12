import { AppCard } from "@/src/components/common/app-card";
import { AppText } from "@/src/components/common/app-text";
import { useTheme } from "@/src/hooks/useTheme";
import { Album } from "@/src/types/album";
import { pageTheme } from "@/src/constants/page-theme";
import { router } from "expo-router";
import { ROUTES } from "@/src/constants/routes";
import { Image, useWindowDimensions, View } from "react-native";

type AlbumsGridProps = {
  albums: Album[];
};

export function AlbumsGrid({ albums }: AlbumsGridProps) {
  const { isDark } = useTheme();
  const { width } = useWindowDimensions();
  const columns = width >= 1280 ? 4 : width >= 1024 ? 3 : width >= 768 ? 2 : 1;
  const scrim = pageTheme[isDark ? "dark" : "light"];

  return (
    <View className="mx-[-6px] flex-row flex-wrap">
      {albums.map((album) => (
        <View
          key={album.id}
          style={{ width: `${100 / columns}%`, paddingHorizontal: 6 }}
        >
          <AppCard
            variant="media"
            accessibilityLabel={`Album: ${album.title}`}
            onPress={() => router.push(ROUTES.details.album(album.id))}
          >
            <View className="relative">
              <Image
                source={{
                  uri: `https://picsum.photos/seed/album-${album.id}/900/420`,
                }}
                className="h-40 w-full rounded-t-2xl"
                resizeMode="cover"
              />
              <View
                className="absolute bottom-0 left-0 right-0 rounded-b-2xl px-3 pb-3 pt-10"
                style={{ backgroundColor: scrim.heroScrim }}
              >
                <AppText variant="subtitle" className="text-base" style={{ color: scrim.heroTitle }} numberOfLines={2}>
                  {album.title}
                </AppText>
                <AppText variant="caption" style={{ color: scrim.heroSubtitle }} className="mt-0.5">
                  Owner #{album.userId}
                </AppText>
              </View>
            </View>
          </AppCard>
        </View>
      ))}
    </View>
  );
}
