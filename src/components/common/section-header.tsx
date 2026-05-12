import { View } from 'react-native';
import { AppText } from '@/src/components/common/app-text';

type SectionHeaderProps = {
  title: string;
  subtitle?: string;
};

export function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
    <View className="mb-3 mt-1">
      <AppText variant="subtitle">{title}</AppText>
      {subtitle ? <AppText variant="caption">{subtitle}</AppText> : null}
    </View>
  );
}
