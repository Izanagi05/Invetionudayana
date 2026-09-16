"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────
interface ParallaxLayer {
  src: string;
  speed: number; // 0 = fixed, 1 = scrolls at full speed
  zIndex: number;
  style?: React.CSSProperties;
  className?: string;
}

interface ScaleItem {
  id: string;
  label: string;
  weight: number;
}

// ─── Constants ───────────────────────────────────────────────────────────────
const ASSET_BASE = "/parallax2";

// Parallax layers ordered back → front
// speed < 0.5 = slow (far back), speed > 0.5 = fast (near)
const LAYERS: ParallaxLayer[] = [
  // ── Sky / Background ────────────────────────────────────────────────────
  {
    src: `${ASSET_BASE}/bukit-1.png`,
    speed: 0.05,
    zIndex: 12,
    style: { bottom: 0, left: 0, width: "100%", objectFit: "cover" as const },
  },
  // ── Mountains ───────────────────────────────────────────────────────────
  {
    src: `${ASSET_BASE}/gunung-1.png`,
    speed: 0.1,
    zIndex: 2,
    style: { bottom: 0, left: "5%", width: "50%" },
  },
  {
    src: `${ASSET_BASE}/gunung-2.png`,
    speed: 0.12,
    zIndex: 3,
    style: { bottom: 0, right: "5%", width: "45%" },
  },
  // ── Clouds layer 1 (slow, far) ───────────────────────────────────────────
  {
    src: `${ASSET_BASE}/awan-1.png`,
    speed: 0.07,
    zIndex: 4,
    style: { top: "8%", left: "2%", width: "18%" },
    className: "float-cloud",
  },
  {
    src: `${ASSET_BASE}/awan-2.png`,
    speed: 0.09,
    zIndex: 4,
    style: { top: "5%", left: "22%", width: "14%" },
    className: "float-cloud delay-1",
  },
  {
    src: `${ASSET_BASE}/awan-3.png`,
    speed: 0.06,
    zIndex: 4,
    style: { top: "10%", right: "18%", width: "16%" },
    className: "float-cloud delay-2",
  },
  {
    src: `${ASSET_BASE}/awan-4.png`,
    speed: 0.08,
    zIndex: 4,
    style: { top: "3%", right: "5%", width: "20%" },
    className: "float-cloud delay-3",
  },
  {
    src: `${ASSET_BASE}/awan-5.png`,
    speed: 0.07,
    zIndex: 4,
    style: { top: "14%", left: "40%", width: "15%" },
    className: "float-cloud delay-4",
  },
  // ── Clouds layer 2 (slightly faster) ────────────────────────────────────
  {
    src: `${ASSET_BASE}/awanv2-1.png`,
    speed: 0.15,
    zIndex: 5,
    style: { top: "18%", left: "8%", width: "12%" },
    className: "float-cloud delay-2",
  },
  {
    src: `${ASSET_BASE}/awanv2-2.png`,
    speed: 0.17,
    zIndex: 5,
    style: { top: "22%", left: "35%", width: "10%" },
    className: "float-cloud delay-1",
  },
  {
    src: `${ASSET_BASE}/awanv2-3.png`,
    speed: 0.14,
    zIndex: 5,
    style: { top: "16%", right: "28%", width: "11%" },
    className: "float-cloud delay-3",
  },
  {
    src: `${ASSET_BASE}/awanv2-4.png`,
    speed: 0.16,
    zIndex: 5,
    style: { top: "12%", right: "8%", width: "13%" },
    className: "float-cloud delay-4",
  },
  // ── Floating Islands ────────────────────────────────────────────────────
  {
    src: `${ASSET_BASE}/floatingisland-1.png`,
    speed: 0.18,
    zIndex: 6,
    style: { top: "15%", left: "3%", width: "20%" },
    className: "float-island",
  },
  {
    src: `${ASSET_BASE}/floatingisland-2.png`,
    speed: 0.2,
    zIndex: 6,
    style: { top: "10%", right: "4%", width: "18%" },
    className: "float-island delay-2",
  },
  // ── Waterfalls ──────────────────────────────────────────────────────────
  {
    src: `${ASSET_BASE}/airterjun-1.png`,
    speed: 0.25,
    zIndex: 7,
    style: { bottom: "30%", left: "12%", width: "8%" },
  },
  {
    src: `${ASSET_BASE}/airterjun-2.png`,
    speed: 0.27,
    zIndex: 7,
    style: { bottom: "28%", right: "15%", width: "7%" },
  },
  // ── Rocks ───────────────────────────────────────────────────────────────
  {
    src: `${ASSET_BASE}/batu-1.png`,
    speed: 0.3,
    zIndex: 8,
    style: { bottom: "20%", left: "8%", width: "6%" },
  },
  {
    src: `${ASSET_BASE}/batu-2.png`,
    speed: 0.32,
    zIndex: 8,
    style: { bottom: "22%", left: "28%", width: "5%" },
  },
  {
    src: `${ASSET_BASE}/batu-3.png`,
    speed: 0.31,
    zIndex: 8,
    style: { bottom: "18%", right: "25%", width: "5%" },
  },
  {
    src: `${ASSET_BASE}/batu-4.png`,
    speed: 0.29,
    zIndex: 8,
    style: { bottom: "21%", right: "10%", width: "6%" },
  },
  // ── Bushes ──────────────────────────────────────────────────────────────
  {
    src: `${ASSET_BASE}/semak-1.png`,
    speed: 0.35,
    zIndex: 9,
    style: { bottom: "14%", left: "5%", width: "9%" },
  },
  {
    src: `${ASSET_BASE}/semak-2.png`,
    speed: 0.37,
    zIndex: 9,
    style: { bottom: "12%", left: "22%", width: "8%" },
  },
  {
    src: `${ASSET_BASE}/semak-3.png`,
    speed: 0.36,
    zIndex: 9,
    style: { bottom: "13%", right: "20%", width: "8%" },
  },
  {
    src: `${ASSET_BASE}/semak-4.png`,
    speed: 0.38,
    zIndex: 9,
    style: { bottom: "11%", right: "6%", width: "9%" },
  },
  // ── Trees ───────────────────────────────────────────────────────────────
  {
    src: `${ASSET_BASE}/pohon-1.png`,
    speed: 0.4,
    zIndex: 10,
    style: { bottom: "8%", left: "3%", width: "10%" },
  },
  {
    src: `${ASSET_BASE}/pohon-2.png`,
    speed: 0.42,
    zIndex: 10,
    style: { bottom: "6%", left: "18%", width: "9%" },
  },
  {
    src: `${ASSET_BASE}/pohon-3.png`,
    speed: 0.41,
    zIndex: 10,
    style: { bottom: "7%", right: "16%", width: "9%" },
  },
  // ── Lake + Trees ─────────────────────────────────────────────────────────
  {
    src: `${ASSET_BASE}/danaudanpohon.png`,
    speed: 0.45,
    zIndex: 11,
    style: { bottom: "20%", left: "50%", transform: "translateX(-50%)", width: "70%" },
  },
  // ── Foreground leaves (fastest, near camera) ─────────────────────────────
  {
    src: `${ASSET_BASE}/forgrounddaun-1.png`,
    speed: 0.7,
    zIndex: 20,
    style: { bottom: 0, left: 0, width: "20%", pointerEvents: "none" },
  },
  {
    src: `${ASSET_BASE}/forgrounddaun-2.png`,
    speed: 0.72,
    zIndex: 20,
    style: { bottom: 0, left: "14%", width: "18%", pointerEvents: "none" },
  },
  {
    src: `${ASSET_BASE}/forgrounddaun-3.png`,
    speed: 0.68,
    zIndex: 20,
    style: { bottom: 0, right: "14%", width: "18%", pointerEvents: "none" },
  },
  {
    src: `${ASSET_BASE}/forgrounddaun-4.png`,
    speed: 0.71,
    zIndex: 20,
    style: { bottom: 0, right: 0, width: "22%", pointerEvents: "none" },
  },
  {
    src: `${ASSET_BASE}/forgrounddaun-5.png`,
    speed: 0.65,
    zIndex: 20,
    style: { bottom: 0, left: "0", transform: "translateX(-50%)", width: "30%", pointerEvents: "none" },
  },
  // ── Full foreground leaves overlay ───────────────────────────────────────
  {
    src: `${ASSET_BASE}/forgrounddaunseluruh-1.png`,
    speed: 0.8,
    zIndex: 21,
    style: { bottom: 0, left: 0, width: "100%", pointerEvents: "none" },
  },
];

// Scale/Balance config
const SCALE_ASSET_BASE = `${ASSET_BASE}/neraca`;
const SIN_OPTIONS: ScaleItem[] = [
  { id: "zina", label: "Zina", weight: 10 },
  { id: "riba", label: "Riba", weight: 8 },
  { id: "ghibah", label: "Ghibah", weight: 5 },
  { id: "hasad", label: "Hasad", weight: 6 },
  { id: "dusta", label: "Berdusta", weight: 4 },
  { id: "mabuk", label: "Mabuk", weight: 7 },
  { id: "sombong", label: "Sombong", weight: 5 },
];
const REDEMPTION_OPTIONS: ScaleItem[] = [
  { id: "sholat", label: "Sholat Fardhu", weight: 10 },
  { id: "sedekah", label: "Sedekah", weight: 7 },
  { id: "puasa", label: "Puasa Sunnah", weight: 6 },
  { id: "quran", label: "Baca Al-Qur'an", weight: 8 },
  { id: "dzikir", label: "Dzikir", weight: 5 },
  { id: "haji", label: "Haji/Umrah", weight: 12 },
  { id: "istighfar", label: "Istighfar", weight: 4 },
];

// ─── Helper: clamp ────────────────────────────────────────────────────────────
const clamp = (val: number, min: number, max: number) =>
  Math.min(Math.max(val, min), max);

// ─── Component ────────────────────────────────────────────────────────────────
export default function ParallaxHero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [scrollY, setScrollY] = useState(0);

  // Scale state
  const [sins, setSins] = useState<string[]>([]);
  const [redemptions, setRedemptions] = useState<string[]>([]);
  const [showScale, setShowScale] = useState(false);

  // Scroll handler
  const handleScroll = useCallback(() => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const progress = -rect.top; // positive when scrolled past
    setScrollY(Math.max(0, progress));
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // Scale tilt calculation
  const sinWeight = sins.reduce((acc, id) => {
    const item = SIN_OPTIONS.find((s) => s.id === id);
    return acc + (item?.weight ?? 0);
  }, 0);
  const redemptionWeight = redemptions.reduce((acc, id) => {
    const item = REDEMPTION_OPTIONS.find((r) => r.id === id);
    return acc + (item?.weight ?? 0);
  }, 0);

  const diff = sinWeight - redemptionWeight; // positive = sin heavier (left tips)
  const tiltDeg = clamp(diff * 2.5, -30, 30); // max 30° tilt
  const leftArmY = tiltDeg > 0 ? tiltDeg * 2 : 0; // left plate drops when sins heavy
  const rightArmY = tiltDeg < 0 ? Math.abs(tiltDeg) * 2 : 0;

  const toggle = (
    list: string[],
    setList: (v: string[]) => void,
    id: string
  ) => {
    setList(
      list.includes(id) ? list.filter((x) => x !== id) : [...list, id]
    );
  };

  const verdict =
    diff > 5
      ? "⚠️ Dosa lebih berat — perbanyak amal!"
      : diff < -5
      ? "✨ Amal lebih berat — teruslah berbuat baik!"
      : "⚖️ Timbangan seimbang — jaga istiqomahmu!";

  return (
    <>
      {/* ── Global Styles ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700&family=Nunito:wght@400;600;700&display=swap');

        :root {
          --sky-top: #1a3a5c;
          --sky-bot: #4a9eda;
          --gold: #f5c842;
          --gold-dark: #c8960a;
          --leaf: #2d7a3a;
          --text-light: #f0ead6;
          --panel-bg: rgba(10, 30, 20, 0.82);
          --panel-border: rgba(245, 200, 66, 0.4);
        }

        .parallax-hero {
          position: relative;
          width: 100%;
          height: 100vh;
          min-height: 600px;
          overflow: hidden;
          background: linear-gradient(180deg, var(--sky-top) 0%, var(--sky-bot) 55%, #6dc76d 100%);
          font-family: 'Nunito', sans-serif;
        }

        .parallax-layer {
          position: absolute;
          will-change: transform;
          transition: transform 0.05s linear;
        }

        .parallax-layer img {
          display: block;
          max-width: 100%;
          height: auto;
          user-select: none;
          -webkit-user-drag: none;
        }

        /* Floating cloud animation */
        @keyframes floatCloud {
          0%, 100% { transform: translateX(0px) translateY(0px); }
          33%       { transform: translateX(8px) translateY(-4px); }
          66%       { transform: translateX(-6px) translateY(3px); }
        }
        @keyframes floatIsland {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-10px); }
        }
        .float-cloud { animation: floatCloud 8s ease-in-out infinite; }
        .float-cloud.delay-1 { animation-delay: -2s; }
        .float-cloud.delay-2 { animation-delay: -4s; }
        .float-cloud.delay-3 { animation-delay: -6s; }
        .float-cloud.delay-4 { animation-delay: -1s; }
        .float-island { animation: floatIsland 6s ease-in-out infinite; }
        .float-island.delay-2 { animation-delay: -3s; }

        /* ── Hero content center ── */
        .hero-content {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: 15;
          text-align: center;
          pointer-events: none;
          width: 90%;
          max-width: 700px;
        }

        .hero-title {
          font-family: 'Cinzel Decorative', serif;
          font-size: clamp(2rem, 5vw, 4rem);
          color: var(--gold);
          text-shadow: 0 0 30px rgba(245,200,66,0.6), 2px 4px 8px rgba(0,0,0,0.8);
          margin: 0 0 0.4em;
          line-height: 1.2;
          letter-spacing: 0.03em;
        }
        .hero-subtitle {
          font-size: clamp(1rem, 2vw, 1.3rem);
          color: var(--text-light);
          text-shadow: 1px 2px 6px rgba(0,0,0,0.9);
          margin: 0 0 1.5em;
          font-weight: 600;
        }
        .hero-cta {
          pointer-events: all;
          background: linear-gradient(135deg, var(--gold), var(--gold-dark));
          color: #1a1a0a;
          border: none;
          padding: 0.75em 2.2em;
          border-radius: 50px;
          font-family: 'Nunito', sans-serif;
          font-size: 1rem;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 4px 20px rgba(245,200,66,0.4);
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .hero-cta:hover {
          transform: translateY(-2px) scale(1.04);
          box-shadow: 0 8px 30px rgba(245,200,66,0.55);
        }

        /* ── Scale/Timbangan modal ── */
        .scale-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.7);
          backdrop-filter: blur(6px);
          z-index: 100;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
        }
        .scale-panel {
          background: var(--panel-bg);
          border: 1px solid var(--panel-border);
          border-radius: 20px;
          padding: 2rem;
          width: 100%;
          max-width: 680px;
          max-height: 90vh;
          overflow-y: auto;
          color: var(--text-light);
          position: relative;
        }
        .scale-panel h2 {
          font-family: 'Cinzel Decorative', serif;
          color: var(--gold);
          text-align: center;
          font-size: 1.5rem;
          margin: 0 0 0.25em;
        }
        .scale-panel .subtitle {
          text-align: center;
          font-size: 0.85rem;
          opacity: 0.7;
          margin-bottom: 1.5rem;
        }
        .close-btn {
          position: absolute;
          top: 1rem; right: 1.2rem;
          background: none;
          border: none;
          color: var(--text-light);
          font-size: 1.5rem;
          cursor: pointer;
          opacity: 0.7;
          transition: opacity 0.2s;
        }
        .close-btn:hover { opacity: 1; }

        /* Balance visual */
        .balance-visual {
          display: flex;
          align-items: flex-start;
          justify-content: center;
          gap: 1rem;
          margin: 1rem 0 1.5rem;
          min-height: 110px;
        }
        .balance-pole {
          display: flex;
          flex-direction: column;
          align-items: center;
          flex: 0 0 auto;
          gap: 0;
          margin-top: 10px;
        }
        .balance-top {
          width: 6px;
          height: 70px;
          background: linear-gradient(180deg, var(--gold), var(--gold-dark));
          border-radius: 3px;
          margin-bottom: -2px;
        }
        .balance-bar {
          display: flex;
          align-items: center;
          transition: transform 0.5s cubic-bezier(.34,1.56,.64,1);
          transform-origin: center;
        }
        .balance-bar-line {
          width: 200px;
          height: 5px;
          background: linear-gradient(90deg, var(--gold-dark), var(--gold), var(--gold-dark));
          border-radius: 3px;
          position: relative;
        }
        .balance-bar-center {
          width: 14px;
          height: 14px;
          background: var(--gold);
          border-radius: 50%;
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          box-shadow: 0 0 8px var(--gold);
        }
        .balance-arm {
          position: absolute;
          width: 2px;
          background: var(--gold);
          transition: height 0.4s ease;
        }
        .balance-plate-side {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100px;
          transition: transform 0.5s cubic-bezier(.34,1.56,.64,1);
        }
        .balance-string {
          width: 2px;
          background: var(--gold);
          opacity: 0.7;
          transition: height 0.3s ease;
        }
        .balance-plate {
          width: 90px;
          height: 14px;
          background: linear-gradient(180deg, var(--gold), var(--gold-dark));
          border-radius: 50px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.65rem;
          font-weight: 700;
          color: #1a1a0a;
        }
        .balance-weight-text {
          margin-top: 4px;
          font-size: 0.75rem;
          color: var(--gold);
          font-weight: 700;
        }
        .balance-label {
          font-size: 0.7rem;
          opacity: 0.6;
          margin-bottom: 3px;
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }

        /* Two column item grid */
        .scale-columns {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
          margin-bottom: 1.5rem;
        }
        .scale-col h3 {
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          margin: 0 0 0.75rem;
          padding-bottom: 0.4rem;
          border-bottom: 1px solid var(--panel-border);
        }
        .scale-col.sins h3 { color: #ff7a5a; }
        .scale-col.redemptions h3 { color: #7be89a; }

        .chip-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
        }
        .chip {
          padding: 0.35em 0.85em;
          border-radius: 50px;
          font-size: 0.78rem;
          cursor: pointer;
          border: 1px solid;
          transition: all 0.18s;
          font-family: 'Nunito', sans-serif;
          font-weight: 600;
          background: transparent;
          color: var(--text-light);
        }
        .chip.sin-chip {
          border-color: rgba(255,120,90,0.4);
          color: rgba(255,180,160,0.9);
        }
        .chip.sin-chip:hover, .chip.sin-chip.active {
          background: rgba(255,100,70,0.25);
          border-color: #ff7a5a;
          color: #ffb0a0;
          transform: scale(1.05);
        }
        .chip.red-chip {
          border-color: rgba(100,220,130,0.35);
          color: rgba(150,230,170,0.9);
        }
        .chip.red-chip:hover, .chip.red-chip.active {
          background: rgba(60,180,90,0.2);
          border-color: #7be89a;
          color: #a0f0b8;
          transform: scale(1.05);
        }

        /* Verdict */
        .verdict {
          text-align: center;
          padding: 0.9rem 1.2rem;
          border-radius: 12px;
          background: rgba(245,200,66,0.08);
          border: 1px solid var(--panel-border);
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--gold);
          margin-bottom: 0.5rem;
        }
        .reset-btn {
          display: block;
          margin: 0.75rem auto 0;
          background: transparent;
          border: 1px solid rgba(255,255,255,0.2);
          color: rgba(255,255,255,0.5);
          padding: 0.4em 1.5em;
          border-radius: 50px;
          cursor: pointer;
          font-family: 'Nunito', sans-serif;
          font-size: 0.8rem;
          transition: all 0.2s;
        }
        .reset-btn:hover {
          border-color: rgba(255,255,255,0.5);
          color: rgba(255,255,255,0.8);
        }

        /* Scroll indicator */
        @keyframes bounceDown {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50%       { transform: translateX(-50%) translateY(8px); }
        }
        .scroll-hint {
          position: absolute;
          bottom: 2rem;
          left: 50%;
          transform: translateX(-50%);
          z-index: 16;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          animation: bounceDown 2s ease-in-out infinite;
          opacity: 0.7;
          pointer-events: none;
        }
        .scroll-hint span {
          font-size: 0.7rem;
          color: var(--text-light);
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }
        .scroll-hint svg { color: var(--gold); }

        @media (max-width: 600px) {
          .scale-columns { grid-template-columns: 1fr; }
          .balance-bar-line { width: 140px; }
          .balance-plate-side { width: 70px; }
          .balance-plate { width: 62px; }
        }
      `}</style>

      {/* ── Hero Section ── */}
      <div ref={sectionRef} className="parallax-hero">

        {/* Parallax layers */}
        {LAYERS.map((layer, i) => {
          const offsetY = scrollY * layer.speed;
          return (
            <div
              key={i}
              className={`parallax-layer${layer.className ? " " + layer.className : ""}`}
              style={{
                ...layer.style,
                zIndex: layer.zIndex,
                transform: `translateY(${offsetY}px)` +
                  (layer.style?.transform ? ` ${layer.style.transform}` : ""),
              }}
            >
              <img
                src={layer.src}
                alt=""
                aria-hidden="true"
                draggable={false}
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            </div>
          );
        })}

        {/* ── Hero Text + CTA ── */}
        <div className="hero-content">
          <h1 className="hero-title">Timbangan Amal</h1>
          <p className="hero-subtitle">
            Setiap perbuatan memiliki beratnya — sudah seimbangkah amalmu?
          </p>
          <button className="hero-cta" onClick={() => setShowScale(true)}>
            ⚖️ Masukkan Amal & Dosa
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="scroll-hint">
          <span>Scroll</span>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 8l5 5 5-5" />
          </svg>
        </div>
      </div>

      {/* ── Scale Modal ── */}
      {showScale && (
        <div className="scale-overlay" onClick={(e) => e.target === e.currentTarget && setShowScale(false)}>
          <div className="scale-panel">
            <h2>⚖️ Mizan — Timbangan Amal</h2>
            <p className="subtitle">Pilih perbuatan di kedua sisi untuk melihat neraca hidupmu</p>
            <button className="close-btn" onClick={() => setShowScale(false)}>✕</button>

            {/* Visual balance */}
            <div className="balance-visual">
              {/* Left plate: sins */}
              <div className="balance-plate-side" style={{ transform: `translateY(${tiltDeg > 0 ? tiltDeg * 2 : 0}px)` }}>
                <p className="balance-label" style={{ color: "#ff7a5a" }}>Dosa</p>
                <div className="balance-string" style={{ height: `${40 + (tiltDeg > 0 ? tiltDeg : 0)}px` }} />
                <div className="balance-plate">{sinWeight > 0 ? `${sinWeight} berat` : "—"}</div>
                <span className="balance-weight-text">{sinWeight}</span>
              </div>

              {/* Center pole + bar */}
              <div className="balance-pole">
                <div className="balance-top" />
                <div
                  className="balance-bar"
                  style={{ transform: `rotate(${tiltDeg}deg)` }}
                >
                  <div className="balance-bar-line">
                    <div className="balance-bar-center" />
                  </div>
                </div>
              </div>

              {/* Right plate: redemptions */}
              <div className="balance-plate-side" style={{ transform: `translateY(${tiltDeg < 0 ? Math.abs(tiltDeg) * 2 : 0}px)` }}>
                <p className="balance-label" style={{ color: "#7be89a" }}>Amal</p>
                <div className="balance-string" style={{ height: `${40 + (tiltDeg < 0 ? Math.abs(tiltDeg) : 0)}px` }} />
                <div className="balance-plate">{redemptionWeight > 0 ? `${redemptionWeight} berat` : "—"}</div>
                <span className="balance-weight-text">{redemptionWeight}</span>
              </div>
            </div>

            {/* Chips */}
            <div className="scale-columns">
              <div className="scale-col sins">
                <h3>☠️ Dosa</h3>
                <div className="chip-grid">
                  {SIN_OPTIONS.map((item) => (
                    <button
                      key={item.id}
                      className={`chip sin-chip${sins.includes(item.id) ? " active" : ""}`}
                      onClick={() => toggle(sins, setSins, item.id)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="scale-col redemptions">
                <h3>🌿 Amal Kebaikan</h3>
                <div className="chip-grid">
                  {REDEMPTION_OPTIONS.map((item) => (
                    <button
                      key={item.id}
                      className={`chip red-chip${redemptions.includes(item.id) ? " active" : ""}`}
                      onClick={() => toggle(redemptions, setRedemptions, item.id)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Verdict */}
            {(sins.length > 0 || redemptions.length > 0) && (
              <div className="verdict">{verdict}</div>
            )}

            <button
              className="reset-btn"
              onClick={() => { setSins([]); setRedemptions([]); }}
            >
              Reset timbangan
            </button>
          </div>
        </div>
      )}
    </>
  );
}