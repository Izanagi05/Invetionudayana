import { ArrowUpRight, Check, Crown, Leaf, Sparkles } from "lucide-react";
import type { CompletedTree } from "./logic";
import TreeVisual from "./TreeVisual";

interface TreeAchievementProps {
  tree: CompletedTree;
}

const TREE_SPECIES_NAMES = [
  "Ancient Evergreen",
  "Elder Oak Sanctuary",
  "Tropical Banyan",
  "Cherry Blossom Meadow",
  "Celestial Grove",
];

export default function TreeAchievement({ tree }: TreeAchievementProps) {
  const speciesName =
    TREE_SPECIES_NAMES[(tree.treeNumber - 1) % TREE_SPECIES_NAMES.length];

  return (
    <article className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-3xl p-5 sm:p-6 shadow-[0_4px_0_#34735a] flex flex-col justify-between transition-all hover:-translate-y-1">
      {/* ── Top Bar ──────────────────────────────────────────────── */}
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#fef9c3] border border-[#facc15] text-xs font-mono font-bold text-[#854d0e]">
          <Crown size={13} className="text-[#ca8a04]" /> POHON #{String(tree.treeNumber).padStart(2, "0")}
        </div>
        <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-[#2e6b52] bg-[#dcfce7] px-2.5 py-1 rounded-full border border-[#86efac]">
          <Check size={12} /> SELESAI
        </span>
      </div>

      {/* ── Visual & Info Grid ───────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center mb-4">
        {/* Compact Tree Illustration */}
        <div className="sm:col-span-5 flex justify-center bg-[#dcf2eb]/50 rounded-2xl p-2 border border-[#4e9b7c]/20">
          <TreeVisual stage="bloom" compact completed />
        </div>

        {/* Text Info */}
        <div className="sm:col-span-7 flex flex-col gap-1.5">
          <span className="text-[10px] font-mono font-bold text-[#556e60] uppercase tracking-wider">
            KOLEKSI HUTAN LESTARI
          </span>
          <h4 className="font-display text-xl sm:text-2xl text-[#203028] leading-tight">
            {speciesName}
          </h4>
          <p className="text-xs text-[#385244] font-medium mt-0.5">
            {tree.redeemedSins} pengakuan dosa berhasil diubah menjadi bagian dari pohon ini.
          </p>
          <div className="flex items-center gap-1.5 text-[11px] text-[#556e60] mt-1 font-mono">
            <Sparkles size={12} className="text-[#f5a623]" />
            <span>
              Selesai:{" "}
              {new Date(tree.completedAt).toLocaleDateString("id-ID", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </span>
          </div>
        </div>
      </div>

      {/* ── Bottom Link ─────────────────────────────────────────── */}
      <div className="pt-3 border-t border-[#4e9b7c]/20 flex items-center justify-between">
        <span className="text-xs font-mono text-[#556e60] font-medium">
          Dampak: Tetap tersimpan di akar bumi
        </span>
        <a
          href="/history/redeemed"
          className="inline-flex items-center gap-1 text-xs font-mono font-bold text-[#34735a] hover:text-[#203028] transition-colors"
        >
          <span>LIHAT AKSI</span>
          <ArrowUpRight size={14} />
        </a>
      </div>
    </article>
  );
}
