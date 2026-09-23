"use client";

import { useEffect, useRef } from "react";

// ============================================================================
// TYPES
// ============================================================================

export type MascotState =
  | "calm"
  | "standby"
  | "happy"
  | "sad";

export interface PlantMascotProps {
  state?: MascotState;
  size?: number;
  onClick?: () => void;
}

// ============================================================================
// DESIGN SPACE
// ============================================================================
//
// Reference composition:
//
//              leaves
//             /     \
//              stem
//          ┌───────────┐
//          │   face    │
//          │  •     •  │
//          │    ◡      │
//          └───────────┘
//            \  body  /
//             arms
//             legs
//
// The important difference from the previous version:
// - head is smaller
// - body is shorter
// - leaves are higher
// - leaves point outward/upward
// - character occupies a narrower vertical silhouette
// - face is more compact
// - feet are short and rounded
//

const W = 250;
const H = 226;

// ============================================================================
// COLORS
// ============================================================================

const COLOR = {
  outline: "#165636",
  outlineDark: "#103F2C",

  green: "#24984D",
  greenDark: "#18733E",
  greenLight: "#35A95D",

  face: "#FFF7DF",
  white: "#FFFFFF",

  eye: "#15513A",
  eyeDark: "#0D3D2D",

  blush: "#F3A18C",

  tongue: "#EF8187",

  yellow: "#F5BC43",

  rain: "#55C5D7",

  shadow: "#72C590",
};

// ============================================================================
// UTILS
// ============================================================================

const clamp = (
  value: number,
  min: number,
  max: number
) =>
  Math.max(
    min,
    Math.min(max, value)
  );

const lerp = (
  a: number,
  b: number,
  t: number
) =>
  a + (b - a) * t;

function ellipse(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rx: number,
  ry: number,
  rotation = 0
) {
  ctx.beginPath();

  ctx.ellipse(
    x,
    y,
    rx,
    ry,
    rotation,
    0,
    Math.PI * 2
  );
}

function strokePath(
  ctx: CanvasRenderingContext2D,
  color: string,
  width: number
) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke();
}

function fillStroke(
  ctx: CanvasRenderingContext2D,
  fill: string,
  stroke: string,
  width: number
) {
  ctx.fillStyle = fill;
  ctx.fill();

  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke();
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  const r = Math.min(
    radius,
    width / 2,
    height / 2
  );

  ctx.beginPath();

  ctx.moveTo(
    x + r,
    y
  );

  ctx.lineTo(
    x + width - r,
    y
  );

  ctx.quadraticCurveTo(
    x + width,
    y,
    x + width,
    y + r
  );

  ctx.lineTo(
    x + width,
    y + height - r
  );

  ctx.quadraticCurveTo(
    x + width,
    y + height,
    x + width - r,
    y + height
  );

  ctx.lineTo(
    x + r,
    y + height
  );

  ctx.quadraticCurveTo(
    x,
    y + height,
    x,
    y + height - r
  );

  ctx.lineTo(
    x,
    y + r
  );

  ctx.quadraticCurveTo(
    x,
    y,
    x + r,
    y
  );

  ctx.closePath();
}

// ============================================================================
// ANIMATION STATE
// ============================================================================

interface AnimState {
  t: number;

  bob: number;
  tilt: number;

  headTilt: number;

  leafL: number;
  leafR: number;

  armL: number;
  armR: number;

  legL: number;
  legR: number;

  eyeScaleY: number;

  eyeX: number;
  eyeY: number;

  tear: number;
  rain: number;

  sparkle: number;
}

// ============================================================================
// LEFT LEAF
// ============================================================================
//
// Reference:
// left leaf grows from the center and points upper-left.
// It is relatively short and rounded.
//

function drawLeftLeaf(
  ctx: CanvasRenderingContext2D,
  sway: number
) {
  ctx.save();

  ctx.translate(
    124,
    84
  );

  ctx.rotate(
    -0.08 + sway
  );

  ctx.beginPath();

  ctx.moveTo(
    0,
    2
  );

  ctx.bezierCurveTo(
    -7,
    -4,
    -17,
    -15,
    -28,
    -20
  );

  ctx.bezierCurveTo(
    -38,
    -25,
    -47,
    -21,
    -50,
    -18
  );

  ctx.bezierCurveTo(
    -47,
    -8,
    -40,
    1,
    -30,
    5
  );

  ctx.bezierCurveTo(
    -19,
    8,
    -8,
    6,
    0,
    2
  );

  ctx.closePath();

  fillStroke(
    ctx,
    COLOR.green,
    COLOR.outline,
    3
  );

  // central vein
  ctx.beginPath();

  ctx.moveTo(
    0,
    2
  );

  ctx.quadraticCurveTo(
    -20,
    -7,
    -43,
    -18
  );

  strokePath(
    ctx,
    COLOR.greenDark,
    1.4
  );

  ctx.restore();
}

// ============================================================================
// RIGHT LEAF
// ============================================================================
//
// Reference right leaf points upper-right.
// It is NOT vertical.
//

function drawRightLeaf(
  ctx: CanvasRenderingContext2D,
  sway: number
) {
  ctx.save();

  ctx.translate(
    126,
    84
  );

  ctx.rotate(
    0.08 + sway
  );

  ctx.beginPath();

  ctx.moveTo(
    0,
    2
  );

  ctx.bezierCurveTo(
    8,
    -4,
    18,
    -15,
    29,
    -20
  );

  ctx.bezierCurveTo(
    39,
    -25,
    48,
    -21,
    51,
    -18
  );

  ctx.bezierCurveTo(
    48,
    -8,
    41,
    1,
    31,
    5
  );

  ctx.bezierCurveTo(
    20,
    8,
    8,
    6,
    0,
    2
  );

  ctx.closePath();

  fillStroke(
    ctx,
    COLOR.green,
    COLOR.outline,
    3
  );

  // central vein
  ctx.beginPath();

  ctx.moveTo(
    0,
    2
  );

  ctx.quadraticCurveTo(
    21,
    -7,
    45,
    -18
  );

  strokePath(
    ctx,
    COLOR.greenDark,
    1.4
  );

  ctx.restore();
}

// ============================================================================
// STEM
// ============================================================================

function drawStem(
  ctx: CanvasRenderingContext2D
) {
  ctx.save();

  // stem is behind the head
  ctx.beginPath();

  roundRect(
    ctx,
    121,
    68,
    8,
    23,
    4
  );

  fillStroke(
    ctx,
    COLOR.greenDark,
    COLOR.outline,
    2.4
  );

  ctx.restore();
}

// ============================================================================
// HEAD
// ============================================================================
//
// This is the biggest correction.
//
// Reference head:
// approximately 78px wide x 82px high.
//
// Previous version:
// too wide / too large.
//

function drawHead(
  ctx: CanvasRenderingContext2D,
  anim: AnimState
) {
  ctx.save();

  ctx.translate(
    125,
    126
  );

  ctx.rotate(
    anim.headTilt
  );

  // --------------------------------------------------------------------------
  // GREEN OUTER HEAD
  // --------------------------------------------------------------------------

  ctx.beginPath();

  ctx.moveTo(
    0,
    -43
  );

  ctx.bezierCurveTo(
    -25,
    -43,
    -40,
    -30,
    -42,
    -7
  );

  ctx.bezierCurveTo(
    -45,
    18,
    -34,
    39,
    -16,
    45
  );

  ctx.bezierCurveTo(
    -7,
    48,
    7,
    48,
    16,
    45
  );

  ctx.bezierCurveTo(
    34,
    39,
    45,
    18,
    42,
    -7
  );

  ctx.bezierCurveTo(
    40,
    -30,
    25,
    -43,
    0,
    -43
  );

  ctx.closePath();

  fillStroke(
    ctx,
    COLOR.green,
    COLOR.outline,
    3.5
  );

  // --------------------------------------------------------------------------
  // FACE
  // --------------------------------------------------------------------------

  ctx.beginPath();

  ctx.moveTo(
    -29,
    -28
  );

  // top-left
  ctx.bezierCurveTo(
    -22,
    -33,
    -14,
    -34,
    -8,
    -33
  );

  // indentation under stem
  ctx.bezierCurveTo(
    -4,
    -32,
    -3,
    -28,
    0,
    -27
  );

  ctx.bezierCurveTo(
    3,
    -28,
    4,
    -32,
    8,
    -33
  );

  // top-right
  ctx.bezierCurveTo(
    14,
    -34,
    22,
    -33,
    29,
    -28
  );

  // right
  ctx.bezierCurveTo(
    34,
    -19,
    35,
    -7,
    34,
    5
  );

  ctx.bezierCurveTo(
    33,
    25,
    20,
    37,
    7,
    39
  );

  // bottom
  ctx.bezierCurveTo(
    3,
    40,
    -3,
    40,
    -7,
    39
  );

  ctx.bezierCurveTo(
    -20,
    37,
    -33,
    25,
    -34,
    5
  );

  ctx.bezierCurveTo(
    -35,
    -7,
    -34,
    -19,
    -29,
    -28
  );

  ctx.closePath();

  ctx.fillStyle =
    COLOR.face;

  ctx.fill();

  // --------------------------------------------------------------------------
  // SUBTLE FACE EDGE
  // --------------------------------------------------------------------------

  ctx.save();

  ctx.globalAlpha = 0.12;

  ctx.strokeStyle =
    "#D6CFBA";

  ctx.lineWidth = 1;

  ctx.stroke();

  ctx.restore();

  // --------------------------------------------------------------------------
  // SMALL TOP GREEN CAP / STEM CONNECTION
  // --------------------------------------------------------------------------

  ctx.beginPath();

  ctx.moveTo(
    -8,
    -39
  );

  ctx.quadraticCurveTo(
    0,
    -34,
    8,
    -39
  );

  ctx.lineTo(
    6,
    -44
  );

  ctx.lineTo(
    -6,
    -44
  );

  ctx.closePath();

  ctx.fillStyle =
    COLOR.green;

  ctx.fill();

  ctx.restore();
}

// ============================================================================
// EYE
// ============================================================================

function drawEye(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  targetX: number,
  targetY: number,
  scaleY: number
) {
  const px =
    x +
    clamp(targetX, -1, 1) *
      1.5;

  const py =
    y +
    clamp(targetY, -1, 1) *
      1.1;

  ellipse(
    ctx,
    px,
    py,
    4.5,
    6.8 * scaleY
  );

  ctx.fillStyle =
    COLOR.eye;

  ctx.fill();

  // lower dark area
  ctx.save();

  ctx.globalAlpha = 0.25;

  ellipse(
    ctx,
    px,
    py + 1.5,
    3.5,
    5.2 * scaleY
  );

  ctx.fillStyle =
    COLOR.eyeDark;

  ctx.fill();

  ctx.restore();

  // highlight
  ctx.beginPath();

  ctx.arc(
    px - 1.2,
    py - 2.2,
    1.35,
    0,
    Math.PI * 2
  );

  ctx.fillStyle =
    COLOR.white;

  ctx.fill();
}

// ============================================================================
// CLOSED EYE
// ============================================================================

function drawClosedEye(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  happy = false
) {
  ctx.beginPath();

  if (happy) {
    ctx.moveTo(
      x - 4.8,
      y + 1
    );

    ctx.quadraticCurveTo(
      x,
      y - 3,
      x + 4.8,
      y + 1
    );
  } else {
    ctx.moveTo(
      x - 4.8,
      y
    );

    ctx.quadraticCurveTo(
      x,
      y + 2.5,
      x + 4.8,
      y
    );
  }

  strokePath(
    ctx,
    COLOR.eyeDark,
    2
  );
}

// ============================================================================
// EYEBROWS
// ============================================================================

function drawEyebrows(
  ctx: CanvasRenderingContext2D,
  state: MascotState
) {
  if (
    state === "calm" ||
    state === "standby"
  ) {
    return;
  }

  ctx.beginPath();

  ctx.moveTo(
    103,
    103
  );

  ctx.quadraticCurveTo(
    108,
    100,
    112,
    103
  );

  ctx.moveTo(
    138,
    103
  );

  ctx.quadraticCurveTo(
    143,
    100,
    147,
    103
  );

  strokePath(
    ctx,
    COLOR.eyeDark,
    1.6
  );
}

// ============================================================================
// BLUSH
// ============================================================================

function drawBlush(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  alpha: number
) {
  ctx.save();

  ctx.globalAlpha =
    alpha;

  ellipse(
    ctx,
    x,
    y,
    7,
    4
  );

  ctx.fillStyle =
    COLOR.blush;

  ctx.fill();

  ctx.restore();
}

// ============================================================================
// MOUTH
// ============================================================================

function drawMouth(
  ctx: CanvasRenderingContext2D,
  state: MascotState
) {
  const x = 125;
  const y = 140;

  // --------------------------------------------------------------------------
  // HAPPY / STANDBY
  // --------------------------------------------------------------------------

  if (
    state === "standby" ||
    state === "happy"
  ) {
    ctx.beginPath();

    ctx.moveTo(
      x - 7,
      y - 1
    );

    ctx.quadraticCurveTo(
      x,
      y + 4,
      x + 7,
      y - 1
    );

    ctx.bezierCurveTo(
      x + 6,
      y + 7,
      x + 3,
      y + 9,
      x,
      y + 9
    );

    ctx.bezierCurveTo(
      x - 3,
      y + 9,
      x - 6,
      y + 7,
      x - 7,
      y - 1
    );

    ctx.closePath();

    ctx.fillStyle =
      COLOR.eyeDark;

    ctx.fill();

    // tongue
    ctx.beginPath();

    ctx.ellipse(
      x,
      y + 6,
      3.8,
      2.2,
      0,
      Math.PI,
      Math.PI * 2
    );

    ctx.fillStyle =
      COLOR.tongue;

    ctx.fill();

    return;
  }

  // --------------------------------------------------------------------------
  // SAD
  // --------------------------------------------------------------------------

  if (state === "sad") {
    ctx.beginPath();

    ctx.moveTo(
      x - 6,
      y + 5
    );

    ctx.quadraticCurveTo(
      x,
      y - 1,
      x + 6,
      y + 5
    );

    strokePath(
      ctx,
      COLOR.eyeDark,
      2
    );

    return;
  }

  // --------------------------------------------------------------------------
  // CALM
  // --------------------------------------------------------------------------

  ctx.beginPath();

  ctx.moveTo(
    x - 5,
    y
  );

  ctx.quadraticCurveTo(
    x,
    y + 4,
    x + 5,
    y
  );

  strokePath(
    ctx,
    COLOR.eyeDark,
    2
  );
}

// ============================================================================
// FACE
// ============================================================================

function drawFace(
  ctx: CanvasRenderingContext2D,
  state: MascotState,
  anim: AnimState
) {
  drawEyebrows(
    ctx,
    state
  );

  // eyes
  if (
    state === "calm" ||
    state === "happy"
  ) {
    drawClosedEye(
      ctx,
      108,
      114,
      state === "happy"
    );

    drawClosedEye(
      ctx,
      142,
      114,
      state === "happy"
    );
  } else {
    drawEye(
      ctx,
      108,
      113,
      anim.eyeX,
      state === "sad"
        ? 0.6
        : anim.eyeY,
      anim.eyeScaleY
    );

    drawEye(
      ctx,
      142,
      113,
      anim.eyeX,
      state === "sad"
        ? 0.6
        : anim.eyeY,
      anim.eyeScaleY
    );
  }

  // blush
  drawBlush(
    ctx,
    96,
    134,
    state === "sad"
      ? 0.2
      : state === "happy"
        ? 0.95
        : 0.8
  );

  drawBlush(
    ctx,
    154,
    134,
    state === "sad"
      ? 0.2
      : state === "happy"
        ? 0.95
        : 0.8
  );

  drawMouth(
    ctx,
    state
  );
}

// ============================================================================
// ARM
// ============================================================================

function drawArm(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  side: number,
  rotation: number
) {
  ctx.save();

  ctx.translate(
    x,
    y
  );

  ctx.rotate(
    rotation
  );

  // short rounded arm
  ctx.beginPath();

  ctx.moveTo(
    0,
    0
  );

  ctx.bezierCurveTo(
    side * 4,
    3,
    side * 7,
    8,
    side * 5,
    13
  );

  ctx.bezierCurveTo(
    side * 4,
    16,
    side * 1,
    16,
    -side * 2,
    14
  );

  ctx.bezierCurveTo(
    -side * 1,
    8,
    -side * 1,
    4,
    0,
    0
  );

  ctx.closePath();

  fillStroke(
    ctx,
    COLOR.green,
    COLOR.outline,
    2
  );

  // hand
  ellipse(
    ctx,
    side * 5,
    14,
    5,
    4.5
  );

  fillStroke(
    ctx,
    COLOR.green,
    COLOR.outline,
    1.8
  );

  ctx.restore();
}

// ============================================================================
// LEG
// ============================================================================

function drawLeg(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  side: number,
  rotation: number
) {
  ctx.save();

  ctx.translate(
    x,
    y
  );

  ctx.rotate(
    rotation
  );

  // short leg
  roundRect(
    ctx,
    -4,
    0,
    8,
    15,
    3.5
  );

  fillStroke(
    ctx,
    COLOR.greenDark,
    COLOR.outline,
    2
  );

  // foot
  ellipse(
    ctx,
    side * 2,
    16,
    6,
    3.8
  );

  fillStroke(
    ctx,
    COLOR.greenDark,
    COLOR.outline,
    1.8
  );

  ctx.restore();
}

// ============================================================================
// BODY
// ============================================================================
//
// Reference body is compact.
// It starts immediately below head.
//

function drawBody(
  ctx: CanvasRenderingContext2D,
  anim: AnimState
) {
  ctx.save();

  ctx.translate(
    0,
    anim.bob
  );

  ctx.rotate(
    anim.tilt
  );

  // --------------------------------------------------------------------------
  // TORSO
  // --------------------------------------------------------------------------

  ctx.beginPath();

  ctx.moveTo(
    106,
    158
  );

  ctx.bezierCurveTo(
    109,
    153,
    117,
    151,
    125,
    151
  );

  ctx.bezierCurveTo(
    133,
    151,
    141,
    153,
    144,
    158
  );

  ctx.lineTo(
    142,
    187
  );

  ctx.bezierCurveTo(
    138,
    193,
    112,
    193,
    108,
    187
  );

  ctx.closePath();

  fillStroke(
    ctx,
    COLOR.green,
    COLOR.outline,
    2.6
  );

  // --------------------------------------------------------------------------
  // CHEST LOGO
  // --------------------------------------------------------------------------

  ctx.beginPath();

  ctx.moveTo(
    125,
    172
  );

  ctx.bezierCurveTo(
    121,
    168,
    118,
    170,
    125,
    178
  );

  ctx.bezierCurveTo(
    132,
    170,
    129,
    168,
    125,
    172
  );

  ctx.fillStyle =
    COLOR.white;

  ctx.fill();

  // --------------------------------------------------------------------------
  // ARMS
  // --------------------------------------------------------------------------

  drawArm(
    ctx,
    103,
    162,
    -1,
    anim.armL
  );

  drawArm(
    ctx,
    147,
    162,
    1,
    anim.armR
  );

  // --------------------------------------------------------------------------
  // LEGS
  // --------------------------------------------------------------------------

  drawLeg(
    ctx,
    115,
    185,
    -1,
    anim.legL
  );

  drawLeg(
    ctx,
    135,
    185,
    1,
    anim.legR
  );

  ctx.restore();
}

// ============================================================================
// SHADOW
// ============================================================================

function drawShadow(
  ctx: CanvasRenderingContext2D,
  bob: number
) {
  const scale =
    1 -
    Math.abs(bob) *
      0.025;

  ctx.save();

  ctx.globalAlpha = 0.7;

  ellipse(
    ctx,
    125,
    204,
    40 * scale,
    4
  );

  ctx.fillStyle =
    COLOR.shadow;

  ctx.fill();

  ctx.restore();
}

// ============================================================================
// STANDBY MARKS
// ============================================================================

function drawStandbyMarks(
  ctx: CanvasRenderingContext2D,
  anim: AnimState
) {
  const pulse =
    0.88 +
    Math.sin(
      anim.t * 2.4
    ) *
      0.08;

  ctx.save();

  ctx.globalAlpha =
    pulse;

  ctx.strokeStyle =
    COLOR.yellow;

  ctx.lineWidth = 2;

  ctx.lineCap = "round";

  // --------------------------------------------------------------------------
  // LEFT YELLOW MARKS
  // --------------------------------------------------------------------------

  ctx.beginPath();

  ctx.moveTo(
    77,
    94
  );

  ctx.lineTo(
    81,
    96
  );

  ctx.moveTo(
    80,
    88
  );

  ctx.lineTo(
    84,
    91
  );

  ctx.moveTo(
    85,
    85
  );

  ctx.lineTo(
    87,
    89
  );

  // --------------------------------------------------------------------------
  // RIGHT YELLOW MARKS
  // --------------------------------------------------------------------------

  ctx.moveTo(
    173,
    94
  );

  ctx.lineTo(
    169,
    96
  );

  ctx.moveTo(
    170,
    88
  );

  ctx.lineTo(
    166,
    91
  );

  ctx.moveTo(
    165,
    85
  );

  ctx.lineTo(
    163,
    89
  );

  ctx.stroke();

  ctx.restore();

  // --------------------------------------------------------------------------
  // LEFT MOTION LINES
  // --------------------------------------------------------------------------

  drawMotionLine(
    ctx,
    73,
    117,
    69,
    139
  );

  drawMotionLine(
    ctx,
    82,
    112,
    78,
    143
  );

  // --------------------------------------------------------------------------
  // RIGHT MOTION LINES
  // --------------------------------------------------------------------------

  drawMotionLine(
    ctx,
    177,
    117,
    181,
    139
  );

  drawMotionLine(
    ctx,
    168,
    112,
    172,
    143
  );
}

function drawMotionLine(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number
) {
  ctx.beginPath();

  ctx.moveTo(
    x1,
    y1
  );

  ctx.quadraticCurveTo(
    x1 - (x1 - x2) * 0.5,
    y1 + 5,
    x2,
    y2
  );

  strokePath(
    ctx,
    COLOR.outline,
    2
  );
}

// ============================================================================
// TEARS
// ============================================================================

function drawTears(
  ctx: CanvasRenderingContext2D,
  anim: AnimState
) {
  const eyes = [
    {
      x: 108,
      y: 118,
      delay: 0
    },
    {
      x: 142,
      y: 118,
      delay: 0.5
    }
  ];

  eyes.forEach(
    (eye) => {
      const p =
        (
          anim.tear +
          eye.delay
        ) % 1;

      const y =
        lerp(
          eye.y,
          151,
          p
        );

      ctx.save();

      ctx.globalAlpha =
        1 - p * 0.4;

      ctx.beginPath();

      ctx.moveTo(
        eye.x,
        y - 2
      );

      ctx.bezierCurveTo(
        eye.x - 2,
        y + 2,
        eye.x - 2,
        y + 5,
        eye.x,
        y + 7
      );

      ctx.bezierCurveTo(
        eye.x + 2,
        y + 5,
        eye.x + 2,
        y + 2,
        eye.x,
        y - 2
      );

      ctx.fillStyle =
        COLOR.rain;

      ctx.fill();

      ctx.restore();
    }
  );
}

// ============================================================================
// RAIN
// ============================================================================

function drawRain(
  ctx: CanvasRenderingContext2D,
  anim: AnimState
) {
  const drops = [
    [91, 76],
    [106, 72],
    [121, 77],
    [136, 72],
    [151, 77],
    [165, 83]
  ];

  drops.forEach(
    ([x, start], index) => {
      const p =
        (
          anim.rain +
          index * 0.16
        ) % 1;

      const y =
        lerp(
          start,
          185,
          p
        );

      ctx.save();

      ctx.globalAlpha =
        p > 0.88
          ? 0
          : 0.65;

      ctx.beginPath();

      ctx.moveTo(
        x,
        y
      );

      ctx.lineTo(
        x,
        y + 7
      );

      strokePath(
        ctx,
        COLOR.rain,
        1.5
      );

      ctx.restore();
    }
  );
}

// ============================================================================
// SPARKLE
// ============================================================================

function drawSparkle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  alpha: number
) {
  ctx.save();

  ctx.globalAlpha =
    alpha;

  ctx.beginPath();

  ctx.moveTo(
    x,
    y - r
  );

  ctx.quadraticCurveTo(
    x + r * 0.2,
    y - r * 0.2,
    x + r,
    y
  );

  ctx.quadraticCurveTo(
    x + r * 0.2,
    y + r * 0.2,
    x,
    y + r
  );

  ctx.quadraticCurveTo(
    x - r * 0.2,
    y + r * 0.2,
    x - r,
    y
  );

  ctx.quadraticCurveTo(
    x - r * 0.2,
    y - r * 0.2,
    x,
    y - r
  );

  ctx.closePath();

  fillStroke(
    ctx,
    COLOR.yellow,
    COLOR.yellow,
    1.2
  );

  ctx.restore();
}

// ============================================================================
// MAIN DRAW
// ============================================================================

function drawMascot(
  ctx: CanvasRenderingContext2D,
  state: MascotState,
  anim: AnimState
) {
  ctx.clearRect(
    0,
    0,
    W,
    H
  );

  // --------------------------------------------------------------------------
  // SHADOW
  // --------------------------------------------------------------------------

  drawShadow(
    ctx,
    anim.bob
  );

  // --------------------------------------------------------------------------
  // LEAVES + STEM
  //
  // Must be behind head.
  // --------------------------------------------------------------------------

  drawStem(
    ctx
  );

  drawLeftLeaf(
    ctx,
    anim.leafL
  );

  drawRightLeaf(
    ctx,
    anim.leafR
  );

  // --------------------------------------------------------------------------
  // BODY
  // --------------------------------------------------------------------------

  drawBody(
    ctx,
    anim
  );

  // --------------------------------------------------------------------------
  // HEAD
  // --------------------------------------------------------------------------

  drawHead(
    ctx,
    anim
  );

  // --------------------------------------------------------------------------
  // FACE
  // --------------------------------------------------------------------------

  drawFace(
    ctx,
    state,
    anim
  );

  // --------------------------------------------------------------------------
  // SAD
  // --------------------------------------------------------------------------

  if (
    state === "sad"
  ) {
    drawTears(
      ctx,
      anim
    );

    drawRain(
      ctx,
      anim
    );
  }

  // --------------------------------------------------------------------------
  // STANDBY
  // --------------------------------------------------------------------------

  if (
    state === "standby"
  ) {
    drawStandbyMarks(
      ctx,
      anim
    );
  }

  // --------------------------------------------------------------------------
  // HAPPY
  // --------------------------------------------------------------------------

  if (
    state === "happy"
  ) {
    const pulse =
      (
        Math.sin(
          anim.sparkle *
            Math.PI *
            2
        ) + 1
      ) / 2;

    drawSparkle(
      ctx,
      83,
      91,
      4,
      0.5 +
        pulse * 0.4
    );

    drawSparkle(
      ctx,
      167,
      91,
      4,
      0.5 +
        pulse * 0.4
    );

    drawSparkle(
      ctx,
      75,
      112,
      2.5,
      0.4 +
        pulse * 0.3
    );

    drawSparkle(
      ctx,
      175,
      112,
      2.5,
      0.4 +
        pulse * 0.3
    );
  }
}

// ============================================================================
// ANIMATION
// ============================================================================

function buildAnim(
  t: number,
  state: MascotState,
  eyeTarget: {
    x: number;
    y: number;
  }
): AnimState {
  // --------------------------------------------------------------------------
  // BLINK
  // --------------------------------------------------------------------------

  const blinkTime =
    t % 4.6;

  let eyeScaleY = 1;

  if (
    blinkTime < 0.07
  ) {
    eyeScaleY =
      1 -
      blinkTime / 0.07;
  } else if (
    blinkTime < 0.14
  ) {
    eyeScaleY =
      (blinkTime - 0.07) /
      0.07;
  }

  const anim: AnimState = {
    t,

    bob:
      Math.sin(t * 1.7) *
      1,

    tilt:
      Math.sin(t * 1.1) *
      0.006,

    headTilt:
      Math.sin(t * 0.8) *
      0.008,

    leafL:
      Math.sin(t * 1.25) *
      0.025,

    leafR:
      Math.sin(
        t * 1.25 +
          0.25
      ) *
      0.025,

    armL:
      Math.sin(t * 1.5) *
      0.035,

    armR:
      Math.sin(
        t * 1.5 +
          Math.PI
      ) *
      0.035,

    legL:
      Math.sin(t * 1.5) *
      0.015,

    legR:
      Math.sin(
        t * 1.5 +
          Math.PI
      ) *
      0.015,

    eyeScaleY,

    eyeX:
      eyeTarget.x,

    eyeY:
      eyeTarget.y,

    tear:
      (t * 0.55) % 1,

    rain:
      (t * 0.42) % 1,

    sparkle:
      (t * 0.75) % 1
  };

  // --------------------------------------------------------------------------
  // CALM
  // --------------------------------------------------------------------------

  if (
    state === "calm"
  ) {
    anim.bob =
      Math.sin(
        t * 0.95
      ) *
      0.7;

    anim.tilt =
      Math.sin(
        t * 0.65
      ) *
      0.005;

    anim.headTilt =
      Math.sin(
        t * 0.65
      ) *
      0.006;

    anim.leafL =
      Math.sin(
        t * 0.8
      ) *
      0.015;

    anim.leafR =
      Math.sin(
        t * 0.8 +
          0.25
      ) *
      0.015;
  }

  // --------------------------------------------------------------------------
  // STANDBY
  // --------------------------------------------------------------------------

  if (
    state === "standby"
  ) {
    anim.bob =
      Math.sin(
        t * 1.65
      ) *
      0.9;

    anim.tilt =
      Math.sin(
        t * 1.05
      ) *
      0.006;

    anim.headTilt =
      Math.sin(
        t * 0.8
      ) *
      0.008;

    anim.leafL =
      Math.sin(
        t * 1.25
      ) *
      0.025;

    anim.leafR =
      Math.sin(
        t * 1.25 +
          0.25
      ) *
      0.025;

    anim.armL =
      Math.sin(
        t * 1.5
      ) *
      0.025;

    anim.armR =
      Math.sin(
        t * 1.5 +
          Math.PI
      ) *
      0.025;

    anim.legL =
      Math.sin(
        t * 1.5
      ) *
      0.012;

    anim.legR =
      Math.sin(
        t * 1.5 +
          Math.PI
      ) *
      0.012;
  }

  // --------------------------------------------------------------------------
  // HAPPY
  // --------------------------------------------------------------------------

  if (
    state === "happy"
  ) {
    const jump =
      Math.abs(
        Math.sin(
          t * 2.7
        )
      );

    anim.bob =
      -jump * 5;

    anim.tilt =
      Math.sin(
        t * 3.6
      ) *
      0.03;

    anim.headTilt =
      Math.sin(
        t * 3.1
      ) *
      0.022;

    anim.leafL =
      Math.sin(
        t * 4
      ) *
      0.06;

    anim.leafR =
      Math.sin(
        t * 4 +
          0.3
      ) *
      0.06;

    anim.armL =
      Math.sin(
        t * 4.4
      ) *
      0.14;

    anim.armR =
      Math.sin(
        t * 4.4 +
          Math.PI
      ) *
      0.14;

    anim.legL =
      Math.sin(
        t * 3.8
      ) *
      0.06;

    anim.legR =
      Math.sin(
        t * 3.8 +
          Math.PI
      ) *
      0.06;
  }

  // --------------------------------------------------------------------------
  // SAD
  // --------------------------------------------------------------------------

  if (
    state === "sad"
  ) {
    anim.bob =
      Math.sin(
        t * 0.65
      ) *
        0.7 -
      0.7;

    anim.tilt =
      Math.sin(
        t * 0.5
      ) *
      0.016;

    anim.headTilt =
      Math.sin(
        t * 0.55
      ) *
      0.016;

    anim.leafL =
      Math.sin(
        t * 0.55
      ) *
      0.014;

    anim.leafR =
      Math.sin(
        t * 0.55 +
          0.25
      ) *
      0.014;
  }

  return anim;
}

// ============================================================================
// COMPONENT
// ============================================================================

export default function PlantMascot({
  state = "standby",
  size = 200,
  onClick,
}: PlantMascotProps) {
  const canvasRef =
    useRef<HTMLCanvasElement>(null);

  const rafRef =
    useRef<number | null>(
      null
    );

  const startRef =
    useRef<number | null>(
      null
    );

  // --------------------------------------------------------------------------
  // CURRENT EYE POSITION
  // --------------------------------------------------------------------------

  const eyeRef =
    useRef({
      x: 0,
      y: 0
    });

  // --------------------------------------------------------------------------
  // TARGET EYE POSITION
  // --------------------------------------------------------------------------

  const eyeTargetRef =
    useRef({
      x: 0,
      y: 0
    });

  // --------------------------------------------------------------------------
  // EYE TRACKING
  // --------------------------------------------------------------------------

  useEffect(() => {
    const handleMouseMove = (
      event: MouseEvent
    ) => {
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
        rect.height * 0.5;

      const dx =
        event.clientX -
        centerX;

      const dy =
        event.clientY -
        centerY;

      const distance =
        Math.sqrt(
          dx * dx +
            dy * dy
        ) || 1;

      const strength =
        clamp(
          distance / 350,
          0,
          1
        );

      eyeTargetRef.current = {
        x:
          (dx / distance) *
          strength,

        y:
          (dy / distance) *
          strength
      };
    };

    window.addEventListener(
      "mousemove",
      handleMouseMove
    );

    return () => {
      window.removeEventListener(
        "mousemove",
        handleMouseMove
      );
    };
  }, []);

  // --------------------------------------------------------------------------
  // CANVAS
  // --------------------------------------------------------------------------

  useEffect(() => {
    const canvas =
      canvasRef.current;

    if (!canvas) {
      return;
    }

    const ctx =
      canvas.getContext(
        "2d",
        {
          alpha: true,
          desynchronized: true
        }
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

    // ------------------------------------------------------------------------
    // KEEP DESIGN RATIO
    // ------------------------------------------------------------------------

    const scale =
      Math.min(
        size / W,
        size / H
      );

    const offsetX =
      (
        size -
        W * scale
      ) / 2;

    const offsetY =
      (
        size -
        H * scale
      ) / 2;

    ctx.setTransform(
      dpr * scale,
      0,
      0,
      dpr * scale,
      dpr * offsetX,
      dpr * offsetY
    );

    startRef.current =
      null;

    const render = (
      timestamp: number
    ) => {
      if (
        startRef.current ===
        null
      ) {
        startRef.current =
          timestamp;
      }

      const t =
        (
          timestamp -
          startRef.current
        ) / 1000;

      // ----------------------------------------------------------------------
      // SMOOTH EYE
      // ----------------------------------------------------------------------

      eyeRef.current.x +=
        (
          eyeTargetRef.current.x -
          eyeRef.current.x
        ) *
        0.075;

      eyeRef.current.y +=
        (
          eyeTargetRef.current.y -
          eyeRef.current.y
        ) *
        0.075;

      // ----------------------------------------------------------------------
      // BUILD ANIMATION
      // ----------------------------------------------------------------------

      const anim =
        buildAnim(
          t,
          state,
          eyeRef.current
        );

      // ----------------------------------------------------------------------
      // DRAW
      // ----------------------------------------------------------------------

      drawMascot(
        ctx,
        state,
        anim
      );

      rafRef.current =
        requestAnimationFrame(
          render
        );
    };

    rafRef.current =
      requestAnimationFrame(
        render
      );

    return () => {
      if (
        rafRef.current !==
        null
      ) {
        cancelAnimationFrame(
          rafRef.current
        );
      }
    };
  }, [
    size,
    state
  ]);

  // ==========================================================================
  // JSX
  // ==========================================================================

  return (
    <div
      onClick={onClick}
      title="Hi! I'm Sprout 🌱"
      style={{
        width: size,
        height: size,
        display: "inline-block",
        lineHeight: 0,
        cursor: onClick
          ? "pointer"
          : "default",
        userSelect: "none"
      }}
    >
      <canvas
        ref={canvasRef}
        aria-label="Plant mascot"
        style={{
          width: size,
          height: size,
          display: "block"
        }}
      />
    </div>
  );
}