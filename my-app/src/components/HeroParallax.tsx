import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

type Side = "dosa" | "tebusan";

interface Item {
  nama: string;
  poin: number;
}

interface PlateItem extends Item {
  id: string;
}

interface LayerConfig {
  id: string;
  src: string;
  speed: number;
  zIndex: number;
  style: React.CSSProperties;
  opacity: number;
  animation?: string;
  filter?: string;
}

interface FloatingCardPanelProps {
  side: Side;
  items: Item[];
  compact: boolean;
  viewportWidth: number;
  viewportHeight: number;
  canvasScale: number;
  onHoverZoneChange: (
    zone: Side | null
  ) => void;
  onDropAdd: (
    side: Side,
    item: Item,
    sourceSide: Side
  ) => void;
}

interface PlateBubblesProps {
  items: PlateItem[];
  color: string;
}

interface NeracaProps {
  dosa: number;
  tebusan: number;
  dosaItems: PlateItem[];
  tebusanItems: PlateItem[];
  hoveredZone: Side | null;
  onDropAdd: (
    side: Side,
    item: Item,
    sourceSide: Side
  ) => void;
  scrollY: number;
}

const ASSET_BASE = "/parallaxsvg";

const asset = (name: string) =>
  `${ASSET_BASE}/${name}.svg`;

/* ============================================================================
   FIXED CANVAS
   ============================================================================ */

const CANVAS_WIDTH = 1440;
const CANVAS_HEIGHT = 900;

/* ============================================================================
   NERACA
   ============================================================================ */

const NERACA_WIDTH = 1000;
const NERACA_HEIGHT = 400;

const NERACA_LEFT =
  (CANVAS_WIDTH - NERACA_WIDTH) / 2;

const NERACA_TOP =
  CANVAS_HEIGHT - NERACA_HEIGHT;

/* ============================================================================
   NERACA ASSETS
   ============================================================================ */

const NERACA_ASSETS = {
  tiangGabung: asset("tiang"),
  tiangAtas: asset("tiangatas"),
  plateKiri: asset("piringkiri"),
  plateKanan: asset("piringkanan"),
};

/* ============================================================================
   NERACA PLATE POSITION
   ============================================================================ */

const NERACA_PLATE_CONFIG = {
  kiri: {
    top: 66,
    left: 170,
    width: 260,
    height: 205,
  },

  kanan: {
    top: 66,
    right: 170,
    width: 260,
    height: 205,
  },
};

/* ============================================================================
   PARALLAX
   ============================================================================ */

const LAYERS: LayerConfig[] = [
  {
    id: "awan-1",
    src: asset("awan-1"),
    speed: 0.02,
    zIndex: 3,
    style: {
      top: 126,
      left: 0,
      width: 173,
      height: "auto",
    },
    opacity: 0.88,
    animation:
      "cloudLFixed 44s linear 0s infinite",
  },

  {
    id: "awan-2",
    src: asset("awan-2"),
    speed: 0.02,
    zIndex: 3,
    style: {
      top: 162,
      left: 0,
      width: 130,
      height: "auto",
    },
    opacity: 0.68,
    animation:
      "cloudRFixed 60s linear -16s infinite",
  },

  {
    id: "awan-3",
    src: asset("awan-3"),
    speed: 0.02,
    zIndex: 3,
    style: {
      top: 207,
      left: 0,
      width: 187,
      height: "auto",
    },
    opacity: 0.78,
    animation:
      "cloudLFixed 48s linear -8s infinite",
  },

  {
    id: "semakbesar-1",
    src: asset("semak-4"),
    speed: 0.39,
    zIndex: 6,
    style: {
      bottom: 170,
      left: -144,
      width: 518,
      height: "auto",
      transform: "rotate(12deg)",
    },
    opacity: 0.93,
    filter:
      "brightness(0.84) saturate(1.08)",
  },

  {
    id: "bunga-1",
    src: asset("bunga-1"),
    speed: 0.39,
    zIndex: 6,
    style: {
      bottom: 270,
      left: 144,
      width: 45,
      height: "auto",
      transform: "rotate(12deg)",
    },
    opacity: 1,
    filter:
      "brightness(0.84) saturate(1.08)",
  },

  {
    id: "semakbesar-3",
    src: asset("semakbesar-3"),
    speed: 0.11,
    zIndex: 5,
    style: {
      bottom: 100,
      right: -230,
      width: 432,
      height: "auto",
    },
    opacity: 1,
    filter:
      "brightness(0.84) saturate(1.08)",
  },


  {
    id: "alas2",
    src: asset("alas3"),
    speed: 0.12,
    zIndex: 6,
    style: {
      bottom: -450,
      left: "50%",
      width: 2600,
      height: "auto",
      transform: "translateX(-50%)",
    },
    opacity: 0.97,
    filter:
      "brightness(0.91) saturate(1.06)",
  },

  {
    id: "batu-1",
    src: asset("batu-1"),
    speed: 0.15,
    zIndex: 7,
    style: {
      bottom: 12,
      left: 465,
      width: 83,
      height: "auto",
    },
    opacity: 0.88,
  },

  {
    id: "batu-2",
    src: asset("batu-2"),
    speed: 0.22,
    zIndex: 12,
    style: {
      bottom: 72,
      left: 43,
      width: 86,
      height: "auto",
    },
    opacity: 1,
  },

  {
    id: "batu-3",
    src: asset("batu-3"),
    speed: 0.17,
    zIndex: 30,
    style: {
      bottom: -18,
      right: 576,
      width: 72,
      height: "auto",
    },
    opacity: 1,
  },

  {
    id: "semak-1",
    src: asset("semak-1"),
    speed: 0.18,
    zIndex: 10,
    style: {
      bottom: 0,
      right: 0,
      width: 432,
      height: "auto",
    },
    opacity: 1,
  },
  {
    id: "bunga-1-2",
    src: asset("bunga-1"),
    speed: 0.18,
    zIndex: 19,
    style: {
      bottom: 100,
      right: 230,
      width: 50,
      height: "auto",
    },
    opacity: 1,
    filter:
      "brightness(0.84) saturate(1.08)",
  },
  {
    id: "semak-2",
    src: asset("semak-2"),
    speed: 0.19,
    zIndex: 8,
    style: {
      bottom: 24,
      right: -144,
      width: 288,
      height: "auto",
    },
    opacity: 1,
  },

  {
    id: "rumput-5",
    src: asset("rumput-5"),
    speed: 0.21,
    zIndex: 30,
    style: {
      bottom: -18,
      right: 619,
      width: 101,
      height: "auto",
      transform: "rotate(-5deg)",
    },
    opacity: 1,
  },
  {
    id: "rumput-5",
    src: asset("rumput-5"),
    speed: 0.21,
    zIndex: 30,
    style: {
      bottom: 68,
      left: 85,
      width: 60,
      height: "auto",
      transform: "rotate(-5deg)",
    },
    opacity: 1,
  },

  {
    id: "rumput-2",
    src: asset("rumput-4"),
    speed: 0.22,
    zIndex: 9,
    style: {
      bottom: 117,
      left: 86,
      width: 115,
      height: "auto",
    },
    opacity: 0.92,
  },

];

/* ============================================================================
   DATA
   ============================================================================ */

const DOSA_LIST: Item[] = [
  {
    nama: "AC 24 Jam",
    poin: 180,
  },
  {
    nama: "Mandi 40 Menit",
    poin: 120,
  },
  {
    nama: "Plastik Sekali Pakai",
    poin: 90,
  },
  {
    nama: "Buang Makanan",
    poin: 150,
  },
  {
    nama: "Lupa Matiin Lampu",
    poin: 70,
  },
];

const TEBUSAN_LIST: Item[] = [
  {
    nama: "Tanam 1 Bibit",
    poin: 250,
  },
  {
    nama: "Bawa Tumbler",
    poin: 100,
  },
  {
    nama: "Jalan Kaki 30 Menit",
    poin: 140,
  },
  {
    nama: "Pilah Sampah",
    poin: 160,
  },
  {
    nama: "Cabut Colokan Listrik",
    poin: 80,
  },
];

/* ============================================================================
   HELPERS
   ============================================================================ */

const clamp = (
  value: number,
  min: number,
  max: number
) =>
  Math.max(
    min,
    Math.min(max, value)
  );

/* ============================================================================
   SCROLL
   ============================================================================ */

function useScrollY() {
  const [scrollY, setScrollY] =
    useState(0);

  const raf =
    useRef<number | null>(null);

  const target =
    useRef(0);

  const current =
    useRef(0);

  const isRunning =
    useRef(false);

  useEffect(() => {
    const tick = () => {
      const diff =
        target.current -
        current.current;

      if (
        Math.abs(diff) > 0.1
      ) {
        current.current +=
          diff * 0.08;

        setScrollY(
          current.current
        );

        raf.current =
          requestAnimationFrame(
            tick
          );
      } else {
        if (
          current.current !==
          target.current
        ) {
          current.current =
            target.current;

          setScrollY(
            current.current
          );
        }

        isRunning.current =
          false;

        raf.current = null;
      }
    };

    const onScroll = () => {
      target.current =
        window.scrollY || 0;

      if (!isRunning.current) {
        isRunning.current =
          true;

        raf.current =
          requestAnimationFrame(
            tick
          );
      }
    };

    target.current =
      window.scrollY || 0;

    current.current =
      target.current;

    setScrollY(
      current.current
    );

    window.addEventListener(
      "scroll",
      onScroll,
      {
        passive: true,
      }
    );

    return () => {
      window.removeEventListener(
        "scroll",
        onScroll
      );

      if (raf.current) {
        cancelAnimationFrame(
          raf.current
        );
      }
    };
  }, []);

  return scrollY;
}

/* ============================================================================
   DROP ZONE
   ============================================================================ */

function zoneFromPoint(
  x: number,
  y: number
): Side | null {
  const el =
    document.elementFromPoint(
      x,
      y
    );

  const zone =
    el?.closest?.(
      "[data-drop-zone]"
    );

  const value =
    zone?.getAttribute(
      "data-drop-zone"
    );

  if (
    value === "dosa" ||
    value === "tebusan"
  ) {
    return value;
  }

  return null;
}

/* ============================================================================
   PARALLAX LAYERS
   ============================================================================ */

function ParallaxLayers({
  py,
}: {
  py: (speed: number) => number;
}) {
  return (
    <>
      {LAYERS.map((layer) => (
        <div
          key={layer.id}
          style={{
            position:
              "absolute",

            inset: 0,

            zIndex:
              layer.zIndex,

            pointerEvents:
              "none",

            transform:
              `translateY(${py(
                layer.speed
              )}px)`,

            willChange:
              "transform",
          }}
        >
          <img
            src={layer.src}
            alt=""
            draggable={false}
            style={{
              position:
                "absolute",

              ...layer.style,

              width:
                layer.style.width,

              height:
                layer.style.height ??
                "auto",

              opacity:
                layer.opacity,

              filter:
                layer.filter,

              animation:
                layer.animation,

              pointerEvents:
                "none",

              userSelect:
                "none",

              display:
                "block",
            }}
          />
        </div>
      ))}
    </>
  );
}

/* ============================================================================
   FLOATING CARD
   ============================================================================ */

const FLOATING_CARD_SCALE = 0.7;

const CARD_ROTATIONS = [
  -4,
  3,
  -2,
  4.5,
  -3.5,
];

const DESKTOP_DOSA_CARD_POSITIONS = [
  {
    top: 82,
    left: 28,
  },
  {
    top: 261,
    left: 116,
  },
  {
    top: 459,
    left: 28,
  },
  {
    top: 630,
    left: 130,
  },
  {
    top: 180,
    left: 230,
  },
];

const DESKTOP_TEBUSAN_CARD_POSITIONS = [
  {
    top: 72,
    right: 43,
  },
  {
    top: 243,
    right: 130,
  },
  {
    top: 441,
    right: 29,
  },
  {
    top: 621,
    right: 130,
  },
  {
    top: 153,
    right: 230,
  },
];

function FloatingCardPanel({
  side,
  items,
  compact,
  viewportWidth,
  viewportHeight,
  canvasScale,
  onHoverZoneChange,
  onDropAdd,
}: FloatingCardPanelProps) {
  const isDosa =
    side === "dosa";

  const dragRef =
    useRef<{
      active: boolean;
      pointerId: number;
      item: Item | null;
      card: HTMLDivElement | null;
      ghost: HTMLDivElement | null;
      offsetX: number;
      offsetY: number;
    }>({
      active: false,
      pointerId: -1,
      item: null,
      card: null,
      ghost: null,
      offsetX: 0,
      offsetY: 0,
    });

  const removeGhost =
    useCallback(() => {
      const ghost =
        dragRef.current.ghost;

      if (
        ghost &&
        ghost.parentNode
      ) {
        ghost.parentNode.removeChild(
          ghost
        );
      }

      dragRef.current.ghost =
        null;
    }, []);

  useEffect(() => {
    return () => {
      removeGhost();

      dragRef.current.active =
        false;

      dragRef.current.card =
        null;

      dragRef.current.item =
        null;
    };
  }, [removeGhost]);

  const cardScale =
    useMemo(() => {
      if (!compact) {
        return FLOATING_CARD_SCALE;
      }

      return clamp(
        viewportWidth / 1200,
        0.48,
        0.6
      );
    }, [
      compact,
      viewportWidth,
    ]);

  const visibleCanvasWidth =
    viewportWidth /
    canvasScale;

  const visibleCanvasHeight =
    viewportHeight /
    canvasScale;

  const visibleLeft =
    Math.max(
      0,
      (
        CANVAS_WIDTH -
        visibleCanvasWidth
      ) / 2
    );

  const visibleTop =
    Math.max(
      0,
      (
        CANVAS_HEIGHT -
        visibleCanvasHeight
      ) / 2
    );

  const compactLeft =
    visibleLeft + 12;

  const compactRight =
    Math.max(
      12,
      CANVAS_WIDTH -
      (
        visibleLeft +
        visibleCanvasWidth
      ) +
      12
    );

  const desktopPositions =
    isDosa
      ? DESKTOP_DOSA_CARD_POSITIONS
      : DESKTOP_TEBUSAN_CARD_POSITIONS;

  const compactPositions =
    isDosa
      ? [
        {
          top:
            visibleTop +
            65,
          left:
            compactLeft,
        },
        {
          top:
            visibleTop +
            175,
          left:
            compactLeft +
            12,
        },
        {
          top:
            visibleTop +
            285,
          left:
            compactLeft,
        },
        {
          top:
            visibleTop +
            395,
          left:
            compactLeft +
            12,
        },
        {
          top:
            visibleTop +
            505,
          left:
            compactLeft +
            6,
        },
      ]
      : [
        {
          top:
            visibleTop +
            65,
          right:
            compactRight,
        },
        {
          top:
            visibleTop +
            175,
          right:
            compactRight +
            12,
        },
        {
          top:
            visibleTop +
            285,
          right:
            compactRight,
        },
        {
          top:
            visibleTop +
            395,
          right:
            compactRight +
            12,
        },
        {
          top:
            visibleTop +
            505,
          right:
            compactRight +
            6,
        },
      ];

  const positions =
    compact
      ? compactPositions
      : desktopPositions;

  const finishPointerDrag =
    useCallback(
      (
        clientX: number,
        clientY: number,
        shouldDrop: boolean
      ) => {
        const drag =
          dragRef.current;

        if (
          !drag.active
        ) {
          return;
        }

        const zone =
          zoneFromPoint(
            clientX,
            clientY
          );

        if (
          shouldDrop &&
          zone &&
          drag.item
        ) {
          onDropAdd(
            zone,
            drag.item,
            side
          );
        }

        onHoverZoneChange(
          null
        );

        if (
          drag.card
        ) {
          drag.card.style.opacity =
            "1";

          drag.card.style.cursor =
            "grab";
        }

        removeGhost();

        dragRef.current =
        {
          active: false,
          pointerId: -1,
          item: null,
          card: null,
          ghost: null,
          offsetX: 0,
          offsetY: 0,
        };
      },
      [
        onDropAdd,
        onHoverZoneChange,
        removeGhost,
        side,
      ]
    );

  const handlePointerMove =
    useCallback(
      (
        e: React.PointerEvent<HTMLDivElement>
      ) => {
        const drag =
          dragRef.current;

        if (
          !drag.active ||
          drag.pointerId !==
          e.pointerId
        ) {
          return;
        }

        e.preventDefault();

        if (
          drag.ghost
        ) {
          drag.ghost.style.left =
            `${e.clientX -
            drag.offsetX
            }px`;

          drag.ghost.style.top =
            `${e.clientY -
            drag.offsetY
            }px`;
        }

        const zone =
          zoneFromPoint(
            e.clientX,
            e.clientY
          );

        onHoverZoneChange(
          zone
        );
      },
      [onHoverZoneChange]
    );

  const handlePointerUp =
    useCallback(
      (
        e: React.PointerEvent<HTMLDivElement>
      ) => {
        const drag =
          dragRef.current;

        if (
          !drag.active ||
          drag.pointerId !==
          e.pointerId
        ) {
          return;
        }

        e.preventDefault();

        finishPointerDrag(
          e.clientX,
          e.clientY,
          true
        );

        try {
          e.currentTarget.releasePointerCapture(
            e.pointerId
          );
        } catch {
          // ignore
        }
      },
      [finishPointerDrag]
    );

  const handlePointerCancel =
    useCallback(
      (
        e: React.PointerEvent<HTMLDivElement>
      ) => {
        const drag =
          dragRef.current;

        if (
          !drag.active ||
          drag.pointerId !==
          e.pointerId
        ) {
          return;
        }

        finishPointerDrag(
          e.clientX,
          e.clientY,
          false
        );

        try {
          e.currentTarget.releasePointerCapture(
            e.pointerId
          );
        } catch {
          // ignore
        }
      },
      [finishPointerDrag]
    );

  const handlePointerDown =
    (
      item: Item
    ) =>
      (
        e: React.PointerEvent<HTMLDivElement>
      ) => {
        if (
          e.button !== 0 &&
          e.pointerType ===
          "mouse"
        ) {
          return;
        }

        e.preventDefault();

        const card =
          e.currentTarget;

        const rect =
          card.getBoundingClientRect();

        const ghost =
          card.cloneNode(
            true
          ) as HTMLDivElement;

        ghost.style.position =
          "fixed";

        ghost.style.left =
          `${rect.left}px`;

        ghost.style.top =
          `${rect.top}px`;

        ghost.style.width =
          `${rect.width}px`;

        ghost.style.height =
          `${rect.height}px`;

        ghost.style.minHeight =
          `${rect.height}px`;

        ghost.style.margin =
          "0";

        ghost.style.transform =
          "none";

        ghost.style.transformOrigin =
          "center center";

        ghost.style.pointerEvents =
          "none";

        ghost.style.zIndex =
          "999999";

        ghost.style.opacity =
          "0.96";

        ghost.style.cursor =
          "grabbing";

        ghost.style.transition =
          "none";

        ghost.style.filter =
          "drop-shadow(0 18px 22px rgba(20,70,50,0.28))";

        document.body.appendChild(
          ghost
        );

        dragRef.current =
        {
          active: true,
          pointerId:
            e.pointerId,
          item,
          card,
          ghost,
          offsetX:
            e.clientX -
            rect.left,
          offsetY:
            e.clientY -
            rect.top,
        };

        card.style.opacity =
          "0.35";

        card.style.cursor =
          "grabbing";

        try {
          card.setPointerCapture(
            e.pointerId
          );
        } catch {
          // ignore
        }

        onHoverZoneChange(
          zoneFromPoint(
            e.clientX,
            e.clientY
          )
        );
      };

  return (
    <div
      style={{
        position:
          "absolute",

        inset: 0,

        zIndex: 80,

        pointerEvents:
          "none",
      }}
    >
      {items.map(
        (
          item,
          index
        ) => {
          const position =
            positions[
            index %
            positions.length
            ];

          const rotation =
            CARD_ROTATIONS[
            index %
            CARD_ROTATIONS.length
            ];

          return (
            <div
              key={`${side}-${item.nama}`}
              onPointerDown={handlePointerDown(
                item
              )}
              onPointerMove={
                handlePointerMove
              }
              onPointerUp={
                handlePointerUp
              }
              onPointerCancel={
                handlePointerCancel
              }
              title="Tarik kartu ke piring"
              style={{
                position:
                  "absolute",

                ...position,

                width: 205,

                minHeight:
                  145,

                zIndex:
                  82 + index,

                cursor:
                  "grab",

                userSelect:
                  "none",

                WebkitUserSelect:
                  "none",

                touchAction:
                  "none",

                pointerEvents:
                  "auto",

                transform:
                  `rotate(${rotation}deg) scale(${cardScale})`,

                transformOrigin:
                  "center center",

                transition:
                  "transform 0.28s cubic-bezier(.16,1,.3,1), filter 0.28s ease, opacity 0.25s ease",

                filter:
                  "drop-shadow(0 12px 10px rgba(20,70,50,0.14))",

                willChange:
                  "transform",
              }}
              onMouseEnter={(
                e
              ) => {
                if (
                  dragRef.current.active
                ) {
                  return;
                }

                e.currentTarget.style.transform =
                  `rotate(0deg) translateY(-6px) scale(${cardScale * 1.035})`;

                e.currentTarget.style.filter =
                  "drop-shadow(0 18px 18px rgba(20,70,50,0.22))";
              }}
              onMouseLeave={(
                e
              ) => {
                if (
                  dragRef.current.active
                ) {
                  return;
                }

                e.currentTarget.style.transform =
                  `rotate(${rotation}deg) scale(${cardScale})`;

                e.currentTarget.style.filter =
                  "drop-shadow(0 12px 10px rgba(20,70,50,0.14))";
              }}
            >
              <div
                style={{
                  position:
                    "absolute",

                  inset: 0,

                  transform:
                    "translate(7px, 7px)",

                  background:
                    "#4e9b7c",

                  border:
                    "2px solid #174f42",

                  borderRadius:
                    7,

                  zIndex: 0,
                }}
              />

              <div
                style={{
                  position:
                    "relative",

                  minHeight:
                    "inherit",

                  padding:
                    "14px 14px 12px",

                  background:
                    "linear-gradient(135deg, #fffef0 0%, #f4f3d7 100%)",

                  border:
                    "2px solid #174f42",

                  borderRadius:
                    7,

                  boxSizing:
                    "border-box",

                  overflow:
                    "hidden",

                  boxShadow:
                    "0 4px 0 rgba(23,79,66,0.08)",

                  zIndex: 1,
                }}
              >
                <div
                  style={{
                    position:
                      "absolute",

                    width: 34,

                    height: 34,

                    borderRadius:
                      "50%",

                    background:
                      "rgba(91,180,139,0.12)",

                    right:
                      -13,

                    top:
                      -13,

                    pointerEvents:
                      "none",
                  }}
                />

                <div
                  style={{
                    display:
                      "inline-flex",

                    alignItems:
                      "center",

                    padding:
                      "4px 9px",

                    borderRadius:
                      999,

                    background:
                      "#b9dfa9",

                    color:
                      "#174f42",

                    fontSize: 9,

                    fontWeight:
                      900,

                    letterSpacing:
                      "1px",

                    textTransform:
                      "uppercase",

                    marginBottom: 7,
                  }}
                >
                  {isDosa
                    ? "KEBIASAAN BURUK"
                    : "AKSI BAIK"}
                </div>

                <div
                  style={{
                    color:
                      "#145648",

                    fontSize: 19,

                    lineHeight:
                      1.02,

                    fontWeight:
                      950,

                    fontFamily:
                      "var(--font-display, 'Stojam', sans-serif)",

                    letterSpacing:
                      "-0.5px",

                    textTransform:
                      "uppercase",

                    paddingRight: 3,

                    minHeight: 24,
                  }}
                >
                  {item.nama}
                </div>

                <div
                  style={{
                    display:
                      "inline-flex",

                    alignItems:
                      "center",

                    marginTop: 7,

                    padding:
                      "4px 10px 5px",

                    borderRadius:
                      999,

                    background:
                      isDosa
                        ? "#c9e8e9"
                        : "#b9e5c1",

                    color:
                      "#176050",

                    fontSize: 17,

                    lineHeight: 1,

                    fontWeight:
                      900,

                    fontFamily:
                      "var(--font-mono, 'Space Mono', monospace)",

                    letterSpacing:
                      "-0.5px",
                  }}
                >
                  +{item.poin}
                </div>

                <div
                  style={{
                    marginTop: 7,

                    color:
                      "#58978a",

                    fontSize: 9,

                    fontWeight:
                      700,

                    letterSpacing:
                      "0.2px",
                  }}
                >
                  tarik ke piring ↗
                </div>
              </div>
            </div>
          );
        }
      )}
    </div>
  );
}

/* ============================================================================
   PLATE BUBBLES
   ============================================================================ */

function PlateBubbles({
  items,
  color,
}: PlateBubblesProps) {
  const MAX = 9;

  const visible =
    items.slice(
      0,
      MAX
    );

  const overflow =
    Math.max(
      0,
      items.length - MAX
    );

  return (
    <div
      style={{
        position:
          "absolute",

        inset: 0,

        display:
          "flex",

        flexWrap:
          "wrap",

        alignContent:
          "center",

        justifyContent:
          "center",

        gap: 5,

        paddingTop:
          "18%",

        paddingBottom:
          "28%",

        paddingLeft:
          "12%",

        paddingRight:
          "12%",

        pointerEvents:
          "none",

        overflow:
          "hidden",

        zIndex: 3,
      }}
    >
      {visible.map(
        (item) => (
          <div
            key={item.id}
            style={{
              flexShrink: 0,

              width: 38,

              height: 38,

              borderRadius:
                "50%",

              background:
                `linear-gradient(135deg, ${color}ee, ${color}bb)`,

              border:
                "2px solid rgba(255,255,255,0.45)",

              display:
                "flex",

              alignItems:
                "center",

              justifyContent:
                "center",

              fontSize: 9,

              fontWeight:
                900,

              fontFamily:
                "var(--font-mono, 'Space Mono', monospace)",

              color: "#fff",

              boxShadow:
                "0 3px 10px rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.3)",

              animation:
                "dropInFixed 0.42s cubic-bezier(.16,1,.3,1) both",

              letterSpacing:
                "-0.3px",
            }}
          >
            {item.poin}
          </div>
        )
      )}

      {overflow > 0 && (
        <div
          style={{
            flexShrink: 0,

            width: 38,

            height: 38,

            borderRadius:
              "50%",

            background:
              "rgba(255,255,255,0.18)",

            border:
              `2px solid ${color}66`,

            display:
              "flex",

            alignItems:
              "center",

            justifyContent:
              "center",

            fontSize: 8,

            fontWeight:
              900,

            fontFamily:
              "var(--font-mono, 'Space Mono', monospace)",

            color:
              "rgba(255,255,255,0.85)",
          }}
        >
          +{overflow}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   NERACA
   ============================================================================ */

function Neraca({
  dosa,
  tebusan,
  dosaItems,
  tebusanItems,
  hoveredZone,
  onDropAdd,
  scrollY,
}: NeracaProps) {
  const total =
    dosa + tebusan;

  const balanceRatio =
    total === 0
      ? 0
      : clamp(
        (tebusan - dosa) /
        total,
        -1,
        1
      );

  const MAX_TILT = 18;

  const MAX_PLATE_MOVE = 68;

  const tilt =
    balanceRatio *
    MAX_TILT;

  const leftPlateY =
    -balanceRatio *
    MAX_PLATE_MOVE;

  const rightPlateY =
    balanceRatio *
    MAX_PLATE_MOVE;

  const handleDrop =
    (zone: Side) =>
      (
        e: React.DragEvent<HTMLDivElement>
      ) => {
        e.preventDefault();

        const raw =
          e.dataTransfer.getData(
            "application/x-balance-card"
          ) ||
          e.dataTransfer.getData(
            "text/plain"
          );

        if (!raw) {
          return;
        }

        try {
          const payload =
            JSON.parse(raw);

          if (
            !payload?.item
          ) {
            return;
          }

          onDropAdd(
            zone,
            payload.item,
            payload.sourceSide
          );
        } catch {
          return;
        }
      };

  const zoneStyle =
    (
      zone: Side
    ): React.CSSProperties => {
      const config =
        zone === "dosa"
          ? NERACA_PLATE_CONFIG.kiri
          : NERACA_PLATE_CONFIG.kanan;

      return {
        position:
          "absolute",

        top:
          config.top,

        ...(zone === "dosa"
          ? {
            left:
              config.left,
          }
          : {
            right:
              config.right,
          }),

        width:
          config.width,

        height:
          config.height,

        borderRadius: 18,

        border:
          hoveredZone === zone
            ? "1.5px solid rgba(255,255,255,0.78)"
            : "1.5px dashed rgba(255,255,255,0.16)",

        background:
          hoveredZone === zone
            ? "rgba(255,255,255,0.10)"
            : "rgba(255,255,255,0.025)",

        boxShadow:
          hoveredZone === zone
            ? "0 0 0 7px rgba(255,255,255,0.07)"
            : "none",

        transition:
          "border 0.18s ease, background 0.18s ease, box-shadow 0.18s ease, transform 0.72s cubic-bezier(.16,1,.3,1)",

        zIndex: 70,

        pointerEvents:
          "auto",

        transform:
          `translateY(${zone === "dosa"
            ? leftPlateY
            : rightPlateY
          }px)`,

        willChange:
          "transform",
      };
    };

  const BEAM_TRANSITION =
    "transform 0.64s cubic-bezier(.16,1,.3,1)";

  const neracaParallaxY =
    scrollY * 0.25;

  return (
    <div
      style={{
        position:
          "absolute",

        left:
          NERACA_LEFT,

        top:
          NERACA_TOP,

        width:
          NERACA_WIDTH,

        height:
          NERACA_HEIGHT,

        zIndex: 26,

        filter:
          "drop-shadow(0 18px 26px rgba(0,0,0,0.24))",

        pointerEvents:
          "none",

        transform:
          `translateY(${neracaParallaxY}px)`,

        willChange:
          "transform",
      }}
    >
      {/* TIANG BAWAH */}

      <img
        src={
          NERACA_ASSETS.tiangGabung
        }
        alt=""
        draggable={false}
        style={{
          position:
            "absolute",

          left:
            "50%",

          bottom: 0,

          transform:
            "translateX(-50%)",

          width: 180,

          height:
            "auto",

          zIndex: 10,

          pointerEvents:
            "none",

          userSelect:
            "none",
        }}
      />

      {/* LENGAN ATAS */}

      <div
        style={{
          position:
            "absolute",

          left: 0,

          top: 0,

          width:
            NERACA_WIDTH,

          height: 220,

          transform:
            `rotate(${tilt}deg)`,

          transformOrigin:
            "50% 50%",

          transition:
            BEAM_TRANSITION,

          willChange:
            "transform",

          zIndex: 20,

          pointerEvents:
            "none",
        }}
      >
        <img
          src={
            NERACA_ASSETS.tiangAtas
          }
          alt=""
          draggable={false}
          style={{
            display:
              "block",

            margin:
              "0 auto",

            width: 432,

            height:
              "auto",

            pointerEvents:
              "none",

            userSelect:
              "none",
          }}
        />

        {/* PIRING KIRI */}

        <div
          data-drop-zone="dosa"
          onDragOver={(
            e
          ) => {
            e.preventDefault();

            e.dataTransfer.dropEffect =
              "move";
          }}
          onDrop={
            handleDrop("dosa")
          }
          style={{
            ...zoneStyle(
              "dosa"
            ),
          }}
        >
          <img
            src={
              NERACA_ASSETS.plateKiri
            }
            alt=""
            draggable={false}
            style={{
              position:
                "absolute",

              inset: 0,

              width:
                "100%",

              height:
                "100%",

              objectFit:
                "contain",

              pointerEvents:
                "none",

              userSelect:
                "none",

              display:
                "block",
            }}
          />

          <PlateBubbles
            items={
              dosaItems
            }
            color="#ef4444"
          />

          {dosa > 0 && (
            <div
              style={{
                position:
                  "absolute",

                bottom:
                  "4%",

                left:
                  "50%",

                transform:
                  "translateX(-50%)",

                background:
                  "rgba(100,10,10,0.88)",

                backdropFilter:
                  "blur(6px)",

                borderRadius:
                  999,

                padding:
                  "2px 10px",

                fontSize: 11,

                fontWeight:
                  900,

                fontFamily:
                  "var(--font-mono, 'Space Mono', monospace)",

                color:
                  "#fca5a5",

                pointerEvents:
                  "none",

                whiteSpace:
                  "nowrap",

                zIndex: 5,

                boxShadow:
                  "0 2px 8px rgba(0,0,0,0.2)",
              }}
            >
              {dosa.toLocaleString()}
            </div>
          )}
        </div>

        {/* PIRING KANAN */}

        <div
          data-drop-zone="tebusan"
          onDragOver={(
            e
          ) => {
            e.preventDefault();

            e.dataTransfer.dropEffect =
              "move";
          }}
          onDrop={
            handleDrop(
              "tebusan"
            )
          }
          style={{
            ...zoneStyle(
              "tebusan"
            ),
          }}
        >
          <img
            src={
              NERACA_ASSETS.plateKanan
            }
            alt=""
            draggable={false}
            style={{
              position:
                "absolute",

              inset: 0,

              width:
                "100%",

              height:
                "100%",

              objectFit:
                "contain",

              pointerEvents:
                "none",

              userSelect:
                "none",

              display:
                "block",
            }}
          />

          <PlateBubbles
            items={
              tebusanItems
            }
            color="#22c55e"
          />

          {tebusan > 0 && (
            <div
              style={{
                position:
                  "absolute",

                bottom:
                  "4%",

                left:
                  "50%",

                transform:
                  "translateX(-50%)",

                background:
                  "rgba(5,60,20,0.88)",

                backdropFilter:
                  "blur(6px)",

                borderRadius:
                  999,

                padding:
                  "2px 10px",

                fontSize: 11,

                fontWeight:
                  900,

                fontFamily:
                  "var(--font-mono, 'Space Mono', monospace)",

                color:
                  "#86efac",

                pointerEvents:
                  "none",

                whiteSpace:
                  "nowrap",

                zIndex: 5,

                boxShadow:
                  "0 2px 8px rgba(0,0,0,0.2)",
              }}
            >
              {tebusan.toLocaleString()}
            </div>
          )}
        </div>
      </div>

      {/* TITIK TUMPU */}

      <div
        style={{
          position:
            "absolute",

          left:
            "50%",

          top: 0,

          width: 16,

          height: 16,

          transform:
            "translate(-50%, -50%)",

          borderRadius:
            "50%",

          background:
            "rgba(255,255,255,0.96)",

          boxShadow:
            "0 3px 10px rgba(0,0,0,0.25)",

          zIndex: 100,

          pointerEvents:
            "none",
        }}
      />
    </div>
  );
}

/* ============================================================================
   MAIN HERO
   ============================================================================ */

export default function HeroParallax() {
  const scrollY =
    useScrollY();

  const [
    dosaItems,
    setDosaItems,
  ] =
    useState<PlateItem[]>(
      []
    );

  const [
    tebusanItems,
    setTebusanItems,
  ] =
    useState<PlateItem[]>(
      []
    );

  const [
    availableDosa,
    setAvailableDosa,
  ] =
    useState<Item[]>(
      DOSA_LIST
    );

  const [
    availableTebusan,
    setAvailableTebusan,
  ] =
    useState<Item[]>(
      TEBUSAN_LIST
    );

  const [
    hoveredZone,
    setHoveredZone,
  ] =
    useState<Side | null>(
      null
    );

  const [
    viewportSize,
    setViewportSize,
  ] =
    useState({
      width:
        typeof window !==
          "undefined"
          ? window.innerWidth
          : CANVAS_WIDTH,

      height:
        typeof window !==
          "undefined"
          ? window.innerHeight
          : CANVAS_HEIGHT,
    });

  useEffect(() => {
    const updateViewport =
      () => {
        setViewportSize({
          width:
            window.innerWidth,

          height:
            window.innerHeight,
        });
      };

    updateViewport();

    window.addEventListener(
      "resize",
      updateViewport
    );

    return () => {
      window.removeEventListener(
        "resize",
        updateViewport
      );
    };
  }, []);

  /* ==========================================================================
     CANVAS SCALE
     ========================================================================== */

  const canvasScale =
    useMemo(() => {
      const widthRatio =
        viewportSize.width /
        CANVAS_WIDTH;

      const heightRatio =
        viewportSize.height /
        CANVAS_HEIGHT;

      return Math.max(
        0.28,
        Math.max(
          widthRatio,
          heightRatio
        )
      );
    }, [
      viewportSize.width,
      viewportSize.height,
    ]);

  /* ==========================================================================
     COMPACT MODE
     ========================================================================== */

  const compact =
    viewportSize.width <
    1024;

  /* ==========================================================================
     TOTAL DOSA
     ========================================================================== */

  const dosa =
    useMemo(
      () =>
        dosaItems.reduce(
          (
            sum,
            item
          ) =>
            sum +
            item.poin,
          0
        ),
      [dosaItems]
    );

  /* ==========================================================================
     TOTAL TEBUSAN
     ========================================================================== */

  const tebusan =
    useMemo(
      () =>
        tebusanItems.reduce(
          (
            sum,
            item
          ) =>
            sum +
            item.poin,
          0
        ),
      [tebusanItems]
    );

  const balance =
    tebusan - dosa;

  const total =
    dosa + tebusan;

  /* ==========================================================================
     ADD
     ========================================================================== */

  const handleAdd =
    useCallback(
      (
        side: Side,
        item: Item,
        sourceSide: Side
      ) => {
        const plateItem: PlateItem =
        {
          ...item,

          id:
            `${Date.now()}-` +
            `${Math.random()
              .toString(36)
              .slice(2)}`,
        };

        if (
          side === "dosa"
        ) {
          setDosaItems(
            (prev) => [
              ...prev,
              plateItem,
            ]
          );
        } else {
          setTebusanItems(
            (prev) => [
              ...prev,
              plateItem,
            ]
          );
        }

        if (
          sourceSide ===
          "dosa"
        ) {
          setAvailableDosa(
            (prev) =>
              prev.filter(
                (card) =>
                  card.nama !==
                  item.nama
              )
          );
        }

        if (
          sourceSide ===
          "tebusan"
        ) {
          setAvailableTebusan(
            (prev) =>
              prev.filter(
                (card) =>
                  card.nama !==
                  item.nama
              )
          );
        }
      },
      []
    );

  /* ==========================================================================
     RESET
     ========================================================================== */

  const handleReset =
    useCallback(
      () => {
        setDosaItems(
          []
        );

        setTebusanItems(
          []
        );

        setAvailableDosa(
          DOSA_LIST
        );

        setAvailableTebusan(
          TEBUSAN_LIST
        );
      },
      []
    );

  /* ==========================================================================
     SCROLL DOWN
     ========================================================================== */

  const handleScrollDown =
    useCallback(
      () => {
        const nextSection =
          document.getElementById(
            "tentang"
          ) ||
          document.querySelector(
            "section"
          );

        if (
          nextSection
        ) {
          nextSection.scrollIntoView(
            {
              behavior:
                "smooth",
            }
          );
        } else {
          window.scrollTo({
            top:
              window.innerHeight *
              0.9,
            behavior:
              "smooth",
          });
        }
      },
      []
    );

  /* ==========================================================================
     PARALLAX
     ========================================================================== */

  const py =
    useCallback(
      (speed: number) =>
        scrollY * speed,
      [scrollY]
    );

  /* ==========================================================================
     HERO TEXT
     ========================================================================== */

  const textOpacity =
    useMemo(
      () =>
        1 -
        clamp(
          scrollY / 150,
          0,
          1
        ),
      [scrollY]
    );

  const heroTextY =
    scrollY * 0.25;

  /* ==========================================================================
     DROP HIGHLIGHT
     ========================================================================== */

  useEffect(() => {
    const onMove =
      (
        e: DragEvent
      ) => {
        setHoveredZone(
          zoneFromPoint(
            e.clientX,
            e.clientY
          )
        );
      };

    const onUp =
      () => {
        setHoveredZone(
          null
        );
      };

    window.addEventListener(
      "dragover",
      onMove
    );

    window.addEventListener(
      "drop",
      onUp
    );

    window.addEventListener(
      "dragend",
      onUp
    );

    return () => {
      window.removeEventListener(
        "dragover",
        onMove
      );

      window.removeEventListener(
        "drop",
        onUp
      );

      window.removeEventListener(
        "dragend",
        onUp
      );
    };
  }, []);

  return (
    <div
      style={{
        position:
          "relative",

        width:
          "100%",

        height:
          "100vh",

        minHeight:
          "100vh",

        // overflow:
        //   "hidden",

        fontFamily:
          "var(--font-body, 'Manrope', sans-serif)",

        background:
          "linear-gradient(" +
          "180deg," +
          "rgba(180,248,215,0.4) 0%," +
          "transparent 50%" +
          ")",

        isolation:
          "isolate",
      }}
    >
      <style>{`
        @keyframes cloudLFixed {
          from {
            transform: translateX(-300px);
          }

          to {
            transform: translateX(1740px);
          }
        }

        @keyframes cloudRFixed {
          from {
            transform: translateX(1740px);
          }

          to {
            transform: translateX(-300px);
          }
        }

        @keyframes dropInFixed {
          from {
            opacity: 0;
            transform: scale(0.35) translateY(-12px);
          }

          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .karma-mobile-scroll {
          display: inline-flex;
        }

        .karma-desktop-reset {
          display: none;
        }

        .karma-desktop-copy {
          display: inline-block;
          text-align: center;
        }

        .karma-mobile-copy {
          display: none;
        }

        .karma-floating-cards {
          display: block;
        }

        @media (max-width: 1023px) {
          .karma-floating-cards {
            display: none !important;
          }
        }

        @media (min-width: 1024px) {
          .karma-desktop-reset {
            display: inline-flex;
          }

          .karma-mobile-scroll {
            display: none;
          }
        }

        @media (max-width: 1023px) {
          .karma-desktop-copy {
            display: none;
          }

          .karma-mobile-copy {
            display: inline-block;
            text-align: center;
          }
        }
      `}</style>

      {/* =========================================================================
          FIXED CANVAS
          ========================================================================= */}

      <div
        style={{
          position:
            "absolute",

          inset: 0,

          // overflow:
          //   "hidden",

          pointerEvents:
            "none",
        }}
      >
        <div
          style={{
            position:
              "absolute",

            left:
              "50%",

            top:
              "50%",

            width:
              `${CANVAS_WIDTH}px`,

            height:
              `${CANVAS_HEIGHT}px`,

            transform:
              `translate(-50%, -50%) scale(${canvasScale})`,

            transformOrigin:
              "center center",

            overflow:
              "visible",

            pointerEvents:
              "none",

            willChange:
              "transform",
          }}
        >
          {/* SKY HAZE */}

          <div
            style={{
              position:
                "absolute",

              inset: 0,

              zIndex: 1,

              pointerEvents:
                "none",

              background:
                "linear-gradient(180deg, rgba(180,248,215,0.40) 0%, rgba(180,248,215,0.08) 28%, transparent 58%)",
            }}
          />

          {/* PARALLAX */}

          <ParallaxLayers
            py={py}
          />

          {/* HERO TEXT */}

          <div
            style={{
              position:
                "absolute",

              top: 288,

              left:
                "50%",

              transform:
                `translate(-50%, -50%) translateY(${heroTextY}px)`,

              width: 1100,

              maxWidth:
                "calc(100% - 80px)",

              zIndex: 75,

              textAlign:
                "center",

              pointerEvents:
                "none",

              opacity:
                textOpacity,

              transition:
                "opacity 0.12s linear",

              willChange:
                "transform, opacity",
            }}
          >
            {/* Eyebrow Pill Badge */}
            <div
              style={{
                display:
                  "inline-flex",

                alignItems:
                  "center",

                padding:
                  "4px 16px",

                borderRadius:
                  999,

                background:
                  "rgba(248,246,234,0.92)",

                border:
                  "2px solid #34735a",

                boxShadow:
                  "0 3px 0 #34735a",

                marginBottom:
                  14,

                color:
                  "#203028",

                fontFamily:
                  "var(--font-mono, 'Space Mono', monospace)",

                fontSize:
                  11,

                fontWeight:
                  800,

                letterSpacing:
                  "1.2px",

                textTransform:
                  "uppercase",
              }}
            >
              <span>NERACA KARMA BUMI</span>
            </div>

            <h1
              className="font-display"
              style={{
                margin: 0,

                color:
                  "#203028",

                fontFamily:
                  "var(--font-display, 'Stojam', sans-serif)",

                fontSize:
                  "clamp(32px, 5.2vw, 64px)",

                lineHeight:
                  1.06,

                fontWeight:
                  900,

                textTransform:
                  "uppercase",

                letterSpacing:
                  "-0.02em",

                textShadow:
                  "0 2px 5px rgba(10,40,25,0.45)",
              }}
            >
              TIMBANG SETIAP
              <br />

              <span
                style={{
                  color:
                    "#4e9b7c",

                  textShadow:
                    "0 0 5px rgba(29,255,140,0.45)",
                }}
              >
                LANGKAH HIDUPMU.
              </span>
            </h1>

            <p
              className="text-center"
              style={{
                margin:
                  "14px auto 0",

                textAlign:
                  "center",

                width:
                  "100%",

                maxWidth:
                  600,

                fontFamily:
                  "var(--font-body, 'Manrope', sans-serif)",

                fontSize:
                  "clamp(13.5px, 1.6vw, 16px)",

                color:
                  "rgba(248,246,234,0.92)",

                fontWeight:
                  500,

                lineHeight:
                  1.6,

                textShadow:
                  "0 1px 6px rgba(10,40,25,0.45)",
              }}
            >
              <span className="karma-desktop-copy">
                Tarik kartu ke neraca, lalu lihat sisi mana yang lebih berat turun.
              </span>

              <span className="karma-mobile-copy">
                Refleksikan dampak ekologismu dan pulihkan keseimbangan bumi.
              </span>
            </p>
          </div>

          {/* NERACA */}

          <Neraca
            dosa={dosa}
            tebusan={tebusan}
            dosaItems={
              dosaItems
            }
            tebusanItems={
              tebusanItems
            }
            scrollY={
              scrollY
            }
            hoveredZone={
              hoveredZone
            }
            onDropAdd={
              handleAdd
            }
          />

          {/* FLOATING CARDS - Disembunyikan di mobile agar tidak terlalu ramai */}

          {!compact && (
            <div
              className="karma-floating-cards"
              style={{
                position:
                  "absolute",

                inset: 0,

                pointerEvents:
                  "none",

                zIndex: 78,
              }}
            >
              <FloatingCardPanel
                side="dosa"
                items={
                  availableDosa
                }
                compact={
                  compact
                }
                viewportWidth={
                  viewportSize.width
                }
                viewportHeight={
                  viewportSize.height
                }
                canvasScale={
                  canvasScale
                }
                onHoverZoneChange={
                  setHoveredZone
                }
                onDropAdd={
                  handleAdd
                }
              />

              <FloatingCardPanel
                side="tebusan"
                items={
                  availableTebusan
                }
                compact={
                  compact
                }
                viewportWidth={
                  viewportSize.width
                }
                viewportHeight={
                  viewportSize.height
                }
                canvasScale={
                  canvasScale
                }
                onHoverZoneChange={
                  setHoveredZone
                }
                onDropAdd={
                  handleAdd
                }
              />
            </div>
          )}

          {/* SALDO + BUTTON */}

          <div
            style={{
              position:
                "absolute",

              left:
                "50%",

              bottom: 40,

              transform:
                "translateX(-50%)",

              zIndex:
                120,

              display:
                "flex",

              flexDirection:
                "column",

              alignItems:
                "center",

              gap: 8,

              pointerEvents:
                "auto",
            }}
          >
            {total > 0 && (
              <div
                style={{
                  background:
                    "rgba(255,255,255,0.18)",

                  backdropFilter:
                    "blur(14px)",

                  WebkitBackdropFilter:
                    "blur(14px)",

                  border:
                    "1px solid rgba(255,255,255,0.28)",

                  borderRadius:
                    999,

                  padding:
                    "6px 18px",

                  color:
                    "#fff",

                  fontSize:
                    13,

                  fontWeight:
                    700,

                  fontFamily:
                    "var(--font-mono, 'Space Mono', monospace)",

                  whiteSpace:
                    "nowrap",

                  textShadow:
                    "0 1px 3px rgba(0,0,0,0.25)",
                }}
              >
                <span
                  style={{
                    color:
                      balance >=
                        0
                        ? "#86efac"
                        : "#fca5a5",
                  }}
                >
                  {balance >=
                    0
                    ? "+"
                    : ""}
                  {balance.toLocaleString()}
                </span>{" "}
                saldo karma
              </div>
            )}

            <button
              type="button"
              onClick={
                handleReset
              }
              className="karma-desktop-reset"
              style={{
                background:
                  "rgba(248,246,234,0.88)",

                backdropFilter:
                  "blur(8px)",

                WebkitBackdropFilter:
                  "blur(8px)",

                border:
                  "1.5px solid rgba(78,155,124,0.35)",

                borderRadius:
                  999,

                color:
                  "#203028",

                fontSize:
                  11,

                fontWeight:
                  700,

                cursor:
                  "pointer",

                fontFamily:
                  "var(--font-mono, 'Space Mono', monospace)",

                letterSpacing:
                  "0.08em",

                textTransform:
                  "uppercase",

                padding:
                  "5px 14px",

                boxShadow:
                  "0 2px 8px rgba(32,48,40,0.14)",

                alignItems:
                  "center",

                gap: 5,
              }}
            >
              <span
                style={{
                  fontSize:
                    13,

                  lineHeight: 1,
                }}
              >
                ↺
              </span>

              atur ulang neraca
            </button>

            <button
              type="button"
              onClick={
                handleScrollDown
              }
              className="karma-mobile-scroll"
              aria-label="Gulir ke bawah untuk mulai menjelajah"
              style={{
                alignItems:
                  "center",

                gap: 8,

                padding:
                  "8px 16px",

                borderRadius:
                  999,

                border:
                  "1px solid rgba(78,155,124,0.4)",

                background:
                  "rgba(248,246,234,0.95)",

                backdropFilter:
                  "blur(12px)",

                WebkitBackdropFilter:
                  "blur(12px)",

                boxShadow:
                  "0 3px 12px rgba(32,48,40,0.2)",

                color:
                  "#203028",

                fontSize:
                  12,

                fontWeight:
                  700,

                fontFamily:
                  "var(--font-mono, 'Space Mono', monospace)",

                letterSpacing:
                  "0.08em",

                textTransform:
                  "uppercase",

                cursor:
                  "pointer",
              }}
            >
              <span>
                Gulir ke bawah
              </span>

              <span
                style={{
                  display:
                    "inline-flex",

                  alignItems:
                    "center",

                  justifyContent:
                    "center",

                  width: 18,

                  height: 18,

                  borderRadius:
                    "50%",

                  background:
                    "#34735a",

                  color:
                    "#fff",

                  fontSize:
                    11,

                  lineHeight: 1,
                }}
              >
                ↓
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}