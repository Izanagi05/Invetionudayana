import {
  ArrowLeft,
  ArrowUpRight,
  Bell,
  CheckCheck,
  Filter,
  Heart,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AppNav from "../../components/AppNav";
import { AnimatedFooter } from "../../components/ui/AnimatedFooter";
import { getCurrentUser } from "../../lib/auth";
import { getConfessions } from "../../lib/confessions";
import ConfessionDetail from "../confession-wall/ConfessionDetail";
import {
  getWallConfessions,
  type WallComment,
  type WallConfession,
} from "../confession-wall/data";
import {
  addComment,
  addReactionNotification,
  getComments,
  getReactionIds,
  toggleReaction,
} from "../confession-wall/logic";
import NotificationItem from "./NotificationItem";
import {
  getAppNotifications,
  getNotificationReadIds,
  readAllNotifications,
  readNotification,
} from "./logic";
import type { AppNotification } from "./data";
import "../../style/home.css";

type FilterTab = "all" | "unread" | "reaction" | "comment";

export default function Notifications() {
  const user = getCurrentUser();
  const [notifications] = useState<AppNotification[]>(() =>
    getAppNotifications()
  );
  const [readIds, setReadIds] = useState<string[]>(() =>
    getNotificationReadIds()
  );
  const [currentFilter, setCurrentFilter] = useState<FilterTab>("all");
  const [selectedConfession, setSelectedConfession] =
    useState<WallConfession | null>(null);

  const [reactionIds, setReactionIds] = useState<string[]>(() =>
    getReactionIds()
  );
  const [comments, setComments] = useState<WallComment[]>(() => getComments());

  const allConfessions = useMemo(
    () => getWallConfessions(user ? getConfessions() : []),
    [user]
  );

  if (!user) {
    window.location.assign("/login");
    return null;
  }

  const unreadCount = notifications.filter(
    (notification) => !readIds.includes(notification.id)
  ).length;

  const reactionCount = notifications.filter(
    (n) => n.type === "reaction"
  ).length;
  const commentCount = notifications.filter((n) => n.type === "comment").length;

  const markRead = (notification: AppNotification) =>
    setReadIds(readNotification(notification.id));

  const markAll = () => setReadIds(readAllNotifications(notifications));

  const handleSelectNotification = (notification: AppNotification) => {
    markRead(notification);
    const target = allConfessions.find(
      (c) => c.id === notification.confessionId
    );
    if (target) {
      setSelectedConfession(target);
    } else {
      setSelectedConfession({
        id: notification.confessionId,
        username: notification.actor,
        categoryId: "general",
        categoryLabel: "RESONANSI WALL",
        confession: notification.preview || notification.text,
        karmaDebt: 15,
        impactPercent: 50,
        level: "MEDIUM",
        joke: "Setiap jejak yang diakui meringankan satu hela napas bumi.",
        createdAt: notification.createdAt,
        redeemed: false,
        isMock: true,
      });
    }
  };

  const reactTo = (confession: WallConfession) => {
    const wasReacted = reactionIds.includes(confession.id);
    setReactionIds(toggleReaction(confession.id));
    if (!wasReacted && confession.username === user.username) {
      addReactionNotification(confession.id, user.username);
    }
  };

  const commentOn = (text: string) => {
    if (selectedConfession) {
      setComments(addComment(selectedConfession.id, text));
    }
  };

  const filteredNotifications = notifications.filter((notification) => {
    if (currentFilter === "unread") {
      return !readIds.includes(notification.id);
    }
    if (currentFilter === "reaction") {
      return notification.type === "reaction";
    }
    if (currentFilter === "comment") {
      return notification.type === "comment";
    }
    return true;
  });

  return (
    <div className="light relative min-h-screen font-body text-text-primary bg-[#d2ebde] overflow-x-hidden selection:bg-[#4e9b7c]/20">
      <div className="home-grain" aria-hidden="true" />

      {/* TOP NAVIGATION */}
      <AppNav username={user.username} />

      {/* ──────────────────────────────────────────────────────────────────
          HERO & CONCEPT SECTION
          ────────────────────────────────────────────────────────────────── */}
      <main className="relative z-10 pt-28 pb-16 md:pt-36 md:pb-24 w-[90%] max-w-5xl mx-auto">
        {/* Tombol Kembali ke Home */}
        <div className="mb-6">
          <a
            href="/home"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 hover:bg-white text-xs font-mono font-bold tracking-wider text-[#385244] hover:text-[#203028] border-2 border-[#4e9b7c]/30 shadow-[0_3px_0_#34735a] active:translate-y-0.5 active:shadow-[0_1px_0_#34735a] transition-all cursor-pointer"
          >
            <ArrowLeft size={14} /> KEMBALI KE BERANDA
          </a>
        </div>

        {/* Header Kicker & Judul Besar Stojam */}
        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-[var(--green-glow)] bg-[#f8f6ea] px-4 py-1.5 text-xs font-black tracking-wider text-[var(--green-deep)] shadow-[0_3px_0_var(--green-deep)]">
              🔔 SINYAL KARMA / PRIVATE ACTIVITY
            </div>
            <span className="text-xs font-mono font-bold tracking-wider text-[#385244] uppercase">
              / TAHAP 05: DINDING PENGAKUAN
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 flex flex-col gap-3">
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#203028] leading-[1.08] tracking-tight">
                BISIKAN DINDING <br />
                <span className="text-[#4e9b7c]">DAN RESONANSI KARMA.</span>
              </h1>
              <p className="mt-1 text-base sm:text-lg text-[#385244] leading-relaxed max-w-2xl font-medium">
                Beberapa jejak tidak datang untuk menghakimi. Mereka berbisik bahwa kamu tidak sendirian—komunitas beresonansi, bersimpati, atau meninggalkan bisikan pemulihan di dinding pengakuanmu.
              </p>
            </div>

            {/* Quick Stat Badges */}
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <div className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-2xl p-4 shadow-[0_4px_0_#34735a] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      unreadCount > 0
                        ? "bg-[#fee2e2] text-[#b91c1c]"
                        : "bg-[#dcfce7] text-[#15803d]"
                    }`}
                  >
                    <Bell size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold text-[#556e60] uppercase block">
                      SINYAL BELUM DIBACA
                    </span>
                    <strong className="text-base font-black text-[#203028]">
                      {unreadCount} Sinyal Menunggu
                    </strong>
                  </div>
                </div>
              </div>

              <div className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-2xl p-4 shadow-[0_4px_0_#34735a] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#dcf2eb] flex items-center justify-center text-[#34735a]">
                    <Sparkles size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold text-[#556e60] uppercase block">
                      TOTAL AKTIVITAS
                    </span>
                    <strong className="text-base font-black text-[#2e6b52]">
                      {notifications.length} Sinyal Dinding
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* ── Filter Bar & Quick Actions ─── */}
        <section
          aria-label="Filter notifikasi"
          className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-2xl p-4 sm:p-5 shadow-[0_4px_0_#34735a] mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          {/* Tabs Filter */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setCurrentFilter("all")}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition-all cursor-pointer ${
                currentFilter === "all"
                  ? "bg-[#4e9b7c] text-white border-2 border-[#34735a] shadow-[0_2px_0_#2b5c49]"
                  : "bg-white/80 hover:bg-white text-[#385244] border-2 border-[#4e9b7c]/25 hover:border-[#34735a]"
              }`}
            >
              Semua ({notifications.length})
            </button>

            <button
              type="button"
              onClick={() => setCurrentFilter("unread")}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition-all cursor-pointer ${
                currentFilter === "unread"
                  ? "bg-[#4e9b7c] text-white border-2 border-[#34735a] shadow-[0_2px_0_#2b5c49]"
                  : "bg-white/80 hover:bg-white text-[#385244] border-2 border-[#4e9b7c]/25 hover:border-[#34735a]"
              }`}
            >
              Belum Dibaca ({unreadCount})
            </button>

            <button
              type="button"
              onClick={() => setCurrentFilter("reaction")}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition-all flex items-center gap-1.5 cursor-pointer ${
                currentFilter === "reaction"
                  ? "bg-[#4e9b7c] text-white border-2 border-[#34735a] shadow-[0_2px_0_#2b5c49]"
                  : "bg-white/80 hover:bg-white text-[#385244] border-2 border-[#4e9b7c]/25 hover:border-[#34735a]"
              }`}
            >
              <Heart size={13} />
              Reaksi ({reactionCount})
            </button>

            <button
              type="button"
              onClick={() => setCurrentFilter("comment")}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition-all flex items-center gap-1.5 cursor-pointer ${
                currentFilter === "comment"
                  ? "bg-[#4e9b7c] text-white border-2 border-[#34735a] shadow-[0_2px_0_#2b5c49]"
                  : "bg-white/80 hover:bg-white text-[#385244] border-2 border-[#4e9b7c]/25 hover:border-[#34735a]"
              }`}
            >
              <MessageCircle size={13} />
              Bisikan ({commentCount})
            </button>
          </div>

          {/* Mark All Read Action Button */}
          <div>
            <button
              type="button"
              onClick={markAll}
              disabled={unreadCount === 0}
              className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-bold tracking-wider uppercase border-2 transition-all ${
                unreadCount > 0
                  ? "bg-[#dcfce7] hover:bg-[#bbf7d0] text-[#15803d] border-[#16a34a] shadow-[0_3px_0_#15803d] active:translate-y-0.5 active:shadow-[0_1px_0_#15803d] cursor-pointer"
                  : "bg-black/5 text-[#748c7d] border-transparent cursor-not-allowed opacity-60"
              }`}
            >
              <CheckCheck size={15} />
              TANDAI SEMUA SUDAH DIBACA
            </button>
          </div>
        </section>

        {/* ── Notification Stream ─── */}
        <section aria-labelledby="notifications-stream-heading">
          <div className="flex items-center justify-between mb-4">
            <h2
              id="notifications-stream-heading"
              className="font-display text-2xl text-[#203028]"
            >
              {currentFilter === "unread"
                ? "SINYAL MENUNGGU DIBACA"
                : currentFilter === "reaction"
                ? "REAKSI EMPATI DARI KOMUNITAS"
                : currentFilter === "comment"
                ? "BISIKAN & RESPON DINDING"
                : "SEMUA SINYAL KARMA"}
            </h2>
            <span className="text-xs font-mono font-bold text-[#556e60] bg-[#f8f6ea] px-3 py-1 rounded-full border border-[#4e9b7c]/20">
              {filteredNotifications.length} Sinyal
            </span>
          </div>

          <AnimatePresence mode="wait">
            {filteredNotifications.length > 0 ? (
              <motion.div
                key={currentFilter}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-3.5"
              >
                {filteredNotifications.map((notification) => (
                  <NotificationItem
                    key={notification.id}
                    notification={notification}
                    isRead={readIds.includes(notification.id)}
                    onSelect={handleSelectNotification}
                  />
                ))}
              </motion.div>
            ) : (
              /* Empty State */
              <motion.div
                key="empty-state"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-3xl p-8 sm:p-12 shadow-[0_6px_0_#34735a] flex flex-col items-center justify-center text-center my-6"
              >
                <div className="w-16 h-16 rounded-full bg-[#dcf2eb] border-2 border-[#4e9b7c]/30 flex items-center justify-center text-[#4e9b7c] mb-4 shadow-[0_3px_0_#34735a]">
                  <Sparkles size={28} />
                </div>
                <span className="text-xs font-mono font-bold text-[#34735a] uppercase tracking-wider mb-2">
                  SUASANA HENING
                </span>
                <h3 className="font-display text-2xl sm:text-3xl text-[#203028] mb-2">
                  {currentFilter === "unread"
                    ? "SEMUA SINYAL SUDAH DIBACA! 🌿"
                    : "BELUM ADA SINYAL DI KATEGORI INI"}
                </h3>
                <p className="text-sm text-[#385244] leading-relaxed max-w-md mb-6 font-medium">
                  {currentFilter === "unread"
                    ? "Kamu telah melihat semua resonansi dari dinding pengakuan. Tetap tebus dosamu dan dengarkan bisikan baru nanti."
                    : "Belum ada interaksi pada kategori filter ini. Buka Dinding Pengakuan untuk melihat dosa dan memberi empati kepada sesama pengaku."}
                </p>
                <div className="flex flex-wrap gap-3 justify-center">
                  <a
                    href="/confession-wall"
                    className="py-3 px-5 rounded-2xl bg-[#4e9b7c] hover:bg-[#3d8568] text-white font-bold text-xs font-mono tracking-wider uppercase border-2 border-[#34735a] shadow-[0_3px_0_#2b5c49] active:translate-y-0.5 active:shadow-[0_1px_0_#2b5c49] transition-all flex items-center gap-1.5"
                  >
                    <span>BUKA DINDING PENGAKUAN</span>
                    <ArrowUpRight size={14} />
                  </a>
                  {currentFilter !== "all" && (
                    <button
                      type="button"
                      onClick={() => setCurrentFilter("all")}
                      className="py-3 px-5 rounded-2xl bg-white hover:bg-[#f0faf4] text-[#203028] font-bold text-xs font-mono tracking-wider uppercase border-2 border-[#4e9b7c]/30 shadow-[0_3px_0_#34735a] active:translate-y-0.5 active:shadow-[0_1px_0_#34735a] transition-all cursor-pointer"
                    >
                      LIHAT SEMUA SINYAL
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* ── Privacy & Anonymous Local Storage Guarantee ─── */}
        <aside
          aria-label="Jaminan privasi"
          className="mt-12 p-5 rounded-2xl bg-[#f8f6ea] border-2 border-[#4e9b7c]/30 shadow-[0_4px_0_#34735a] flex items-center gap-4"
        >
          <div className="w-12 h-12 rounded-xl bg-[#dcf2eb] border border-[#4e9b7c]/40 flex items-center justify-center text-[#34735a] shrink-0">
            <ShieldCheck size={24} />
          </div>
          <div className="text-xs text-[#385244] leading-relaxed">
            <p className="font-mono font-bold text-[#203028] uppercase tracking-wide">
              PRIVASI ANONIM TERJAGA SECARA LOKAL
            </p>
            <p className="mt-0.5">
              Reaksi dan bisikan dinding pengakuan diproses secara lokal di perambanmu. Tidak ada profil publik yang dilacak, sehingga kamu bebas berempati tanpa khawatir akan identitasmu.
            </p>
          </div>
        </aside>
      </main>

      {/* Modal Detail Pengakuan (Terbuka saat salah satu notifikasi diklik) */}
      {selectedConfession && (
        <ConfessionDetail
          confession={selectedConfession}
          comments={comments.filter(
            (c) => c.confessionId === selectedConfession.id
          )}
          isReacted={reactionIds.includes(selectedConfession.id)}
          onClose={() => setSelectedConfession(null)}
          onReact={() => reactTo(selectedConfession)}
          onComment={commentOn}
        />
      )}

      {/* FOOTER */}
      <AnimatedFooter />
    </div>
  );
}
