import Constants from "expo-constants";
import { Platform } from "react-native";

let handlerConfigured = false;

export function isExpoGoAndroid(): boolean {
  return Platform.OS === "android" && Constants.appOwnership === "expo";
}

/** Android Expo Go cannot load the full notifications native stack (SDK 53+). */
export function isNativeNotificationAvailable(): boolean {
  return !isExpoGoAndroid();
}

type NotificationsModule = typeof import("expo-notifications");

async function loadNotifications(): Promise<NotificationsModule> {
  return import("expo-notifications");
}

async function prepareHandlerAndChannel(
  Notifications: NotificationsModule,
): Promise<void> {
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("default", {
      name: "Default",
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  }

  if (!handlerConfigured) {
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldPlaySound: true,
        shouldSetBadge: false,
        shouldShowBanner: true,
        shouldShowList: true,
      }),
    });
    handlerConfigured = true;
  }
}

export async function triggerLocalNotification(): Promise<void> {
  if (!isNativeNotificationAvailable()) {
    return;
  }

  const Notifications = await loadNotifications();
  await prepareHandlerAndChannel(Notifications);

  const permission = await Notifications.requestPermissionsAsync();
  if (!permission.granted) {
    throw new Error("Notification permission is required.");
  }

  await Notifications.scheduleNotificationAsync({
    content: {
      title: "Hello!",
      body: "Your local notification is working.",
    },
    trigger: null,
  });
}

type NotificationPayload = import("expo-notifications").Notification;
type NotificationResponsePayload =
  import("expo-notifications").NotificationResponse;

export function subscribeToNotificationEvents(params: {
  onNotification?: (notification: NotificationPayload) => void;
  onResponse?: (response: NotificationResponsePayload) => void;
}): () => void {
  if (!isNativeNotificationAvailable()) {
    return () => {};
  }

  let cancelled = false;
  const subs: { remove: () => void }[] = [];

  void (async () => {
    const Notifications = await loadNotifications();
    await prepareHandlerAndChannel(Notifications);
    if (cancelled) {
      return;
    }
    if (params.onNotification) {
      subs.push(
        Notifications.addNotificationReceivedListener(params.onNotification),
      );
    }
    if (params.onResponse) {
      subs.push(
        Notifications.addNotificationResponseReceivedListener(
          params.onResponse,
        ),
      );
    }
  })();

  return () => {
    cancelled = true;
    subs.forEach((s) => s.remove());
    subs.length = 0;
  };
}
