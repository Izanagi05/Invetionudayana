import {
  Check,
  CircleAlert,
  FileCheck2,
  Leaf,
  ScanSearch,
  Sparkles,
  Upload,
  ArrowRight,
  RotateCw,
} from "lucide-react";
import type { Confession } from "../../lib/confessions";
import type { RedemptionAction } from "../../lib/redemptions";

export type RedemptionFlow =
  | "proof"
  | "checking"
  | "verified"
  | "rejected"
  | "completed";

interface RedemptionCardProps {
  confession: Confession;
  action: RedemptionAction;
  flow: RedemptionFlow;
  proofFile: File | null;
  checkingProgress: number;
  onProofSelect: (file: File | null) => void;
  onSubmitProof: () => void;
  onTryAgain: () => void;
  onReSpin?: () => void;
  spinsRemaining?: number;
  isSpinning?: boolean;
}

export default function RedemptionCard({
  confession,
  action,
  flow,
  proofFile,
  checkingProgress,
  onProofSelect,
  onSubmitProof,
  onTryAgain,
  onReSpin,
  spinsRemaining = 0,
  isSpinning = false,
}: RedemptionCardProps) {
  const isChecking = flow === "checking";
  const isFinished = flow === "verified" || flow === "completed";

  return (
    <section
      className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-3xl p-6 sm:p-8 shadow-[0_6px_0_#34735a] flex flex-col justify-between"
      aria-labelledby="redemption-card-title"
    >
      {/* ── Top Status Bar ───────────────────────────────────────── */}
      <div>
        <div className="flex items-center justify-between gap-4 mb-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#dcf2eb] border border-[#4e9b7c]/30 text-xs font-mono font-bold text-[#34735a] uppercase">
            <Leaf size={13} className="text-[#4e9b7c]" /> MISI PEMULIHAN
          </div>
          <span
            className={`text-xs font-mono font-bold tracking-wider px-3 py-1 rounded-full border ${
              flow === "proof"
                ? "bg-white/80 text-[#385244] border-[#4e9b7c]/25"
                : isChecking
                  ? "bg-[#fef9c3] text-[#854d0e] border-[#facc15]/50 animate-pulse"
                  : flow === "rejected"
                    ? "bg-[#fee2e2] text-[#991b1b] border-[#ef4444]/40"
                    : "bg-[#dcfce7] text-[#166534] border-[#86efac]"
            }`}
          >
            {flow === "proof" && "UNGGAH BUKTI"}
            {isChecking && `AI MEMERIKSA (${checkingProgress}%)`}
            {flow === "rejected" && "BUKTI PERLU ULANG"}
            {flow === "verified" && "TERVERIFIKASI ✓"}
            {flow === "completed" && "MISI TERSIMPAN 🌱"}
          </span>
        </div>

        {/* ── Info Dosa yang Ditebus ───────────────────────────────── */}
        <div className="mb-4 p-3.5 rounded-2xl bg-white/70 border border-[#4e9b7c]/20">
          <span className="text-[10px] font-mono font-bold text-[#556e60] uppercase tracking-wider block mb-1">
            MENEBUS PENGAKUAN:
          </span>
          <p className="text-xs sm:text-sm font-semibold text-[#203028] line-clamp-2">
            &ldquo;{confession.confession}&rdquo;
          </p>
        </div>

        {/* ── Kotak Aksi Utama (The Earth Suggests) ───────────────── */}
        <div className="bg-[#f0faf4] border-2 border-[#4e9b7c]/40 rounded-2xl p-4 sm:p-5 flex flex-col gap-2.5 mb-4">
          <span className="text-[10px] font-mono font-bold tracking-widest text-[#34735a] uppercase">
            BUMI MENYARANKAN:
          </span>
          <div className="flex items-start gap-3.5">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden border-2 border-[#34735a] bg-white shadow-[0_3px_0_#34735a] shrink-0 p-0.5">
              <img
                src={
                  action.id === "energy-reset"
                    ? "/3d-assets/icon_energy.jpg"
                    : action.id === "walk-it-out"
                      ? "/3d-assets/icon_walk.jpg"
                      : action.id === "clean-plate"
                        ? "/3d-assets/icon_plate.jpg"
                        : action.id === "refill-mode"
                          ? "/3d-assets/icon_bottle.jpg"
                          : "/3d-assets/icon_water.jpg"
                }
                alt={action.label}
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h2
                id="redemption-card-title"
                className="font-display text-lg sm:text-2xl text-[#203028] leading-snug"
              >
                {action.label}
              </h2>
              <p className="text-xs sm:text-sm text-[#385244] font-medium leading-relaxed mt-1">
                {action.detail}
              </p>
            </div>
          </div>
          <div className="mt-1 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/80 border border-[#4e9b7c]/25 text-xs text-[#203028] font-semibold self-start">
            <Sparkles size={13} className="text-[#f5a623]" />
            <span>{action.impact}</span>
          </div>
        </div>

        {/* ── Perolehan Pemulihan Karma ───────────────────────────── */}
        <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#dcf2eb] border border-[#4e9b7c]/30 mb-5">
          <span className="text-xs font-mono font-bold text-[#34735a] uppercase tracking-wider">
            KARMA DIPULIHKAN:
          </span>
          <div className="flex items-baseline gap-2">
            <strong className="text-base sm:text-lg font-black text-[#2e6b52]">
              -{action.karmaRecovered} PTS
            </strong>
            <small className="text-[11px] text-[#556e60] font-medium">
              (dari +{confession.karmaDebt} beban)
            </small>
          </div>
        </div>
      </div>

      {/* ── Kontrol Kesempatan Spin Ulang (Sesuai PRD: Kuota 3x Putaran) ── */}
      {flow === "proof" && (
        <div className="mb-4 p-3.5 rounded-2xl bg-white/80 border border-[#4e9b7c]/30 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#dcf2eb] border border-[#4e9b7c]/30 flex items-center justify-center text-[#34735a] shrink-0">
              <RotateCw size={14} className={isSpinning ? "animate-spin" : ""} />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold text-[#34735a] uppercase tracking-wider block">
                KESEMPATAN PUTAR ULANG
              </span>
              <p className="text-xs text-[#556e60] font-medium">
                {spinsRemaining > 0
                  ? `Kurang cocok? Masih ada sisa ${spinsRemaining}x putaran`
                  : "Kuota 3x putaran untuk dosa ini sudah habis"}
              </p>
            </div>
          </div>

          {spinsRemaining > 0 && onReSpin ? (
            <button
              type="button"
              onClick={onReSpin}
              disabled={isSpinning}
              className={`w-full sm:w-auto px-4 py-2.5 rounded-xl font-bold text-xs tracking-wider uppercase border-2 flex items-center justify-center gap-1.5 transition-all whitespace-nowrap ${
                isSpinning
                  ? "bg-[#e2e8f0] text-[#94a3b8] border-[#cbd5e1] cursor-not-allowed"
                  : "bg-[#f8f6ea] hover:bg-[#dcf2eb] text-[#34735a] border-[#34735a] shadow-[0_2px_0_#34735a] active:translate-y-0.5 active:shadow-none cursor-pointer"
              }`}
            >
              <RotateCw size={13} className={isSpinning ? "animate-spin" : ""} />
              <span>SPIN ULANG ({spinsRemaining}X)</span>
            </button>
          ) : (
            <span className="text-[10px] font-mono font-bold text-[#94a3b8] px-2.5 py-1 rounded-lg bg-gray-100 border border-gray-200 uppercase whitespace-nowrap">
              KUOTA HABIS (0/3)
            </span>
          )}
        </div>
      )}

      {/* ── Form Upload Bukti / Status AI ───────────────────────── */}
      <div>
        {flow === "proof" && (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between text-xs font-mono font-bold text-[#34735a]">
              <span>UNGGAH BUKTI AKSI</span>
              <span className="text-[10px] text-[#556e60] font-normal">
                FOTO / BERKAS WAJIB
              </span>
            </div>

            {/* Dropzone Upload */}
            <label
              className={`border-2 border-dashed rounded-2xl p-4 flex flex-col items-center justify-center text-center gap-1.5 transition-all cursor-pointer ${
                proofFile
                  ? "bg-[#dcfce7]/60 border-[#86efac] text-[#166534]"
                  : "bg-white/70 hover:bg-white border-[#4e9b7c]/30 text-[#385244]"
              }`}
            >
              <input
                type="file"
                className="hidden"
                accept="image/*,.pdf"
                onChange={(event) =>
                  onProofSelect(event.target.files?.[0] ?? null)
                }
              />
              {proofFile ? (
                <FileCheck2 size={24} className="text-[#16a34a]" />
              ) : (
                <Upload size={24} className="text-[#4e9b7c]" />
              )}
              <span className="text-xs font-bold truncate max-w-[240px]">
                {proofFile ? proofFile.name : "PILIH FOTO ATAU BERKAS AKSI"}
              </span>
              <small className="text-[10px] text-[#556e60]">
                {proofFile
                  ? "Berkas siap diperiksa oleh sistem"
                  : "Format JPG, PNG, WEBP, atau PDF"}
              </small>
            </label>

            {/* Tombol Kirim Verifikasi */}
            <button
              type="button"
              onClick={onSubmitProof}
              disabled={!proofFile}
              className={`w-full py-3.5 px-6 rounded-2xl font-bold text-xs sm:text-sm tracking-wider uppercase border-2 flex items-center justify-center gap-2.5 transition-all ${
                !proofFile
                  ? "bg-[#e2e8f0] text-[#94a3b8] border-[#cbd5e1] cursor-not-allowed"
                  : "bg-[#4e9b7c] hover:bg-[#3d8568] text-white border-[#34735a] shadow-[0_4px_0_#2b5c49] active:translate-y-0.5 active:shadow-[0_2px_0_#2b5c49] cursor-pointer"
              }`}
            >
              <ScanSearch size={16} />
              <span>VERIFIKASI AKSI DENGAN AI</span>
            </button>
          </div>
        )}

        {/* ── Status Memeriksa (AI Checking) ──────────────────────── */}
        {isChecking && (
          <div className="bg-[#fefce8] border-2 border-[#fef08a] rounded-2xl p-5 flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#fef08a] flex items-center justify-center text-[#854d0e] shrink-0 animate-pulse">
                <ScanSearch size={20} />
              </div>
              <div>
                <span className="text-xs font-mono font-bold text-[#854d0e] block">
                  AI MEMINDAI BUKTI AKSI
                </span>
                <p className="text-xs text-[#713f12] font-medium">
                  Memverifikasi keabsahan aksi pemulihan... {checkingProgress}%
                </p>
              </div>
            </div>
            {/* Progress Bar */}
            <div className="h-2 w-full bg-[#fef08a] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#eab308] rounded-full transition-all duration-200"
                style={{ width: `${checkingProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* ── Status Ditolak (Rejected) ────────────────────────────── */}
        {flow === "rejected" && (
          <div className="bg-[#fee2e2] border-2 border-[#fca5a5] rounded-2xl p-5 flex flex-col gap-3">
            <div className="flex items-start gap-3">
              <CircleAlert size={20} className="text-[#dc2626] shrink-0 mt-0.5" />
              <div>
                <strong className="text-xs font-bold text-[#991b1b] block">
                  BUKTI BELUM DAPAT DIVERIFIKASI
                </strong>
                <p className="text-xs text-[#7f1d1d] font-medium mt-0.5">
                  Foto atau berkas belum cukup jelas memperlihatkan hasil aksi. Pastikan aksi nyata terlihat jelas lalu coba lagi.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onTryAgain}
              className="py-2.5 px-4 rounded-xl bg-white text-[#991b1b] border border-[#f87171] font-bold text-xs tracking-wider uppercase hover:bg-[#fef2f2] transition-all cursor-pointer self-start"
            >
              COBA UNGGAH LAGI
            </button>
          </div>
        )}

        {/* ── Status Terverifikasi / Selesai (Completed) ──────────── */}
        {isFinished && (
          <div className="bg-[#dcfce7] border-2 border-[#86efac] rounded-2xl p-5 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-[#bbf7d0] flex items-center justify-center text-[#15803d] shrink-0">
              <Check size={20} />
            </div>
            <div>
              <strong className="text-xs font-bold text-[#14532d] block">
                {flow === "verified"
                  ? "BUKTI TERVERIFIKASI!"
                  : "MISI SELESAI & TERTANAM"}
              </strong>
              <p className="text-xs text-[#166534] font-medium mt-0.5">
                {flow === "verified"
                  ? "Menghubungkan aksi ke akar pohon virtualmu..."
                  : "Aksimu telah memperkuat pohon virtual di halaman Tree. Terima kasih telah merawat bumi!"}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
