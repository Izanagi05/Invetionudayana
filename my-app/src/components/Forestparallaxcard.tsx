import { useRef, useCallback, useEffect } from "react";

// ─────────────────────────────────────────────────────────────────
// Typing
// ─────────────────────────────────────────────────────────────────
interface Layer {
  id: string;
  depth: number; // 0 = far, 1 = closest
  zIndex: number;
  elements: SVGElement[];
}

interface SVGElement {
  src: string;
  x: number;
  y: number;
  width: number;
  rotate?: number;
  flipX?: boolean;
}

// ─────────────────────────────────────────────────────────────────
// Asset paths
// ─────────────────────────────────────────────────────────────────
const ASSET = (name: string) =>
  `/src/assets/img/sequence/Poses/${name}.svg`;

// ─────────────────────────────────────────────────────────────────
// Parallax layers
// ─────────────────────────────────────────────────────────────────
const LAYERS: Layer[] = [
  // ── FAR ──────────────────────────────────────────────────────
  {
    id: "sky",
    depth: 0,
    zIndex: 1,
    elements: [
      {
        src: ASSET("grass-patch"),
        x: 5,
        y: 40,
        width: 90,
      },
    ],
  },

  // ── BACK BUSHES ──────────────────────────────────────────────
  {
    id: "ground-bushes-back",
    depth: 0.12,
    zIndex: 2,
    elements: [
      {
        src: ASSET("ground-bush-06"),
        x: 0,
        y: 32,
        width: 22,
      },
      {
        src: ASSET("ground-bush-05"),
        x: 20,
        y: 28,
        width: 20,
        flipX: true,
      },
      {
        src: ASSET("ground-bush-04"),
        x: 60,
        y: 28,
        width: 20,
      },
      {
        src: ASSET("ground-bush-03"),
        x: 78,
        y: 32,
        width: 22,
        flipX: true,
      },
    ],
  },

  // ── BACK TREES ──────────────────────────────────────────────
  {
    id: "trees-back",
    depth: 0.22,
    zIndex: 3,
    elements: [
      {
        src: ASSET("tree-10"),
        x: 3,
        y: 5,
        width: 22,
      },
      {
        src: ASSET("tree-01"),
        x: 22,
        y: 2,
        width: 28,
      },
      {
        src: ASSET("tree-02"),
        x: 40,
        y: 0,
        width: 24,
      },
      {
        src: ASSET("tree-14"),
        x: 60,
        y: 2,
        width: 22,
        flipX: true,
      },
      {
        src: ASSET("tree-11"),
        x: 74,
        y: 5,
        width: 24,
        flipX: true,
      },
    ],
  },

  // ── MID TREES ────────────────────────────────────────────────
  {
    id: "trees-mid",
    depth: 0.42,
    zIndex: 4,
    elements: [
      {
        src: ASSET("tree-03"),
        x: -2,
        y: 18,
        width: 26,
      },
      {
        src: ASSET("tree-13"),
        x: 28,
        y: 12,
        width: 22,
      },
      {
        src: ASSET("tree-04"),
        x: 48,
        y: 14,
        width: 22,
        flipX: true,
      },
      {
        src: ASSET("tree-09"),
        x: 72,
        y: 18,
        width: 26,
        flipX: true,
      },
    ],
  },

  // ── MID BUSHES ──────────────────────────────────────────────
  {
    id: "bushes-mid",
    depth: 0.55,
    zIndex: 5,
    elements: [
      {
        src: ASSET("bush-13"),
        x: -3,
        y: 44,
        width: 24,
      },
      {
        src: ASSET("bush-09"),
        x: 18,
        y: 46,
        width: 20,
      },
      {
        src: ASSET("bush-07"),
        x: 60,
        y: 46,
        width: 20,
        flipX: true,
      },
      {
        src: ASSET("bush-08"),
        x: 76,
        y: 44,
        width: 24,
        flipX: true,
      },
    ],
  },

  // ── HERO ────────────────────────────────────────────────────
  {
    id: "hero",
    depth: 0.68,
    zIndex: 6,
    elements: [
      {
        src: ASSET("tent"),
        x: 30,
        y: 36,
        width: 38,
      },
      {
        src: ASSET("person-reading"),
        x: 18,
        y: 48,
        width: 24,
      },
      {
        src: ASSET("book"),
        x: 20,
        y: 52,
        width: 16,
      },
    ],
  },

  // ── FOREGROUND TREES ────────────────────────────────────────
  {
    id: "trees-fg",
    depth: 0.84,
    zIndex: 7,
    elements: [
      {
        src: ASSET("tree-06"),
        x: -6,
        y: 50,
        width: 30,
      },
      {
        src: ASSET("tree-05"),
        x: 68,
        y: 50,
        width: 30,
        flipX: true,
      },
    ],
  },

  // ── CLOSEST BUSHES ──────────────────────────────────────────
  {
    id: "bushes-fg",
    depth: 1,
    zIndex: 8,
    elements: [
      {
        src: ASSET("bush-02"),
        x: -4,
        y: 62,
        width: 28,
      },
      {
        src: ASSET("bush-01"),
        x: 18,
        y: 68,
        width: 22,
      },
      {
        src: ASSET("bush-04"),
        x: 38,
        y: 70,
        width: 24,
      },
      {
        src: ASSET("bush-03"),
        x: 58,
        y: 68,
        width: 22,
        flipX: true,
      },
      {
        src: ASSET("bush-14"),
        x: 76,
        y: 62,
        width: 28,
        flipX: true,
      },
    ],
  },
];

// ─────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────
const clamp = (v: number, min: number, max: number) =>
  Math.min(Math.max(v, min), max);

// ─────────────────────────────────────────────────────────────────
// PARALLAX CONFIG
// ─────────────────────────────────────────────────────────────────

// Lebih besar = gerakan layer semakin terasa
const SHIFT_STRENGTH = 24;

// Separasi kedalaman antar layer
const Z_DEPTH = 180;

// Zoom out seluruh composition
const SCENE_SCALE = 0.60;

// Rotasi card / scene
const ROTATE_Y = 12;
const ROTATE_X = 8;

// ─────────────────────────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────────────────────────
export default function ForestParallaxCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  const targetRot = useRef({
    x: 0,
    y: 0,
  });

  const currentRot = useRef({
    x: 0,
    y: 0,
  });

  const targetShift = useRef({
    x: 0,
    y: 0,
  });

  const currentShift = useRef({
    x: 0,
    y: 0,
  });

  const isHovered = useRef(false);

  // ────────────────────────────────────────────────────────────
  // Animation
  // ────────────────────────────────────────────────────────────
  const animate = useCallback(() => {
    const lerpFactor = 0.075;

    // rotation
    currentRot.current.x +=
      (targetRot.current.x - currentRot.current.x) * lerpFactor;

    currentRot.current.y +=
      (targetRot.current.y - currentRot.current.y) * lerpFactor;

    // movement
    currentShift.current.x +=
      (targetShift.current.x - currentShift.current.x) * lerpFactor;

    currentShift.current.y +=
      (targetShift.current.y - currentShift.current.y) * lerpFactor;

    // ────────────────────────────────────────────────────────
    // Main scene rotation
    // ────────────────────────────────────────────────────────
    const card = cardRef.current;

    if (card) {
      card.style.transform = `
        rotateY(${currentRot.current.y}deg)
        rotateX(${currentRot.current.x}deg)
      `;
    }

    // ────────────────────────────────────────────────────────
    // Layer parallax
    // ────────────────────────────────────────────────────────
    const layers =
      wrapRef.current?.querySelectorAll<HTMLDivElement>(
        "[data-depth]"
      );

    layers?.forEach((el) => {
      const depth = parseFloat(el.dataset.depth ?? "0");

      const tx =
        currentShift.current.x *
        depth *
        SHIFT_STRENGTH;

      const ty =
        currentShift.current.y *
        depth *
        SHIFT_STRENGTH;

      const tz =
        depth *
        Z_DEPTH;

      el.style.transform = `
        translate3d(
          ${tx}px,
          ${ty}px,
          ${tz}px
        )
      `;
    });

    rafRef.current = requestAnimationFrame(animate);
  }, []);

  // ────────────────────────────────────────────────────────────
  // Start
  // ────────────────────────────────────────────────────────────
  const startLoop = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
    }

    rafRef.current = requestAnimationFrame(animate);
  }, [animate]);

  // ────────────────────────────────────────────────────────────
  // Stop
  // ────────────────────────────────────────────────────────────
  const stopLoop = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  // ────────────────────────────────────────────────────────────
  // Mouse movement
  // ────────────────────────────────────────────────────────────
  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const rect =
        e.currentTarget.getBoundingClientRect();

      const cx =
        rect.left +
        rect.width / 2;

      const cy =
        rect.top +
        rect.height / 2;

      const dx =
        (e.clientX - cx) /
        (rect.width / 2);

      const dy =
        (e.clientY - cy) /
        (rect.height / 2);

      targetRot.current.y = clamp(
        dx * ROTATE_Y,
        -ROTATE_Y,
        ROTATE_Y
      );

      targetRot.current.x = clamp(
        -dy * ROTATE_X,
        -ROTATE_X,
        ROTATE_X
      );

      targetShift.current.x = clamp(
        dx,
        -1,
        1
      );

      targetShift.current.y = clamp(
        dy,
        -1,
        1
      );
    },
    []
  );

  // ────────────────────────────────────────────────────────────
  // Mouse enter
  // ────────────────────────────────────────────────────────────
  const handleMouseEnter = useCallback(() => {
    isHovered.current = true;
    startLoop();
  }, [startLoop]);

  // ────────────────────────────────────────────────────────────
  // Mouse leave
  // ────────────────────────────────────────────────────────────
  const handleMouseLeave = useCallback(() => {
    isHovered.current = false;

    targetRot.current = {
      x: 0,
      y: 0,
    };

    targetShift.current = {
      x: 0,
      y: 0,
    };

    setTimeout(() => {
      if (!isHovered.current) {
        stopLoop();
      }
    }, 900);
  }, [stopLoop]);

  // ────────────────────────────────────────────────────────────
  // Touch movement
  // ────────────────────────────────────────────────────────────
  const handleTouchMove = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      const touch = e.touches[0];

      const rect =
        e.currentTarget.getBoundingClientRect();

      const cx =
        rect.left +
        rect.width / 2;

      const cy =
        rect.top +
        rect.height / 2;

      const dx =
        (touch.clientX - cx) /
        (rect.width / 2);

      const dy =
        (touch.clientY - cy) /
        (rect.height / 2);

      targetRot.current.y = clamp(
        dx * ROTATE_Y,
        -ROTATE_Y,
        ROTATE_Y
      );

      targetRot.current.x = clamp(
        -dy * ROTATE_X,
        -ROTATE_X,
        ROTATE_X
      );

      targetShift.current.x = clamp(
        dx,
        -1,
        1
      );

      targetShift.current.y = clamp(
        dy,
        -1,
        1
      );
    },
    []
  );

  // ────────────────────────────────────────────────────────────
  // Touch start
  // ────────────────────────────────────────────────────────────
  const handleTouchStart = useCallback(() => {
    isHovered.current = true;
    startLoop();
  }, [startLoop]);

  // ────────────────────────────────────────────────────────────
  // Touch end
  // ────────────────────────────────────────────────────────────
  const handleTouchEnd = useCallback(() => {
    isHovered.current = false;

    targetRot.current = {
      x: 0,
      y: 0,
    };

    targetShift.current = {
      x: 0,
      y: 0,
    };

    setTimeout(() => {
      if (!isHovered.current) {
        stopLoop();
      }
    }, 900);
  }, [stopLoop]);

  // ────────────────────────────────────────────────────────────
  // Cleanup
  // ────────────────────────────────────────────────────────────
  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  // ────────────────────────────────────────────────────────────
  // Render
  // ────────────────────────────────────────────────────────────
  return (
    <div style={styles.page}>

      {/* Perspective camera */}
      <div style={styles.perspective}>

        {/* Transparent scene container */}
        <div
          ref={cardRef}
          style={styles.card}
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onTouchMove={handleTouchMove}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >

          {/* 3D scene */}
          <div
            ref={wrapRef}
            style={styles.stage}
          >

            {LAYERS.map((layer) => (
              <div
                key={layer.id}
                data-depth={layer.depth}
                style={{
                  ...styles.layer,
                  zIndex: layer.zIndex,
                }}
              >
                {layer.elements.map((el, i) => (
                  <img
                    key={i}
                    src={el.src}
                    alt=""
                    draggable={false}
                    style={{
                      position: "absolute",

                      left: `${el.x}%`,
                      top: `${el.y}%`,

                      width: `${el.width}%`,
                      height: "auto",

                      transform: [
                        el.flipX
                          ? "scaleX(-1)"
                          : "",

                        el.rotate
                          ? `rotate(${el.rotate}deg)`
                          : "",
                      ]
                        .filter(Boolean)
                        .join(" ") || undefined,

                      userSelect: "none",
                      pointerEvents: "none",

                      imageRendering:
                        "crisp-edges",
                    }}
                  />
                ))}
              </div>
            ))}

            {/* Ground M */}
            {[
              { x: "22%", y: "58%" },
              { x: "45%", y: "63%" },
              { x: "56%", y: "63%" },
              { x: "72%", y: "58%" },
            ].map((pos, i) => (
              <div
                key={`m-${i}`}
                data-depth="0.62"
                style={{
                  ...styles.layer,
                  zIndex: 6,
                  pointerEvents: "none",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    left: pos.x,
                    top: pos.y,

                    fontFamily:
                      "'Varela Round', 'Nunito', sans-serif",

                    fontSize:
                      "clamp(14px, 3vw, 22px)",

                    fontWeight: 700,

                    color: "#5a8f3c",

                    opacity: 0.7,

                    userSelect: "none",
                  }}
                >
                  M
                </span>
              </div>
            ))}

          </div>

          {/* Floating label */}
          {/* <div style={styles.titleWrap}>
            <span style={styles.titleText}>
              Forest Reading
            </span>
          </div> */}

        </div>
      </div>

      {/* Hint */}
      <p style={styles.hint}>
        Gerakkan kursor untuk menjelajahi hutan
      </p>

    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
// Styles
// ─────────────────────────────────────────────────────────────────
const styles: Record<string, React.CSSProperties> = {

  // Jangan kasih background di sini.
  // Section About yang akan menyediakan background.
  page: {
    minHeight: "100%",
    width: "100%",

    display: "flex",
    flexDirection: "column",

    alignItems: "center",
    justifyContent: "center",

    background: "transparent",

    fontFamily:
      "'Varela Round', 'Nunito', sans-serif",

    overflow: "visible",
  },

  // Camera dibuat lebih jauh
  perspective: {
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",

    perspective: "2000px",
    perspectiveOrigin: "50% 50%",

    overflow: "visible",
  },

  // Tidak lagi menjadi card
  card: {
    position: "relative",

    width:
      "clamp(270px, 86vw, 640px)",
    maxWidth: "100%",

    aspectRatio: "1 / 1",

    background: "transparent",

    border: "none",

    boxShadow: "none",

    borderRadius: 0,

    overflow: "visible",

    transformStyle: "preserve-3d",

    cursor: "default",

    willChange: "transform",

    // Membuat seluruh scene terlihat lebih jauh
    scale: SCENE_SCALE,

    transition:
      "scale 0.5s cubic-bezier(.22,1,.36,1)",
  },

  stage: {
    position: "absolute",

    // sedikit diperbesar area kerja
    left: "-8%",
    right: "-8%",
    top: "-8%",
    bottom: "-8%",

    transformStyle: "preserve-3d",

    overflow: "visible",

    willChange: "transform",

    pointerEvents: "none",
  },

  layer: {
    position: "absolute",

    inset: 0,

    transformStyle: "preserve-3d",

    transition:
      "transform 0.05s linear",

    willChange: "transform",

    pointerEvents: "none",
  },

  // Floating title
  titleWrap: {
    position: "absolute",

    bottom: "2%",

    left: 0,
    right: 0,

    display: "flex",

    justifyContent: "center",

    zIndex: 110,

    transform:
      "translateZ(260px)",

    pointerEvents: "none",
  },

  titleText: {
    background: "#f8f6ea",
    border: "2px solid #4e9b7c",
    backdropFilter: "blur(8px)",
    WebkitBackdropFilter: "blur(8px)",
    borderRadius: "999px",
    padding: "7px 22px",
    fontSize: "clamp(13px, 2vw, 16px)",
    fontWeight: 800,
    letterSpacing: "0.04em",
    color: "#34735a",
    boxShadow: "0 4px 0 #34735a, 0 10px 24px rgba(32,48,40,.12)",
  },

  hint: {
    marginTop: "10px",
    fontSize: "13px",
    fontWeight: 600,
    color: "#385244",
    letterSpacing: "0.04em",
    pointerEvents: "none",
  },
};