import { useState } from 'react';
import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { ScreenContainer } from '@/src/components/common/screen-container';
import { AppCard } from '@/src/components/common/app-card';
import { AppButton } from '@/src/components/common/app-button';
import { useOnboardingStore } from '@/src/store/onboarding.store';
import { ROUTES } from '@/src/constants/routes';

const STEPS = [
  {
    title: 'Welcome to Circle Next',
    description: 'A cleaner, faster, and modern mobile experience built with Expo and Uniwind.',
  },
  {
    title: 'Route-first navigation',
    description: 'Every post, user, and album opens in a full dedicated screen for better context.',
  },
  {
    title: 'Personalize your app',
    description: 'Use drawer tools for dark mode, camera, gallery, and local notifications.',
  },
];

export default function OnboardingScreen() {
  const [step, setStep] = useState(0);
  const complete = useOnboardingStore((s) => s.complete);
  const active = STEPS[step];

  const finish = async () => {
    await complete();
    router.replace(ROUTES.tabs.posts);
  };

  return (
    <ScreenContainer>
      <View className="flex-1 justify-center">
        <AppCard>
          <Text className="text-sm text-indigo-500">
            Step {step + 1} of {STEPS.length}
          </Text>
          <Text className="mt-2 text-2xl font-bold text-slate-900 dark:text-slate-100">{active.title}</Text>
          <Text className="mt-3 text-base text-slate-600 dark:text-slate-400">{active.description}</Text>
          <View className="mt-6 gap-2">
            {step > 0 ? <AppButton label="Back" onPress={() => setStep((s) => s - 1)} variant="secondary" /> : null}
            {step < STEPS.length - 1 ? (
              <AppButton label="Next" onPress={() => setStep((s) => s + 1)} />
            ) : (
              <AppButton label="Get Started" onPress={() => void finish()} />
            )}
          </View>
        </AppCard>
      </View>
    </ScreenContainer>
  );
}
