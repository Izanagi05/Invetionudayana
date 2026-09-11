import {
  ArrowLeft,
  Bell,
  Check,
  Heart,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import AppNav from "../../components/AppNav";
import { getCurrentUser } from "../../lib/auth";
import NotificationItem from "./NotificationItem";
import {
  getAppNotifications,
  getNotificationReadIds,
  readAllNotifications,
  readNotification,
} from "./logic";
import type { AppNotification } from "./data";

export default function Notifications() {
  const user = getCurrentUser();
  const [notifications] = useState<AppNotification[]>(() =>
    getAppNotifications(),
  );
  const [readIds, setReadIds] = useState<string[]>(() =>
    getNotificationReadIds(),
  );

  if (!user) {
    window.location.assign("/login");
    return null;
  }

  const unreadCount = notifications.filter(
    (notification) => !readIds.includes(notification.id),
  ).length;
  const markRead = (notification: AppNotification) =>
    setReadIds(readNotification(notification.id));
  const markAll = () => setReadIds(readAllNotifications(notifications));

  return (
    <main className="app-page notifications-page">
      <div className="app-grain" aria-hidden="true" />
      <AppNav username={user.username} />
      <div className="notifications-content">
        <a className="confess-back" href="/home">
          <ArrowLeft size={14} /> BACK TO OVERVIEW
        </a>
        <header className="notifications-heading">
          <div>
            <div className="app-kicker">
              <span /> KARMA SIGNALS / PRIVATE ACTIVITY
            </div>
            <p className="app-index">KARMA ENGINE / 08</p>
            <h1>
              THE WALL
              <br />
              <span>IS SPEAKING.</span>
            </h1>
            <p className="app-welcome-copy">
              Beberapa jejak tidak datang untuk menghakimi. Mereka hanya
              berbisik bahwa orang lain pernah merasa sama.
            </p>
          </div>
          <div className="notifications-count">
            <Bell size={20} />
            <strong>{unreadCount}</strong>
            <span>
              UNREAD
              <br />
              SIGNALS
            </span>
          </div>
        </header>
        <section
          className="notifications-ledger"
          aria-label="Notification summary"
        >
          <span>
            <Sparkles size={14} /> {notifications.length} WALL SIGNALS
          </span>
          <span>
            <Heart size={14} /> ANONYMOUS BY DEFAULT
          </span>
          <button type="button" onClick={markAll} disabled={unreadCount === 0}>
            <Check size={14} /> MARK ALL AS READ
          </button>
        </section>
        <section
          className="notifications-stream"
          aria-labelledby="notifications-title"
        >
          <div className="notifications-stream-heading">
            <div>
              <p className="app-kicker">
                <span /> RECENT MOVEMENT
              </p>
              <h2 id="notifications-title">NOTIFICATIONS</h2>
            </div>
            <span>
              {unreadCount > 0
                ? `${unreadCount} WAITING FOR YOU`
                : "ALL SIGNALS ACKNOWLEDGED"}
            </span>
          </div>
          <div className="notifications-list">
            {notifications.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
                isRead={readIds.includes(notification.id)}
                onRead={markRead}
              />
            ))}
          </div>
        </section>
        <section className="notifications-note">
          <MessageCircle size={15} />
          <span>
            REACTIONS AND COMMENTS STAY LOCAL.
            <br />
            <b>THE WALL REMEMBERS ONLY IN THIS BROWSER.</b>
          </span>
        </section>
      </div>
    </main>
  );
}
