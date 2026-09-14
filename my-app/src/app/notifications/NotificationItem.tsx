import { ChevronRight, Heart, MessageCircle } from "lucide-react";
import type { AppNotification } from "./data";

interface NotificationItemProps {
  notification: AppNotification;
  isRead: boolean;
  onRead: (notification: AppNotification) => void;
}

function formatTime(date: string) {
  const minutes = Math.max(
    0,
    Math.floor((Date.now() - new Date(date).getTime()) / 60000),
  );
  if (minutes < 60) return `${Math.max(minutes, 1)} MIN AGO`;
  if (minutes < 1440) return `${Math.floor(minutes / 60)} HRS AGO`;
  return `${Math.floor(minutes / 1440)} DAYS AGO`;
}

export default function NotificationItem({
  notification,
  isRead,
  onRead,
}: NotificationItemProps) {
  const Icon = notification.type === "comment" ? MessageCircle : Heart;
  return (
    <a
      className={`notification-item ${isRead ? "is-read" : "is-unread"}`}
      href={`/confession-wall?confession=${encodeURIComponent(notification.confessionId)}`}
      onClick={() => onRead(notification)}
    >
      <span className="notification-item-icon">
        <Icon size={16} />
      </span>
      <span className="notification-item-copy">
        <span className="notification-item-topline">
          <span>
            {notification.type === "comment"
              ? "WALL WHISPER"
              : "QUIET REACTION"}
          </span>
          <time>{formatTime(notification.createdAt)}</time>
        </span>
        <strong>{notification.text}</strong>
        <small>{notification.preview}</small>
      </span>
      {!isRead && (
        <span className="notification-unread-dot" aria-label="Unread" />
      )}
      <ChevronRight className="notification-item-arrow" size={17} />
    </a>
  );
}
