import { PropsWithChildren } from "react";
import { View } from "react-native";
import { AppText } from "@/src/components/common/app-text";

type DrawerSectionProps = PropsWithChildren<{
  label: string;
  labelColor: string;
}>;

export function DrawerSection({
  label,
  labelColor,
  children,
}: DrawerSectionProps) {
  return (
    <View className="mb-5">
      <AppText
        variant="caption"
        className="mb-2 px-1 text-xs uppercase tracking-wider"
        style={{ color: labelColor }}
      >
        {label}
      </AppText>
      {children}
    </View>
  );
}
