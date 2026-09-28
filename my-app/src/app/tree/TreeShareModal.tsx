import {
  Check,
  Copy,
  Crown,
  Leaf,
  Share2,
  Sparkles,
  TreePine,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { TreeStage } from "./logic";
import TreeVisual from "./TreeVisual";

export interface TreeShareData {
  id: string;
  username: string;
  treeNumber: number;
  completedAt?: string;
  redeemedSins: number;
  isComplete?: boolean;
  stage?: TreeStage;
  progressPercent?: number;
}

interface TreeShareModalProps {
  tree: TreeShareData;
  speciesName: string;
  onClose: () => void;
}

export default function TreeShareModal({
  tree,
  speciesName,
  onClose,
}: TreeShareModalProps) {
  const [copied, setCopied] = useState(false);
  const isFinished = tree.isComplete ?? true;

  // Lock body scroll while modal is active
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  const formattedDate = new Date(tree.completedAt || Date.now()).toLocaleDateString(
    "id-ID",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  const shareText = isFinished
    ? `🌳 SERTIFIKAT POHON LESTARI KARMA BUMI 🌳\n\nPohon #${String(
        tree.treeNumber
      ).padStart(2, "0")} (${speciesName}) milik @${
        tree.username
      } telah MEKAR SEMPURNA (100% BLOOM)!\n\n✨ ${
        tree.redeemedSins
      } aksi penebusan dosa ekologis telah berhasil diubah menjadi bagian dari hutan abadi.\n\nTumbuhkan pohon karmamu di: https://karmabumi.id 🌱`
    : `🌱 PERJALANAN POHON KARMA BUMI 🌱\n\nPohon #${String(
        tree.treeNumber
      ).padStart(2, "0")} (${speciesName}) milik @${
        tree.username
      } sedang bertumbuh (${tree.progressPercent ?? 0}% selesai)!\n\n✨ ${
        tree.redeemedSins
      } aksi pemulihan lingkungan telah tertanam di akar bumi.\n\nIkuti gerakan hijau di: https://karmabumi.id`;

  const copyShareText = async () => {
    try {
      await navigator.clipboard?.writeText(shareText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Karma Bumi — Sertifikat ${speciesName}`,
          text: shareText,
          url: window.location.origin + "/tree",
        });
        return;
      } catch {
        // User cancelled or unsupported
      }
    }
    await copyShareText();
  };

  const shareToTwitter = () => {
    const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      shareText
    )}`;
    window.open(tweetUrl, "_blank", "noopener,noreferrer");
  };

  const shareToWhatsApp = () => {
    const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(
      shareText
    )}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-md overflow-y-auto overscroll-contain animate-in fade-in"
      role="presentation"
      onClick={onClose}
    >
      <section
        className="bg-[#f8f6ea] border-2 border-[#34735a] rounded-3xl p-4 sm:p-6 max-w-md sm:max-w-lg w-full shadow-[0_10px_0_#34735a] relative max-h-[calc(100dvh-2rem)] max-h-[calc(100vh-2rem)] overflow-y-auto overscroll-contain font-body text-[#203028] m-auto flex flex-col gap-3.5"
        role="dialog"
        aria-modal="true"
        aria-labelledby="tree-share-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header bar with clean close button */}
        <div className="flex items-center justify-between pb-2 border-b border-[#4e9b7c]/25">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#4e9b7c]" />
            <span className="text-[11px] font-mono font-bold tracking-wider text-[#34735a] uppercase">
              {isFinished ? "🏆 SERTIFIKAT POHON MEKAR" : "🌱 KARTU PROGRES POHON"}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white hover:bg-[#dcf2eb] text-[#203028] border-2 border-[#34735a] shadow-[0_2px_0_#34735a] flex items-center justify-center transition-all cursor-pointer active:translate-y-0.5 active:shadow-none"
            aria-label="Tutup modal sertifikat"
          >
            <X size={16} />
          </button>
        </div>

        {/* ── THE SHAREABLE CERTIFICATE CARD CONTAINER ── */}
        <div
          id="tree-certificate-card"
          className="bg-[#f0faf4] border-2 border-[#4e9b7c] rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col gap-3 relative overflow-hidden"
        >
          {/* Subtle Eco Stamp Watermark */}
          <div
            aria-hidden="true"
            className="absolute -right-8 -bottom-8 pointer-events-none opacity-10 select-none text-[#34735a]"
          >
            <TreePine size={160} />
          </div>

          {/* Certificate Header */}
          <div className="flex items-center justify-between border-b border-[#4e9b7c]/25 pb-2.5">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#4e9b7c] text-white flex items-center justify-center shadow-xs">
                <Leaf size={14} />
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold tracking-widest text-[#34735a] uppercase block">
                  {isFinished
                    ? "SERTIFIKAT HUTAN LESTARI"
                    : "KARTU PROGRES POHON VIRTUAL"}
                </span>
                <strong className="text-xs font-mono font-black text-[#203028]">
                  KARMA BUMI / LIVING ARCHIVE
                </strong>
              </div>
            </div>

            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#fef9c3] border border-[#facc15] text-[10px] font-mono font-bold text-[#854d0e]">
              <Crown size={11} className="text-[#ca8a04]" /> POHON #{String(tree.treeNumber).padStart(2, "0")}
            </span>
          </div>

          {/* Tree Visual Illustration */}
          <div className="flex flex-col items-center justify-center py-2 bg-gradient-to-b from-[#dcf2eb]/60 to-white/40 rounded-2xl border border-[#4e9b7c]/20 relative">
            <div className="w-28 sm:w-36 h-28 sm:h-36 flex items-center justify-center">
              <TreeVisual
                stage={tree.stage || "bloom"}
                compact
                completed={isFinished}
              />
            </div>

            <div className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#dcfce7] border border-[#86efac] text-[10px] font-mono font-bold text-[#15803d]">
              <Sparkles size={10} />{" "}
              {isFinished
                ? "100% MEKAR SEMPURNA"
                : `${tree.progressPercent ?? 0}% PROGRES TUMBUH`}
            </div>
          </div>

          {/* Tree Title & Guardian Info */}
          <div className="text-center space-y-0.5">
            <span className="text-[10px] font-mono font-bold text-[#556e60] uppercase tracking-wider block">
              SPESIES POHON KEHIDUPAN
            </span>
            <h3
              id="tree-share-modal-title"
              className="font-display text-xl sm:text-2xl text-[#203028] leading-tight"
            >
              {speciesName}
            </h3>
            <p className="text-xs font-mono text-[#385244] font-medium pt-0.5">
              Ditanam &amp; Dirawat Oleh: <strong className="text-[#2e6b52]">@{tree.username}</strong>
            </p>
          </div>

          {/* Facts Grid */}
          <div className="grid grid-cols-2 gap-2 text-center text-xs font-mono">
            <div className="bg-white/80 border border-[#4e9b7c]/30 rounded-xl p-2">
              <span className="text-[10px] text-[#556e60] block">AKSI TERTANAM</span>
              <strong className="text-xs sm:text-sm font-bold text-[#2e6b52]">
                {tree.redeemedSins} Aksi Selesai
              </strong>
            </div>

            <div className="bg-white/80 border border-[#4e9b7c]/30 rounded-xl p-2">
              <span className="text-[10px] text-[#556e60] block">TANGGAL PENCATATAN</span>
              <strong className="text-[11px] sm:text-xs font-bold text-[#203028] block truncate">
                {formattedDate}
              </strong>
            </div>
          </div>

          {/* Eco Philosophy Note */}
          <p className="text-[10.5px] text-[#385244] italic text-center leading-relaxed border-t border-[#4e9b7c]/20 pt-2 font-medium">
            "Setiap helai daun yang mekar adalah bukti nyata bahwa beban ekologis dapat diubah menjadi akar kehidupan yang menaungi masa depan bumi."
          </p>
        </div>

        {/* ── ACTION BUTTONS ── */}
        <div className="flex flex-col gap-2">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleNativeShare}
              className="flex-1 py-2.5 px-3 rounded-xl bg-[#4e9b7c] hover:bg-[#3d8568] text-white border-2 border-[#34735a] shadow-[0_3px_0_#2b5c49] active:translate-y-0.5 active:shadow-none text-xs font-mono font-bold tracking-wider uppercase flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <Share2 size={14} />
              <span>BAGIKAN KE SOSMED</span>
            </button>

            <button
              type="button"
              onClick={copyShareText}
              className="py-2.5 px-3.5 rounded-xl bg-white hover:bg-[#f8f6ea] text-[#203028] border-2 border-[#4e9b7c]/40 shadow-[0_3px_0_#34735a] active:translate-y-0.5 active:shadow-none text-xs font-mono font-bold tracking-wider uppercase flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              {copied ? (
                <>
                  <Check size={14} className="text-[#16a34a]" />
                  <span>TERSALIN!</span>
                </>
              ) : (
                <>
                  <Copy size={14} />
                  <span>SALIN KARTU</span>
                </>
              )}
            </button>
          </div>

          {/* Social Quick Share Shortcuts */}
          <div className="flex items-center justify-center gap-2 pt-0.5">
            <button
              type="button"
              onClick={shareToWhatsApp}
              className="py-1.5 px-3 rounded-lg bg-[#25d366]/15 hover:bg-[#25d366]/25 text-[#128c7e] border border-[#25d366]/40 text-[11px] font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <span>💬 WhatsApp</span>
            </button>

            <button
              type="button"
              onClick={shareToTwitter}
              className="py-1.5 px-3 rounded-lg bg-[#1da1f2]/15 hover:bg-[#1da1f2]/25 text-[#0c7abf] border border-[#1da1f2]/40 text-[11px] font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <span>🐦 X / Twitter</span>
            </button>
          </div>
        </div>

        {/* Bottom Close Action */}
        <button
          type="button"
          onClick={onClose}
          className="w-full py-2 px-3 rounded-xl bg-white/70 hover:bg-white text-[#556e60] hover:text-[#203028] border border-[#4e9b7c]/30 text-xs font-mono font-bold uppercase transition-all cursor-pointer text-center"
        >
          KEMBALI KE POHON SAYA
        </button>
      </section>
    </div>,
    document.body
  );
}
