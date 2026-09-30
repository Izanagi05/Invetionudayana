"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";

// ============================================================================
// TYPES
// ============================================================================

export type DockPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "middle-left"
  | "middle-center"
  | "middle-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

export interface SectionConfig {
  sectionId: string;
  dock: DockPosition;
  /** Teks yang ditampilkan saat section ini aktif. Bisa array (dipilih random) atau string tunggal. */
  messages?: string | string[];
}

export interface PlantMascotProps {
  sections: SectionConfig[];
  size?: number;
  margin?: number;
  transitionMs?: number;
  zIndex?: number;
}

// ============================================================================
// INTERNAL TYPES
// ============================================================================

interface Point {
  x: number;
  y: number;
}

interface Expression {
  open: number;
  o: number;
}

interface MascotMotion {
  bodyBob: number;
  bodyScaleX: number;
  bodyScaleY: number;
  bodyTilt: number;
  stemBend: number;
  leftLeafRotation: number;
  rightLeafRotation: number;
  leftLeafLift: number;
  rightLeafLift: number;
  leftLeafScale: number;
  rightLeafScale: number;
  shadowScale: number;
}

type ExpressionName = "smile" | "open" | "o";

// ============================================================================
// SECTION CARD TYPES
// ============================================================================

interface CardState {
  text: string;
  key: number;
  visible: boolean;
  dock: DockPosition;
  mascotX: number;
  mascotY: number;
  mascotSize: number;
}

interface PendingCard {
  text: string;
  dock: DockPosition;
  mascotX: number;
  mascotY: number;
  sectionId: string;
}

// ============================================================================
// DEFAULT MESSAGES per section
// ============================================================================

const DEFAULT_MESSAGES: string[][] = [
  [
    "Hei! Seneng banget kamu mampir ke sini 🌱",
    "Wah, section pertama! Selamat datang ya~",
    "Hai hai! Aku Sprout, temenin kamu scroll terus!",
  ],
  [
    "Ooh, lagi baca bagian ini nih. Seru kan?",
    "Hmm… isinya menarik ya. Aku juga baru tau!",
    "Yuk lanjut, masih banyak yang bisa dieksplorasi~",
  ],
  [
    "Udah sampe sini? Kamu rajin banget!",
    "Section ini favoritku. Ssst, jangan bilang yang lain!",
    "Wah, terus-terusan scroll nih. Hebat!",
  ],
  [
    "Makin ke bawah, makin seru lho~",
    "Aku ikut seneng kamu sampai section ini!",
    "Sedikit lagi, jangan menyerah ya!",
  ],
  [
    "Hampir selesai! Kamu keren banget tahan sampai sini.",
    "Ciyee yang rajin banget scrollnya 🎉",
    "Terima kasih udah mau baca semuanya~",
  ],
];

function pickMessage(
  section: SectionConfig,
  sectionIndex: number,
): string {
  const pool = section.messages;

  if (pool) {
    if (typeof pool === "string") {
      return pool;
    }

    if (Array.isArray(pool) && pool.length > 0) {
      return pool[Math.floor(Math.random() * pool.length)];
    }
  }

  const fallbackPool =
    DEFAULT_MESSAGES[sectionIndex % DEFAULT_MESSAGES.length];

  return fallbackPool[
    Math.floor(Math.random() * fallbackPool.length)
  ];
}

// ============================================================================
// HELPERS
// ============================================================================

function clamp(
  value: number,
  min: number,
  max: number,
) {
  return Math.max(min, Math.min(max, value));
}

function lerp(
  current: number,
  target: number,
  amount: number,
) {
  return current + (target - current) * amount;
}

function smoothFactor(
  deltaMs: number,
  durationMs: number,
) {
  return (
    1 -
    Math.exp(
      -deltaMs / Math.max(1, durationMs),
    )
  );
}

function smoothNoise(
  time: number,
  a: number,
  b: number,
  c: number,
  phase = 0,
) {
  return (
    Math.sin(time * a + phase) * 0.55 +
    Math.sin(
      time * b + phase * 1.7 + 1.4,
    ) *
      0.30 +
    Math.sin(
      time * c + phase * 2.3 + 3.1,
    ) *
      0.15
  );
}

// ============================================================================
// POSITION
// ============================================================================

function getDockPosition(
  dock: DockPosition,
  size: number,
  margin: number,
): Point {
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  const safeMargin = Math.max(
    14,
    Math.min(
      margin,
      Math.min(vw, vh) * 0.12,
    ),
  );

  const maxX = Math.max(0, vw - size);
  const maxY = Math.max(0, vh - size);

  const [vertical, horizontal] =
    dock.split("-") as [
      "top" | "middle" | "bottom",
      "left" | "center" | "right",
    ];

  let x = 0;
  let y = 0;

  switch (horizontal) {
    case "left":
      x = safeMargin;
      break;

    case "center":
      x = (vw - size) / 2;
      break;

    case "right":
      x = vw - size - safeMargin;
      break;
  }

  switch (vertical) {
    case "top":
      y = safeMargin;
      break;

    case "middle":
      y = (vh - size) / 2;
      break;

    case "bottom":
      y = vh - size - safeMargin;
      break;
  }

  return {
    x: clamp(x, 0, maxX),
    y: clamp(y, 0, maxY),
  };
}

// ============================================================================
// CARD POSITION
// ============================================================================

function getCardPosition(
  dock: DockPosition,
  mascotX: number,
  mascotY: number,
  mascotSize: number,
  cardW: number,
  cardH: number,
): {
  left: number;
  top: number;
  transformOrigin: string;
} {
  const vw = window.innerWidth;

  const [vertical, horizontal] =
    dock.split("-") as [
      "top" | "middle" | "bottom",
      "left" | "center" | "right",
    ];

  let left: number;
  let toRight = true;

  if (horizontal === "right") {
    left = mascotX - cardW - 12;
    toRight = false;
  } else if (horizontal === "center") {
    left = mascotX + mascotSize + 12;
  } else {
    left = mascotX + mascotSize + 12;
  }

  left = clamp(
    left,
    8,
    vw - cardW - 8,
  );

  let top: number;

  if (vertical === "top") {
    top = mascotY;
  } else if (vertical === "bottom") {
    top =
      mascotY +
      mascotSize -
      cardH;
  } else {
    top =
      mascotY +
      mascotSize / 2 -
      cardH / 2;
  }

  top = clamp(
    top,
    8,
    window.innerHeight - cardH - 8,
  );

  const transformOrigin = toRight
    ? "left center"
    : "right center";

  return {
    left,
    top,
    transformOrigin,
  };
}

// ============================================================================
// SPARKLE SVG
// ============================================================================

function SparkleIcon({
  size = 14,
  style,
}: {
  size?: number;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      style={style}
      aria-hidden="true"
    >
      <path
        d="M8 0 L9.2 6.8 L16 8 L9.2 9.2 L8 16 L6.8 9.2 L0 8 L6.8 6.8 Z"
        fill="#F5C842"
      />
    </svg>
  );
}

// ============================================================================
// FLOATING SECTION CARD
// ============================================================================

function SectionCard({
  card,
  zIndex,
}: {
  card: CardState;
  zIndex: number;
}) {
  const CARD_W = 220;
  const CARD_H = 110;

  const {
    left,
    top,
    transformOrigin,
  } = getCardPosition(
    card.dock,
    card.mascotX,
    card.mascotY,
    card.mascotSize,
    CARD_W,
    CARD_H,
  );

  return (
    <>
      <style>{`
        @keyframes sc-in {
          0%   {
            opacity:0;
            transform:scale(.72) translateY(10px);
          }

          55%  {
            opacity:1;
            transform:scale(1.04) translateY(-3px);
          }

          100% {
            opacity:1;
            transform:scale(1) translateY(0);
          }
        }

        @keyframes sc-out {
          0%   {
            opacity:1;
            transform:scale(1);
          }

          100% {
            opacity:0;
            transform:scale(.82) translateY(8px);
          }
        }

        @keyframes sc-float {
          0%,100% {
            transform:rotate(-3.2deg) translateY(0px);
          }

          50% {
            transform:rotate(-1.8deg) translateY(-5px);
          }
        }

        @keyframes sc-caret {
          0%,49% {
            opacity:1;
          }

          50%,100% {
            opacity:0;
          }
        }

        @keyframes sc-sparkle {
          0%,100% {
            transform:scale(1) rotate(0deg);
            opacity:1;
          }

          45% {
            transform:scale(1.35) rotate(22deg);
            opacity:.8;
          }

          70% {
            transform:scale(.8) rotate(-12deg);
            opacity:1;
          }
        }

        @keyframes sc-dot-float {
          0%,100% {
            transform:translateY(0) scale(1);
          }

          50% {
            transform:translateY(-3px) scale(1.08);
          }
        }
      `}</style>

      <div
        key={card.key}
        style={{
          position: "fixed",
          left,
          top,
          width: CARD_W,
          zIndex: zIndex + 1,
          pointerEvents: "none",
          transformOrigin,
          animation: card.visible
            ? `sc-in .55s cubic-bezier(.16,1,.3,1) both`
            : `sc-out .35s ease both`,
        }}
      >
        <div
          style={{
            animation: card.visible
              ? `sc-float 4.6s ease-in-out infinite`
              : "none",
            transformOrigin:
              "center center",
          }}
        >
          {/* Card back */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              transform:
                "translate(6px,6px)",
              background: "#4e9b7c",
              border: "2px solid #174f42",
              borderRadius: 7,
              zIndex: 0,
            }}
          />

          {/* Card front */}
          <div
            style={{
              position: "relative",
              minHeight: CARD_H,
              padding:
                "13px 14px 11px",
              background:
                "linear-gradient(135deg,#fffef0 0%,#f4f3d7 100%)",
              border: "2px solid #174f42",
              borderRadius: 7,
              boxSizing: "border-box",
              overflow: "hidden",
              boxShadow:
                "0 4px 0 rgba(23,79,66,.09)",
              zIndex: 1,
            }}
          >
            {/* Corner glow */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                width: 30,
                height: 30,
                borderRadius: "50%",
                background:
                  "rgba(91,180,139,.12)",
                right: -12,
                top: -12,
                pointerEvents: "none",
              }}
            />

            {/* Category pill */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                padding: "3px 8px",
                borderRadius: 999,
                background: "#b9dfa9",
                color: "#174f42",
                fontSize: 8,
                fontWeight: 900,
                letterSpacing: 1,
                textTransform:
                  "uppercase",
                marginBottom: 7,
                fontFamily:
                  "system-ui, sans-serif",
              }}
            >
              🌱 Sprout says
            </div>

            {/* Text */}
            <div
              style={{
                position: "relative",
                zIndex: 2,
                color: "#145648",
                fontSize: 13,
                lineHeight: 1.45,
                fontWeight: 700,
                letterSpacing: -0.1,
                overflowWrap:
                  "break-word",
                fontFamily:
                  "system-ui, -apple-system, sans-serif",
              }}
            >
              {card.text}

              <span
                style={{
                  display: "inline-block",
                  width: 4,
                  height: 12,
                  marginLeft: 3,
                  verticalAlign: -1,
                  borderRadius: 999,
                  background:
                    "#174f42",
                  animation:
                    "sc-caret .9s steps(1) infinite",
                }}
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Sparkles */}
          <SparkleIcon
            size={15}
            style={{
              position: "absolute",
              top: -12,
              right: -14,
              animation:
                "sc-sparkle 2.8s ease-in-out infinite",
              zIndex: 20,
            }}
          />

          <SparkleIcon
            size={10}
            style={{
              position: "absolute",
              bottom: 10,
              left: -13,
              opacity: 0.7,
              animation:
                "sc-sparkle 3.4s ease-in-out infinite .7s",
              zIndex: 20,
            }}
          />

          {/* Speech dots */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: card.dock.includes("right")
                ? "auto"
                : -18,
              right: card.dock.includes("right")
                ? -18
                : "auto",
              bottom: 18,
              width: 22,
              height: 32,
              pointerEvents: "none",
              zIndex: 15,
            }}
          >
            <span
              style={{
                position: "absolute",
                display: "block",
                width: 11,
                height: 11,
                borderRadius: "50%",
                background:
                  "#f4f3d7",
                border:
                  "2px solid #174f42",
                boxShadow:
                  "1px 2px 0 rgba(23,79,66,.12)",
                top: 0,
                left: card.dock.includes(
                  "right",
                )
                  ? "auto"
                  : 4,
                right: card.dock.includes(
                  "right",
                )
                  ? 4
                  : "auto",
                animation:
                  "sc-dot-float 2.7s ease-in-out infinite",
              }}
            />

            <span
              style={{
                position: "absolute",
                display: "block",
                width: 7,
                height: 7,
                borderRadius: "50%",
                background:
                  "#f4f3d7",
                border:
                  "2px solid #174f42",
                boxShadow:
                  "1px 2px 0 rgba(23,79,66,.12)",
                bottom: 0,
                left: card.dock.includes(
                  "right",
                )
                  ? "auto"
                  : 0,
                right: card.dock.includes(
                  "right",
                )
                  ? 0
                  : "auto",
                animation:
                  "sc-dot-float 2.7s ease-in-out infinite .18s",
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
}

// ============================================================================
// DRAW MASCOT
// ============================================================================

function drawMascot(
  ctx: CanvasRenderingContext2D,
  canvasSize: number,
  eye: Point,
  expression: Expression,
  blink: number,
  motion: MascotMotion,
) {
  ctx.clearRect(
    0,
    0,
    canvasSize,
    canvasSize,
  );

  const artworkSize =
    canvasSize * 0.84;

  const offset =
    (canvasSize - artworkSize) / 2;

  ctx.save();

  ctx.translate(
    offset,
    offset,
  );

  ctx.scale(
    artworkSize / canvasSize,
    artworkSize / canvasSize,
  );

  const s = canvasSize;
  const cx = s / 2;

  const COLORS = {
    light: "#A0E4AB",
    light2: "#8DD79C",
    mid: "#70BE89",
    mid2: "#5AA77B",
    dark: "#46906F",
    deep: "#2E6653",
    outline: "#234F40",
    eye: "#ffffff",
    white: "#F6FFF8",
    blush: "#FF9696",
    blushDark: "#F27676",
    tongue: "#EF7C83",
  };

  const baseBodyY =
    s * 0.615;

  const bodyY =
    baseBodyY +
    motion.bodyBob;

  // --------------------------------------------------------------------------
  // SHADOW
  // --------------------------------------------------------------------------

  ctx.save();

  ctx.globalAlpha = 0.10;
  ctx.fillStyle =
    COLORS.deep;

  ctx.beginPath();

  ctx.ellipse(
    cx,
    bodyY + s * 0.355,
    s * 0.225 *
      motion.shadowScale,
    s * 0.037 /
      motion.shadowScale,
    0,
    0,
    Math.PI * 2,
  );

  ctx.fill();

  ctx.restore();

  // --------------------------------------------------------------------------
  // LEAF DRAWER
  // --------------------------------------------------------------------------

  const drawLeaf = ({
    baseX,
    baseY,
    rotation,
    length,
    height,
    flip,
    scale,
  }: {
    baseX: number;
    baseY: number;
    rotation: number;
    length: number;
    height: number;
    flip: number;
    scale: number;
  }) => {
    ctx.save();

    ctx.translate(
      baseX,
      baseY,
    );

    ctx.rotate(rotation);

    ctx.scale(
      scale,
      scale,
    );

    ctx.scale(
      flip,
      1,
    );

    const lg =
      ctx.createLinearGradient(
        0,
        0,
        length * 0.65,
        -height,
      );

    lg.addColorStop(
      0,
      COLORS.dark,
    );

    lg.addColorStop(
      0.34,
      COLORS.mid2,
    );

    lg.addColorStop(
      0.70,
      COLORS.mid,
    );

    lg.addColorStop(
      1,
      COLORS.light,
    );

    ctx.beginPath();

    ctx.moveTo(0, 0);

    ctx.bezierCurveTo(
      length * 0.08,
      -height * 0.11,
      length * 0.55,
      -height * 0.08,
      length * 0.92,
      -height * 0.66,
    );

    ctx.bezierCurveTo(
      length * 0.99,
      -height * 0.90,
      length * 0.65,
      -height * 1.02,
      length * 0.27,
      -height * 0.92,
    );

    ctx.bezierCurveTo(
      length * 0.04,
      -height * 0.85,
      -length * 0.025,
      -height * 0.31,
      0,
      0,
    );

    ctx.closePath();

    ctx.fillStyle =
      lg;

    ctx.fill();

    ctx.strokeStyle =
      COLORS.outline;

    ctx.lineWidth =
      s * 0.030;

    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    ctx.stroke();

    ctx.save();

    ctx.globalAlpha = 0.18;
    ctx.fillStyle =
      COLORS.deep;

    ctx.beginPath();

    ctx.moveTo(0, 0);

    ctx.bezierCurveTo(
      length * 0.26,
      -height * 0.15,
      length * 0.66,
      -height * 0.26,
      length * 0.90,
      -height * 0.65,
    );

    ctx.bezierCurveTo(
      length * 0.65,
      -height * 0.43,
      length * 0.33,
      -height * 0.29,
      0,
      0,
    );

    ctx.closePath();

    ctx.fill();

    ctx.restore();

    ctx.save();

    ctx.globalAlpha =
      0.40;

    ctx.strokeStyle =
      COLORS.deep;

    ctx.lineWidth =
      s * 0.011;

    ctx.lineCap = "round";

    ctx.beginPath();

    ctx.moveTo(
      0,
      0,
    );

    ctx.bezierCurveTo(
      length * 0.27,
      -height * 0.31,
      length * 0.55,
      -height * 0.62,
      length * 0.82,
      -height * 0.86,
    );

    ctx.stroke();

    ctx.restore();

    ctx.save();

    ctx.globalAlpha =
      0.32;

    ctx.strokeStyle =
      COLORS.white;

    ctx.lineWidth =
      s * 0.022;

    ctx.lineCap =
      "round";

    ctx.beginPath();

    ctx.moveTo(
      length * 0.31,
      -height * 0.60,
    );

    ctx.bezierCurveTo(
      length * 0.43,
      -height * 0.72,
      length * 0.58,
      -height * 0.80,
      length * 0.70,
      -height * 0.78,
    );

    ctx.stroke();

    ctx.restore();

    ctx.restore();
  };

  // --------------------------------------------------------------------------
  // LEAVES
  // --------------------------------------------------------------------------

  drawLeaf({
    baseX:
      cx +
      motion.stemBend,
    baseY:
      s * 0.355 +
      motion.leftLeafLift,
    rotation:
      -0.115 +
      motion.leftLeafRotation,
    length:
      s * 0.335,
    height:
      s * 0.255,
    flip: -1,
    scale:
      motion.leftLeafScale,
  });

  drawLeaf({
    baseX:
      cx +
      motion.stemBend,
    baseY:
      s * 0.355 +
      motion.rightLeafLift,
    rotation:
      0.095 +
      motion.rightLeafRotation,
    length:
      s * 0.315,
    height:
      s * 0.235,
    flip: 1,
    scale:
      motion.rightLeafScale,
  });

  // --------------------------------------------------------------------------
  // BODY
  // --------------------------------------------------------------------------

  const bg =
    ctx.createLinearGradient(
      cx,
      bodyY - s * 0.25,
      cx,
      bodyY + s * 0.32,
    );

  bg.addColorStop(
    0,
    COLORS.light,
  );

  bg.addColorStop(
    0.30,
    COLORS.light2,
  );

  bg.addColorStop(
    0.62,
    COLORS.mid,
  );

  bg.addColorStop(
    0.85,
    COLORS.mid2,
  );

  bg.addColorStop(
    1,
    COLORS.dark,
  );

  ctx.save();

  ctx.translate(
    cx,
    bodyY,
  );

  ctx.rotate(
    motion.bodyTilt,
  );

  ctx.scale(
    motion.bodyScaleX,
    motion.bodyScaleY,
  );

  ctx.translate(
    -cx,
    -bodyY,
  );

  ctx.beginPath();

  ctx.moveTo(
    cx,
    bodyY - s * 0.225,
  );

  ctx.bezierCurveTo(
    cx - s * 0.14,
    bodyY - s * 0.215,
    cx - s * 0.28,
    bodyY - s * 0.145,
    cx - s * 0.34,
    bodyY,
  );

  ctx.bezierCurveTo(
    cx - s * 0.39,
    bodyY + s * 0.12,
    cx - s * 0.32,
    bodyY + s * 0.255,
    cx - s * 0.215,
    bodyY + s * 0.305,
  );

  ctx.bezierCurveTo(
    cx - s * 0.095,
    bodyY + s * 0.34,
    cx + s * 0.095,
    bodyY + s * 0.34,
    cx + s * 0.215,
    bodyY + s * 0.305,
  );

  ctx.bezierCurveTo(
    cx + s * 0.32,
    bodyY + s * 0.255,
    cx + s * 0.39,
    bodyY + s * 0.12,
    cx + s * 0.34,
    bodyY,
  );

  ctx.bezierCurveTo(
    cx + s * 0.28,
    bodyY - s * 0.145,
    cx + s * 0.14,
    bodyY - s * 0.215,
    cx,
    bodyY - s * 0.225,
  );

  ctx.closePath();

  ctx.fillStyle =
    bg;

  ctx.fill();

  ctx.strokeStyle =
    COLORS.outline;

  ctx.lineWidth =
    s * 0.038;

  ctx.lineJoin = "round";

  ctx.stroke();

  ctx.save();

  ctx.globalAlpha =
    0.24;

  const hl =
    ctx.createRadialGradient(
      cx - s * 0.16,
      bodyY - s * 0.12,
      0,
      cx - s * 0.04,
      bodyY - s * 0.02,
      s * 0.28,
    );

  hl.addColorStop(
    0,
    COLORS.white,
  );

  hl.addColorStop(
    1,
    "rgba(246,255,248,0)",
  );

  ctx.fillStyle =
    hl;

  ctx.beginPath();

  ctx.ellipse(
    cx - s * 0.065,
    bodyY - s * 0.055,
    s * 0.23,
    s * 0.145,
    -0.35,
    0,
    Math.PI * 2,
  );

  ctx.fill();

  ctx.restore();
  ctx.restore();

  // --------------------------------------------------------------------------
  // STEM
  // --------------------------------------------------------------------------

  const stemBaseY =
    bodyY - s * 0.145;

  ctx.save();

  ctx.strokeStyle =
    COLORS.outline;

  ctx.lineWidth =
    s * 0.054;

  ctx.lineCap =
    "round";

  ctx.beginPath();

  ctx.moveTo(
    cx,
    stemBaseY,
  );

  ctx.bezierCurveTo(
    cx +
      motion.stemBend *
        0.35,
    stemBaseY -
      s * 0.045,
    cx +
      motion.stemBend *
        0.85,
    s * 0.355 +
      s * 0.075,
    cx +
      motion.stemBend,
    s * 0.355,
  );

  ctx.stroke();

  ctx.strokeStyle =
    COLORS.mid;

  ctx.lineWidth =
    s * 0.025;

  ctx.beginPath();

  ctx.moveTo(
    cx,
    stemBaseY,
  );

  ctx.bezierCurveTo(
    cx +
      motion.stemBend *
        0.35,
    stemBaseY -
      s * 0.045,
    cx +
      motion.stemBend *
        0.85,
    s * 0.355 +
      s * 0.075,
    cx +
      motion.stemBend,
    s * 0.355,
  );

  ctx.stroke();

  ctx.restore();

  // --------------------------------------------------------------------------
  // EYES
  // --------------------------------------------------------------------------

  const eyeY =
    bodyY - s * 0.027;

  const eyeOffset =
    s * 0.112;

  const eyeRadiusX =
    s * 0.068;

  const eyeRadiusY =
    s * 0.090;

  [
    cx - eyeOffset,
    cx + eyeOffset,
  ].forEach((eyeX) => {
    ctx.save();

    ctx.translate(
      eyeX,
      eyeY,
    );

    const eyeScaleY =
      Math.max(
        0.08,
        1 - blink * 0.94,
      );

    ctx.scale(
      1,
      eyeScaleY,
    );

    ctx.fillStyle =
      COLORS.eye;

    ctx.beginPath();

    ctx.ellipse(
      0,
      0,
      eyeRadiusX,
      eyeRadiusY,
      0,
      0,
      Math.PI * 2,
    );

    ctx.fill();

    const px =
      eye.x *
      eyeRadiusX *
      0.43;

    const py =
      eye.y *
      eyeRadiusY *
      0.35;

    ctx.fillStyle =
      "#071B14";

    ctx.beginPath();

    ctx.arc(
      px,
      py,
      eyeRadiusX *
        0.45,
      0,
      Math.PI * 2,
    );

    ctx.fill();

    ctx.fillStyle =
      "#FFFFFF";

    ctx.beginPath();

    ctx.arc(
      px -
        eyeRadiusX *
          0.29,
      py -
        eyeRadiusY *
          0.31,
      eyeRadiusX *
        0.19,
      0,
      Math.PI * 2,
    );

    ctx.fill();

    ctx.globalAlpha =
      0.90;

    ctx.beginPath();

    ctx.arc(
      px +
        eyeRadiusX *
          0.25,
      py +
        eyeRadiusY *
          0.18,
      eyeRadiusX *
        0.075,
      0,
      Math.PI * 2,
    );

    ctx.fill();

    ctx.restore();
  });

  // --------------------------------------------------------------------------
  // BLUSH
  // --------------------------------------------------------------------------

  const blushY =
    bodyY + s * 0.075;

  const blushOffset =
    s * 0.235;

  const drawBlush = (
    x: number,
  ) => {
    ctx.save();

    const blushG =
      ctx.createRadialGradient(
        x,
        blushY,
        0,
        x,
        blushY,
        s * 0.070,
      );

    blushG.addColorStop(
      0,
      COLORS.blush,
    );

    blushG.addColorStop(
      1,
      COLORS.blushDark,
    );

    ctx.globalAlpha =
      0.88;

    ctx.fillStyle =
      blushG;

    ctx.beginPath();

    ctx.ellipse(
      x,
      blushY,
      s * 0.068,
      s * 0.040,
      0,
      0,
      Math.PI * 2,
    );

    ctx.fill();

    ctx.restore();
  };

  drawBlush(
    cx - blushOffset,
  );

  drawBlush(
    cx + blushOffset,
  );

  // --------------------------------------------------------------------------
  // MOUTH
  // --------------------------------------------------------------------------

  const mouthY =
    bodyY + s * 0.102;

  ctx.save();

  ctx.globalAlpha =
    clamp(
      1 -
        expression.open *
          0.92 -
        expression.o *
          0.82,
      0,
      1,
    );

  ctx.strokeStyle =
    COLORS.outline;

  ctx.lineWidth =
    s * 0.026;

  ctx.lineCap =
    "round";

  ctx.lineJoin =
    "round";

  ctx.beginPath();

  ctx.moveTo(
    cx - s * 0.048,
    mouthY,
  );

  ctx.quadraticCurveTo(
    cx,
    mouthY +
      s * 0.055,
    cx + s * 0.048,
    mouthY,
  );

  ctx.stroke();

  ctx.restore();

  if (
    expression.open >
    0.001
  ) {
    ctx.save();

    ctx.globalAlpha =
      expression.open;

    ctx.fillStyle =
      COLORS.outline;

    ctx.beginPath();

    ctx.ellipse(
      cx,
      mouthY +
        s * 0.018,
      s *
        (0.045 +
          expression.open *
            0.014),
      s *
        (0.038 +
          expression.open *
            0.026),
      0,
      0,
      Math.PI * 2,
    );

    ctx.fill();

    ctx.fillStyle =
      COLORS.tongue;

    ctx.beginPath();

    ctx.ellipse(
      cx,
      mouthY +
        s * 0.040,
      s * 0.026,
      s * 0.014,
      0,
      0,
      Math.PI,
    );

    ctx.fill();

    ctx.restore();
  }

  if (
    expression.o >
    0.001
  ) {
    ctx.save();

    ctx.globalAlpha =
      expression.o;

    ctx.strokeStyle =
      COLORS.outline;

    ctx.lineWidth =
      s * 0.024;

    ctx.beginPath();

    ctx.arc(
      cx,
      mouthY +
        s * 0.010,
      s * 0.025,
      0,
      Math.PI * 2,
    );

    ctx.stroke();

    ctx.restore();
  }

  ctx.restore();
}

// ============================================================================
// COMPONENT
// ============================================================================

export default function PlantMascot({
  sections,
  size = 150,
  margin = 20,
  transitionMs = 540,
  zIndex = 999,
}: PlantMascotProps) {
  const canvasRef =
    useRef<HTMLCanvasElement>(null);

  const wrapperRef =
    useRef<HTMLDivElement>(null);

  // --------------------------------------------------------------------------
  // PORTAL MOUNT
  // --------------------------------------------------------------------------

  const [mounted, setMounted] =
    useState(false);
  const [isDesktop, setIsDesktop] =
    useState(true);

  useEffect(() => {
    setMounted(true);
    const checkDesktop = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    checkDesktop();
    window.addEventListener("resize", checkDesktop);
    return () => window.removeEventListener("resize", checkDesktop);
  }, []);

  // --------------------------------------------------------------------------
  // POSITION
  // --------------------------------------------------------------------------

  const currentPositionRef =
    useRef<Point>({
      x: 0,
      y: 0,
    });

  const targetPositionRef =
    useRef<Point>({
      x: 0,
      y: 0,
    });

  const positionInitializedRef =
    useRef(false);

  // --------------------------------------------------------------------------
  // SECTION / SCROLL
  // --------------------------------------------------------------------------

  const lastScrollYRef =
    useRef(
      typeof window !==
        "undefined"
        ? window.scrollY
        : 0,
    );

  const scrollDirectionRef =
    useRef<1 | -1>(1);

  const lastActiveSectionRef =
    useRef<string | null>(
      null,
    );

  // --------------------------------------------------------------------------
  // MASCOT MOVEMENT SETTLING
  //
  // Card baru TIDAK akan langsung muncul.
  // Kita tunggu sampai:
  //
  // 1. Jarak mascot ke target sangat kecil
  // 2. Pergerakan frame-to-frame sangat kecil
  // 3. Kondisi tersebut bertahan beberapa frame
  // --------------------------------------------------------------------------

  const pendingCardRef =
    useRef<PendingCard | null>(
      null,
    );

  const previousPositionRef =
    useRef<Point>({
      x: 0,
      y: 0,
    });

  const settledFrameCountRef =
    useRef(0);

  const SETTLE_DISTANCE =
    1.2;

  const SETTLE_STEP_DISTANCE =
    0.15;

  const SETTLE_REQUIRED_FRAMES =
    8;

  // --------------------------------------------------------------------------
  // EYE
  // --------------------------------------------------------------------------

  const eyeRef =
    useRef<Point>({
      x: 0,
      y: 0,
    });

  const targetEyeRef =
    useRef<Point>({
      x: 0,
      y: 0,
    });

  // --------------------------------------------------------------------------
  // EXPRESSION
  // --------------------------------------------------------------------------

  const expressionRef =
    useRef<Expression>({
      open: 0,
      o: 0,
    });

  const expressionTargetRef =
    useRef<Expression>({
      open: 0,
      o: 0,
    });

  const expressionTimerRef =
    useRef<
      ReturnType<
        typeof setTimeout
      > | null
    >(null);

  // --------------------------------------------------------------------------
  // BLINK
  // --------------------------------------------------------------------------

  const blinkRef =
    useRef(0);

  const blinkStateRef =
    useRef<
      "idle" |
      "closing" |
      "opening"
    >("idle");

  const nextBlinkRef =
    useRef(
      typeof performance !==
        "undefined"
        ? performance.now() +
            1800 +
            Math.random() *
              2600
        : 4000,
    );

  // --------------------------------------------------------------------------
  // CARD
  // --------------------------------------------------------------------------

  const [card, setCard] =
    useState<CardState | null>(
      null,
    );

  const cardHideTimerRef =
    useRef<
      ReturnType<
        typeof setTimeout
      > | null
    >(null);

  // ==========================================================================
  // SETUP CANVAS
  // ==========================================================================

  const setupCanvas =
    useCallback(() => {
      const canvas =
        canvasRef.current;

      if (!canvas) return;

      const ctx =
        canvas.getContext("2d");

      if (!ctx) return;

      const dpr = Math.min(
        window.devicePixelRatio ||
          1,
        2,
      );

      canvas.width =
        Math.round(
          size * dpr,
        );

      canvas.height =
        Math.round(
          size * dpr,
        );

      canvas.style.width =
        `${size}px`;

      canvas.style.height =
        `${size}px`;

      ctx.setTransform(
        dpr,
        0,
        0,
        dpr,
        0,
        0,
      );
    }, [size]);

  // ==========================================================================
  // EXPRESSION
  // ==========================================================================

  const setExpression =
    useCallback(
      (
        expression: ExpressionName,
        resetAfter = 0,
      ) => {
        if (
          expressionTimerRef.current
        ) {
          clearTimeout(
            expressionTimerRef.current,
          );
        }

        if (
          expression ===
          "smile"
        ) {
          expressionTargetRef.current =
            {
              open: 0,
              o: 0,
            };
        }

        if (
          expression ===
          "open"
        ) {
          expressionTargetRef.current =
            {
              open: 1,
              o: 0,
            };
        }

        if (
          expression === "o"
        ) {
          expressionTargetRef.current =
            {
              open: 0,
              o: 1,
            };
        }

        if (resetAfter > 0) {
          expressionTimerRef.current =
            setTimeout(
              () => {
                expressionTargetRef.current =
                  {
                    open: 0,
                    o: 0,
                  };
              },
              resetAfter,
            );
        }
      },
      [],
    );

  // ==========================================================================
  // HIDE CARD IMMEDIATELY
  //
  // Saat mascot mulai pindah section, card lama langsung dihapus.
  // Jadi tidak ada card yang "ngikut" saat mascot sedang bergeser.
  // ==========================================================================

  const hideCardImmediately =
    useCallback(() => {
      if (
        cardHideTimerRef.current
      ) {
        clearTimeout(
          cardHideTimerRef.current,
        );

        cardHideTimerRef.current =
          null;
      }

      setCard(null);
    }, []);

  // ==========================================================================
  // SHOW CARD
  // ==========================================================================

  const showCard =
    useCallback(
      (
        text: string,
        dock: DockPosition,
        mascotX: number,
        mascotY: number,
      ) => {
        if (
          cardHideTimerRef.current
        ) {
          clearTimeout(
            cardHideTimerRef.current,
          );

          cardHideTimerRef.current =
            null;
        }

        setCard({
          text,
          key: Date.now(),
          visible: true,
          dock,
          mascotX,
          mascotY,
          mascotSize: size,
        });

        // Auto hide 4.5 detik setelah CARD BENAR-BENAR tampil
        cardHideTimerRef.current =
          setTimeout(() => {
            setCard(
              (prev) =>
                prev
                  ? {
                      ...prev,
                      visible:
                        false,
                    }
                  : null,
            );

            cardHideTimerRef.current =
              setTimeout(() => {
                setCard(null);
                cardHideTimerRef.current =
                  null;
              }, 400);
          }, 4500);
      },
      [size],
    );

  // ==========================================================================
  // MOUSE -> EYES
  // ==========================================================================

  useEffect(() => {
    const handleMouseMove =
      (event: MouseEvent) => {
        const canvas =
          canvasRef.current;

        if (!canvas) return;

        const rect =
          canvas.getBoundingClientRect();

        const centerX =
          rect.left +
          rect.width / 2;

        const centerY =
          rect.top +
          rect.height / 2;

        targetEyeRef.current =
          {
            x: clamp(
              (event.clientX -
                centerX) /
                220,
              -1,
              1,
            ),
            y: clamp(
              (event.clientY -
                centerY) /
                180,
              -1,
              1,
            ),
          };
      };

    window.addEventListener(
      "mousemove",
      handleMouseMove,
      {
        passive: true,
      },
    );

    return () => {
      window.removeEventListener(
        "mousemove",
        handleMouseMove,
      );
    };
  }, []);

  // ==========================================================================
  // SECTION DETECTION
  // ==========================================================================

  const updateSection =
    useCallback(() => {
      if (
        sections.length === 0
      ) {
        return;
      }

      const vh =
        window.innerHeight;

      const scrollY =
        window.scrollY;

      if (
        scrollY !==
        lastScrollYRef.current
      ) {
        scrollDirectionRef.current =
          scrollY >
          lastScrollYRef.current
            ? 1
            : -1;

        lastScrollYRef.current =
          scrollY;
      }

      const direction =
        scrollDirectionRef.current;

      const activationLine =
        direction === 1
          ? vh * 0.72
          : vh * 0.28;

      const entries = sections
        .map(
          (
            section,
            idx,
          ) => {
            const element =
              document.querySelector(
                section.sectionId,
              );

            if (
              !(
                element instanceof
                HTMLElement
              )
            ) {
              return null;
            }

            return {
              section,
              idx,
              element,
              rect:
                element.getBoundingClientRect(),
            };
          },
        )
        .filter(
          (
            item,
          ): item is {
            section: SectionConfig;
            idx: number;
            element: HTMLElement;
            rect: DOMRect;
          } => item !== null,
        );

      if (
        entries.length === 0
      ) {
        return;
      }

      const crossing =
        entries.filter(
          (e) =>
            e.rect.top <=
              activationLine &&
            e.rect.bottom >=
              activationLine,
        );

      let selected:
        | (typeof entries)[number]
        | undefined;

      if (
        crossing.length
      ) {
        selected =
          crossing.reduce(
            (
              nearest,
              current,
            ) => {
              const nd =
                Math.abs(
                  (nearest.rect.top +
                    nearest.rect.bottom) /
                    2 -
                    activationLine,
                );

              const cd =
                Math.abs(
                  (current.rect.top +
                    current.rect.bottom) /
                    2 -
                    activationLine,
                );

              return cd < nd
                ? current
                : nearest;
            },
          );
      } else {
        selected =
          direction === 1
            ? entries
                .filter(
                  (e) =>
                    e.rect.top <=
                      activationLine &&
                    e.rect.bottom >
                      0,
                )
                .sort(
                  (a, b) =>
                    b.rect.top -
                    a.rect.top,
                )[0]
            : entries
                .filter(
                  (e) =>
                    e.rect.bottom >=
                      activationLine &&
                    e.rect.top < vh,
                )
                .sort(
                  (a, b) =>
                    a.rect.bottom -
                    b.rect.bottom,
                )[0];
      }

      if (!selected) {
        return;
      }

      const activeId =
        selected.section.sectionId;

      // ----------------------------------------------------------------------
      // Jika masih di section yang sama, jangan reset pending card.
      // ----------------------------------------------------------------------

      if (
        lastActiveSectionRef.current ===
        activeId
      ) {
        return;
      }

      lastActiveSectionRef.current =
        activeId;

      const nextPosition =
        getDockPosition(
          selected.section.dock,
          size,
          margin,
        );

      targetPositionRef.current =
        nextPosition;

      // ----------------------------------------------------------------------
      // INITIAL POSITION
      // ----------------------------------------------------------------------

      if (
        !positionInitializedRef.current
      ) {
        currentPositionRef.current =
          {
            ...nextPosition,
          };

        previousPositionRef.current =
          {
            ...nextPosition,
          };

        positionInitializedRef.current =
          true;
      }

      // ----------------------------------------------------------------------
      // IMPORTANT:
      // Jangan show card di sini.
      //
      // Simpan sebagai pending terlebih dahulu.
      // Card baru akan muncul setelah mascot selesai bergerak.
      // ----------------------------------------------------------------------

      pendingCardRef.current = {
        text: pickMessage(
          selected.section,
          selected.idx,
        ),
        dock:
          selected.section.dock,
        mascotX:
          nextPosition.x,
        mascotY:
          nextPosition.y,
        sectionId:
          activeId,
      };

      // Reset status "sudah berhenti"
      settledFrameCountRef.current =
        0;

      // Card lama langsung hilang saat mascot mulai pindah
      hideCardImmediately();

      // Ekspresi kejutan singkat
      setExpression(
        "o",
        950,
      );
    }, [
      sections,
      size,
      margin,
      hideCardImmediately,
      setExpression,
    ]);

  // ==========================================================================
  // SCROLL / RESIZE
  // ==========================================================================

  useEffect(() => {
    if (!mounted) {
      return;
    }

    updateSection();

    let ticking = false;

    const handleScroll =
      () => {
        if (ticking) {
          return;
        }

        ticking = true;

        requestAnimationFrame(
          () => {
            updateSection();
            ticking = false;
          },
        );
      };

    const handleResize =
      () => {
        setupCanvas();
        updateSection();
      };

    window.addEventListener(
      "scroll",
      handleScroll,
      {
        passive: true,
      },
    );

    window.addEventListener(
      "resize",
      handleResize,
    );

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll,
      );

      window.removeEventListener(
        "resize",
        handleResize,
      );
    };
  }, [
    mounted,
    setupCanvas,
    updateSection,
  ]);

  // ==========================================================================
  // INITIAL CANVAS
  // ==========================================================================

  useEffect(() => {
    if (!mounted) {
      return;
    }

    setupCanvas();
  }, [
    mounted,
    setupCanvas,
  ]);

  // ==========================================================================
  // MAIN ANIMATION LOOP
  // ==========================================================================

  useEffect(() => {
    if (!mounted) {
      return;
    }

    const canvas =
      canvasRef.current;

    const wrapper =
      wrapperRef.current;

    if (
      !canvas ||
      !wrapper
    ) {
      return;
    }

    const ctx =
      canvas.getContext("2d");

    if (!ctx) {
      return;
    }

    setupCanvas();

    let raf = 0;
    let previousTime =
      performance.now();

    const animate =
      (now: number) => {
        const deltaMs =
          Math.min(
            now - previousTime,
            32,
          );

        previousTime = now;

        const t =
          now * 0.001;

        // ====================================================================
        // POSITION SPRING
        // ====================================================================

        const positionSmooth =
          smoothFactor(
            deltaMs,
            transitionMs,
          );

        const current =
          currentPositionRef.current;

        const target =
          targetPositionRef.current;

        // Simpan posisi sebelum frame
        const beforeX =
          current.x;

        const beforeY =
          current.y;

        current.x =
          lerp(
            current.x,
            target.x,
            positionSmooth,
          );

        current.y =
          lerp(
            current.y,
            target.y,
            positionSmooth,
          );

        // ====================================================================
        // MOVEMENT MEASUREMENT
        // ====================================================================

        const stepDistance =
          Math.hypot(
            current.x -
              beforeX,
            current.y -
              beforeY,
          );

        const distanceToTarget =
          Math.hypot(
            target.x -
              current.x,
            target.y -
              current.y,
          );

        // ====================================================================
        // CHECK WHETHER MASCOT HAS REALLY STOPPED
        // ====================================================================

        const positionIsSettled =
          distanceToTarget <=
            SETTLE_DISTANCE &&
          stepDistance <=
            SETTLE_STEP_DISTANCE;

        if (
          positionIsSettled
        ) {
          settledFrameCountRef.current +=
            1;
        } else {
          settledFrameCountRef.current =
            0;
        }

        // ====================================================================
        // SHOW PENDING CARD ONLY AFTER MASCOT STOPS
        // ====================================================================

        if (
          pendingCardRef.current &&
          settledFrameCountRef.current >=
            SETTLE_REQUIRED_FRAMES
        ) {
          const pending =
            pendingCardRef.current;

          // Pastikan posisi benar-benar snap ke target
          current.x =
            target.x;

          current.y =
            target.y;

          // Clear pending SEBELUM showCard
          // supaya tidak ter-trigger lagi pada frame berikutnya.
          pendingCardRef.current =
            null;

          settledFrameCountRef.current =
            0;

          showCard(
            pending.text,
            pending.dock,
            target.x,
            target.y,
          );
        }

        // ====================================================================
        // SAVE POSITION
        // ====================================================================

        previousPositionRef.current =
          {
            x: current.x,
            y: current.y,
          };

        // ====================================================================
        // TRAVEL TILT
        // ====================================================================

        const movementX =
          target.x -
          current.x;

        const travelTilt =
          clamp(
            movementX *
              0.00055,
            -0.045,
            0.045,
          );

        const idleTilt =
          smoothNoise(
            t,
            0.24,
            0.17,
            0.11,
            0.5,
          ) * 0.006;

        wrapper.style.transform =
          `translate3d(${current.x}px,${current.y}px,0) rotate(${travelTilt + idleTilt}rad)`;

        // ====================================================================
        // EYE TRACKING
        // ====================================================================

        const eyeSmooth =
          smoothFactor(
            deltaMs,
            82,
          );

        eyeRef.current.x =
          lerp(
            eyeRef.current.x,
            targetEyeRef.current.x,
            eyeSmooth,
          );

        eyeRef.current.y =
          lerp(
            eyeRef.current.y,
            targetEyeRef.current.y,
            eyeSmooth,
          );

        // ====================================================================
        // EXPRESSION
        // ====================================================================

        const expSmooth =
          smoothFactor(
            deltaMs,
            115,
          );

        expressionRef.current.open =
          lerp(
            expressionRef.current
              .open,
            expressionTargetRef.current
              .open,
            expSmooth,
          );

        expressionRef.current.o =
          lerp(
            expressionRef.current.o,
            expressionTargetRef.current
              .o,
            expSmooth,
          );

        // ====================================================================
        // BLINK
        // ====================================================================

        if (
          blinkStateRef.current ===
            "idle" &&
          now >=
            nextBlinkRef.current
        ) {
          blinkStateRef.current =
            "closing";
        }

        if (
          blinkStateRef.current ===
          "closing"
        ) {
          blinkRef.current +=
            deltaMs * 0.0085;

          if (
            blinkRef.current >= 1
          ) {
            blinkRef.current = 1;

            blinkStateRef.current =
              "opening";
          }
        }

        if (
          blinkStateRef.current ===
          "opening"
        ) {
          blinkRef.current -=
            deltaMs * 0.0105;

          if (
            blinkRef.current <= 0
          ) {
            blinkRef.current = 0;

            blinkStateRef.current =
              "idle";

            nextBlinkRef.current =
              now +
              2600 +
              Math.random() *
                4200;
          }
        }

        // ====================================================================
        // IDLE MOTION
        // ====================================================================

        const bodyWave =
          smoothNoise(
            t,
            0.66,
            0.38,
            0.21,
            0.3,
          );

        const bodyFloat =
          smoothNoise(
            t,
            0.29,
            0.17,
            0.09,
            1.8,
          );

        const leafLeftWave =
          smoothNoise(
            t,
            0.52,
            0.31,
            0.16,
            0.7,
          );

        const leafRightWave =
          smoothNoise(
            t,
            0.47,
            0.28,
            0.14,
            2.2,
          );

        const stemWave =
          smoothNoise(
            t,
            0.42,
            0.25,
            0.13,
            1.2,
          );

        const motion: MascotMotion =
          {
            bodyBob:
              bodyFloat *
              size *
              0.0035,

            bodyScaleX:
              1 +
              bodyWave *
                0.0045,

            bodyScaleY:
              1 -
              bodyWave *
                0.0055,

            bodyTilt:
              bodyWave *
              0.008,

            stemBend:
              stemWave *
              size *
              0.010,

            leftLeafRotation:
              leafLeftWave *
              0.022,

            rightLeafRotation:
              leafRightWave *
              0.019,

            leftLeafLift:
              leafLeftWave *
              size *
              0.0028,

            rightLeafLift:
              leafRightWave *
              size *
              0.0024,

            leftLeafScale:
              1 +
              leafLeftWave *
                0.004,

            rightLeafScale:
              1 +
              leafRightWave *
                0.0035,

            shadowScale:
              1 +
              bodyWave *
                0.025,
          };

        // ====================================================================
        // DRAW
        // ====================================================================

        drawMascot(
          ctx,
          size,
          eyeRef.current,
          expressionRef.current,
          blinkRef.current,
          motion,
        );

        raf =
          requestAnimationFrame(
            animate,
          );
      };

    raf =
      requestAnimationFrame(
        animate,
      );

    return () => {
      cancelAnimationFrame(raf);
    };
  }, [
    mounted,
    size,
    transitionMs,
    setupCanvas,
    showCard,
  ]);

  // ==========================================================================
  // CLEANUP
  // ==========================================================================

  useEffect(() => {
    return () => {
      if (
        expressionTimerRef.current
      ) {
        clearTimeout(
          expressionTimerRef.current,
        );
      }

      if (
        cardHideTimerRef.current
      ) {
        clearTimeout(
          cardHideTimerRef.current,
        );
      }
    };
  }, []);

  // ==========================================================================
  // SSR
  // ==========================================================================

  if (!mounted) {
    return null;
  }

  // ==========================================================================
  // PORTAL CONTENT
  // ==========================================================================

  const mascot = (
    <>
      {/* Mascot canvas */}
      <div
        ref={wrapperRef}
        onPointerEnter={() =>
          setExpression(
            "open",
          )
        }
        onPointerLeave={() =>
          setExpression(
            "smile",
          )
        }
        onClick={() => {
          setExpression(
            "o",
            850,
          );
          const activeId =
            lastActiveSectionRef.current;
          const activeIdx =
            sections.findIndex(
              (s) =>
                s.sectionId ===
                activeId,
            );
          const activeSection =
            activeIdx >= 0
              ? sections[activeIdx]
              : sections[0];
          if (activeSection) {
            showCard(
              pickMessage(
                activeSection,
                Math.max(
                  0,
                  activeIdx,
                ),
              ),
              activeSection.dock,
              currentPositionRef.current.x,
              currentPositionRef.current.y,
            );
          }
        }}
        role="img"
        aria-label="Sprout mascot"
        title="Hello! I'm Sprout 🌱"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: size,
          height: size,
          zIndex,
          pointerEvents:
            "auto",
          cursor: "pointer",
          overflow:
            "visible",
          padding: 0,
          margin: 0,
          border: "none",
          outline: "none",
          background:
            "transparent",
          boxSizing:
            "border-box",
          willChange:
            "transform",
          transformOrigin:
            "50% 70%",
          filter:
            "drop-shadow(0 11px 20px rgba(35, 79, 64, 0.15))",
          isolation:
            "isolate",
        }}
      >
        <canvas
          ref={canvasRef}
          style={{
            display: "block",
            width: size,
            height: size,
            overflow:
              "visible",
            padding: 0,
            margin: 0,
            border: "none",
            outline: "none",
            background:
              "transparent",
            boxSizing:
              "border-box",
            userSelect:
              "none",
            WebkitUserSelect:
              "none",
            pointerEvents:
              "auto",
          }}
        />
      </div>

      {/* Floating section card */}
      {card && (
        <SectionCard
          card={card}
          zIndex={zIndex}
        />
      )}
    </>
  );

  if (!mounted || !isDesktop) {
    return null;
  }

  return createPortal(
    mascot,
    document.body,
  );
}