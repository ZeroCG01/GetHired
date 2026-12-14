import { Platform } from 'react-native';
import {
  AndroidImportance,
  SchedulableTriggerInputTypes,
  cancelAllScheduledNotificationsAsync,
  cancelScheduledNotificationAsync,
  getPermissionsAsync,
  requestPermissionsAsync,
  scheduleNotificationAsync,
  setNotificationChannelAsync,
  setNotificationHandler,
} from 'expo-notifications';

const CHANNEL_ID = 'followup-reminders';

function reminderIdentifier(applicationId: string): string {
  return `followup-${applicationId}`;
}

export function configureNotificationHandler(): void {
  if (Platform.OS === 'web') return;

  setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });

  if (Platform.OS === 'android') {
    setNotificationChannelAsync(CHANNEL_ID, {
      name: 'Follow-up Reminders',
      importance: AndroidImportance.HIGH,
      vibrationPattern: [0, 200, 150, 200],
      lightColor: '#006552',
    }).catch(() => {});
  }
}

export async function ensureNotificationPermission(): Promise<boolean> {
  if (Platform.OS === 'web') return false;
  try {
    const existing = await getPermissionsAsync();
    if (existing.status === 'granted') return true;
    const requested = await requestPermissionsAsync();
    return requested.status === 'granted';
  } catch {
    return false;
  }
}

export async function cancelFollowUpReminder(applicationId: string): Promise<void> {
  if (Platform.OS === 'web') return;
  try {
    await cancelScheduledNotificationAsync(reminderIdentifier(applicationId));
  } catch {
    // Notification may not exist; ignore cancellation errors.
  }
}

export async function cancelAllFollowUpReminders(): Promise<void> {
  if (Platform.OS === 'web') return;
  try {
    await cancelAllScheduledNotificationsAsync();
  } catch {
    // Ignore when no scheduled reminders exist.
  }
}

export async function scheduleFollowUpReminder(params: {
  applicationId: string;
  companyName: string;
  position: string;
  followUpDate?: string | null;
  lang?: 'id' | 'en';
}): Promise<boolean> {
  if (Platform.OS === 'web') return false;

  await cancelFollowUpReminder(params.applicationId);

  if (!params.followUpDate) return false;

  const granted = await ensureNotificationPermission();
  if (!granted) return false;

  const [year, month, day] = params.followUpDate.split('-').map(Number);
  if (!year || !month || !day) return false;

  // Schedule at 09:00 local time on the follow-up date; if already past 09:00 today, skip past trigger.
  const triggerDate = new Date(year, month - 1, day, 9, 0, 0, 0);
  if (triggerDate.getTime() <= Date.now()) {
    return false;
  }

  const isEn = params.lang === 'en';
  const title = isEn
    ? `Follow up with ${params.companyName}`
    : `Waktunya follow-up ke ${params.companyName}`;
  const body = isEn
    ? `Check in on your ${params.position} application.`
    : `Tanyakan perkembangan lamaran posisi ${params.position}.`;

  try {
    await scheduleNotificationAsync({
      identifier: reminderIdentifier(params.applicationId),
      content: {
        title,
        body,
        data: { applicationId: params.applicationId },
      },
      trigger: {
        type: SchedulableTriggerInputTypes.DATE,
        date: triggerDate,
        ...(Platform.OS === 'android' ? { channelId: CHANNEL_ID } : {}),
      },
    });
    return true;
  } catch (e) {
    console.warn('Failed to schedule follow-up reminder:', e);
    return false;
  }
}
