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
}

export interface PlantMascotProps {
  sections: SectionConfig[];

  /**
   * Mascot canvas size.
   */
  size?: number;

  /**
   * Distance from viewport edge.
   */
  margin?: number;

  /**
   * Position transition duration.
   */
  transitionMs?: number;

  /**
   * Mascot z-index.
   */
  zIndex?: number;
}

// ============================================================================
// TYPES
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

type ExpressionName =
  | "smile"
  | "open"
  | "o";

// ============================================================================
// HELPERS
// ============================================================================

function clamp(
  value: number,
  min: number,
  max: number
) {
  return Math.max(
    min,
    Math.min(max, value)
  );
}

function lerp(
  current: number,
  target: number,
  amount: number
) {
  return (
    current +
    (target - current) * amount
  );
}

function smoothFactor(
  deltaMs: number,
  durationMs: number
) {
  return (
    1 -
    Math.exp(
      -deltaMs /
        Math.max(
          1,
          durationMs
        )
    )
  );
}

/**
 * Very smooth layered wave.
 *
 * Combining several slow sine waves makes the idle motion feel less like
 * "one loop repeating" while still remaining deterministic and smooth.
 */
function smoothNoise(
  time: number,
  a: number,
  b: number,
  c: number,
  phase = 0
) {
  return (
    Math.sin(
      time * a +
        phase
    ) *
      0.55 +
    Math.sin(
      time * b +
        phase * 1.7 +
        1.4
    ) *
      0.30 +
    Math.sin(
      time * c +
        phase * 2.3 +
        3.1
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
  margin: number
): Point {
  const viewportWidth =
    window.innerWidth;

  const viewportHeight =
    window.innerHeight;

  const safeMargin = Math.max(
    14,
    Math.min(
      margin,
      Math.min(
        viewportWidth,
        viewportHeight
      ) * 0.12
    )
  );

  const maxX = Math.max(
    0,
    viewportWidth - size
  );

  const maxY = Math.max(
    0,
    viewportHeight - size
  );

  const [
    vertical,
    horizontal,
  ] = dock.split("-") as [
    "top" | "middle" | "bottom",
    "left" | "center" | "right"
  ];

  let x = 0;
  let y = 0;

  switch (horizontal) {
    case "left":
      x = safeMargin;
      break;

    case "center":
      x =
        (viewportWidth - size) /
        2;
      break;

    case "right":
      x =
        viewportWidth -
        size -
        safeMargin;
      break;
  }

  switch (vertical) {
    case "top":
      y = safeMargin;
      break;

    case "middle":
      y =
        (viewportHeight - size) /
        2;
      break;

    case "bottom":
      y =
        viewportHeight -
        size -
        safeMargin;
      break;
  }

  return {
    x: clamp(
      x,
      0,
      maxX
    ),
    y: clamp(
      y,
      0,
      maxY
    ),
  };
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
  motion: MascotMotion
) {
  ctx.clearRect(
    0,
    0,
    canvasSize,
    canvasSize
  );

  // ==========================================================================
  // SAFE DRAWING AREA
  // ==========================================================================

  const artworkSize =
    canvasSize * 0.84;

  const offset =
    (canvasSize -
      artworkSize) /
    2;

  ctx.save();

  ctx.translate(
    offset,
    offset
  );

  ctx.scale(
    artworkSize /
      canvasSize,
    artworkSize /
      canvasSize
  );

  const s =
    canvasSize;

  const cx =
    s / 2;

  // ==========================================================================
  // PALETTE
  // ==========================================================================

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

  // ==========================================================================
  // BODY POSITION
  // ==========================================================================

  const baseBodyY =
    s * 0.615;

  const bodyY =
    baseBodyY +
    motion.bodyBob;

  // ==========================================================================
  // SHADOW
  // ==========================================================================

  ctx.save();

  ctx.globalAlpha =
    0.10;

  ctx.fillStyle =
    COLORS.deep;

  ctx.beginPath();

  ctx.ellipse(
    cx,
    bodyY +
      s * 0.355,

    s *
      0.225 *
      motion.shadowScale,

    s *
      0.037 /
      motion.shadowScale,

    0,
    0,
    Math.PI * 2
  );

  ctx.fill();

  ctx.restore();

  // ==========================================================================
  // LEAF DRAWER
  // ==========================================================================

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
      baseY
    );

    ctx.rotate(
      rotation
    );

    ctx.scale(
      scale,
      scale
    );

    ctx.scale(
      flip,
      1
    );

    // ------------------------------------------------------------------------
    // Gradient
    // ------------------------------------------------------------------------

    const leafGradient =
      ctx.createLinearGradient(
        0,
        0,
        length * 0.65,
        -height
      );

    leafGradient.addColorStop(
      0,
      COLORS.dark
    );

    leafGradient.addColorStop(
      0.34,
      COLORS.mid2
    );

    leafGradient.addColorStop(
      0.70,
      COLORS.mid
    );

    leafGradient.addColorStop(
      1,
      COLORS.light
    );

    // ------------------------------------------------------------------------
    // Shape
    // ------------------------------------------------------------------------

    ctx.beginPath();

    ctx.moveTo(
      0,
      0
    );

    ctx.bezierCurveTo(
      length * 0.08,
      -height * 0.11,

      length * 0.55,
      -height * 0.08,

      length * 0.92,
      -height * 0.66
    );

    ctx.bezierCurveTo(
      length * 0.99,
      -height * 0.90,

      length * 0.65,
      -height * 1.02,

      length * 0.27,
      -height * 0.92
    );

    ctx.bezierCurveTo(
      length * 0.04,
      -height * 0.85,

      -length * 0.025,
      -height * 0.31,

      0,
      0
    );

    ctx.closePath();

    ctx.fillStyle =
      leafGradient;

    ctx.fill();

    ctx.strokeStyle =
      COLORS.outline;

    ctx.lineWidth =
      s * 0.030;

    ctx.lineCap =
      "round";

    ctx.lineJoin =
      "round";

    ctx.stroke();

    // ------------------------------------------------------------------------
    // Inner shadow
    // ------------------------------------------------------------------------

    ctx.save();

    ctx.globalAlpha =
      0.18;

    ctx.fillStyle =
      COLORS.deep;

    ctx.beginPath();

    ctx.moveTo(
      0,
      0
    );

    ctx.bezierCurveTo(
      length * 0.26,
      -height * 0.15,

      length * 0.66,
      -height * 0.26,

      length * 0.90,
      -height * 0.65
    );

    ctx.bezierCurveTo(
      length * 0.65,
      -height * 0.43,

      length * 0.33,
      -height * 0.29,

      0,
      0
    );

    ctx.closePath();

    ctx.fill();

    ctx.restore();

    // ------------------------------------------------------------------------
    // Midrib
    // ------------------------------------------------------------------------

    ctx.save();

    ctx.globalAlpha =
      0.40;

    ctx.strokeStyle =
      COLORS.deep;

    ctx.lineWidth =
      s * 0.011;

    ctx.lineCap =
      "round";

    ctx.beginPath();

    ctx.moveTo(
      0,
      0
    );

    ctx.bezierCurveTo(
      length * 0.27,
      -height * 0.31,

      length * 0.55,
      -height * 0.62,

      length * 0.82,
      -height * 0.86
    );

    ctx.stroke();

    ctx.restore();

    // ------------------------------------------------------------------------
    // Highlight
    // ------------------------------------------------------------------------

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
      -height * 0.60
    );

    ctx.bezierCurveTo(
      length * 0.43,
      -height * 0.72,

      length * 0.58,
      -height * 0.80,

      length * 0.70,
      -height * 0.78
    );

    ctx.stroke();

    ctx.restore();

    ctx.restore();
  };

  // ==========================================================================
  // LEAVES
  // ==========================================================================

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

    flip:
      -1,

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

    flip:
      1,

    scale:
      motion.rightLeafScale,
  });

  // ==========================================================================
  // BODY
  // ==========================================================================

  const bodyGradient =
    ctx.createLinearGradient(
      cx,
      bodyY -
        s * 0.25,
      cx,
      bodyY +
        s * 0.32
    );

  bodyGradient.addColorStop(
    0,
    COLORS.light
  );

  bodyGradient.addColorStop(
    0.30,
    COLORS.light2
  );

  bodyGradient.addColorStop(
    0.62,
    COLORS.mid
  );

  bodyGradient.addColorStop(
    0.85,
    COLORS.mid2
  );

  bodyGradient.addColorStop(
    1,
    COLORS.dark
  );

  ctx.save();

  ctx.translate(
    cx,
    bodyY
  );

  ctx.rotate(
    motion.bodyTilt
  );

  ctx.scale(
    motion.bodyScaleX,
    motion.bodyScaleY
  );

  ctx.translate(
    -cx,
    -bodyY
  );

  // ------------------------------------------------------------------------
  // Body shape
  // ------------------------------------------------------------------------

  ctx.beginPath();

  ctx.moveTo(
    cx,
    bodyY -
      s * 0.225
  );

  ctx.bezierCurveTo(
    cx -
      s * 0.14,
    bodyY -
      s * 0.215,

    cx -
      s * 0.28,
    bodyY -
      s * 0.145,

    cx -
      s * 0.34,
    bodyY
  );

  ctx.bezierCurveTo(
    cx -
      s * 0.39,
    bodyY +
      s * 0.12,

    cx -
      s * 0.32,
    bodyY +
      s * 0.255,

    cx -
      s * 0.215,
    bodyY +
      s * 0.305
  );

  ctx.bezierCurveTo(
    cx -
      s * 0.095,
    bodyY +
      s * 0.34,

    cx +
      s * 0.095,
    bodyY +
      s * 0.34,

    cx +
      s * 0.215,
    bodyY +
      s * 0.305
  );

  ctx.bezierCurveTo(
    cx +
      s * 0.32,
    bodyY +
      s * 0.255,

    cx +
      s * 0.39,
    bodyY +
      s * 0.12,

    cx +
      s * 0.34,
    bodyY
  );

  ctx.bezierCurveTo(
    cx +
      s * 0.28,
    bodyY -
      s * 0.145,

    cx +
      s * 0.14,
    bodyY -
      s * 0.215,

    cx,
    bodyY -
      s * 0.225
  );

  ctx.closePath();

  ctx.fillStyle =
    bodyGradient;

  ctx.fill();

  // ------------------------------------------------------------------------
  // Outline
  // ------------------------------------------------------------------------

  ctx.strokeStyle =
    COLORS.outline;

  ctx.lineWidth =
    s * 0.038;

  ctx.lineJoin =
    "round";

  ctx.stroke();

  // ------------------------------------------------------------------------
  // Body highlight
  // ------------------------------------------------------------------------

  ctx.save();

  ctx.globalAlpha =
    0.24;

  const highlight =
    ctx.createRadialGradient(
      cx -
        s * 0.16,
      bodyY -
        s * 0.12,
      0,

      cx -
        s * 0.04,
      bodyY -
        s * 0.02,

      s * 0.28
    );

  highlight.addColorStop(
    0,
    COLORS.white
  );

  highlight.addColorStop(
    1,
    "rgba(246,255,248,0)"
  );

  ctx.fillStyle =
    highlight;

  ctx.beginPath();

  ctx.ellipse(
    cx -
      s * 0.065,
    bodyY -
      s * 0.055,

    s * 0.23,
    s * 0.145,

    -0.35,
    0,
    Math.PI * 2
  );

  ctx.fill();

  ctx.restore();

  ctx.restore();

  // ==========================================================================
  // STEM
  // ==========================================================================

  const stemBaseY =
    bodyY -
    s * 0.145;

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
    stemBaseY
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

    s * 0.355
  );

  ctx.stroke();

  // Inner stem
  ctx.strokeStyle =
    COLORS.mid;

  ctx.lineWidth =
    s * 0.025;

  ctx.beginPath();

  ctx.moveTo(
    cx,
    stemBaseY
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

    s * 0.355
  );

  ctx.stroke();

  ctx.restore();

  // ==========================================================================
  // EYES
  // ==========================================================================

  const eyeY =
    bodyY -
    s * 0.027;

  const eyeOffset =
    s * 0.112;

  const eyeRadiusX =
    s * 0.068;

  const eyeRadiusY =
    s * 0.090;

  const eyePositions = [
    cx - eyeOffset,
    cx + eyeOffset,
  ];

  eyePositions.forEach(
    (eyeX) => {
      ctx.save();

      ctx.translate(
        eyeX,
        eyeY
      );

      // ----------------------------------------------------------------------
      // Blink
      // ----------------------------------------------------------------------

      const eyeScaleY =
        Math.max(
          0.08,
          1 -
            blink * 0.94
        );

      ctx.scale(
        1,
        eyeScaleY
      );

      // ----------------------------------------------------------------------
      // Eye
      // ----------------------------------------------------------------------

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
        Math.PI * 2
      );

      ctx.fill();

      // ----------------------------------------------------------------------
      // Pupil
      // ----------------------------------------------------------------------

      const pupilX =
        eye.x *
        eyeRadiusX *
        0.43;

      const pupilY =
        eye.y *
        eyeRadiusY *
        0.35;

      ctx.fillStyle =
        "#071B14";

      ctx.beginPath();

      ctx.arc(
        pupilX,
        pupilY,
        eyeRadiusX * 0.45,
        0,
        Math.PI * 2
      );

      ctx.fill();

      // ----------------------------------------------------------------------
      // Big highlight
      // ----------------------------------------------------------------------

      ctx.fillStyle =
        "#FFFFFF";

      ctx.beginPath();

      ctx.arc(
        pupilX -
          eyeRadiusX * 0.29,

        pupilY -
          eyeRadiusY * 0.31,

        eyeRadiusX * 0.19,

        0,
        Math.PI * 2
      );

      ctx.fill();

      // ----------------------------------------------------------------------
      // Small highlight
      // ----------------------------------------------------------------------

      ctx.globalAlpha =
        0.90;

      ctx.beginPath();

      ctx.arc(
        pupilX +
          eyeRadiusX * 0.25,

        pupilY +
          eyeRadiusY * 0.18,

        eyeRadiusX * 0.075,

        0,
        Math.PI * 2
      );

      ctx.fill();

      ctx.restore();
    }
  );

  // ==========================================================================
  // BLUSH
  // ==========================================================================

  const blushY =
    bodyY +
    s * 0.075;

  const blushOffset =
    s * 0.235;

  const drawBlush = (
    x: number
  ) => {
    ctx.save();

    const blushGradient =
      ctx.createRadialGradient(
        x,
        blushY,
        0,
        x,
        blushY,
        s * 0.070
      );

    blushGradient.addColorStop(
      0,
      COLORS.blush
    );

    blushGradient.addColorStop(
      1,
      COLORS.blushDark
    );

    ctx.globalAlpha =
      0.88;

    ctx.fillStyle =
      blushGradient;

    ctx.beginPath();

    ctx.ellipse(
      x,
      blushY,
      s * 0.068,
      s * 0.040,
      0,
      0,
      Math.PI * 2
    );

    ctx.fill();

    ctx.restore();
  };

  drawBlush(
    cx - blushOffset
  );

  drawBlush(
    cx + blushOffset
  );

  // ==========================================================================
  // MOUTH
  // ==========================================================================

  const mouthY =
    bodyY +
    s * 0.102;

  // --------------------------------------------------------------------------
  // Smile
  // --------------------------------------------------------------------------

  ctx.save();

  ctx.globalAlpha =
    clamp(
      1 -
        expression.open *
          0.92 -
        expression.o *
          0.82,
      0,
      1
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
    cx -
      s * 0.048,

    mouthY
  );

  ctx.quadraticCurveTo(
    cx,

    mouthY +
      s * 0.055,

    cx +
      s * 0.048,

    mouthY
  );

  ctx.stroke();

  ctx.restore();

  // --------------------------------------------------------------------------
  // Open mouth
  // --------------------------------------------------------------------------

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
      Math.PI * 2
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
      Math.PI
    );

    ctx.fill();

    ctx.restore();
  }

  // --------------------------------------------------------------------------
  // O mouth
  // --------------------------------------------------------------------------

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
      Math.PI * 2
    );

    ctx.stroke();

    ctx.restore();
  }

  // ==========================================================================
  // RESTORE SAFE AREA
  // ==========================================================================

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
    useRef<HTMLCanvasElement>(
      null
    );

  const wrapperRef =
    useRef<HTMLDivElement>(
      null
    );

  // ==========================================================================
  // PORTAL
  // ==========================================================================

  const [mounted, setMounted] =
    useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // ==========================================================================
  // POSITION
  // ==========================================================================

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

  // ==========================================================================
  // SCROLL
  // ==========================================================================

  const lastScrollYRef =
    useRef(
      typeof window !==
        "undefined"
        ? window.scrollY
        : 0
    );

  const scrollDirectionRef =
    useRef<1 | -1>(1);

  const lastActiveSectionRef =
    useRef<string | null>(
      null
    );

  // ==========================================================================
  // EYE
  // ==========================================================================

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

  // ==========================================================================
  // EXPRESSION
  // ==========================================================================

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
    useRef<ReturnType<
      typeof setTimeout
    > | null>(
      null
    );

  // ==========================================================================
  // BLINK
  // ==========================================================================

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
        : 4000
    );

  // ==========================================================================
  // CANVAS
  // ==========================================================================

  const setupCanvas =
    useCallback(() => {
      const canvas =
        canvasRef.current;

      if (!canvas) {
        return;
      }

      const ctx =
        canvas.getContext(
          "2d"
        );

      if (!ctx) {
        return;
      }

      const dpr =
        Math.min(
          window.devicePixelRatio ||
            1,
          2
        );

      canvas.width =
        Math.round(
          size * dpr
        );

      canvas.height =
        Math.round(
          size * dpr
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
        0
      );
    }, [size]);

  // ==========================================================================
  // EXPRESSION
  // ==========================================================================

  const setExpression =
    useCallback(
      (
        expression: ExpressionName,
        resetAfter = 0
      ) => {
        if (
          expressionTimerRef.current
        ) {
          clearTimeout(
            expressionTimerRef.current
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
          expression ===
          "o"
        ) {
          expressionTargetRef.current =
            {
              open: 0,
              o: 1,
            };
        }

        if (
          resetAfter > 0
        ) {
          expressionTimerRef.current =
            setTimeout(
              () => {
                expressionTargetRef.current =
                  {
                    open: 0,
                    o: 0,
                  };
              },
              resetAfter
            );
        }
      },
      []
    );

  // ==========================================================================
  // MOUSE → EYES
  // ==========================================================================

  useEffect(() => {
    const handleMouseMove =
      (event: MouseEvent) => {
        const canvas =
          canvasRef.current;

        if (!canvas) {
          return;
        }

        const rect =
          canvas.getBoundingClientRect();

        const centerX =
          rect.left +
          rect.width / 2;

        const centerY =
          rect.top +
          rect.height / 2;

        const dx =
          event.clientX -
          centerX;

        const dy =
          event.clientY -
          centerY;

        targetEyeRef.current = {
          x: clamp(
            dx / 220,
            -1,
            1
          ),

          y: clamp(
            dy / 180,
            -1,
            1
          ),
        };
      };

    window.addEventListener(
      "mousemove",
      handleMouseMove,
      {
        passive: true,
      }
    );

    return () => {
      window.removeEventListener(
        "mousemove",
        handleMouseMove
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

      const viewportHeight =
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

      // Activate the next section before
      // the previous one completely disappears.
      const activationLine =
        direction === 1
          ? viewportHeight * 0.72
          : viewportHeight * 0.28;

      const entries =
        sections
          .map(
            (section) => {
              const element =
                document.querySelector(
                  section.sectionId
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
                element,
                rect:
                  element.getBoundingClientRect(),
              };
            }
          )
          .filter(
            (
              item
            ): item is {
              section: SectionConfig;
              element: HTMLElement;
              rect: DOMRect;
            } =>
              item !== null
          );

      if (
        entries.length === 0
      ) {
        return;
      }

      const crossing =
        entries.filter(
          (entry) =>
            entry.rect.top <=
              activationLine &&
            entry.rect.bottom >=
              activationLine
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
              current
            ) => {
              const nearestDistance =
                Math.abs(
                  (
                    nearest.rect.top +
                    nearest.rect.bottom
                  ) /
                    2 -
                    activationLine
                );

              const currentDistance =
                Math.abs(
                  (
                    current.rect.top +
                    current.rect.bottom
                  ) /
                    2 -
                    activationLine
                );

              return currentDistance <
                nearestDistance
                ? current
                : nearest;
            }
          );
      } else {
        if (
          direction === 1
        ) {
          selected =
            entries
              .filter(
                (entry) =>
                  entry.rect.top <=
                    activationLine &&
                  entry.rect.bottom >
                    0
              )
              .sort(
                (a, b) =>
                  b.rect.top -
                  a.rect.top
              )[0];
        } else {
          selected =
            entries
              .filter(
                (entry) =>
                  entry.rect.bottom >=
                    activationLine &&
                  entry.rect.top <
                    viewportHeight
              )
              .sort(
                (a, b) =>
                  a.rect.bottom -
                  b.rect.bottom
              )[0];
        }
      }

      if (!selected) {
        return;
      }

      const activeId =
        selected.section.sectionId;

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
          margin
        );

      targetPositionRef.current =
        nextPosition;

      if (
        !positionInitializedRef.current
      ) {
        currentPositionRef.current =
          {
            ...nextPosition,
          };

        positionInitializedRef.current =
          true;
      }
    }, [
      sections,
      size,
      margin,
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
          }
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
      }
    );

    window.addEventListener(
      "resize",
      handleResize
    );

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );

      window.removeEventListener(
        "resize",
        handleResize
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
      canvas.getContext(
        "2d"
      );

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
            now -
              previousTime,
            32
          );

        previousTime =
          now;

        const t =
          now * 0.001;

        // ======================================================================
        // POSITION SPRING
        // ======================================================================

        const positionSmooth =
          smoothFactor(
            deltaMs,
            transitionMs
          );

        const current =
          currentPositionRef.current;

        const target =
          targetPositionRef.current;

        current.x =
          lerp(
            current.x,
            target.x,
            positionSmooth
          );

        current.y =
          lerp(
            current.y,
            target.y,
            positionSmooth
          );

        const movementX =
          target.x -
          current.x;

        const travelTilt =
          clamp(
            movementX *
              0.00055,
            -0.045,
            0.045
          );

        // Very subtle idle tilt.
        // Much slower than before.
        const idleTilt =
          smoothNoise(
            t,
            0.24,
            0.17,
            0.11,
            0.5
          ) *
          0.006;

        wrapper.style.transform =
          `translate3d(` +
          `${current.x}px,` +
          `${current.y}px,0) ` +
          `rotate(` +
          `${travelTilt + idleTilt}rad)`;

        // ======================================================================
        // EYE TRACKING
        // ======================================================================

        const eyeSmooth =
          smoothFactor(
            deltaMs,
            82
          );

        eyeRef.current.x =
          lerp(
            eyeRef.current.x,
            targetEyeRef.current.x,
            eyeSmooth
          );

        eyeRef.current.y =
          lerp(
            eyeRef.current.y,
            targetEyeRef.current.y,
            eyeSmooth
          );

        // ======================================================================
        // EXPRESSIONS
        // ======================================================================

        const expressionSmooth =
          smoothFactor(
            deltaMs,
            115
          );

        expressionRef.current.open =
          lerp(
            expressionRef.current.open,
            expressionTargetRef.current.open,
            expressionSmooth
          );

        expressionRef.current.o =
          lerp(
            expressionRef.current.o,
            expressionTargetRef.current.o,
            expressionSmooth
          );

        // ======================================================================
        // BLINK
        // ======================================================================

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
            deltaMs *
            0.0085;

          if (
            blinkRef.current >=
            1
          ) {
            blinkRef.current =
              1;

            blinkStateRef.current =
              "opening";
          }
        }

        if (
          blinkStateRef.current ===
          "opening"
        ) {
          blinkRef.current -=
            deltaMs *
            0.0105;

          if (
            blinkRef.current <=
            0
          ) {
            blinkRef.current =
              0;

            blinkStateRef.current =
              "idle";

            nextBlinkRef.current =
              now +
              2600 +
              Math.random() *
                4200;
          }
        }

        // ======================================================================
        // ORGANIC IDLE MOTION
        //
        // Much slower + lower amplitude.
        // ======================================================================

        const bodyWave =
          smoothNoise(
            t,
            0.66,
            0.38,
            0.21,
            0.3
          );

        const bodyFloat =
          smoothNoise(
            t,
            0.29,
            0.17,
            0.09,
            1.8
          );

        const leafLeftWave =
          smoothNoise(
            t,
            0.52,
            0.31,
            0.16,
            0.7
          );

        const leafRightWave =
          smoothNoise(
            t,
            0.47,
            0.28,
            0.14,
            2.2
          );

        const stemWave =
          smoothNoise(
            t,
            0.42,
            0.25,
            0.13,
            1.2
          );

        // ======================================================================
        // MOTION VALUES
        // ======================================================================

        const motion: MascotMotion = {
          // Body floating.
          bodyBob:
            bodyFloat *
            size *
            0.0035,

          // Extremely subtle breathing.
          bodyScaleX:
            1 +
            bodyWave *
              0.0045,

          bodyScaleY:
            1 -
            bodyWave *
              0.0055,

          // Tiny body lean.
          bodyTilt:
            bodyWave *
            0.008,

          // Stem sways gently.
          stemBend:
            stemWave *
            size *
            0.010,

          // Leaves move independently.
          leftLeafRotation:
            leafLeftWave *
            0.022,

          rightLeafRotation:
            leafRightWave *
            0.019,

          // Slight vertical delay.
          leftLeafLift:
            leafLeftWave *
            size *
            0.0028,

          rightLeafLift:
            leafRightWave *
            size *
            0.0024,

          // Tiny leaf breathing.
          leftLeafScale:
            1 +
            leafLeftWave *
              0.004,

          rightLeafScale:
            1 +
            leafRightWave *
              0.0035,

          // Shadow follows breathing.
          shadowScale:
            1 +
            bodyWave *
              0.025,
        };

        // ======================================================================
        // DRAW
        // ======================================================================

        drawMascot(
          ctx,
          size,
          eyeRef.current,
          expressionRef.current,
          blinkRef.current,
          motion
        );

        raf =
          requestAnimationFrame(
            animate
          );
      };

    raf =
      requestAnimationFrame(
        animate
      );

    return () => {
      cancelAnimationFrame(
        raf
      );
    };
  }, [
    mounted,
    size,
    transitionMs,
    setupCanvas,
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
          expressionTimerRef.current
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
  // MASCOT
  // ==========================================================================

  const mascot = (
    <div
      ref={wrapperRef}
      onPointerEnter={() => {
        setExpression("open");
      }}
      onPointerLeave={() => {
        setExpression("smile");
      }}
      onClick={() => {
        setExpression(
          "o",
          850
        );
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

        zIndex: 999,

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
  );

  // ==========================================================================
  // PORTAL
  // ==========================================================================

  return createPortal(
    mascot,
    document.body
  );
}