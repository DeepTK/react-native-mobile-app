import { PropsWithChildren } from "react";
import { View } from "react-native";
import { SectionHeader } from "@/src/components/common/section-header";

type DetailSectionProps = PropsWithChildren<{
  title: string;
  subtitle?: string;
  last?: boolean;
}>;

export function DetailSection({ title, subtitle, last = false, children }: DetailSectionProps) {
  return (
    <View className={`${last ? "" : "mb-5 border-b border-slate-200 pb-5 dark:border-slate-800"}`}>
      <SectionHeader title={title} subtitle={subtitle} />
      {children}
    </View>
  );
}
