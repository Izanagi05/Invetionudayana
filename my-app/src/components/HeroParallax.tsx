import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

// ============================================================================
// ASSETS
// ============================================================================

const ASSET_BASE = "/parallaxsvg";

const asset = (name) => `${ASSET_BASE}/${name}.svg`;

// ============================================================================
// FLOATING CARD SCALE
// ============================================================================

const FLOATING_CARD_SCALE = 0.7;

// ============================================================================
// NERACA PLATE POSITION
// ============================================================================

const NERACA_PLATE_CONFIG = {
  kiri: {
    top: "30%",
    bottom: "auto",
    left: "17%",
    right: "auto",
    width: "clamp(135px, 20vw, 260px)",
    height: "clamp(145px, 17vw, 205px)",
  },

  kanan: {
    top: "30%",
    bottom: "auto",
    left: "auto",
    right: "17%",
    width: "clamp(135px, 20vw, 260px)",
    height: "clamp(145px, 17vw, 205px)",
  },
};

// ============================================================================
// PARALLAX LAYERS
// ============================================================================

const LAYERS = [
  // ── AWAN ──────────────────────────────────────────────────────────────────

  {
    id: "awan-1",
    src: asset("awan-1"),
    speed: 0.02,
    zIndex: 3,
    style: {
      top: "14%",
      left: 0,
      width: "clamp(120px, 12vw, 175px)",
      height: "auto",
    },
    opacity: 0.88,
    animation: "cloudL 44s linear 0s infinite",
  },

  {
    id: "awan-2",
    src: asset("awan-2"),
    speed: 0.02,
    zIndex: 3,
    style: {
      top: "18%",
      left: 0,
      width: "clamp(90px, 9vw, 130px)",
      height: "auto",
    },
    opacity: 0.68,
    animation: "cloudR 60s linear -16s infinite",
  },

  {
    id: "awan-3",
    src: asset("awan-3"),
    speed: 0.02,
    zIndex: 3,
    style: {
      top: "23%",
      left: 0,
      width: "clamp(130px, 13vw, 190px)",
      height: "auto",
    },
    opacity: 0.78,
    animation: "cloudL 48s linear -8s infinite",
  },

  // ── SEMAK BESAR ───────────────────────────────────────────────────────────

  {
    id: "semakbesar-1",
    src: asset("semak-4"),
    speed: 0.39,
    zIndex: 6,
    style: {
      bottom: "25%",
      left: "-10%",
      width: "36vw",
      height: "auto",
      transform: "rotate(12deg)",
    },
    opacity: 0.93,
    filter: "brightness(0.84) saturate(1.08)",
  },

  {
    id: "semakbesar-2",
    src: asset("semakbesar-2"),
    speed: 0.1,
    zIndex: 5,
    style: {
      bottom: "24%",
      left: "12%",
      width: "clamp(120px, 14vw, 200px)",
      height: "auto",
    },
    opacity: 0,
    filter: "brightness(0.84) saturate(1.08)",
  },

  {
    id: "semakbesar-3",
    src: asset("semakbesar-3"),
    speed: 0.11,
    zIndex: 5,
    style: {
      bottom: "20%",
      right: "-16%",
      width: "30vw",
      height: "auto",
    },
    opacity: 0.93,
    filter: "brightness(0.84) saturate(1.08)",
  },

  // ── ALAS ──────────────────────────────────────────────────────────────────

  {
    id: "alas2",
    src: asset("alas3"),
    speed: 0.12,
    zIndex: 6,
    style: {
      bottom: "-50%",
      left: "50%",
      width: "120vw",
      height: "auto",
      transform: "translateX(-50%)",
    },
    opacity: 0.97,
    filter: "brightness(0.91) saturate(1.06)",
  },

  // ── BATU ──────────────────────────────────────────────────────────────────

  {
    id: "batu-1",
    src: asset("batu-1"),
    speed: 0.15,
    zIndex: 7,
    style: {
      bottom: "22%",
      left: "33%",
      width: "clamp(28px, 3vw, 46px)",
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
      bottom: "8%",
      left: "3%",
      width: "6vw",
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
      bottom: "-2%",
      right: "40%",
      width: "5vw",
      height: "auto",
    },
    opacity: 1,
  },

  // ── SEMAK KECIL ───────────────────────────────────────────────────────────

  {
    id: "semak-1",
    src: asset("semak-1"),
    speed: 0.18,
    zIndex: 10,
    style: {
      bottom: "4%",
      right: "0%",
      width: "30vw",
      height: "auto",
    },
    opacity: 1,
  },

  {
    id: "semak-2",
    src: asset("semak-2"),
    speed: 0.19,
    zIndex: 8,
    style: {
      bottom: "6%",
      right: "-10%",
      width: "20vw",
      height: "auto",
    },
    opacity: 1,
  },

  // ── RUMPUT ────────────────────────────────────────────────────────────────

  {
    id: "rumput-5",
    src: asset("rumput-5"),
    speed: 0.21,
    zIndex: 30,
    style: {
      bottom: "-2%",
      right: "43%",
      width: "7vw",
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
      bottom: "13%",
      left: "6%",
      width: "8vw",
      height: "auto",
    },
    opacity: 0.92,
  },

  {
    id: "rumput-3",
    src: asset("rumput-3"),
    speed: 0.23,
    zIndex: 9,
    style: {
      bottom: "14%",
      right: "19%",
      width: "clamp(28px, 3vw, 46px)",
      height: "auto",
    },
    opacity: 0.92,
  },
];

// ============================================================================
// NERACA ASSETS
// ============================================================================

const NERACA_ASSETS = {
  tiangGabung: asset("tiang"),
  tiangAtas: asset("tiangatas"),
  plateKiri: asset("piringkiri"),
  plateKanan: asset("piringkanan"),
};

// ============================================================================
// DATA
// ============================================================================

const DOSA_LIST = [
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

const TEBUSAN_LIST = [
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

// ============================================================================
// HELPERS
// ============================================================================

const clamp = (value, min, max) =>
  Math.max(min, Math.min(max, value));

// ============================================================================
// SCROLL HOOK
// ============================================================================

function useScrollY() {
  const [scrollY, setScrollY] = useState(0);

  const raf = useRef(null);
  const target = useRef(0);
  const current = useRef(0);
  const isRunning = useRef(false);

  useEffect(() => {
    const tick = () => {
      const diff = target.current - current.current;
      if (Math.abs(diff) > 0.1) {
        current.current += diff * 0.08;
        setScrollY(current.current);
        raf.current = requestAnimationFrame(tick);
      } else {
        if (current.current !== target.current) {
          current.current = target.current;
          setScrollY(current.current);
        }
        isRunning.current = false;
        raf.current = null;
      }
    };

    const onScroll = () => {
      target.current = window.scrollY || 0;
      if (!isRunning.current) {
        isRunning.current = true;
        raf.current = requestAnimationFrame(tick);
      }
    };

    target.current = window.scrollY || 0;
    current.current = target.current;
    setScrollY(current.current);

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);

      if (raf.current) {
        cancelAnimationFrame(raf.current);
      }
    };
  }, []);

  return scrollY;
}

// ============================================================================
// DROP ZONE DETECTION
// ============================================================================

function zoneFromPoint(x, y) {
  const el = document.elementFromPoint(x, y);

  const zone = el?.closest?.("[data-drop-zone]");

  return zone?.dataset.dropZone ?? null;
}

// ============================================================================
// PARALLAX RENDERER
// ============================================================================

function ParallaxLayers({ py }) {
  return (
    <>
      {LAYERS.map((layer) => {
        const baseTransform =
          layer.style.transform ?? "";

        const transform =
          `${baseTransform}` +
          `${baseTransform ? " " : ""}` +
          `translateY(${py(layer.speed)}px)`;

        return (
          <img
            key={layer.id}
            src={layer.src}
            alt=""
            style={{
              position: "absolute",
              ...layer.style,
              zIndex: layer.zIndex,
              opacity: layer.opacity,
              filter: layer.filter,
              transform,
              animation: layer.animation,
              pointerEvents: "none",
            }}
          />
        );
      })}
    </>
  );
}

// ============================================================================
// CREATE CANVAS DRAG PREVIEW
// ============================================================================

function createCardDragPreview(item, side) {
  const scale = FLOATING_CARD_SCALE;

  const baseWidth = 205;
  const baseHeight = 145;

  const width = Math.max(
    100,
    Math.round(baseWidth * scale)
  );

  const height = Math.max(
    75,
    Math.round(baseHeight * scale)
  );

  const dpr = Math.max(
    1,
    window.devicePixelRatio || 1
  );

  const canvas =
    document.createElement("canvas");

  canvas.width =
    Math.round(width * dpr);

  canvas.height =
    Math.round(height * dpr);

  canvas.style.width =
    `${width}px`;

  canvas.style.height =
    `${height}px`;

  canvas.style.position =
    "fixed";

  canvas.style.left =
    "-10000px";

  canvas.style.top =
    "-10000px";

  canvas.style.pointerEvents =
    "none";

  canvas.style.zIndex =
    "-1";

  const ctx =
    canvas.getContext("2d");

  if (!ctx) {
    return canvas;
  }

  ctx.scale(dpr, dpr);

  ctx.shadowColor =
    "rgba(20,70,50,0.22)";

  ctx.shadowBlur = 10;
  ctx.shadowOffsetX = 3;
  ctx.shadowOffsetY = 5;

  const offset = 6;

  ctx.fillStyle =
    "#4e9b7c";

  ctx.strokeStyle =
    "#174f42";

  ctx.lineWidth = 2;

  roundRect(
    ctx,
    offset,
    offset,
    width - offset,
    height - offset,
    6
  );

  ctx.fill();
  ctx.stroke();

  ctx.shadowColor =
    "transparent";

  const gradient =
    ctx.createLinearGradient(
      0,
      0,
      width,
      height
    );

  gradient.addColorStop(
    0,
    "#fffef0"
  );

  gradient.addColorStop(
    1,
    "#f4f3d7"
  );

  ctx.fillStyle =
    gradient;

  ctx.strokeStyle =
    "#174f42";

  ctx.lineWidth = 2;

  roundRect(
    ctx,
    0,
    0,
    width - offset,
    height - offset,
    6
  );

  ctx.fill();
  ctx.stroke();

  const label =
    side === "dosa"
      ? "BAD HABIT"
      : "GOOD DEED";

  const labelX = 10;
  const labelY = 10;

  const labelWidth = Math.min(
    width - 25,
    side === "dosa"
      ? 72
      : 78
  );

  const labelHeight = 16;

  ctx.fillStyle =
    "#b9dfa9";

  roundRect(
    ctx,
    labelX,
    labelY,
    labelWidth,
    labelHeight,
    8
  );

  ctx.fill();

  ctx.fillStyle =
    "#174f42";

  ctx.font =
    "900 7px Segoe UI, Arial, sans-serif";

  ctx.textBaseline =
    "middle";

  ctx.fillText(
    label,
    labelX + 7,
    labelY + labelHeight / 2
  );

  ctx.fillStyle =
    "#145648";

  ctx.font =
    "900 13px Segoe UI, Arial, sans-serif";

  ctx.textBaseline =
    "top";

  const nameX = 10;
  const nameY = 34;

  const maxTextWidth =
    width - 25;

  const words =
    String(item.nama).split(" ");

  let line = "";
  let lineY = nameY;

  for (
    let i = 0;
    i < words.length;
    i++
  ) {
    const test =
      `${line}${line ? " " : ""}${words[i]}`;

    const metrics =
      ctx.measureText(test);

    if (
      metrics.width >
        maxTextWidth &&
      line
    ) {
      ctx.fillText(
        line,
        nameX,
        lineY
      );

      line =
        words[i];

      lineY += 15;
    } else {
      line = test;
    }
  }

  if (line) {
    ctx.fillText(
      line,
      nameX,
      lineY
    );
  }

  const pointText =
    `+${item.poin}`;

  const badgeY =
    Math.min(
      height - 30,
      lineY + 18
    );

  ctx.font =
    "900 11px Segoe UI, Arial, sans-serif";

  const pointMetrics =
    ctx.measureText(
      pointText
    );

  const pointWidth =
    pointMetrics.width + 14;

  const pointHeight =
    17;

  ctx.fillStyle =
    side === "dosa"
      ? "#c9e8e9"
      : "#b9e5c1";

  roundRect(
    ctx,
    10,
    badgeY,
    pointWidth,
    pointHeight,
    9
  );

  ctx.fill();

  ctx.fillStyle =
    "#176050";

  ctx.textBaseline =
    "middle";

  ctx.fillText(
    pointText,
    17,
    badgeY + pointHeight / 2
  );

  ctx.fillStyle =
    "#58978a";

  ctx.font =
    "700 7px Segoe UI, Arial, sans-serif";

  ctx.textBaseline =
    "bottom";

  ctx.fillText(
    "drag to plate ↗",
    10,
    height - 10
  );

  return canvas;
}

// ============================================================================
// CANVAS ROUNDED RECT
// ============================================================================

function roundRect(
  ctx,
  x,
  y,
  width,
  height,
  radius
) {
  const r =
    Math.min(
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
// FLOATING CARDS
// ============================================================================

const CARD_ROTATIONS = [
  -4,
  3,
  -2,
  4.5,
  -3.5,
];

function FloatingCardPanel({
  side,
  items,
}) {
  const isDosa =
    side === "dosa";

  const dragPreviewRef =
    useRef(null);

  const positions = isDosa
    ? [
        {
          top: "9%",
          left: "2%",
        },
        {
          top: "29%",
          left: "8%",
        },
        {
          top: "51%",
          left: "2%",
        },
        {
          top: "70%",
          left: "9%",
        },
        {
          top: "20%",
          left: "16%",
        },
      ]
    : [
        {
          top: "8%",
          right: "3%",
        },
        {
          top: "27%",
          right: "9%",
        },
        {
          top: "49%",
          right: "2%",
        },
        {
          top: "69%",
          right: "9%",
        },
        {
          top: "17%",
          right: "16%",
        },
      ];

  const removeDragPreview =
    useCallback(() => {
      const canvas =
        dragPreviewRef.current;

      if (
        canvas &&
        canvas.parentNode
      ) {
        canvas.parentNode.removeChild(
          canvas
        );
      }

      dragPreviewRef.current =
        null;
    }, []);

  useEffect(() => {
    return () => {
      removeDragPreview();
    };
  }, [removeDragPreview]);

  const onDragStart =
    (item) => (e) => {
      const payload = {
        sourceSide: side,
        item,
      };

      e.dataTransfer.effectAllowed =
        "move";

      e.dataTransfer.setData(
        "application/x-balance-card",
        JSON.stringify(payload)
      );

      e.dataTransfer.setData(
        "text/plain",
        JSON.stringify(payload)
      );

      removeDragPreview();

      const canvas =
        createCardDragPreview(
          item,
          side
        );

      dragPreviewRef.current =
        canvas;

      document.body.appendChild(
        canvas
      );

      const previewWidth =
        parseInt(
          canvas.style.width,
          10
        ) || 120;

      const previewHeight =
        parseInt(
          canvas.style.height,
          10
        ) || 90;

      e.dataTransfer.setDragImage(
        canvas,
        previewWidth / 2,
        previewHeight / 2
      );

      e.currentTarget.style.opacity =
        "0.45";
    };

  const onDragEnd = (e) => {
    e.currentTarget.style.opacity =
      "1";

    removeDragPreview();
  };

  return (
    <>
      {items.map(
        (item, index) => {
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
              draggable
              onDragStart={
                onDragStart(item)
              }
              onDragEnd={
                onDragEnd
              }
              title="Tarik kartu ke piring"
              style={{
                position:
                  "absolute",

                ...position,

                width:
                  "clamp(145px, 15vw, 205px)",

                minHeight:
                  "clamp(112px, 11vw, 145px)",

                zIndex:
                  42 + index,

                cursor:
                  "grab",

                userSelect:
                  "none",

                transform:
                  `rotate(${rotation}deg) ` +
                  `scale(${FLOATING_CARD_SCALE})`,

                transformOrigin:
                  "center center",

                transition:
                  "transform 0.28s cubic-bezier(.16,1,.3,1), " +
                  "filter 0.28s ease, " +
                  "opacity 0.25s ease",

                filter:
                  "drop-shadow(0 12px 10px rgba(20,70,50,0.14))",

                willChange:
                  "transform",
              }}

              onMouseEnter={
                (e) => {
                  e.currentTarget.style.transform =
                    `rotate(0deg) ` +
                    `translateY(-6px) ` +
                    `scale(${FLOATING_CARD_SCALE * 1.035})`;

                  e.currentTarget.style.filter =
                    "drop-shadow(0 18px 18px rgba(20,70,50,0.22))";
                }
              }

              onMouseLeave={
                (e) => {
                  e.currentTarget.style.transform =
                    `rotate(${rotation}deg) ` +
                    `scale(${FLOATING_CARD_SCALE})`;

                  e.currentTarget.style.filter =
                    "drop-shadow(0 12px 10px rgba(20,70,50,0.14))";
                }
              }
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

                    right: -13,
                    top: -13,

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

                    fontSize:
                      "clamp(7px, 0.65vw, 9px)",

                    fontWeight: 900,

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

                    fontSize:
                      "clamp(15px, 1.45vw, 21px)",

                    lineHeight: 1.02,

                    fontWeight: 950,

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

                    fontSize:
                      "clamp(13px, 1.2vw, 18px)",

                    lineHeight: 1,

                    fontWeight: 900,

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

                    fontSize:
                      "clamp(8px, 0.72vw, 10px)",

                    fontWeight: 700,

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
    </>
  );
}

// ============================================================================
// PLATE BUBBLES
// ============================================================================

function PlateBubbles({
  items,
  color,
}) {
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
      }}
    >
      {visible.map(
        (item) => (
          <div
            key={item.id}
            style={{
              flexShrink: 0,

              width:
                "clamp(28px, 2.8vw, 38px)",

              height:
                "clamp(28px, 2.8vw, 38px)",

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

              fontSize:
                "clamp(7px, 0.72vw, 9.5px)",

              fontWeight: 900,

              color: "#fff",

              boxShadow:
                "0 3px 10px rgba(0,0,0,0.28), " +
                "inset 0 1px 0 rgba(255,255,255,0.3)",

              animation:
                "dropIn 0.42s cubic-bezier(.16,1,.3,1) both",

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

            width:
              "clamp(28px, 2.8vw, 38px)",

            height:
              "clamp(28px, 2.8vw, 38px)",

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

            fontWeight: 900,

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

// ============================================================================
// NERACA
// ============================================================================

function Neraca({
  dosa,
  tebusan,
  dosaItems,
  tebusanItems,
  hoveredZone,
  onDropAdd,
  scrollY,
}) {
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

  const MAX_TILT =
    18;

  const MAX_PLATE_MOVE =
    68;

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
    (zone) => (e) => {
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

        if (!payload?.item) {
          return;
        }

        onDropAdd(
          zone,
          payload.item,
          payload.sourceSide
        );
      } catch {
        // ignore
      }
    };

  const zoneStyle =
    (zone) => {
      const config =
        zone === "dosa"
          ? NERACA_PLATE_CONFIG.kiri
          : NERACA_PLATE_CONFIG.kanan;

      return {
        position:
          "absolute",

        top:
          config.top,

        bottom:
          config.bottom,

        left:
          config.left,

        right:
          config.right,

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
          "border 0.18s ease, " +
          "background 0.18s ease, " +
          "box-shadow 0.18s ease",

        zIndex: 30,

        pointerEvents:
          "auto",

        willChange:
          "transform",
      };
    };

  const BEAM_TRANSITION =
    "transform 0.64s cubic-bezier(.16,1,.3,1)";

  const PLATE_TRANSITION =
    "transform 0.72s cubic-bezier(.16,1,.3,1), " +
    "border 0.18s ease, " +
    "background 0.18s ease, " +
    "box-shadow 0.18s ease";

  // ==========================================================================
  // PARALLAX NERACA
  //
  // Neraca akan ikut tertarik ke bawah ketika scroll.
  // Nilai 0.25 membuat gerakannya terasa lebih dalam daripada layer depan.
  // ==========================================================================

  const neracaParallaxY =
    scrollY * 0.25;

  return (
    <div
      style={{
        position:
          "absolute",

        left: 0,
        right: 0,

        bottom: 0,

        width:
          "100%",

        height:
          "clamp(285px, 34vw, 400px)",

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
      {/* ====================================================================
          TIANG BAWAH
      ==================================================================== */}

      <img
        src={
          NERACA_ASSETS.tiangGabung
        }
        alt=""
        style={{
          position:
            "absolute",

          left:
            "50%",

          bottom:
            "0%",

          transform:
            "translateX(-50%)",

          width:
            "clamp(90px, 15vw, 180px)",

          height:
            "auto",

          zIndex: 10,

          pointerEvents:
            "none",
        }}
      />

      {/* ====================================================================
          TIANG ATAS / BEAM
      ==================================================================== */}

      <div
        style={{
          position:
            "absolute",

          left:
            "50%",

          top:
            "0%",

          width:
            "100%",

          transform:
            `translateX(-50%) rotate(${tilt}deg)`,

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
          style={{
            display:
              "block",

            margin:
              "0 auto",

            width:
              "clamp(220px, 30%, 460px)",

            height:
              "auto",

            pointerEvents:
              "none",
          }}
        />
      </div>

      {/* ====================================================================
          LENGAN + PIRING
      ==================================================================== */}

      <div
        style={{
          position:
            "absolute",

          left:
            "50%",

          top:
            "0%",

          width:
            "min(80vw, 1000px)",

          height:
            "clamp(160px, 19vw, 220px)",

          transform:
            "translateX(-50%)",

          zIndex: 25,

          pointerEvents:
            "none",
        }}
      >
        {/* ==================================================================
            PIRING KIRI
        ================================================================== */}

        <div
          data-drop-zone="dosa"
          onDragOver={
            (e) => {
              e.preventDefault();

              e.dataTransfer.dropEffect =
                "move";
            }
          }
          onDrop={
            handleDrop("dosa")
          }
          style={{
            ...zoneStyle(
              "dosa"
            ),

            transform:
              `translateY(${leftPlateY}px)`,

            transition:
              PLATE_TRANSITION,
          }}
        >
          <img
            src={
              NERACA_ASSETS.plateKiri
            }
            alt=""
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

              WebkitUserDrag:
                "none",
            }}
            draggable="false"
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

                fontSize:
                  "clamp(8px, 0.85vw, 11px)",

                fontWeight: 900,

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

        {/* ==================================================================
            PIRING KANAN
        ================================================================== */}

        <div
          data-drop-zone="tebusan"
          onDragOver={
            (e) => {
              e.preventDefault();

              e.dataTransfer.dropEffect =
                "move";
            }
          }
          onDrop={
            handleDrop(
              "tebusan"
            )
          }
          style={{
            ...zoneStyle(
              "tebusan"
            ),

            transform:
              `translateY(${rightPlateY}px)`,

            transition:
              PLATE_TRANSITION,
          }}
        >
          <img
            src={
              NERACA_ASSETS.plateKanan
            }
            alt=""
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

              WebkitUserDrag:
                "none",
            }}
            draggable="false"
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

                fontSize:
                  "clamp(8px, 0.85vw, 11px)",

                fontWeight: 900,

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

      {/* ====================================================================
          TITIK TUMPU
      ==================================================================== */}

      <div
        style={{
          position:
            "absolute",

          left:
            "50%",

          top:
            "0%",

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

          zIndex: 40,

          pointerEvents:
            "none",
        }}
      />
    </div>
  );
}

// ============================================================================
// MAIN HERO
// ============================================================================

export default function HeroParallax() {
  const scrollY =
    useScrollY();

  // ==========================================================================
  // ITEMS DALAM PIRING
  // ==========================================================================

  const [
    dosaItems,
    setDosaItems,
  ] = useState([]);

  const [
    tebusanItems,
    setTebusanItems,
  ] = useState([]);

  // ==========================================================================
  // FLOATING ITEMS
  // ==========================================================================

  const [
    availableDosa,
    setAvailableDosa,
  ] = useState(
    DOSA_LIST
  );

  const [
    availableTebusan,
    setAvailableTebusan,
  ] = useState(
    TEBUSAN_LIST
  );

  // ==========================================================================
  // DROP HIGHLIGHT
  // ==========================================================================

  const [
    hoveredZone,
    setHoveredZone,
  ] = useState(null);

  // ==========================================================================
  // TOTAL DOSA
  // ==========================================================================

  const dosa =
    useMemo(
      () =>
        dosaItems.reduce(
          (sum, item) =>
            sum + item.poin,
          0
        ),
      [dosaItems]
    );

  // ==========================================================================
  // TOTAL TEBUSAN
  // ==========================================================================

  const tebusan =
    useMemo(
      () =>
        tebusanItems.reduce(
          (sum, item) =>
            sum + item.poin,
          0
        ),
      [tebusanItems]
    );

  // ==========================================================================
  // ADD CARD
  // ==========================================================================

  const handleAdd =
    useCallback(
      (
        side,
        item,
        sourceSide
      ) => {
        const plateItem = {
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

  // ==========================================================================
  // RESET
  // ==========================================================================

  const handleReset =
    useCallback(() => {
      setDosaItems([]);

      setTebusanItems([]);

      setAvailableDosa(
        DOSA_LIST
      );

      setAvailableTebusan(
        TEBUSAN_LIST
      );
    }, []);

  const handleScrollDown = useCallback(() => {
    const nextSection =
      document.getElementById("tentang") || document.querySelector("section");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: window.innerHeight * 0.9, behavior: "smooth" });
    }
  }, []);

  // ==========================================================================
  // PARALLAX
  //
  // Layer biasa tetap menggunakan speed masing-masing.
  // Nilai positif = bergerak turun ketika scroll.
  // ==========================================================================

  const py =
    useCallback(
      (speed) =>
        scrollY * speed,
      [scrollY]
    );

  // ==========================================================================
  // HERO TEXT OPACITY
  //
  // 0 scroll  -> opacity 1
  // 50 scroll -> masih terlihat
  // 150 scroll -> hilang
  //
  // Jadi teks muncul saat berada di posisi awal dan menghilang
  // ketika user mulai scroll ke bawah.
  // ==========================================================================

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

  // ==========================================================================
  // HERO TEXT PARALLAX
  //
  // Teks berada di tengah atas neraca.
  // Ketika scroll, teks ikut tertarik turun.
  // ==========================================================================

  const heroTextY =
    scrollY * 0.25;

  // ==========================================================================
  // DRAG HIGHLIGHT
  // ==========================================================================

  useEffect(() => {
    const onMove = (e) => {
      setHoveredZone(
        zoneFromPoint(
          e.clientX,
          e.clientY
        )
      );
    };

    const onUp = () => {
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

  // ==========================================================================
  // BALANCE
  // ==========================================================================

  const balance =
    tebusan - dosa;

  const total =
    dosa + tebusan;

  // ==========================================================================
  // RENDER
  // ==========================================================================

  return (
    <div
      style={{
        

        width:
          "100%",

        height:
          "100vh",

        overflow:
          "hidden",

        fontFamily:
          "'Segoe UI'," +
          "system-ui," +
          "-apple-system," +
          "sans-serif",
      }}
    >
      {/* ====================================================================
          KEYFRAMES
      ==================================================================== */}

      <style>{`

        @keyframes cloudL {
          from {
            transform:
              translateX(-300px);
          }

          to {
            transform:
              translateX(110vw);
          }
        }

        @keyframes cloudR {
          from {
            transform:
              translateX(110vw);
          }

          to {
            transform:
              translateX(-300px);
          }
        }

        @keyframes dropIn {
          from {
            opacity: 0;

            transform:
              scale(0.35)
              translateY(-12px);
          }

          to {
            opacity: 1;

            transform:
              scale(1)
              translateY(0);
          }
        }

        input[type=number]::-webkit-inner-spin-button,
        input[type=number]::-webkit-outer-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }

        input[type=number] {
          -moz-appearance: textfield;
        }

      `}</style>

      {/* ====================================================================
          SKY HAZE
      ==================================================================== */}

      <div
        style={{
          position:
            "absolute",

          inset: 0,

          zIndex: 1,

          pointerEvents:
            "none",

          background:
            "linear-gradient(" +
            "180deg," +
            "rgba(180,248,215,0.4) 0%," +
            "transparent 50%" +
            ")",
        }}
      />

      {/* ====================================================================
          PARALLAX BACKGROUND
      ==================================================================== */}

      <ParallaxLayers
        py={py}
      />

      {/* ====================================================================
          NERACA
      ==================================================================== */}

      <Neraca
        dosa={
          dosa
        }
        tebusan={
          tebusan
        }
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

      {/* ====================================================================
          HERO TEXT
          
          POSISI:
          - berada di tengah atas neraca
          - terlihat ketika scrollY = 0
          - menghilang ketika scroll
          - ikut tertarik ke bawah dengan parallax
          - bergerak bersama arah neraca
      ==================================================================== */}

      <div
        style={{
          position:
            "absolute",

          top:
            "clamp(180px, 26vh, 250px)",

          left:
            "50%",

          transform:
            `translate(-50%, -50%) ` +
            `translateY(${heroTextY}px)`,

          width:
            "88%",

          maxWidth:
            600,

          zIndex:
            35,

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
        <h1
          style={{
            margin:
              0,

            color:
              "#fff",

            fontSize:
              "clamp(28px,4.5vw,58px)",

            lineHeight:
              1.05,

            fontWeight:
              900,

            letterSpacing:
              "-0.9px",

            textShadow:
              "0 2px 10px rgba(10,40,25,0.45)," +
              "0 12px 35px rgba(10,50,25,0.35)",
          }}
        >
          Timbang setiap
          <br />

          <span
            style={{
              color:
                "#dff86f",
            }}
          >
            langkah hidupmu.
          </span>
        </h1>

        <p
          style={{
            margin:
              "11px 0 0",

            fontSize:
              "clamp(12px,1.5vw,15px)",

            color:
              "rgba(255,255,255,0.95)",

            fontWeight:
              500,

            textShadow:
              "0 1px 6px rgba(10,40,25,0.45)",
          }}
        >
          <span className="hidden lg:inline">
            Tarik kartu ke neraca, lalu lihat sisi yang lebih berat turun.
          </span>
          <span className="inline lg:hidden">
            Refleksikan dampak ekologismu dan pulihkan keseimbangan bumi.
          </span>
        </p>
      </div>

      {/* ====================================================================
          FLOATING CARDS (Hanya Desktop agar tidak menutupi teks & timbangan di Mobile/Tablet)
      ==================================================================== */}

      <div className="hidden lg:block">
        <FloatingCardPanel
          side="dosa"
          items={
            availableDosa
          }
        />
        <FloatingCardPanel
          side="tebusan"
          items={
            availableTebusan
          }
        />
      </div>

      {/* ====================================================================
          SALDO KARMA + RESET
      ==================================================================== */}

      <div
        style={{
          position:
            "absolute",

          left:
            "50%",

          bottom:
            "clamp(24px, 4.5vh, 48px)",

          transform:
            "translateX(-50%)",

          zIndex:
            55,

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
        {/* ==================================================================
            SALDO
        ================================================================== */}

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
                "5px 18px",

              color:
                "#fff",

              fontSize: 13,

              fontWeight: 700,

              textShadow:
                "0 1px 3px rgba(0,0,0,0.25)",

              transition:
                "opacity 0.3s",
            }}
          >
            <span
              style={{
                color:
                  balance >= 0
                    ? "#86efac"
                    : "#fca5a5",
              }}
            >
              {balance >= 0
                ? "+"
                : ""}

              {balance.toLocaleString()}
            </span>

            {" "}

            saldo karma
          </div>
        )}

        {/* ==================================================================
            RESET
        ================================================================== */}

        {/* ==================================================================
            RESET BUTTON (DESKTOP)
        ================================================================== */}

        <button
          onClick={
            handleReset
          }
          className="hidden lg:inline-flex"
          style={{
            background:
              "rgba(248,246,234,0.85)",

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

            fontSize: 11,

            fontWeight: 700,

            cursor:
              "pointer",

            fontFamily:
              "inherit",

            padding:
              "5px 14px",

            boxShadow:
              "0 2px 8px rgba(32,48,40,0.14)",

            alignItems:
              "center",

            gap: 5,

            transition:
              "all 0.2s ease",
          }}
        >
          <span style={{ fontSize: 13, lineHeight: 1 }}>↺</span> atur ulang neraca
        </button>

        {/* ==================================================================
            SCROLL DOWN INDICATOR / CTA (MOBILE / TABLET RESPONSIVE)
        ================================================================== */}

        <button
          type="button"
          onClick={
            handleScrollDown
          }
          className="inline-flex lg:hidden items-center gap-2 px-4 py-2 rounded-full border border-[#4e9b7c]/40 bg-[#f8f6ea]/95 backdrop-blur-md shadow-[0_3px_12px_rgba(32,48,40,0.2)] text-[#203028] text-xs font-bold transition-all active:scale-95 cursor-pointer"
          aria-label="Gulir ke bawah untuk mulai menjelajah"
        >
          <span>Gulir ke bawah</span>
          <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#34735a] text-white text-[10px] animate-bounce">
            ↓
          </span>
        </button>
      </div>
      
    </div>
  );
}