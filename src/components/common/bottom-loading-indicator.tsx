import { ActivityIndicator, View } from 'react-native';
import { useTheme } from '@/src/hooks/useTheme';
import { AppText } from '@/src/components/common/app-text';

type BottomLoadingIndicatorProps = {
  label?: string;
};

export function BottomLoadingIndicator({ label = 'Loading more...' }: BottomLoadingIndicatorProps) {
  const { isDark } = useTheme();

  return (
    <View
      className={`mb-3 mt-1 flex-row items-center justify-center rounded-xl border px-4 py-3 ${
        isDark ? 'border-slate-800 bg-slate-900/80' : 'border-slate-200 bg-white/90'
      }`}
    >
      <ActivityIndicator size="small" color={isDark ? '#818cf8' : '#4f46e5'} />
      <AppText variant="caption" className="ml-2">
        {label}
      </AppText>
    </View>
  );
}
