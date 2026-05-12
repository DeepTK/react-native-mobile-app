import { View } from 'react-native';
import { useTheme } from '@/src/hooks/useTheme';
import { AppText } from '@/src/components/common/app-text';

type EmptyStateProps = {
  title: string;
  caption: string;
};

export function EmptyState({ title, caption }: EmptyStateProps) {
  const { isDark } = useTheme();

  return (
    <View
      className={`items-center rounded-2xl border border-dashed p-6 ${isDark ? 'border-slate-700' : 'border-slate-300'}`}
    >
      <AppText variant="subtitle">{title}</AppText>
      <AppText variant="caption" className="mt-1 text-center">
        {caption}
      </AppText>
    </View>
  );
}
