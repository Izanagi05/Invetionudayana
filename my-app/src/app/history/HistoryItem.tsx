import { ArrowRight, Gauge, RotateCw, Sparkles, AlertCircle } from "lucide-react";
import type { Confession } from "../../lib/confessions";

interface HistoryItemProps {
  confession: Confession;
  spinsUsed: number;
  maxSpins: number;
}

export default function HistoryItem({
  confession,
  spinsUsed,
  maxSpins,
}: HistoryItemProps) {
  const spinsLeft = Math.max(maxSpins - spinsUsed, 0);
  const canRedeem = spinsLeft > 0;

  return (
    <article className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-3xl p-5 sm:p-7 shadow-[0_4px_0_#34735a] flex flex-col justify-between gap-5 transition-all hover:-translate-y-1">
      {/* ── Top Meta Bar ─────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#dcf2eb] border border-[#4e9b7c]/30 text-xs font-mono font-bold text-[#34735a] uppercase">
            {confession.categoryLabel}
          </span>
          <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-white/80 border border-[#4e9b7c]/20 text-[#556e60] uppercase">
            BEBAN: {confession.level}
          </span>
        </div>

        {/* Beban Karma Badge */}
        <span className="text-xs font-mono font-black text-[#b91c1c] bg-[#fee2e2] px-3 py-1 rounded-full border border-[#fca5a5]">
          +{confession.karmaDebt} PTS
        </span>
      </div>

      {/* ── Isi Pengakuan Dosa ───────────────────────────────────── */}
      <div>
        <h3 className="font-body text-base sm:text-lg font-bold text-[#203028] leading-snug">
          &ldquo;{confession.confession}&rdquo;
        </h3>
        <p className="text-xs text-[#556e60] font-mono mt-1">
          Tercatat pada {new Date(confession.createdAt).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </p>
      </div>

      {/* ── Stat Bar & Tombol Aksi ───────────────────────────────── */}
      <div className="pt-4 border-t border-[#4e9b7c]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Metrik Putaran & Dampak */}
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#556e60]">
          <span className="inline-flex items-center gap-1.5 bg-white/70 px-2.5 py-1 rounded-xl border border-[#4e9b7c]/20">
            <Gauge size={13} className="text-[#4e9b7c]" />
            <span>Dampak: {confession.impactPercent}%</span>
          </span>
          <span className="inline-flex items-center gap-1.5 bg-white/70 px-2.5 py-1 rounded-xl border border-[#4e9b7c]/20">
            <RotateCw size={13} className="text-[#34735a]" />
            <span>Sisa Spin: {spinsLeft}/{maxSpins}</span>
          </span>
        </div>

        {/* Tombol Aksi Tebus Dosa */}
        <a
          href={
            canRedeem
              ? `/redeem?confession=${encodeURIComponent(confession.id)}`
              : undefined
          }
          className={`py-2.5 px-4 rounded-xl font-bold text-xs tracking-wider uppercase border-2 flex items-center justify-center gap-2 transition-all self-stretch sm:self-auto ${
            canRedeem
              ? "bg-[#4e9b7c] hover:bg-[#3d8568] text-white border-[#34735a] shadow-[0_3px_0_#2b5c49] active:translate-y-0.5 active:shadow-[0_1px_0_#2b5c49] cursor-pointer"
              : "bg-[#e2e8f0] text-[#94a3b8] border-[#cbd5e1] cursor-not-allowed"
          }`}
          onClick={(e) => {
            if (!canRedeem) e.preventDefault();
          }}
        >
          <span>{canRedeem ? "TEBUS DOSA INI" : "PUTARAN HABIS"}</span>
          {canRedeem && <ArrowRight size={14} />}
        </a>
      </div>
    </article>
  );
}
