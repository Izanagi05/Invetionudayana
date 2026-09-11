import type { WallComment, WallNotification } from "./data";

const REACTIONS_KEY = "karmaBumiWallReactions";
const COMMENTS_KEY = "karmaBumiWallComments";
const NOTIFICATIONS_KEY = "karmaBumiWallNotifications";
const NOTIFICATION_READ_KEY = "karmaBumiNotificationRead";

function read<T>(key: string): T[] {
  const value = localStorage.getItem(key);
  if (!value) return [];
  try {
    const parsed = JSON.parse(value) as unknown;
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    localStorage.removeItem(key);
    return [];
  }
}

function write<T>(key: string, value: T[]) {
  localStorage.setItem(key, JSON.stringify(value));
}

function createId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function getReactionIds() {
  return read<string>(REACTIONS_KEY);
}

export function toggleReaction(confessionId: string) {
  const reactions = read<string>(REACTIONS_KEY);
  const next = reactions.includes(confessionId)
    ? reactions.filter((id) => id !== confessionId)
    : [confessionId, ...reactions];
  write(REACTIONS_KEY, next);
  return next;
}

export function getComments() {
  return read<WallComment>(COMMENTS_KEY);
}

export function addComment(confessionId: string, text: string) {
  const comment: WallComment = {
    id: createId("comment"),
    confessionId,
    author: "you",
    text: text.trim(),
    createdAt: new Date().toISOString(),
  };
  const comments = [comment, ...getComments()];
  write(COMMENTS_KEY, comments);
  return comments;
}

export function getNotifications() {
  return read<WallNotification>(NOTIFICATIONS_KEY);
}

export function addReactionNotification(
  confessionId: string,
  username: string,
) {
  const name = username.trim() || "someone";
  const masked = `${name.slice(0, 2)}${"*".repeat(Math.max(2, name.length - 2))}`;
  const notification: WallNotification = {
    id: createId("notification"),
    confessionId,
    text: `${masked} telah mereaction dosa anda`,
    createdAt: new Date().toISOString(),
    type: "reaction",
  };
  const notifications = [notification, ...getNotifications()].slice(0, 12);
  write(NOTIFICATIONS_KEY, notifications);
  return notifications;
}

export function getReadNotificationIds(): string[] {
  return read<string>(NOTIFICATION_READ_KEY);
}

export function markNotificationRead(notificationId: string): string[] {
  const readIds = getReadNotificationIds();
  if (readIds.includes(notificationId)) return readIds;
  const next = [notificationId, ...readIds];
  write(NOTIFICATION_READ_KEY, next);
  return next;
}

export function markAllNotificationsRead(notificationIds: string[]): string[] {
  const next = Array.from(
    new Set([...notificationIds, ...getReadNotificationIds()]),
  );
  write(NOTIFICATION_READ_KEY, next);
  return next;
}
