import { PropsWithChildren } from 'react';
import { Pressable, View } from 'react-native';
import { useTheme } from '@/src/hooks/useTheme';
import { AppText } from '@/src/components/common/app-text';

type ListRowProps = PropsWithChildren<{
  title: string;
  subtitle?: string;
  onPress?: () => void;
}>;

export function ListRow({ title, subtitle, onPress, children }: ListRowProps) {
  const { isDark } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      className={`mb-2 rounded-xl border px-4 py-3 ${isDark ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white'}`}
    >
      <View className="flex-row items-center justify-between">
        <View className="flex-1 pr-3">
          <AppText variant="subtitle" className="text-base">
            {title}
          </AppText>
          {subtitle ? <AppText variant="caption">{subtitle}</AppText> : null}
        </View>
        {children}
      </View>
    </Pressable>
  );
}
