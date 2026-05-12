import { DimensionValue, View } from 'react-native';
import { useTheme } from '@/src/hooks/useTheme';

type SkeletonLineProps = {
  width?: DimensionValue;
  height?: number;
};

export function SkeletonLine({ width = '100%', height = 12 }: SkeletonLineProps) {
  const { isDark } = useTheme();
  return (
    <View
      style={{ width, height }}
      className={`mb-2 animate-pulse rounded ${isDark ? 'bg-slate-700' : 'bg-slate-300'}`}
    />
  );
}
