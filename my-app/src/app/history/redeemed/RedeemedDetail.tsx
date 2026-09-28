import { ArrowLeft, Check, Leaf, X } from "lucide-react";
import type { Confession } from "../../../lib/confessions";
import type { Redemption } from "../../../lib/redemptions";
import KarmaCard from "./KarmaCard";

interface RedeemedDetailProps {
  redemption: Redemption;
  confession: Confession | undefined;
  achievementNumber: number;
  achievementTotal: number;
  onClose: () => void;
}

export default function RedeemedDetail({
  redemption,
  confession,
  achievementNumber,
  achievementTotal,
  onClose,
}: RedeemedDetailProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/40 backdrop-blur-sm overflow-y-auto overscroll-contain animate-in fade-in"
      role="presentation"
      onClick={onClose}
    >
      <section
        className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-3xl p-5 sm:p-8 max-w-lg w-full shadow-[0_10px_30px_rgba(0,0,0,0.2)] relative max-h-[calc(100dvh-2rem)] max-h-[calc(100vh-2rem)] overflow-y-auto overscroll-contain m-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="redeemed-detail-title"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Tombol Tutup X */}
        <button
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/80 hover:bg-white text-[#203028] border border-[#4e9b7c]/30 flex items-center justify-center transition-all cursor-pointer"
          type="button"
          onClick={onClose}
          aria-label="Tutup Detail"
        >
          <X size={16} />
        </button>

        {/* ── Heading ──────────────────────────────────────────────── */}
        <div className="flex items-center gap-2 mb-2">
          <span className="w-5 h-5 rounded-full bg-[#dcfce7] border border-[#86efac] text-[#16a34a] flex items-center justify-center shrink-0">
            <Check size={12} />
          </span>
          <span className="text-xs font-mono font-bold text-[#34735a] uppercase">
            ARSIP AKSI #{String(achievementNumber).padStart(2, "0")}
          </span>
        </div>

        <h2
          id="redeemed-detail-title"
          className="font-display text-2xl sm:text-3xl text-[#203028] leading-tight mb-2"
        >
          BEBAN TELAH BERPINDAH <br />
          <span className="text-[#4e9b7c]">MENJADI AKAR KEBAIKAN.</span>
        </h2>

        <p className="text-xs sm:text-sm text-[#385244] leading-relaxed mb-4 font-medium">
          {redemption.actionDetail}
        </p>

        {/* ── Quick Facts ──────────────────────────────────────────── */}
        <div className="grid grid-cols-3 gap-2.5 mb-4 text-center">
          <div className="bg-white/80 border border-[#4e9b7c]/20 p-2.5 rounded-2xl">
            <span className="text-[10px] font-mono text-[#556e60] block">LEVEL BEBAN</span>
            <strong className="text-xs font-bold text-[#203028]">
              {confession?.level ?? "TERTUTUP"}
            </strong>
          </div>
          <div className="bg-[#dcf2eb] border border-[#4e9b7c]/30 p-2.5 rounded-2xl">
            <span className="text-[10px] font-mono text-[#34735a] block">DIPULIHKAN</span>
            <strong className="text-xs font-mono font-black text-[#2e6b52]">
              -{redemption.karmaRecovered} PTS
            </strong>
          </div>
          <div className="bg-white/80 border border-[#4e9b7c]/20 p-2.5 rounded-2xl">
            <span className="text-[10px] font-mono text-[#556e60] block">TANGGAL AKSI</span>
            <strong className="text-xs font-mono text-[#203028]">
              {new Date(redemption.completedAt).toLocaleDateString("id-ID")}
            </strong>
          </div>
        </div>

        {/* ── KarmaCard Shareable Component ────────────────────────── */}
        <KarmaCard
          redemption={redemption}
          level={confession?.level ?? "ROOTED"}
          karmaDebt={confession?.karmaDebt ?? redemption.karmaRecovered}
          achievementNumber={achievementNumber}
          achievementTotal={achievementTotal}
        />

        {/* ── Back Button ──────────────────────────────────────────── */}
        <button
          type="button"
          onClick={onClose}
          className="w-full mt-3 py-3 px-4 rounded-xl bg-white hover:bg-[#f0faf4] text-[#203028] border-2 border-[#4e9b7c]/30 text-xs font-mono font-bold tracking-wider uppercase flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          <ArrowLeft size={14} />
          <span>KEMBALI KE DAFTAR ARSIP</span>
        </button>
      </section>
    </div>
  );
}
