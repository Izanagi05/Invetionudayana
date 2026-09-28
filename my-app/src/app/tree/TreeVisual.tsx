import { Leaf, Sparkles, Sprout, Crown } from "lucide-react";
import type { TreeStage } from "./logic";

interface TreeVisualProps {
  stage: TreeStage;
  completed?: boolean;
  compact?: boolean;
  isGrowing?: boolean;
}

export default function TreeVisual({
  stage,
  completed = false,
  compact = false,
  isGrowing = false,
}: TreeVisualProps) {
  const size = compact ? 120 : 280;

  return (
    <div
      className={`relative flex flex-col items-center justify-center select-none ${
        compact ? "w-[130px] h-[130px]" : "w-[300px] h-[300px] sm:w-[340px] sm:h-[340px]"
      } ${isGrowing ? "animate-bounce" : ""}`}
      aria-label={`Visual Pohon Tahap ${stage}`}
    >
      {/* ── Soft Ambient Glow ──────────────────────────────────────── */}
      <div
        className="absolute inset-0 rounded-full pointer-events-none transition-all duration-700"
        style={{
          background:
            stage === "bloom" || completed
              ? "radial-gradient(circle, rgba(245, 166, 35, 0.22) 0%, rgba(78, 155, 124, 0.18) 50%, transparent 72%)"
              : "radial-gradient(circle, rgba(78, 155, 124, 0.2) 0%, rgba(210, 235, 222, 0.1) 50%, transparent 70%)",
        }}
      />

      {/* ── Crown Badge for Completed / Bloom Tree ─────────────────── */}
      {(completed || stage === "bloom") && !compact && (
        <div className="absolute -top-3 z-20 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#fef9c3] border-2 border-[#facc15] shadow-[0_3px_0_#ca8a04] text-[#854d0e] text-xs font-mono font-bold animate-pulse">
          <Crown size={14} className="text-[#ca8a04]" /> POHON MEKAR SEMPURNA
        </div>
      )}

      {/* ── Main Tree SVG Illustration ─────────────────────────────── */}
      <svg
        viewBox="0 0 200 200"
        className="w-full h-full filter drop-shadow-[0_6px_12px_rgba(52,115,90,0.15)] overflow-visible"
      >
        {/* Defs for gradients */}
        <defs>
          <linearGradient id="groundGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4e9b7c" />
            <stop offset="100%" stopColor="#34735a" />
          </linearGradient>

          <linearGradient id="trunkGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6e4f32" />
            <stop offset="50%" stopColor="#8d6743" />
            <stop offset="100%" stopColor="#533b25" />
          </linearGradient>

          <linearGradient id="leafGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#65d68b" />
            <stop offset="100%" stopColor="#34735a" />
          </linearGradient>

          <linearGradient id="leafGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#86efac" />
            <stop offset="100%" stopColor="#4e9b7c" />
          </linearGradient>

          <radialGradient id="sunburst" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#facc15" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* ── STAGE 1: SEED (BENIH) ─────────────────────────────────── */}
        {stage === "seed" && (
          <g className="transition-all duration-500">
            {/* Tanah & Rumput */}
            <ellipse cx="100" cy="160" rx="60" ry="12" fill="url(#groundGrad)" />
            <path
              d="M75 158 Q80 148 85 159 Q95 145 100 159 Q110 146 115 159 Q122 149 128 160"
              stroke="#34735a"
              strokeWidth="2.5"
              fill="none"
            />
            {/* Butir Benih Emas-Cokelat */}
            <path
              d="M93 154 C93 147 107 147 107 154 C107 160 93 160 93 154 Z"
              fill="#966a3d"
              stroke="#533b25"
              strokeWidth="2"
            />
            <path
              d="M96 150 Q100 143 103 140"
              stroke="#86efac"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Tunas mungil */}
            <circle cx="104" cy="139" r="3" fill="#65d68b" />
            {/* Akar di bawah tanah */}
            <path
              d="M100 158 Q98 168 94 172 M100 158 Q103 169 107 173"
              stroke="#785330"
              strokeWidth="1.5"
              strokeDasharray="2 2"
              fill="none"
            />
            {/* Kilau kecil */}
            <circle cx="98" cy="144" r="1.5" fill="#fef08a" />
          </g>
        )}

        {/* ── STAGE 2: SPROUT (TUNAS BARU) ─────────────────────────── */}
        {stage === "sprout" && (
          <g className="transition-all duration-500">
            {/* Tanah */}
            <ellipse cx="100" cy="165" rx="65" ry="12" fill="url(#groundGrad)" />
            {/* Batang muda */}
            <path
              d="M100 162 C100 140 98 125 100 115"
              stroke="#4e9b7c"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
            {/* Daun Kiri */}
            <path
              d="M99 122 C82 114 80 98 94 105 C98 108 99 116 99 122 Z"
              fill="url(#leafGrad2)"
              stroke="#34735a"
              strokeWidth="1.5"
            />
            {/* Daun Kanan */}
            <path
              d="M101 122 C118 114 120 98 106 105 C102 108 101 116 101 122 Z"
              fill="url(#leafGrad1)"
              stroke="#34735a"
              strokeWidth="1.5"
            />
            {/* Tunas Pucuk Atas */}
            <circle cx="100" cy="112" r="3.5" fill="#86efac" />
            {/* Tetesan embun */}
            <circle cx="112" cy="104" r="2" fill="#bae6fd" opacity="0.8" />
          </g>
        )}

        {/* ── STAGE 3: GROWING (POHON BERTUMBUH) ───────────────────── */}
        {stage === "growing" && (
          <g className="transition-all duration-500">
            {/* Tanah gundukan */}
            <ellipse cx="100" cy="168" rx="72" ry="13" fill="url(#groundGrad)" />
            {/* Akar kokoh */}
            <path
              d="M93 162 Q85 168 80 172 M107 162 Q115 168 120 172"
              stroke="#6e4f32"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />
            {/* Batang pohon utama */}
            <path
              d="M93 165 L96 115 L88 95 L93 95 L98 110 L102 110 L107 95 L112 95 L104 115 L107 165 Z"
              fill="url(#trunkGrad)"
            />
            {/* Klaster Daun 1 (Kiri) */}
            <circle cx="80" cy="95" r="22" fill="url(#leafGrad1)" />
            {/* Klaster Daun 2 (Kanan) */}
            <circle cx="120" cy="95" r="22" fill="url(#leafGrad2)" />
            {/* Klaster Daun 3 (Tengah Atas) */}
            <circle cx="100" cy="80" r="26" fill="url(#leafGrad1)" />
            {/* Aksen dedaunan */}
            <circle cx="95" cy="74" r="14" fill="#86efac" opacity="0.4" />
          </g>
        )}

        {/* ── STAGE 4: MATURE (POHON RINDANG) ──────────────────────── */}
        {stage === "mature" && (
          <g className="transition-all duration-500">
            {/* Tanah gundukan luas */}
            <ellipse cx="100" cy="170" rx="80" ry="14" fill="url(#groundGrad)" />
            {/* Akar menjalar */}
            <path
              d="M90 162 Q75 168 68 174 M110 162 Q125 168 132 174 M100 165 L100 175"
              stroke="#533b25"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
            {/* Batang kokoh bertekstur */}
            <path
              d="M89 170 C92 135 90 115 82 92 L94 92 C97 105 101 105 106 92 L118 92 C110 115 108 135 111 170 Z"
              fill="url(#trunkGrad)"
            />
            {/* Ranting cabang */}
            <path
              d="M90 120 Q70 112 60 100 M110 120 Q130 112 140 100"
              stroke="#6e4f32"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
            {/* Mahkota Daun Rindang Besar */}
            <circle cx="65" cy="95" r="28" fill="url(#leafGrad1)" />
            <circle cx="135" cy="95" r="28" fill="url(#leafGrad2)" />
            <circle cx="75" cy="65" r="30" fill="url(#leafGrad2)" />
            <circle cx="125" cy="65" r="30" fill="url(#leafGrad1)" />
            <circle cx="100" cy="55" r="36" fill="url(#leafGrad1)" />
            {/* Layer Highlight Daun */}
            <circle cx="95" cy="50" r="22" fill="#86efac" opacity="0.35" />
            <circle cx="120" cy="65" r="16" fill="#86efac" opacity="0.3" />
          </g>
        )}

        {/* ── STAGE 5: BLOOM (POHON MEKAR SEMPURNA) ─────────────────── */}
        {stage === "bloom" && (
          <g className="transition-all duration-500">
            {/* Pancaran Cahaya Matahari / Sunburst di Belakang */}
            <circle cx="100" cy="70" r="75" fill="url(#sunburst)" />

            {/* Tanah & Rumput Subur */}
            <ellipse cx="100" cy="170" rx="85" ry="15" fill="url(#groundGrad)" />
            {/* Bunga kecil di rumput */}
            <circle cx="60" cy="168" r="3" fill="#f472b6" />
            <circle cx="140" cy="168" r="3" fill="#fbbf24" />
            <circle cx="125" cy="172" r="2.5" fill="#f472b6" />

            {/* Akar Kuat & Lebar */}
            <path
              d="M88 162 Q70 170 60 176 M112 162 Q130 170 140 176 M98 165 L98 178"
              stroke="#533b25"
              strokeWidth="4.5"
              strokeLinecap="round"
              fill="none"
            />

            {/* Batang Megah */}
            <path
              d="M87 170 C92 135 88 112 80 88 L94 88 C98 102 102 102 106 88 L120 88 C112 112 108 135 113 170 Z"
              fill="url(#trunkGrad)"
            />

            {/* Ranting cabang */}
            <path
              d="M88 115 Q65 105 52 92 M112 115 Q135 105 148 92"
              stroke="#6e4f32"
              strokeWidth="4.5"
              strokeLinecap="round"
              fill="none"
            />

            {/* Mahkota Daun Lebat Megah */}
            <circle cx="55" cy="90" r="30" fill="url(#leafGrad1)" />
            <circle cx="145" cy="90" r="30" fill="url(#leafGrad2)" />
            <circle cx="70" cy="60" r="34" fill="url(#leafGrad2)" />
            <circle cx="130" cy="60" r="34" fill="url(#leafGrad1)" />
            <circle cx="100" cy="48" r="42" fill="url(#leafGrad1)" />

            {/* Bunga-bunga Sakura & Emas yang Mekar */}
            <circle cx="50" cy="85" r="5" fill="#f472b6" />
            <circle cx="75" cy="55" r="6" fill="#fbbf24" />
            <circle cx="125" cy="50" r="5.5" fill="#f472b6" />
            <circle cx="145" cy="80" r="6" fill="#fbbf24" />
            <circle cx="100" cy="40" r="7" fill="#f472b6" />
            <circle cx="95" cy="65" r="5" fill="#fbbf24" />
            <circle cx="115" cy="75" r="5.5" fill="#f472b6" />

            {/* Partikel Magis Cahaya */}
            <circle cx="45" cy="60" r="2" fill="#fef08a" />
            <circle cx="155" cy="55" r="2" fill="#fef08a" />
            <circle cx="100" cy="20" r="2.5" fill="#fef08a" />
          </g>
        )}
      </svg>

      {/* ── Label Tahap di Bagian Bawah ──────────────────────────── */}
      {!compact && (
        <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 border border-[#4e9b7c]/30 text-xs font-mono font-bold text-[#34735a] shadow-sm">
          <Leaf size={12} className="text-[#4e9b7c]" />
          <span>
            {stage === "seed" && "TAHAP 01: BENIH"}
            {stage === "sprout" && "TAHAP 02: TUNAS MUDA"}
            {stage === "growing" && "TAHAP 03: BERTUMBUH"}
            {stage === "mature" && "TAHAP 04: POHON RINDANG"}
            {stage === "bloom" && "TAHAP 05: MEKAR HARMONI"}
          </span>
        </div>
      )}
    </div>
  );
}
