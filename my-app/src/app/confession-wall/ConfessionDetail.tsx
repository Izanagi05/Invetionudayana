import { ArrowRight, Heart, MessageCircle, Sparkles, X } from "lucide-react";
import { useState } from "react";
import type { WallComment, WallConfession } from "./data";

interface ConfessionDetailProps {
  confession: WallConfession;
  comments: WallComment[];
  isReacted: boolean;
  onClose: () => void;
  onReact: () => void;
  onComment: (text: string) => void;
}

export default function ConfessionDetail({
  confession,
  comments,
  isReacted,
  onClose,
  onReact,
  onComment,
}: ConfessionDetailProps) {
  const [text, setText] = useState("");

  const submitComment = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!text.trim()) return;
    onComment(text);
    setText("");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/50 backdrop-blur-sm overflow-y-auto overscroll-contain animate-in fade-in"
      role="presentation"
      onClick={onClose}
    >
      <section
        className="bg-[#f8f6ea] border-2 border-[#34735a] rounded-3xl p-5 sm:p-8 max-w-lg w-full shadow-[0_8px_0_#34735a] relative max-h-[calc(100dvh-2rem)] max-h-[calc(100vh-2rem)] overflow-y-auto overscroll-contain font-body text-[#203028] m-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="wall-detail-title"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Tombol Tutup X */}
        <button
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#203028] border-2 border-[#34735a] shadow-[0_2px_0_#34735a] flex items-center justify-center transition-all cursor-pointer active:translate-y-0.5 active:shadow-none"
          type="button"
          onClick={onClose}
          aria-label="Tutup rincian pengakuan"
        >
          <X size={16} />
        </button>

        {/* Top Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold tracking-wider uppercase bg-[#dcf2eb] text-[#2e6b52] border border-[#4e9b7c]/40">
            🌿 {confession.categoryLabel}
          </span>
          <span className="text-[11px] font-mono font-bold text-[#556e60] uppercase">
            {confession.isMock ? "PENGAKU ANONIM" : "PENGAKUAN KAMU"}
          </span>
        </div>

        {/* Judul Pengakuan Dosa */}
        <h2
          id="wall-detail-title"
          className="font-display text-2xl sm:text-3xl text-[#203028] leading-tight mb-4"
        >
          {confession.confession}
        </h2>

        {/* Grid Statistik Beban */}
        <div className="grid grid-cols-3 gap-2.5 mb-4 text-center">
          <div className="bg-white/90 border border-[#4e9b7c]/30 p-2.5 rounded-2xl shadow-xs">
            <span className="text-[10px] font-mono text-[#556e60] uppercase block">
              BEBAN KARMA
            </span>
            <strong className="text-sm font-mono font-bold text-[#b91c1c]">
              +{confession.karmaDebt} PTS
            </strong>
          </div>

          <div className="bg-white/90 border border-[#4e9b7c]/30 p-2.5 rounded-2xl shadow-xs">
            <span className="text-[10px] font-mono text-[#556e60] uppercase block">
              DAMPAK ALAM
            </span>
            <strong className="text-sm font-mono font-bold text-[#203028]">
              {confession.impactPercent}%
            </strong>
          </div>

          <div className="bg-[#dcf2eb] border border-[#4e9b7c]/40 p-2.5 rounded-2xl shadow-xs">
            <span className="text-[10px] font-mono text-[#34735a] uppercase block">
              LEVEL BEBAN
            </span>
            <strong className="text-sm font-mono font-bold text-[#2e6b52]">
              {confession.level}
            </strong>
          </div>
        </div>

        {/* Sindiran / Satir Bumi */}
        {confession.joke && (
          <div className="mb-5 p-3.5 sm:p-4 rounded-2xl bg-[#ecf6f0] border-2 border-[#4e9b7c]/30 text-xs sm:text-sm text-[#385244] leading-relaxed italic relative">
            <span className="text-[#4e9b7c] font-black mr-1 font-mono">“</span>
            {confession.joke}
            <span className="text-[#4e9b7c] font-black ml-1 font-mono">”</span>
          </div>
        )}

        {/* Tombol Reaksi Empati */}
        <button
          type="button"
          onClick={onReact}
          className={`w-full py-3 px-5 rounded-2xl font-mono text-xs font-bold tracking-wider uppercase border-2 transition-all flex items-center justify-center gap-2 cursor-pointer mb-6 ${
            isReacted
              ? "bg-[#ffe4e6] text-[#be123c] border-[#f43f5e] shadow-[0_3px_0_#e11d48]"
              : "bg-white hover:bg-[#fff1f2] text-[#be123c] border-[#f43f5e]/50 shadow-[0_3px_0_#34735a] active:translate-y-0.5 active:shadow-[0_1px_0_#34735a]"
          }`}
        >
          <Heart
            size={16}
            className={isReacted ? "fill-[#be123c] text-[#be123c]" : "text-[#be123c]"}
          />
          <span>{isReacted ? "REAKSI EMPATI TERKIRIM" : "KIRIM REAKSI EMPATI"}</span>
        </button>

        {/* ── Komentar & Bisikan Komunitas ─────────────────────────────────── */}
        <div className="border-t-2 border-[#4e9b7c]/20 pt-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-mono font-bold text-[#34735a] uppercase flex items-center gap-1.5">
              <MessageCircle size={14} />
              BISIKAN DINDING ({comments.length})
            </span>
            <small className="text-[11px] font-mono text-[#556e60]">
              Anonim & Non-menghakimi
            </small>
          </div>

          {/* List Komentar */}
          {comments.length > 0 ? (
            <div className="flex flex-col gap-2.5 max-h-44 overflow-y-auto pr-1 mb-3">
              {comments.map((comment) => (
                <div
                  key={comment.id}
                  className="p-3 rounded-xl bg-white border border-[#4e9b7c]/30 shadow-xs"
                >
                  <span className="font-mono text-[11px] font-bold text-[#34735a] block mb-0.5">
                    @{comment.author}
                  </span>
                  <p className="text-xs text-[#203028] leading-relaxed">
                    {comment.text}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[#556e60] italic text-center py-3 bg-white/50 rounded-xl mb-3 border border-[#4e9b7c]/15">
              Belum ada bisikan. Jadilah yang pertama meninggalkan dukungan.
            </p>
          )}

          {/* Form Input Komentar */}
          <form className="flex items-center gap-2" onSubmit={submitComment}>
            <input
              value={text}
              maxLength={180}
              onChange={(event) => setText(event.target.value)}
              placeholder="Tambahkan bisikan yang tidak menghakimi..."
              aria-label="Tulis bisikan"
              className="flex-1 bg-white border-2 border-[#4e9b7c]/30 rounded-xl px-3.5 py-2.5 text-xs text-[#203028] placeholder:text-[#748c7d] focus:outline-none focus:border-[#34735a] transition-all"
            />
            <button
              type="submit"
              disabled={!text.trim()}
              aria-label="Kirim bisikan"
              className={`p-2.5 rounded-xl border-2 transition-all flex items-center justify-center ${
                text.trim()
                  ? "bg-[#4e9b7c] hover:bg-[#3d8568] text-white border-[#34735a] shadow-[0_2px_0_#2b5c49] active:translate-y-0.5 cursor-pointer"
                  : "bg-black/5 text-[#748c7d] border-transparent cursor-not-allowed opacity-50"
              }`}
            >
              <ArrowRight size={16} />
            </button>
          </form>
        </div>

        {/* Tombol Tutup di Bawah */}
        <button
          type="button"
          onClick={onClose}
          className="w-full mt-5 py-2.5 px-4 rounded-xl bg-white hover:bg-[#f0faf4] text-[#203028] border-2 border-[#4e9b7c]/30 text-xs font-mono font-bold tracking-wider uppercase transition-all cursor-pointer"
        >
          TUTUP RINCIAN
        </button>
      </section>
    </div>
  );
}
