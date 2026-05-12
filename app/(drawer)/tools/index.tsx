import { Alert, Image, Linking, ScrollView, Switch, Text, View } from 'react-native';
import { useEffect } from 'react';
import * as Haptics from 'expo-haptics';
import { ScreenContainer } from '@/src/components/common/screen-container';
import { ScreenHeader } from '@/src/components/common/screen-header';
import { ListRow } from '@/src/components/common/list-row';
import { AppButton } from '@/src/components/common/app-button';
import { capturePhoto, pickFromGallery } from '@/src/services/device/camera';
import { isNativeNotificationAvailable, triggerLocalNotification } from '@/src/services/device/notifications';
import { useTheme } from '@/src/hooks/useTheme';
import { useMediaStore } from '@/src/store/media.store';

export default function ToolsScreen() {
  const { isDark, toggle } = useTheme();
  const { images, hydrate, addImage, clearImages } = useMediaStore();

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  const runCapture = async () => {
    try {
      const uri = await capturePhoto();
      if (uri) await addImage(uri);
    } catch (err) {
      Alert.alert('Camera error', err instanceof Error ? err.message : 'Unable to open camera.');
    }
  };

  const runPick = async () => {
    try {
      const uri = await pickFromGallery();
      if (uri) await addImage(uri);
    } catch (err) {
      Alert.alert('Gallery error', err instanceof Error ? err.message : 'Unable to open gallery.');
    }
  };

  const runNotification = async () => {
    if (!isNativeNotificationAvailable()) {
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      Alert.alert(
        'Expo Go on Android',
        'Expo Go on Android does not support the full notifications stack (Expo SDK 53+). Use an EAS-built APK or iOS Expo Go to test local notifications.',
        [
          {
            text: 'Development builds guide',
            onPress: () =>
              void Linking.openURL('https://docs.expo.dev/develop/development-builds/introduction/'),
          },
          { text: 'OK', style: 'cancel' },
        ],
      );
      return;
    }
    try {
      await triggerLocalNotification();
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Alert.alert('Success', 'A local notification was scheduled.');
    } catch (err) {
      Alert.alert('Notification error', err instanceof Error ? err.message : 'Unable to trigger notification.');
    }
  };

  return (
    <ScreenContainer>
      <ScreenHeader title="Tools" subtitle="Utilities and preferences" showBack />
      <ScrollView className="pb-8">
        <ListRow title="Dark Mode" subtitle="Light or dark for the whole app">
          <Switch value={isDark} onValueChange={() => void toggle()} />
        </ListRow>
        <ListRow title="Camera" subtitle="Capture and store latest image" onPress={() => void runCapture()} />
        <ListRow title="Gallery" subtitle="Pick image from gallery" onPress={() => void runPick()} />
        <ListRow title="Notification" subtitle="Schedule a local notification" onPress={() => void runNotification()} />
        {images.length > 0 ? (
          <View className="mt-4">
            <Text className="mb-2 text-lg font-semibold text-slate-900 dark:text-slate-100">Saved images</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-3">
              {images.map((uri, idx) => (
                <Image key={`${idx}-${uri}`} source={{ uri }} className="mr-2 h-20 w-20 rounded-lg" />
              ))}
            </ScrollView>
            <AppButton label="Clear Saved Images" onPress={() => void clearImages()} variant="secondary" />
          </View>
        ) : null}
      </ScrollView>
    </ScreenContainer>
  );
}
