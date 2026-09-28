import {
  ArrowLeft,
  Bell,
  Heart,
  Plus,
  ShieldCheck,
  Sparkles,
  Wind,
} from "lucide-react";
import { useMemo, useState } from "react";
import AppNav from "../../components/AppNav";
import { AnimatedFooter } from "../../components/ui/AnimatedFooter";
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
import "../../style/home.css";

export default function ConfessionWall() {
  const user = getCurrentUser();
  const username = user?.username;

  const confessions = useMemo(
    () => getWallConfessions(username ? getConfessions() : []),
    [username]
  );

  const requestedConfessionId = new URLSearchParams(window.location.search).get(
    "confession"
  );

  const [selected, setSelected] = useState<WallConfession | null>(
    () => confessions.find((item) => item.id === requestedConfessionId) ?? null
  );

  const [reactionIds, setReactionIds] = useState<string[]>(() =>
    getReactionIds()
  );
  const [comments, setComments] = useState<WallComment[]>(() => getComments());
  const [notifications, setNotifications] = useState<WallNotification[]>(() =>
    getNotifications()
  );

  if (!user) {
    window.location.assign("/login");
    return null;
  }

  const reactTo = (confession: WallConfession) => {
    const wasReacted = reactionIds.includes(confession.id);
    setReactionIds(toggleReaction(confession.id));
    if (!wasReacted && confession.username === user.username) {
      setNotifications(addReactionNotification(confession.id, user.username));
    }
  };

  const commentOn = (text: string) => {
    if (selected) setComments(addComment(selected.id, text));
  };

  return (
    <div className="light relative min-h-screen font-body text-text-primary bg-[#d2ebde] overflow-x-hidden selection:bg-[#4e9b7c]/20">
      <div className="home-grain" aria-hidden="true" />

      {/* TOP NAVIGATION */}
      <AppNav username={user.username} />

      {/* ──────────────────────────────────────────────────────────────────
          HERO & CONCEPT SECTION
          ────────────────────────────────────────────────────────────────── */}
      <main className="relative z-10 pt-28 pb-16 md:pt-36 md:pb-24 w-[90%] max-w-7xl mx-auto">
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
              💬 DINDING PENGAKUAN / LIVE COMMUNITY WALL
            </div>
            <span className="text-xs font-mono font-bold tracking-wider text-[#385244] uppercase">
              / TAHAP 03: RESONANSI KOLEKTIF
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 flex flex-col gap-3">
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#203028] leading-[1.08] tracking-tight">
                DINDING PENGAKUAN <br />
                <span className="text-[#4e9b7c]">YANG SALING MENDENGAR.</span>
              </h1>
              <p className="mt-1 text-base sm:text-lg text-[#385244] leading-relaxed max-w-2xl font-medium">
                Dosa tidak hilang saat diucapkan. Ia mengambang di udara, menemukan orang lain yang pernah merasakan beban serupa, lalu perlahan menjadi lebih ringan melalui empati bersama.
              </p>
            </div>

            {/* Quick Stat Badges */}
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <div className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-2xl p-4 shadow-[0_4px_0_#34735a] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#dcf2eb] flex items-center justify-center text-[#34735a]">
                    <Wind size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold text-[#556e60] uppercase block">
                      JEJAK DI UDARA
                    </span>
                    <strong className="text-base font-black text-[#203028]">
                      {confessions.length} Pengakuan Anonim
                    </strong>
                  </div>
                </div>
              </div>

              <div className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-2xl p-4 shadow-[0_4px_0_#34735a] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#ffe4e6] flex items-center justify-center text-[#be123c]">
                    <Heart size={20} className="fill-[#be123c]" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold text-[#556e60] uppercase block">
                      EMPATI TERHUBUNG
                    </span>
                    <strong className="text-base font-black text-[#be123c]">
                      {reactionIds.length} Resonansi Diberi
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* ── Toolbar & Action Section ─── */}
        <section
          aria-label="Status dinding pengakuan"
          className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-2xl p-4 sm:p-5 shadow-[0_4px_0_#34735a] mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono font-bold text-[#385244]">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#4e9b7c]/30">
              <Sparkles size={14} className="text-[#4e9b7c]" /> 100% ANONIM
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#4e9b7c]/30">
              <Heart size={14} className="text-[#e11d48]" /> REAKSI TANPA PENGHAKIMAN
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#4e9b7c]/30">
              <Bell size={14} className="text-[#0284c7]" /> {notifications.length} BISIKAN TERSIMPAN
            </span>
          </div>

          <a
            href="/home#confess"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#4e9b7c] hover:bg-[#3d8568] text-white font-mono font-bold text-xs tracking-wider uppercase border-2 border-[#34735a] shadow-[0_3px_0_#2b5c49] active:translate-y-0.5 active:shadow-[0_1px_0_#2b5c49] transition-all cursor-pointer shrink-0"
          >
            <Plus size={15} />
            <span>TULIS PENGAKUAN BARU</span>
          </a>
        </section>

        {/* ── Grid Pengakuan Komunitas ─── */}
        <section aria-labelledby="wall-stream-heading">
          <div className="flex items-center justify-between mb-5">
            <h2
              id="wall-stream-heading"
              className="font-display text-2xl text-[#203028]"
            >
              JEJAK PENGAKUAN MENGAMBANG
            </h2>
            <span className="text-xs font-mono font-bold text-[#556e60] bg-[#f8f6ea] px-3.5 py-1 rounded-full border border-[#4e9b7c]/20">
              KLIK KARTU UNTUK MENDENGARKAN
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {confessions.map((confession, index) => (
              <ConfessionCloud
                key={confession.id}
                confession={confession}
                index={index}
                isOwn={confession.username === user.username}
                isReacted={reactionIds.includes(confession.id)}
                comments={comments.filter(
                  (comment) => comment.confessionId === confession.id
                )}
                onOpen={setSelected}
                onReact={reactTo}
              />
            ))}
          </div>
        </section>

        {/* ── Privacy Note ─── */}
        <aside
          aria-label="Jaminan privasi dinding"
          className="mt-12 p-5 rounded-2xl bg-[#f8f6ea] border-2 border-[#4e9b7c]/30 shadow-[0_4px_0_#34735a] flex items-center gap-4"
        >
          <div className="w-12 h-12 rounded-xl bg-[#dcf2eb] border border-[#4e9b7c]/40 flex items-center justify-center text-[#34735a] shrink-0">
            <ShieldCheck size={24} />
          </div>
          <div className="text-xs text-[#385244] leading-relaxed">
            <p className="font-mono font-bold text-[#203028] uppercase tracking-wide">
              RESONANSI DAN BISIKAN AMAN SECARA LOKAL
            </p>
            <p className="mt-0.5">
              Seluruh jejak empati dan komentar bisikan tidak disinkronkan ke server eksternal ataupun dijual ke pihak ketiga. Ruang ini murni wadah katarsis ekologis yang aman.
            </p>
          </div>
        </aside>
      </main>

      {/* Modal Detail Pengakuan */}
      {selected && (
        <ConfessionDetail
          confession={selected}
          comments={comments.filter(
            (comment) => comment.confessionId === selected.id
          )}
          isReacted={reactionIds.includes(selected.id)}
          onClose={() => setSelected(null)}
          onReact={() => reactTo(selected)}
          onComment={commentOn}
        />
      )}

      {/* FOOTER */}
      <AnimatedFooter />
    </div>
  );
}
