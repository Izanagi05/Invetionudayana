import { Bell, Cloud, Eye, Heart, Plus, Wind } from "lucide-react";
import { useMemo, useState } from "react";
import AppNav from "../../components/AppNav";
import { getCurrentUser } from "../../lib/auth";
import { getConfessions } from "../../lib/confessions";
import ConfessionCloud from "./ConfessionCloud";
import ConfessionDetail from "./ConfessionDetail";
import {
  addComment,
  addReactionNotification,
  getComments,
  getNotifications,
  getReactionIds,
  toggleReaction,
} from "./logic";
import {
  getWallConfessions,
  type WallComment,
  type WallConfession,
  type WallNotification,
} from "./data";

export default function ConfessionWall() {
  const user = getCurrentUser();
  const username = user?.username;
  const confessions = useMemo(
    () => getWallConfessions(username ? getConfessions() : []),
    [username],
  );
  const requestedConfessionId = new URLSearchParams(window.location.search).get(
    "confession",
  );
  const [selected, setSelected] = useState<WallConfession | null>(
    () => confessions.find((item) => item.id === requestedConfessionId) ?? null,
  );
  const [reactionIds, setReactionIds] = useState<string[]>(() =>
    getReactionIds(),
  );
  const [comments, setComments] = useState<WallComment[]>(() => getComments());
  const [notifications, setNotifications] = useState<WallNotification[]>(() =>
    getNotifications(),
  );
  if (!user) {
    window.location.assign("/login");
    return null;
  }

  const reactTo = (confession: WallConfession) => {
    const wasReacted = reactionIds.includes(confession.id);
    setReactionIds(toggleReaction(confession.id));
    if (!wasReacted && confession.username === user.username)
      setNotifications(addReactionNotification(confession.id, user.username));
  };
  const commentOn = (text: string) => {
    if (selected) setComments(addComment(selected.id, text));
  };

  return (
    <main className="app-page wall-page">
      <div className="app-grain" aria-hidden="true" />
      <AppNav username={user.username} />
      <div className="wall-content">
        <header className="wall-heading">
          <div>
            <div className="app-kicker">
              <span /> COMMUNITY TRACE / LIVE WALL
            </div>
            <p className="app-index">KARMA ENGINE / 04</p>
            <h1>
              THE CONFESSION
              <br />
              <span>WALL.</span>
            </h1>
            <p className="app-welcome-copy">
              Dosa tidak hilang saat diucapkan. Ia mengambang, menemukan orang
              lain yang pernah merasa sama, lalu perlahan jadi lebih ringan.
            </p>
          </div>
          <div className="wall-heading-aside">
            <Wind size={20} />
            <span>
              ANONYMOUS BY DEFAULT
              <br />
              <b>{confessions.length} TRACES IN THE AIR</b>
            </span>
          </div>
        </header>
        <section className="wall-toolbar" aria-label="Wall status">
          <span>
            <Eye size={14} /> SOFTLY OBSERVED
          </span>
          <span>
            <Heart size={14} /> REACTIONS STAY LOCAL
          </span>
          <span>
            <Bell size={14} /> {notifications.length} QUIET NOTIFICATIONS
          </span>
          <a className="wall-new-link" href="/confess">
            <Plus size={15} /> ADD YOUR TRACE
          </a>
        </section>
        {notifications.slice(0, 3).length > 0 && (
          <aside className="wall-notifications" aria-live="polite">
            {notifications.slice(0, 3).map((notification) => (
              <p key={notification.id}>
                <Bell size={13} /> {notification.text}
              </p>
            ))}
          </aside>
        )}
        <section
          className="wall-stage"
          aria-label="Anonymous confession clouds"
        >
          <div className="wall-stage-glow" aria-hidden="true" />
          <div className="wall-stage-label">
            <Cloud size={15} /> DRIFTING THOUGHTS / CLICK TO LISTEN
          </div>
          {confessions.map((confession, index) => (
            <ConfessionCloud
              key={confession.id}
              confession={confession}
              index={index}
              isOwn={confession.username === user.username}
              isReacted={reactionIds.includes(confession.id)}
              comments={comments.filter(
                (comment) => comment.confessionId === confession.id,
              )}
              onOpen={setSelected}
              onReact={reactTo}
            />
          ))}
        </section>
      </div>
      {selected && (
        <ConfessionDetail
          confession={selected}
          comments={comments.filter(
            (comment) => comment.confessionId === selected.id,
          )}
          isReacted={reactionIds.includes(selected.id)}
          onClose={() => setSelected(null)}
          onReact={() => reactTo(selected)}
          onComment={commentOn}
        />
      )}
    </main>
  );
}
