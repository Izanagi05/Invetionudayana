import {
  ArrowUpRight,
  CalendarDays,
  Check,
  Leaf,
  Sparkles,
} from "lucide-react";
import type { Confession } from "../../../lib/confessions";
import type { Redemption } from "../../../lib/redemptions";

interface RedeemedItemProps {
  redemption: Redemption;
  confession: Confession | undefined;
  onOpen: (redemption: Redemption) => void;
}

export default function RedeemedItem({
  redemption,
  confession,
  onOpen,
}: RedeemedItemProps) {
  return (
    <button
      className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-3xl p-5 sm:p-6 shadow-[0_4px_0_#34735a] flex flex-col justify-between text-left transition-all hover:-translate-y-1 hover:shadow-[0_6px_0_#34735a] cursor-pointer group"
      type="button"
      onClick={() => onOpen(redemption)}
    >
      {/* ── Top Meta Bar ─────────────────────────────────────────── */}
      <div className="flex items-center justify-between gap-3 mb-3.5 w-full">
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-[#dcfce7] border border-[#86efac] text-[#16a34a] flex items-center justify-center shrink-0">
            <Check size={14} />
          </span>
          <span className="text-[11px] font-mono font-bold text-[#34735a] uppercase">
            {confession?.categoryLabel ?? "AKSI SELESAI"}
          </span>
        </div>
        <span className="text-xs font-mono font-black text-[#2e6b52] bg-[#dcf2eb] px-2.5 py-1 rounded-xl">
          -{redemption.karmaRecovered} PTS
        </span>
      </div>

      {/* ── Teks Pengakuan & Aksi ─────────────────────────────────── */}
      <div className="flex flex-col gap-2 mb-4 w-full">
        <p className="text-xs font-semibold text-[#556e60] line-clamp-1">
          Dosa: &ldquo;{redemption.confession}&rdquo;
        </p>
        <h4 className="font-display text-lg sm:text-xl text-[#203028] leading-snug group-hover:text-[#4e9b7c] transition-colors">
          {redemption.actionLabel}
        </h4>
      </div>

      {/* ── Footer Bar ───────────────────────────────────────────── */}
      <div className="pt-3 border-t border-[#4e9b7c]/20 flex items-center justify-between w-full text-xs font-mono text-[#556e60]">
        <span className="flex items-center gap-1.5">
          <CalendarDays size={13} className="text-[#4e9b7c]" />
          <span>
            {new Date(redemption.completedAt).toLocaleDateString("id-ID", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </span>
        </span>
        <span className="inline-flex items-center gap-1 text-[#34735a] font-bold group-hover:translate-x-0.5 transition-transform">
          <span>DETAIL</span>
          <ArrowUpRight size={14} />
        </span>
      </div>
    </button>
  );
}
