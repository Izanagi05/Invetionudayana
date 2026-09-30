import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { CSSProperties } from "react";

type PlantMascotProps = {
  spriteWidth?: number;
  expressionRows?: number;
  expressionCols?: number;
  expressionDuration?: number;
};

type Sprite = {
  row: number;
  column: number;
};

type FaceAnim =
  | "stretch"
  | "jelly"
  | "bounce"
  | "wobble"
  | "pop";

// -----------------------------------------------------------------------------
// CONSTANTS
// -----------------------------------------------------------------------------

const DIR_SPRITES: Sprite[] = [
  { row: 1, column: 1 },
  { row: 1, column: 2 },
  { row: 1, column: 3 },
  { row: 2, column: 1 },
  { row: 2, column: 2 },
  { row: 2, column: 3 },
  { row: 3, column: 1 },
  { row: 3, column: 2 },
  { row: 3, column: 3 },
];

const FACE_ANIMS: FaceAnim[] = [
  "stretch",
  "jelly",
  "bounce",
  "wobble",
  "pop",
];

const ANIMATION_MS = 420;
const MOUSE_DEAD_ZONE = 60;
const MOUSE_LERP = 0.14;

// -----------------------------------------------------------------------------
// HELPERS
// -----------------------------------------------------------------------------

const getDirSrc = (row: number, col: number) =>
  `/spritesmascot/row-${row}-column-${col}.webp`;

const getExprSrc = (row: number, col: number) =>
  `/spritesmascot/face/row-${row}-column-${col}.png`;

const randomFrom = <T,>(items: T[]): T | null => {
  if (!items.length) return null;
  return items[Math.floor(Math.random() * items.length)] ?? null;
};

// -----------------------------------------------------------------------------
// COMPONENT
// -----------------------------------------------------------------------------

export default function PlantMascot({
  spriteWidth = 500,
  expressionRows = 3,
  expressionCols = 3,
  expressionDuration = 1500,
}: PlantMascotProps) {
  const mascotRef = useRef<HTMLDivElement | null>(null);

  const currentX = useRef(0);
  const currentY = useRef(0);
  const targetX = useRef(0);
  const targetY = useRef(0);

  const rafRef = useRef<number | null>(null);
  const exprTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const lastExprRef = useRef<Sprite | null>(null);
  const lastAnimRef = useRef<FaceAnim | null>(null);

  const [dirSprite, setDirSprite] = useState<Sprite>({
    row: 2,
    column: 2,
  });

  const [exprSprite, setExprSprite] = useState<Sprite | null>(null);
  const [allLoaded, setAllLoaded] = useState(false);

  const [faceAnim, setFaceAnim] = useState<FaceAnim>("stretch");
  const [animKey, setAnimKey] = useState(0);

  // Hanya gerakan vertikal.
  // Tidak ada translateX supaya mascot tetap di tempat.
  const [offsetY, setOffsetY] = useState(0);
  const [offsetRotate, setOffsetRotate] = useState(0);

  // ---------------------------------------------------------------------------
  // EXPRESSION SPRITES
  // ---------------------------------------------------------------------------

  const expressionSprites = useMemo<Sprite[]>(() => {
    const rows = Math.max(1, Math.floor(Number(expressionRows) || 1));
    const cols = Math.max(1, Math.floor(Number(expressionCols) || 1));

    return Array.from({ length: rows * cols }, (_, index) => ({
      row: Math.floor(index / cols) + 1,
      column: (index % cols) + 1,
    }));
  }, [expressionRows, expressionCols]);

  // ---------------------------------------------------------------------------
  // PRELOAD
  // ---------------------------------------------------------------------------

  useEffect(() => {
    const srcs = [
      ...DIR_SPRITES.map(({ row, column }) =>
        getDirSrc(row, column)
      ),
      ...expressionSprites.map(({ row, column }) =>
        getExprSrc(row, column)
      ),
    ];

    if (!srcs.length) {
      setAllLoaded(true);
      return;
    }

    let loaded = 0;
    let cancelled = false;

    const done = () => {
      loaded += 1;

      if (!cancelled && loaded >= srcs.length) {
        setAllLoaded(true);
      }
    };

    const images = srcs.map((src) => {
      const img = new Image();

      img.onload = done;
      img.onerror = done;
      img.src = src;

      return img;
    });

    return () => {
      cancelled = true;

      images.forEach((img) => {
        img.onload = null;
        img.onerror = null;
      });
    };
  }, [expressionSprites]);

  // ---------------------------------------------------------------------------
  // CLICK / FACE CHANGE
  // ---------------------------------------------------------------------------

  const handleClick = useCallback(() => {
    if (!expressionSprites.length) return;

    // -------------------------------------------------------------------------
    // RANDOM FACE
    // -------------------------------------------------------------------------

    let nextFace = randomFrom(expressionSprites);

    if (!nextFace) return;

    for (let i = 0; i < 10; i++) {
      const previous = lastExprRef.current;

      if (
        !previous ||
        nextFace.row !== previous.row ||
        nextFace.column !== previous.column
      ) {
        break;
      }

      const another = randomFrom(expressionSprites);

      if (another) {
        nextFace = another;
      }
    }

    // -------------------------------------------------------------------------
    // RANDOM ANIMATION
    // -------------------------------------------------------------------------

    let nextAnim = randomFrom(FACE_ANIMS) ?? "stretch";

    if (
      FACE_ANIMS.length > 1 &&
      nextAnim === lastAnimRef.current
    ) {
      const alternatives = FACE_ANIMS.filter(
        (anim) => anim !== lastAnimRef.current
      );

      nextAnim = randomFrom(alternatives) ?? "stretch";
    }

    // -------------------------------------------------------------------------
    // RANDOM VERTICAL MOTION
    // -------------------------------------------------------------------------

    // Hanya naik/turun sedikit.
    // Tidak ada perpindahan horizontal.
    setOffsetY(
      Math.round((Math.random() - 0.5) * 8)
    );

    setOffsetRotate(
      Math.round((Math.random() - 0.5) * 4)
    );

    lastExprRef.current = nextFace;
    lastAnimRef.current = nextAnim;

    setExprSprite(nextFace);
    setFaceAnim(nextAnim);

    // Restart animation
    setAnimKey((value) => value + 1);

    // -------------------------------------------------------------------------
    // EXPRESSION TIMER
    // -------------------------------------------------------------------------

    if (exprTimerRef.current) {
      clearTimeout(exprTimerRef.current);
    }

    exprTimerRef.current = setTimeout(() => {
      setExprSprite(null);
      lastExprRef.current = null;
    }, expressionDuration);
  }, [expressionSprites, expressionDuration]);

  // ---------------------------------------------------------------------------
  // MOUSE TRACKING
  // ---------------------------------------------------------------------------

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      const element = mascotRef.current;

      if (!element) return;

      const rect = element.getBoundingClientRect();

      targetX.current =
        event.clientX - (rect.left + rect.width / 2);

      targetY.current =
        event.clientY - (rect.top + rect.height / 2);
    };

    const onLeave = () => {
      targetX.current = 0;
      targetY.current = 0;
    };

    window.addEventListener("mousemove", onMove, {
      passive: true,
    });

    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  // ---------------------------------------------------------------------------
  // DIRECTION LOOP
  // ---------------------------------------------------------------------------

  useEffect(() => {
    const tick = () => {
      currentX.current +=
        (targetX.current - currentX.current) * MOUSE_LERP;

      currentY.current +=
        (targetY.current - currentY.current) * MOUSE_LERP;

      const x = currentX.current;
      const y = currentY.current;

      const distance = Math.hypot(x, y);

      if (distance < MOUSE_DEAD_ZONE) {
        setDirSprite((prev) =>
          prev.row === 2 && prev.column === 2
            ? prev
            : { row: 2, column: 2 }
        );
      } else {
        const nx =
          x / Math.max(1, Math.abs(y), 120);

        const ny =
          y / Math.max(1, Math.abs(x), 120);

        const threshold = 0.35;

        const next = {
          column: nx < -threshold ? 1 : nx > threshold ? 3 : 2,
          row: ny < -threshold ? 1 : ny > threshold ? 3 : 2,
        };

        setDirSprite((prev) =>
          prev.row === next.row &&
          prev.column === next.column
            ? prev
            : next
        );
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  // ---------------------------------------------------------------------------
  // CLEANUP
  // ---------------------------------------------------------------------------

  useEffect(() => {
    return () => {
      if (exprTimerRef.current) {
        clearTimeout(exprTimerRef.current);
      }
    };
  }, []);

  // ---------------------------------------------------------------------------
  // LOADING
  // ---------------------------------------------------------------------------

  if (!allLoaded) {
    return (
      <div
        style={{
          width: spriteWidth,
          maxWidth: "100%",
          aspectRatio: "1 / 1",
        }}
      />
    );
  }

  const isExpressing = exprSprite !== null;

  // ---------------------------------------------------------------------------
  // ANIMATION STYLE
  // ---------------------------------------------------------------------------

  const animationStyle: CSSProperties = {
    position: "absolute",
    inset: 0,

    animation: `mascot-${faceAnim} ${ANIMATION_MS}ms linear both`,

    transformOrigin: "50% 82%",

    "--y": `${offsetY}px`,
    "--r": `${offsetRotate}deg`,
  } as CSSProperties;

  // ---------------------------------------------------------------------------
  // RENDER
  // ---------------------------------------------------------------------------

  return (
    <>
      <style>
        {`
          /* =========================================================
             STRETCH
             Fokus utama ke atas/bawah.
          ========================================================= */

          @keyframes mascot-stretch {
            0% {
              transform:
                translateY(0)
                scaleX(1)
                scaleY(1)
                rotate(0);
              animation-timing-function: ease-in;
            }

            18% {
              transform:
                translateY(var(--y))
                scaleX(1)
                scaleY(1.10)
                rotate(var(--r));
              animation-timing-function: ease-out;
            }

            45% {
              transform:
                translateY(calc(var(--y) * -0.4))
                scaleX(1)
                scaleY(0.94)
                rotate(calc(var(--r) * -0.4));
              animation-timing-function: ease-in-out;
            }

            72% {
              transform:
                translateY(calc(var(--y) * 0.25))
                scaleX(1)
                scaleY(1.04)
                rotate(calc(var(--r) * 0.2));
              animation-timing-function: ease-in-out;
            }

            100% {
              transform:
                translateY(0)
                scaleX(1)
                scaleY(1)
                rotate(0);
            }
          }

          /* =========================================================
             JELLY
          ========================================================= */

          @keyframes mascot-jelly {
            0% {
              transform:
                translateY(0)
                scaleX(1)
                scaleY(1);
              animation-timing-function: ease-in;
            }

            18% {
              transform:
                translateY(var(--y))
                scaleX(1)
                scaleY(1.09)
                rotate(var(--r));
              animation-timing-function: ease-out;
            }

            45% {
              transform:
                translateY(calc(var(--y) * -0.4))
                scaleX(1)
                scaleY(0.93);
              animation-timing-function: ease-in-out;
            }

            72% {
              transform:
                translateY(calc(var(--y) * 0.2))
                scaleX(1)
                scaleY(1.04);
              animation-timing-function: ease-in-out;
            }

            100% {
              transform:
                translateY(0)
                scaleX(1)
                scaleY(1);
            }
          }

          /* =========================================================
             BOUNCE
          ========================================================= */

          @keyframes mascot-bounce {
            0% {
              transform:
                translateY(0)
                scaleX(1)
                scaleY(1);
              animation-timing-function: ease-in;
            }

            18% {
              transform:
                translateY(calc(var(--y) - 12px))
                scaleX(1)
                scaleY(1.08)
                rotate(var(--r));
              animation-timing-function: ease-out;
            }

            45% {
              transform:
                translateY(4px)
                scaleX(1)
                scaleY(0.94);
              animation-timing-function: ease-in-out;
            }

            72% {
              transform:
                translateY(-3px)
                scaleX(1)
                scaleY(1.03);
              animation-timing-function: ease-in-out;
            }

            100% {
              transform:
                translateY(0)
                scaleX(1)
                scaleY(1);
            }
          }

          /* =========================================================
             WOBBLE
             Rotasi kecil saja, tetap bottom anchored.
          ========================================================= */

          @keyframes mascot-wobble {
            0% {
              transform:
                translateY(0)
                rotate(0)
                scaleX(1)
                scaleY(1);
              animation-timing-function: ease-in;
            }

            18% {
              transform:
                translateY(var(--y))
                rotate(-5deg)
                scaleX(1)
                scaleY(1.05);
              animation-timing-function: ease-out;
            }

            45% {
              transform:
                translateY(calc(var(--y) * -0.35))
                rotate(4deg)
                scaleX(1)
                scaleY(0.96);
              animation-timing-function: ease-in-out;
            }

            72% {
              transform:
                translateY(calc(var(--y) * 0.2))
                rotate(-2deg)
                scaleX(1)
                scaleY(1.02);
              animation-timing-function: ease-in-out;
            }

            100% {
              transform:
                translateY(0)
                rotate(0)
                scaleX(1)
                scaleY(1);
            }
          }

          /* =========================================================
             POP
          ========================================================= */

          @keyframes mascot-pop {
            0% {
              transform:
                translateY(0)
                scaleX(1)
                scaleY(0.94);
              animation-timing-function: ease-in;
            }

            18% {
              transform:
                translateY(var(--y))
                scaleX(1)
                scaleY(1.10);
              animation-timing-function: ease-out;
            }

            45% {
              transform:
                translateY(calc(var(--y) * -0.35))
                scaleX(1)
                scaleY(0.96);
              animation-timing-function: ease-in-out;
            }

            72% {
              transform:
                translateY(calc(var(--y) * 0.15))
                scaleX(1)
                scaleY(1.03);
              animation-timing-function: ease-in-out;
            }

            100% {
              transform:
                translateY(0)
                scaleX(1)
                scaleY(1);
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .plant-mascot-animation {
              animation: none !important;
            }
          }
        `}
      </style>

      <div
        ref={mascotRef}
        onClick={handleClick}
        style={{
          width: spriteWidth,
          maxWidth: "100%",
          position: "relative",
          userSelect: "none",
          cursor: "pointer",
          pointerEvents: "auto",
        }}
      >
        {/* Ghost image untuk menjaga tinggi container */}
        <img
          src={getDirSrc(2, 2)}
          alt=""
          aria-hidden
          draggable={false}
          style={{
            display: "block",
            width: "100%",
            height: "auto",
            visibility: "hidden",
          }}
        />

        <div
          key={animKey}
          className="plant-mascot-animation"
          style={animationStyle}
        >
          {/* -----------------------------------------------------------------
              DIRECTION SPRITES
          ------------------------------------------------------------------ */}

          {DIR_SPRITES.map(({ row, column }) => {
            const active =
              !isExpressing &&
              dirSprite.row === row &&
              dirSprite.column === column;

            return (
              <img
                key={`dir-${row}-${column}`}
                src={getDirSrc(row, column)}
                alt={active ? "Maskot Sprout Karma Bumi" : ""}
                draggable={false}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "auto",
                  display: "block",
                  pointerEvents: "none",
                  opacity: active ? 1 : 0,
                }}
              />
            );
          })}

          {/* -----------------------------------------------------------------
              EXPRESSION SPRITES
          ------------------------------------------------------------------ */}

          {expressionSprites.map(({ row, column }) => {
            const active =
              isExpressing &&
              exprSprite?.row === row &&
              exprSprite?.column === column;

            return (
              <img
                key={`expr-${row}-${column}`}
                src={getExprSrc(row, column)}
                alt=""
                draggable={false}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "auto",
                  display: "block",
                  pointerEvents: "none",
                  opacity: active ? 1 : 0,
                }}
              />
            );
          })}
        </div>
      </div>
    </>
  );
}