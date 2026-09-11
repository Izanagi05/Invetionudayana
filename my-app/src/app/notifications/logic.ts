import {
  getNotifications as getWallNotifications,
  getReadNotificationIds,
  markAllNotificationsRead,
  markNotificationRead,
} from "../confession-wall/logic";
import {
  MOCK_NOTIFICATIONS,
  toAppNotification,
  type AppNotification,
} from "./data";

export function getAppNotifications(): AppNotification[] {
  const localNotifications = getWallNotifications().map(toAppNotification);
  return [...localNotifications, ...MOCK_NOTIFICATIONS].sort(
    (left, right) =>
      new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime(),
  );
}

export function getNotificationReadIds() {
  return getReadNotificationIds();
}

export function readNotification(notificationId: string) {
  return markNotificationRead(notificationId);
}

export function readAllNotifications(notifications: AppNotification[]) {
  return markAllNotificationsRead(
    notifications.map((notification) => notification.id),
  );
}
