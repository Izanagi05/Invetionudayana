import { Check, Copy, Leaf, Share2, Sparkles } from "lucide-react";
import { useState } from "react";
import type { Redemption } from "../../../lib/redemptions";

interface KarmaCardProps {
  redemption: Redemption;
  level: string;
  karmaDebt: number;
  achievementNumber: number;
  achievementTotal: number;
}

function getShareText({ redemption, level, karmaDebt }: KarmaCardProps) {
  const progress = Math.min(
    Math.round((redemption.karmaRecovered / Math.max(karmaDebt, 1)) * 100),
    100
  );
  return `KARMA BUMI / AKSI PEMULIHAN TERTANAM 🌱\n\n"${redemption.confession}"\n\n-${redemption.karmaRecovered} karma berhasil dipulihkan melalui aksi: ${redemption.actionLabel}.\nAkar pohon virtual kini bertumbuh ${progress}% lebih kuat!`;
}

export default function KarmaCard({
  redemption,
  level,
  karmaDebt,
  achievementNumber,
  achievementTotal,
}: KarmaCardProps) {
  const [copied, setCopied] = useState(false);
  const progress = Math.min(
    Math.round((redemption.karmaRecovered / Math.max(karmaDebt, 1)) * 100),
    100
  );
  const shareText = getShareText({
    redemption,
    level,
    karmaDebt,
    achievementNumber,
    achievementTotal,
  });

  const copyCard = async () => {
    await navigator.clipboard?.writeText(shareText);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const shareCard = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Karma Bumi — Aksi Pemulihan",
          text: shareText,
        });
        return;
      } catch {
        // Fallback to copy
      }
    }
    await copyCard();
  };

  return (
    <div className="bg-[#f0faf4] border-2 border-[#4e9b7c]/40 rounded-2xl p-5 my-4 flex flex-col gap-3.5 shadow-sm">
      {/* Top Header */}
      <div className="flex items-center justify-between text-xs font-mono font-bold text-[#34735a]">
        <span className="flex items-center gap-1.5">
          <Leaf size={14} className="text-[#4e9b7c]" /> KARTU KARMA BUMI
        </span>
        <span className="bg-white/80 px-2.5 py-0.5 rounded-full border border-[#4e9b7c]/20">
          AKSI #{String(achievementNumber).padStart(2, "0")} / {String(achievementTotal).padStart(2, "0")}
        </span>
      </div>

      {/* Recovery Highlight */}
      <div className="flex items-center justify-between p-3 rounded-xl bg-[#dcf2eb] border border-[#4e9b7c]/25">
        <span className="text-xs font-mono font-bold text-[#34735a] uppercase">
          KARMA DIPULIHKAN
        </span>
        <div className="flex items-center gap-1.5 text-[#2e6b52]">
          <Sparkles size={14} className="text-[#f5a623]" />
          <strong className="text-lg font-black font-mono">
            -{redemption.karmaRecovered} PTS
          </strong>
        </div>
      </div>

      {/* Quote */}
      <blockquote className="text-xs sm:text-sm font-semibold text-[#203028] bg-white/70 p-3 rounded-xl border border-[#4e9b7c]/20 italic">
        &ldquo;{redemption.confession}&rdquo;
      </blockquote>

      {/* Action Name */}
      <div>
        <span className="text-[10px] font-mono font-bold text-[#556e60] uppercase tracking-wider block">
          AKSI NYATA YANG DILAKUKAN:
        </span>
        <strong className="text-sm font-bold text-[#203028] block mt-0.5">
          {redemption.actionLabel}
        </strong>
      </div>

      {/* Progress Bar */}
      <div>
        <div className="flex justify-between text-xs font-mono font-bold text-[#556e60] mb-1">
          <span>PEMULIHAN BEBAN</span>
          <span>{progress}% BERKURANG</span>
        </div>
        <div className="h-2 w-full bg-[#d2ebde] rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#4e9b7c] to-[#34735a] rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2.5 pt-2">
        <button
          type="button"
          onClick={copyCard}
          className="flex-1 py-2.5 px-3 rounded-xl bg-white hover:bg-[#f8f6ea] text-[#203028] border-2 border-[#4e9b7c]/30 text-xs font-mono font-bold tracking-wider uppercase flex items-center justify-center gap-1.5 transition-all cursor-pointer"
        >
          {copied ? <Check size={14} className="text-[#16a34a]" /> : <Copy size={14} />}
          <span>{copied ? "TERSALIN!" : "SALIN KARTU"}</span>
        </button>
        <button
          type="button"
          onClick={shareCard}
          className="flex-1 py-2.5 px-3 rounded-xl bg-[#4e9b7c] hover:bg-[#3d8568] text-white border-2 border-[#34735a] text-xs font-mono font-bold tracking-wider uppercase flex items-center justify-center gap-1.5 transition-all cursor-pointer"
        >
          <Share2 size={14} />
          <span>BAGIKAN</span>
        </button>
      </div>
    </div>
  );
}
