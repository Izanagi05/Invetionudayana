import { useState, useEffect, useImperativeHandle, forwardRef } from "react";
import { RotateCw, Sparkles, Compass } from "lucide-react";
import type { RedemptionAction } from "../../lib/redemptions";

export const CATEGORY_3D_ICONS: Record<string, { src: string; name: string }> = {
  water: { src: "/3d-assets/icon_water.jpg", name: "Dosa Air" },
  energy: { src: "/3d-assets/icon_energy.jpg", name: "Dosa Energi" },
  waste: { src: "/3d-assets/icon_bottle.jpg", name: "Dosa Sampah" },
  plastic: { src: "/3d-assets/icon_bottle.jpg", name: "Dosa Sampah" },
  transport: { src: "/3d-assets/icon_walk.jpg", name: "Dosa Transportasi" },
  food: { src: "/3d-assets/icon_plate.jpg", name: "Dosa Makanan" },
  consumption: { src: "/3d-assets/icon_consumption.jpg", name: "Dosa Konsumsi" },
  digital: { src: "/3d-assets/icon_digital.jpg", name: "Dosa Digital" },
  nature: { src: "/3d-assets/icon_nature.jpg", name: "Dosa Alam" },
};

export const ACTION_3D_ICONS: Record<string, { src: string; name: string }> = {
  ...CATEGORY_3D_ICONS,
  "energy-reset": { src: "/3d-assets/icon_energy.jpg", name: "Hemat Energi" },
  "walk-it-out": { src: "/3d-assets/icon_walk.jpg", name: "Jalan Kaki / Sepeda" },
  "clean-plate": { src: "/3d-assets/icon_plate.jpg", name: "Habiskan Makanan" },
  "refill-mode": { src: "/3d-assets/icon_bottle.jpg", name: "Botol / Wadah" },
  "water-aware": { src: "/3d-assets/icon_water.jpg", name: "Hemat Air" },
};

export function getActionIconMeta(action: RedemptionAction): { src: string; name: string } {
  if (action.iconUrl) {
    return { src: action.iconUrl, name: action.label };
  }
  return (
    ACTION_3D_ICONS[action.id] ||
    CATEGORY_3D_ICONS[action.categoryId] || {
      src: "/3d-assets/icon_water.jpg",
      name: action.label,
    }
  );
}

export interface RedemptionWheelHandle {
  spin: () => void;
  isSpinning: boolean;
}

export interface RedemptionWheelProps {
  actions: RedemptionAction[];
  onResult: (action: RedemptionAction) => void;
  initialSpinCount?: number;
  maxSpins?: number;
  onSpin?: () => void;
  isLocked?: boolean;
  hasActiveQuest?: boolean;
}

export const RedemptionWheel = forwardRef<
  RedemptionWheelHandle,
  RedemptionWheelProps
>(function RedemptionWheel(
  {
    actions,
    onResult,
    initialSpinCount = 0,
    maxSpins = 3,
    onSpin,
    isLocked = false,
    hasActiveQuest = false,
  },
  ref
) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [spinCount, setSpinCount] = useState(initialSpinCount);

  useEffect(() => {
    setSpinCount(initialSpinCount);
  }, [initialSpinCount]);

  const spinsRemaining = Math.max(maxSpins - spinCount, 0);

  const spin = () => {
    if (isSpinning || isLocked || spinCount >= maxSpins) return;
    const winnerIndex = Math.floor(Math.random() * actions.length);
    const slice = 360 / actions.length;
    const nextRotation =
      rotation + 1440 + (360 - winnerIndex * slice - slice / 2);

    setIsSpinning(true);
    setRotation(nextRotation);
    setSpinCount((count) => count + 1);
    onSpin?.();
    window.setTimeout(() => {
      setIsSpinning(false);
      onResult(actions[winnerIndex]);
    }, 1600);
  };

  useImperativeHandle(ref, () => ({
    spin,
    isSpinning,
  }));

  const numActions = Math.max(actions.length, 1);
  const slice = 360 / numActions;
  const conicGradient =
    actions.length > 0
      ? `conic-gradient(from 0deg, ${actions
          .map((act, i) => {
            const start = (i * slice).toFixed(2);
            const end = ((i + 1) * slice).toFixed(2);
            const color =
              act.color ||
              (i % 3 === 0
                ? "#4e9b7c"
                : i % 3 === 1
                  ? "#f8f6ea"
                  : "#34735a");
            return `${color} ${start}deg ${end}deg`;
          })
          .join(", ")})`
      : "conic-gradient(from 0deg, #4e9b7c 0deg 360deg)";

  return (
    <section
      className="bg-[#f8f6ea] border-2 border-[#4e9b7c]/40 rounded-3xl p-6 sm:p-8 shadow-[0_6px_0_#34735a] flex flex-col justify-between"
      aria-labelledby="wheel-title"
    >
      {/* ── Heading Panel ────────────────────────────────────────── */}
      <div>
        <div className="flex items-center justify-between gap-4 mb-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#dcf2eb] border border-[#4e9b7c]/30 text-xs font-mono font-bold text-[#34735a] uppercase">
            <Compass size={13} className="text-[#4e9b7c]" /> RODA TAKDIR AKSI
          </div>
          <span className="text-xs font-mono font-bold tracking-wider text-[#385244] bg-white/70 px-3 py-1 rounded-full border border-[#4e9b7c]/20">
            SISA PUTARAN:{" "}
            <span className="text-[#34735a] font-black">
              {String(spinsRemaining).padStart(2, "0")}
            </span>
          </span>
        </div>

        <h2
          id="wheel-title"
          className="font-display text-2xl sm:text-3xl text-[#203028] leading-tight"
        >
          PUTAR DAN BIARKAN{" "}
          <span className="text-[#4e9b7c]">ALAM MEMILIH.</span>
        </h2>
        <p className="text-xs sm:text-sm text-[#385244] mt-1 font-medium">
          Setiap putaran menentukan aksi nyata paling berharga untuk memulihkan dosamu.
        </p>
      </div>

      {/* ── Wheel Visual Stage ───────────────────────────────────── */}
      <div className="relative w-[260px] sm:w-[300px] aspect-square mx-auto my-7 grid place-items-center">
        {/* Pointer Penunjuk di Bagian Atas */}
        <div
          className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[22px] border-t-[#34735a] filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.25)]"
          aria-hidden="true"
        />

        {/* Ring Pemanis Belakang */}
        <div className="absolute inset-0 rounded-full border-4 border-dashed border-[#4e9b7c]/25 pointer-events-none scale-105" />

        {/* Piringan Roda Interaktif */}
        <div
          className="relative w-full h-full rounded-full border-4 border-[#34735a] shadow-[0_8px_24px_rgba(52,115,90,0.18)] overflow-hidden [--slice-r:84px] sm:[--slice-r:98px]"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: "transform 1.6s cubic-bezier(0.16, 1, 0.3, 1)",
            background: conicGradient,
          }}
          aria-label="Roda Aksi Penebusan"
          role="img"
        >
          {/* Ikon 3D Tiap Segmen */}
          {actions.map((action, index) => {
            const angle = index * slice + slice / 2;
            const iconMeta = getActionIconMeta(action);
            return (
              <div
                key={action.id}
                className="absolute top-1/2 left-1/2 pointer-events-none select-none"
                style={{
                  transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(calc(-1 * var(--slice-r, 84px)))`,
                }}
              >
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white/95 shadow-[0_3px_8px_rgba(0,0,0,0.35)] overflow-hidden bg-white/95 p-0.5">
                  <img
                    src={iconMeta.src}
                    alt={iconMeta.name}
                    className="w-full h-full object-cover rounded-full"
                    loading="lazy"
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Titik Inti Roda (Hub / Center Core) */}
        <div className="absolute z-10 w-20 h-20 rounded-full bg-[#f8f6ea] border-3 border-[#34735a] shadow-[0_3px_10px_rgba(0,0,0,0.15)] flex flex-col items-center justify-center text-center">
          <Sparkles size={16} className="text-[#4e9b7c] animate-pulse" />
          <span className="font-mono text-[9px] font-black tracking-widest text-[#203028] mt-0.5">
            KARMA
          </span>
          <span className="font-mono text-[9px] font-black tracking-widest text-[#4e9b7c]">
            BUMI
          </span>
        </div>
      </div>

      {/* ── Keterangan & Tombol Aksi Spin ───────────────────────── */}
      <div className="flex flex-col gap-3">
        <p className="text-xs text-[#556e60] text-center font-medium">
          Tidak ada kompromi, tidak ada keraguan. Jalankan amanah bumi dengan tulus.
        </p>

        <button
          type="button"
          onClick={spin}
          disabled={isSpinning || isLocked || spinsRemaining === 0}
          className={`w-full py-3.5 px-6 rounded-2xl font-bold text-xs sm:text-sm tracking-wider uppercase border-2 flex items-center justify-center gap-2.5 transition-all ${
            isSpinning || isLocked || spinsRemaining === 0
              ? "bg-[#e2e8f0] text-[#94a3b8] border-[#cbd5e1] cursor-not-allowed"
              : "bg-[#4e9b7c] hover:bg-[#3d8568] text-white border-[#34735a] shadow-[0_4px_0_#2b5c49] active:translate-y-0.5 active:shadow-[0_2px_0_#2b5c49] cursor-pointer"
          }`}
        >
          <RotateCw
            size={16}
            className={isSpinning ? "animate-spin" : ""}
          />
          <span>
            {isSpinning
              ? "MEMBACA BEBAN ALAM..."
              : isLocked
                ? "AI SEDANG MEMERIKSA..."
                : spinsRemaining === 0
                  ? "SISA PUTARAN HABIS (0/3)"
                  : hasActiveQuest
                    ? `PUTAR ULANG MISI (SISA ${spinsRemaining}X)`
                    : "PUTAR RODA PENEBUSAN"}
          </span>
        </button>

        {/* ── 3D Icons Quick Legend ───────────────────────── */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2 border-t border-[#4e9b7c]/20">
          {actions.map((act) => {
            const iconMeta = getActionIconMeta(act);
            return (
              <div
                key={act.id}
                className="flex-1 min-w-[64px] max-w-[84px] flex flex-col items-center gap-1 p-1.5 rounded-xl bg-white/70 border border-[#4e9b7c]/25 text-center transition-all hover:bg-white hover:border-[#4e9b7c]"
                title={`${act.label}: ${act.detail}`}
              >
                <img
                  src={iconMeta.src}
                  alt={act.label}
                  className="w-6 h-6 sm:w-7 sm:h-7 rounded-full object-cover border border-[#4e9b7c]/30 shadow-xs"
                />
                <span className="text-[9px] font-bold text-[#34735a] leading-tight truncate w-full">
                  +{act.karmaRecovered}p
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
});

export default RedemptionWheel;
