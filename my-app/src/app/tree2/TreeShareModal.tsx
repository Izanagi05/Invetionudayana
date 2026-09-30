import { Check, Copy, Download, Share2, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { toPng } from "html-to-image";
import { FRUITS_PER_TREE, getTreeSpecies } from "./treeData";
import TreeCard from "./TreeCard";

export interface TreeShareData {
  id: string;
  username: string;
  treeNumber: number;
  completedAt?: string;
  redeemedSins: number;
  isComplete?: boolean;
  /** dipakai untuk kartu progres (pohon belum selesai) */
  fruitCount?: number;
}

interface TreeShareModalProps {
  tree: TreeShareData;
  onClose: () => void;
}

export default function TreeShareModal({ tree, onClose }: TreeShareModalProps) {
  const exportRef = useRef<HTMLDivElement | null>(null);
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);

  const isFinished = tree.isComplete ?? true;
  const species = getTreeSpecies(tree.treeNumber);
  const level = species.level;
  const fruits = tree.fruitCount ?? 0;

  const dateLabel = new Date(tree.completedAt || Date.now()).toLocaleDateString(
    "id-ID",
    { day: "numeric", month: "short", year: "numeric" },
  );

  useEffect(() => {
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = original;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const shareText = useMemo(
    () =>
      isFinished
        ? `🌳 TREE ACHIEVEMENT UNLOCKED 🌳\n\nLevel ${level}: ${species.name} (${species.subtitle}) milik @${tree.username} telah lengkap dengan ${FRUITS_PER_TREE} buah!\n\n✨ ${species.funFact}\n\nTumbuhkan pohon karmamu di: https://karmabumi.id 🌱\n#KarmaBumi #EcoHero #GreenJourney`
        : `🌱 PERJALANAN POHON KARMA BUMI 🌱\n\nLevel ${level}: ${species.name} milik @${tree.username} sedang bertumbuh (${fruits}/${FRUITS_PER_TREE} buah)!\n\nIkuti gerakan hijau di: https://karmabumi.id\n#KarmaBumi #EcoHero #GreenJourney`,
    [isFinished, level, species, tree.username, fruits],
  );

  const fileName = `karma-bumi-${species.name.toLowerCase().replace(/\s+/g, "-")}.png`;

  const renderPng = async () => {
    if (!exportRef.current) throw new Error("Card belum siap");
    return toPng(exportRef.current, {
      cacheBust: true,
      pixelRatio: 2,
      backgroundColor: "#d2ebde",
    });
  };

  const downloadFromUrl = (dataUrl: string) => {
    const link = document.createElement("a");
    link.download = fileName;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownload = async () => {
    setBusy(true);
    try {
      downloadFromUrl(await renderPng());
    } catch (error) {
      console.error("Gagal menyimpan kartu:", error);
    } finally {
      setBusy(false);
    }
  };

  const handleShare = async () => {
    setBusy(true);
    try {
      const dataUrl = await renderPng();
      const blob = await (await fetch(dataUrl)).blob();
      const file = new File([blob], fileName, { type: "image/png" });
      const shareData: ShareData = {
        title: `Karma Bumi — ${species.name}`,
        text: shareText,
        files: [file],
      };
      const nav = navigator as Navigator & {
        canShare?: (d: ShareData) => boolean;
      };

      if (typeof navigator.share === "function" && (nav.canShare?.(shareData) ?? true)) {
        await navigator.share(shareData);
        return;
      }
      downloadFromUrl(dataUrl);
    } catch (error) {
      if ((error as { name?: string }).name !== "AbortError") {
        console.error("Gagal membagikan kartu:", error);
      }
    } finally {
      setBusy(false);
    }
  };

  const copyShareText = async () => {
    try {
      await navigator.clipboard?.writeText(shareText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard tidak tersedia */
    }
  };

  const shareToWhatsApp = () =>
    window.open(
      `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`,
      "_blank",
      "noopener,noreferrer",
    );

  const shareToTwitter = () =>
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`,
      "_blank",
      "noopener,noreferrer",
    );

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-md overflow-y-auto overscroll-contain"
      role="presentation"
      onClick={onClose}
    >
      <section
        className="bg-[#f8f6ea] border-2 border-[#34735a] rounded-3xl p-4 sm:p-6 w-full max-w-4xl shadow-[0_10px_0_#34735a] relative font-body text-[#203028] m-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="tree-share-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#4e9b7c]/25">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#4e9b7c]" />
            <span className="text-[11px] font-mono font-bold tracking-wider text-[#34735a] uppercase">
              {isFinished ? "🏆 ACHIEVEMENT UNLOCKED" : "🌱 KARTU PROGRES POHON"}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white hover:bg-[#dcf2eb] text-[#203028] border-2 border-[#34735a] shadow-[0_2px_0_#34735a] flex items-center justify-center transition-all cursor-pointer active:translate-y-0.5 active:shadow-none"
            aria-label="Tutup"
          >
            <X size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          {/* Kartu yang diexport jadi PNG */}
          <div
            ref={exportRef}
            className="mx-auto w-full max-w-[390px] bg-[#d2ebde] p-4 rounded-2xl"
          >
            <div className="pr-1.5 pb-1.5">
              <TreeCard
                size="lg"
                treeNumber={tree.treeNumber}
                fruitCount={isFinished ? undefined : fruits}
                username={tree.username}
                dateLabel={dateLabel}
              />
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-[10px] font-mono font-bold tracking-widest text-[#34735a] uppercase">
              LEVEL {level} / {isFinished ? "LENGKAP" : `${fruits} DARI ${FRUITS_PER_TREE} BUAH`}
            </span>
            <h3
              id="tree-share-modal-title"
              className="font-display text-3xl sm:text-4xl leading-tight text-[#203028]"
            >
              {species.name}
            </h3>
            <p className="text-sm text-[#385244] font-medium leading-relaxed">
              {species.funFact}
            </p>
            <div className="rounded-xl border-l-4 border-[#4e9b7c] bg-[#dcf2eb] px-3 py-2.5 text-xs font-bold text-[#2e6b52]">
              “{species.signature}” — keep growing your green journey.
            </div>

            <div className="grid grid-cols-2 gap-2 mt-1">
              <button
                type="button"
                onClick={handleDownload}
                disabled={busy}
                className="py-2.5 px-3 rounded-xl bg-white hover:bg-[#f0faf4] text-[#203028] border-2 border-[#4e9b7c]/40 shadow-[0_3px_0_#34735a] active:translate-y-0.5 active:shadow-none disabled:opacity-50 disabled:cursor-wait text-xs font-mono font-bold tracking-wider uppercase flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                <Download size={14} />
                <span>{busy ? "MENYIAPKAN..." : "SIMPAN GAMBAR"}</span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                disabled={busy}
                className="py-2.5 px-3 rounded-xl bg-[#4e9b7c] hover:bg-[#3d8568] text-white border-2 border-[#34735a] shadow-[0_3px_0_#2b5c49] active:translate-y-0.5 active:shadow-none disabled:opacity-50 disabled:cursor-wait text-xs font-mono font-bold tracking-wider uppercase flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                <Share2 size={14} />
                <span>BAGIKAN</span>
              </button>
            </div>

            <button
              type="button"
              onClick={copyShareText}
              className="py-2.5 px-3 rounded-xl bg-white hover:bg-[#f8f6ea] text-[#203028] border-2 border-[#4e9b7c]/40 shadow-[0_3px_0_#34735a] active:translate-y-0.5 active:shadow-none text-xs font-mono font-bold tracking-wider uppercase flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              {copied ? (
                <>
                  <Check size={14} className="text-[#16a34a]" />
                  <span>TERSALIN!</span>
                </>
              ) : (
                <>
                  <Copy size={14} />
                  <span>SALIN CAPTION</span>
                </>
              )}
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={shareToWhatsApp}
                className="py-1.5 px-3 rounded-lg bg-[#25d366]/15 hover:bg-[#25d366]/25 text-[#128c7e] border border-[#25d366]/40 text-[11px] font-mono font-bold transition-all cursor-pointer"
              >
                💬 WhatsApp
              </button>
              <button
                type="button"
                onClick={shareToTwitter}
                className="py-1.5 px-3 rounded-lg bg-[#1da1f2]/15 hover:bg-[#1da1f2]/25 text-[#0c7abf] border border-[#1da1f2]/40 text-[11px] font-mono font-bold transition-all cursor-pointer"
              >
                🐦 X / Twitter
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full mt-1 py-2 px-3 rounded-xl bg-white/70 hover:bg-white text-[#556e60] hover:text-[#203028] border border-[#4e9b7c]/30 text-xs font-mono font-bold uppercase transition-all cursor-pointer"
            >
              KEMBALI KE POHON SAYA
            </button>
          </div>
        </div>
      </section>
    </div>,
    document.body,
  );
}