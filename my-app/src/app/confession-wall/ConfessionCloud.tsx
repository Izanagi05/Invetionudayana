import { Heart, MessageCircle, Sparkles, ArrowUpRight } from "lucide-react";
import type { WallComment, WallConfession } from "./data";

interface ConfessionCloudProps {
  confession: WallConfession;
  index: number;
  isOwn: boolean;
  isReacted: boolean;
  comments: WallComment[];
  onOpen: (confession: WallConfession) => void;
  onReact: (confession: WallConfession) => void;
}

export default function ConfessionCloud({
  confession,
  isOwn,
  isReacted,
  comments,
  onOpen,
  onReact,
}: ConfessionCloudProps) {
  return (
    <article className="group bg-[#f8f6ea] border-2 border-[#34735a] rounded-3xl p-5 sm:p-6 shadow-[0_5px_0_#34735a] hover:shadow-[0_8px_0_#34735a] hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between gap-4">
      {/* Clickable Area to Open Detail */}
      <button
        type="button"
        onClick={() => onOpen(confession)}
        className="text-left w-full flex flex-col gap-3 cursor-pointer"
      >
        {/* Meta Bar */}
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase bg-[#dcf2eb] text-[#2e6b52] border border-[#4e9b7c]/40">
            🌿 {confession.categoryLabel}
          </span>
          <span className="text-[10px] font-mono font-bold text-[#556e60] uppercase">
            {isOwn ? "PENGAKUAN KAMU" : "PENGAKU ANONIM"}
          </span>
        </div>

        {/* Confession Text */}
        <p className="font-display text-xl sm:text-2xl text-[#203028] leading-snug group-hover:text-[#2e6b52] transition-colors line-clamp-3">
          "{confession.confession}"
        </p>

        {/* Stats Pill */}
        <div className="inline-flex flex-wrap items-center gap-2 pt-1">
          <span className="px-2.5 py-1 rounded-xl bg-white border border-[#4e9b7c]/30 text-[11px] font-mono font-bold text-[#b91c1c]">
            +{confession.karmaDebt} PTS KARMA
          </span>
          <span className="px-2.5 py-1 rounded-xl bg-white border border-[#4e9b7c]/30 text-[11px] font-mono font-bold text-[#203028]">
            {confession.impactPercent}% DAMPAK
          </span>
        </div>
      </button>

      {/* Action Footer */}
      <div className="pt-3 border-t border-[#4e9b7c]/20 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onReact(confession);
          }}
          aria-label={isReacted ? "Hapus reaksi" : "Beri reaksi empati"}
          className={`px-3 py-1.5 rounded-full text-xs font-mono font-bold uppercase border transition-all flex items-center gap-1.5 cursor-pointer ${
            isReacted
              ? "bg-[#ffe4e6] text-[#be123c] border-[#f43f5e] shadow-[0_2px_0_#e11d48]"
              : "bg-white hover:bg-[#fff1f2] text-[#be123c] border-[#f43f5e]/40 hover:border-[#f43f5e]"
          }`}
        >
          <Heart
            size={13}
            className={isReacted ? "fill-[#be123c] text-[#be123c]" : "text-[#be123c]"}
          />
          <span>{isReacted ? "Merasakan" : "Kirim Empati"}</span>
        </button>

        <button
          type="button"
          onClick={() => onOpen(confession)}
          className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#34735a] hover:text-[#203028] transition-colors cursor-pointer"
        >
          <MessageCircle size={13} />
          <span>{comments.length} Bisikan</span>
          <ArrowUpRight size={13} />
        </button>
      </div>
    </article>
  );
}
