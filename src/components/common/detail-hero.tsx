import { ImageBackground, View } from "react-native";
import { AppText } from "@/src/components/common/app-text";
import { useTheme } from "@/src/hooks/useTheme";
import { pageTheme } from "@/src/constants/page-theme";

type DetailHeroProps = {
  imageUri: string;
  title: string;
  subtitle?: string;
  imageClassName?: string;
};

export function DetailHero({ imageUri, title, subtitle, imageClassName = "h-52" }: DetailHeroProps) {
  const { isDark } = useTheme();
  const p = pageTheme[isDark ? "dark" : "light"];

  return (
    <View className="mb-4 overflow-hidden rounded-3xl">
      <ImageBackground
        source={{ uri: imageUri }}
        className={`w-full ${imageClassName}`}
        style={{ minHeight: 208 }}
        resizeMode="cover"
        accessibilityRole="image"
        accessibilityLabel={title}
      >
        <View className="flex-1 justify-end">
          <View
            className="px-4 pb-4 pt-12"
            style={{
              backgroundColor: p.heroScrim,
            }}
          >
            <AppText variant="title" className="text-2xl" style={{ color: p.heroTitle }}>
              {title}
            </AppText>
            {subtitle ? (
              <AppText variant="caption" className="mt-1 text-base" style={{ color: p.heroSubtitle }}>
                {subtitle}
              </AppText>
            ) : null}
          </View>
        </View>
      </ImageBackground>
    </View>
  );
}
