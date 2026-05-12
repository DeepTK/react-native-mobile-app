import { PropsWithChildren } from 'react';
import { StyleProp, Text, TextStyle } from 'react-native';
import { useTheme } from '@/src/hooks/useTheme';

type AppTextProps = PropsWithChildren<{
  variant?: 'title' | 'subtitle' | 'body' | 'caption' | 'button';
  className?: string;
  numberOfLines?: number;
  style?: StyleProp<TextStyle>;
}>;

export function AppText({
  children,
  variant = 'body',
  className = '',
  numberOfLines,
  style,
}: AppTextProps) {
  const { isDark } = useTheme();

  const byVariant =
    variant === 'title'
      ? 'text-2xl font-bold'
      : variant === 'subtitle'
        ? 'text-lg font-semibold'
        : variant === 'caption'
          ? 'text-sm'
          : variant === 'button'
            ? 'font-semibold'
            : 'text-base';

  const byTheme =
    variant === 'caption'
      ? isDark
        ? 'text-slate-400'
        : 'text-slate-500'
      : isDark
        ? 'text-slate-100'
        : 'text-slate-900';

  return (
    <Text
      numberOfLines={numberOfLines}
      className={`${byVariant} ${byTheme} ${className}`.trim()}
      style={style}
    >
      {children}
    </Text>
  );
}
