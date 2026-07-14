import * as Notifications from 'expo-notifications';
import { Language, Settings } from './types';
import { translate } from './i18n';

// Foreground behavior, set once at module load: show the banner even while
// the app is open. (shouldShowAlert is deprecated in SDK 57.)
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: false,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

/**
 * Reconcile scheduled notifications with the reminder setting. Idempotent —
 * safe to call repeatedly (e.g. on every app foreground).
 *
 * Returns false when the user denied notification permission, so the caller
 * can flip the toggle back off.
 */
export async function syncReminder(
  reminder: Settings['reminder'],
  lang: Language
): Promise<boolean> {
  if (!reminder.enabled) {
    await Notifications.cancelAllScheduledNotificationsAsync();
    return true;
  }

  const perm = await Notifications.requestPermissionsAsync();
  if (!perm.granted) return false;

  // Cancel-then-reschedule keeps exactly one daily reminder at the set time.
  await Notifications.cancelAllScheduledNotificationsAsync();
  await Notifications.scheduleNotificationAsync({
    content: {
      title: translate(lang, 'reminder.title'),
      body: translate(lang, 'reminder.body'),
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour: reminder.hour,
      minute: reminder.minute,
    },
  });

  if (__DEV__) {
    // Delivery can't be proven on the simulator; grep Metro logs for this
    // line to verify scheduling instead.
    const scheduled = await Notifications.getAllScheduledNotificationsAsync();
    console.log(
      `REMINDER_SCHEDULED ${scheduled.length} ${reminder.hour}:${reminder.minute}`
    );
  }
  return true;
}
