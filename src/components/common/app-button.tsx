import { Pressable, Text } from 'react-native';
import { useTheme } from '@/src/hooks/useTheme';
import { AppText } from '@/src/components/common/app-text';

type AppButtonProps = {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
};

export function AppButton({ label, onPress, variant = 'primary' }: AppButtonProps) {
  const primary = variant === 'primary';
  const { isDark } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      className={`items-center rounded-xl px-4 py-3 ${primary ? 'bg-indigo-600' : isDark ? 'bg-slate-800' : 'bg-slate-200'}`}
    >
      {primary ? (
        <Text className="font-semibold text-white">{label}</Text>
      ) : (
        <AppText variant="button">{label}</AppText>
      )}
    </Pressable>
  );
}
