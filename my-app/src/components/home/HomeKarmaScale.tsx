import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { CSSProperties } from "react";

interface HomeKarmaScaleProps {
  tiltDeg: number;
  isSubmitting?: boolean;
  activeSinDebt?: number;
}

type LayoutStyle = CSSProperties;

const ASSET_BASE = "/parallaxsvg";

const asset = (name: string) =>
  `${ASSET_BASE}/${name}.svg`;

const NERACA_ASSETS = {
  tiangGabung: asset("tiang"),
  tiangAtas: asset("tiangatas"),
  plateKiri: asset("piringkiri"),
  plateKanan: asset("piringkanan"),
};

const DESIGN_WIDTH = 1000;
const DESIGN_HEIGHT = 420;

const MAX_TILT = 18;
const MAX_PLATE_MOVE = 68;

/* =========================================================
   SCALE POSITION / LAYOUT
   Semua posisi utama bisa diatur dari sini.
   Bisa menggunakan:
   position, left, right, top, bottom,
   width, height, transform, dll.
   ========================================================= */

const SCALE_LAYOUT: {
  stand: {
    style: LayoutStyle;
  };

  beam: {
    container: LayoutStyle;
    image: LayoutStyle;
  };

  leftPlate: {
    container: LayoutStyle;
    plant: LayoutStyle;
  };

  rightPlate: {
    container: LayoutStyle;
    weightArea: LayoutStyle;
    sinPile: LayoutStyle;
    sinLabel: LayoutStyle;
  };

  sinDebtValue: LayoutStyle;

  leftIndicator: LayoutStyle;

  rightIndicator: LayoutStyle;

  pivot: {
    circle: LayoutStyle;
    pointer: LayoutStyle;
  };
} = {
  /* =======================================================
     TIANG
     ======================================================= */
  stand: {
    style: {
      position: "absolute",
      left: 410,
      bottom: 0,
      width: 180,
      height: 390,
    },
  },

  /* =======================================================
     BEAM
     ======================================================= */
  beam: {
    container: {
      position: "absolute",
      left: 0,
      top: 0,
      width: DESIGN_WIDTH,
      height: 82,
    },

    image: {
      position: "absolute",
      left: 300,
      top: 0,
      width: 400,
      height: 92,
    },
  },

  /* =======================================================
     PIRING KIRI
     ======================================================= */
  leftPlate: {
    container: {
      position: "absolute",
      left: 200,
      top: 58,
      width: 280,
      height: 225,
    },

    /* Pohon / tanaman di piring kiri */
    plant: {
      position: "absolute",
      left: "50%",
      top: "76%",
      width: 74,
      height: 62,
      transform: "translate(-50%, -50%)",
    },
  },

  /* =======================================================
     PIRING KANAN
     ======================================================= */
  rightPlate: {
    container: {
      position: "absolute",
      right: 200,
      top: 58,
      width: 280,
      height: 225,
    },

    /* Area tempat beban dosa */
    weightArea: {
      position: "absolute",
      left: 600,
      top: 58,
      width: 280,
      height: 225,
    },

    /* Tumpukan dosa */
    sinPile: {
      position: "absolute",
      left: "22%",
      top: "56%",
      width: 86,
      height: 68,
      transform: "translate(-50%, -50%)",
    },

    /* Label BEBAN DOSA */
    sinLabel: {
      position: "absolute",
      left: "22%",
      bottom: 7,
      transform: "translateX(-50%)",
      padding: "5px 13px",
      borderRadius: 999,
    },
  },

  /* =======================================================
     NILAI ACTIVE SIN DEBT
     ======================================================= */
  sinDebtValue: {
    position: "absolute",
    left: 655,
    top: 304,
    transform: "translateX(-50%)",
    padding: "4px 10px",
    borderRadius: 999,
  },

  /* =======================================================
     INDIKATOR KIRI
     ======================================================= */
  leftIndicator: {
    position: "absolute",
    left: 195,
    top: 42,
    width: 16,
    height: 16,
  },

  /* =======================================================
     INDIKATOR KANAN
     ======================================================= */
  rightIndicator: {
    position: "absolute",
    left: 789,
    top: 42,
    width: 16,
    height: 16,
  },

  /* =======================================================
     PIVOT
     ======================================================= */
  pivot: {
    circle: {
      position: "absolute",
      left: 500,
      top: 0,
      width: 18,
      height: 18,
      transform: "translate(-50%, -50%)",
    },

    pointer: {
      position: "absolute",
      left: 500,
      top: 0,
      width: 4,
      height: 62,
      transform: "translateX(-50%)",
    },
  },
};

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

export default function HomeKarmaScale({
  tiltDeg,
  isSubmitting = false,
  activeSinDebt = 0,
}: HomeKarmaScaleProps) {
  const containerRef =
    useRef<HTMLDivElement | null>(null);

  const [scale, setScale] = useState(1);

  useEffect(() => {
    const element =
      containerRef.current;

    if (!element) {
      return;
    }

    const updateScale = () => {
      const availableWidth =
        element.clientWidth;

      if (!availableWidth) {
        return;
      }

      // Visual content inside 1000px canvas spans ~610px (x=195 to x=805).
      // Scaling with 640px visual width makes the scale taller and fills container.
      const nextScale = Math.min(
        1.15,
        Math.max(0.45, availableWidth / 640)
      );

      setScale(nextScale);
    };

    updateScale();

    const resizeObserver =
      new ResizeObserver(() => {
        updateScale();
      });

    resizeObserver.observe(element);

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  const displayTilt = useMemo(() => {
    return clamp(
      tiltDeg,
      -MAX_TILT,
      MAX_TILT
    );
  }, [tiltDeg]);

  const balanceRatio = useMemo(() => {
    return displayTilt / MAX_TILT;
  }, [displayTilt]);

  const leftPlateY = useMemo(() => {
    return (
      -balanceRatio *
      MAX_PLATE_MOVE
    );
  }, [balanceRatio]);

  const rightPlateY = useMemo(() => {
    return (
      balanceRatio *
      MAX_PLATE_MOVE
    );
  }, [balanceRatio]);

  const beamTransition = isSubmitting
    ? "transform 0.4s cubic-bezier(0.34,1.56,0.64,1)"
    : "transform 0.72s cubic-bezier(.16,1,.3,1)";

  const plateTransition = isSubmitting
    ? "transform 0.4s cubic-bezier(0.34,1.56,0.64,1)"
    : "transform 0.72s cubic-bezier(.16,1,.3,1)";

  const hasSinDebt =
    activeSinDebt > 0;

  return (
    <div
      ref={containerRef}
      aria-label="Visual Timbangan Karma"
      style={{
        position: "relative",
        width: "100%",
        height: `${Math.round(DESIGN_HEIGHT * scale)}px`,
        minHeight: `${Math.round(DESIGN_HEIGHT * scale)}px`,
        overflow: "visible",
        pointerEvents: "none",
        userSelect: "none",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: DESIGN_WIDTH,
          height: DESIGN_HEIGHT,
          left: "50%",
          top: 0,
          transform: `translateX(-50%) scale(${scale})`,
          transformOrigin: "top center",
          overflow: "visible",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            position: "relative",
            width: DESIGN_WIDTH,
            height: DESIGN_HEIGHT,
            overflow: "visible",
          }}
        >
          {/* =================================================
              TIANG
              ================================================= */}
          <img
            src={NERACA_ASSETS.tiangGabung}
            alt=""
            draggable={false}
            style={{
              ...SCALE_LAYOUT.stand.style,
              display: "block",
              objectFit: "fill",
              pointerEvents: "none",
              userSelect: "none",
            }}
          />

          {/* =================================================
              BEAM
              ================================================= */}
          <div
            style={{
              ...SCALE_LAYOUT.beam.container,
              transform: `rotate(${displayTilt}deg)`,
              transformOrigin: "500px 0px",
              transition: beamTransition,
              willChange: "transform",
              pointerEvents: "none",
              zIndex: 20,
            }}
          >
            <img
              src={NERACA_ASSETS.tiangAtas}
              alt=""
              draggable={false}
              style={{
                ...SCALE_LAYOUT.beam.image,
                display: "block",
                objectFit: "fill",
                pointerEvents: "none",
                userSelect: "none",
              }}
            />
          </div>

          {/* =================================================
              PIRING KIRI
              ================================================= */}
          <div
            style={{
              ...SCALE_LAYOUT.leftPlate.container,
              transform: `translateY(${leftPlateY}px)`,
              transition: plateTransition,
              willChange: "transform",
              pointerEvents: "none",
              zIndex: 30,
            }}
          >
            <img
              src={NERACA_ASSETS.plateKiri}
              alt=""
              draggable={false}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                display: "block",
                objectFit: "fill",
                pointerEvents: "none",
                userSelect: "none",
              }}
            />

            {/* Tanaman */}
            <div
              style={{
                ...SCALE_LAYOUT.leftPlate.plant,
                pointerEvents: "none",
              }}
            >
              <svg
                width="74"
                height="62"
                viewBox="0 0 74 62"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M37 53 Q33 37 37 20"
                  stroke="#1d3b20"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                />

                <path
                  d="M37 36 Q25 22 14 26 Q16 38 37 36Z"
                  fill="#2d6a31"
                />

                <path
                  d="M37 30 Q48 12 62 19 Q59 32 37 30Z"
                  fill="#449e49"
                />

                <path
                  d="M37 22 Q35 9 25 8 Q23 19 37 22Z"
                  fill="#68b95f"
                />

                <path
                  d="M37 20 Q45 5 54 7 Q55 18 37 20Z"
                  fill="#347d38"
                />
              </svg>
            </div>
          </div>

          {/* =================================================
              PIRING KANAN
              ================================================= */}
          <div
            style={{
              ...SCALE_LAYOUT.rightPlate.container,
              transform: `translateY(${rightPlateY}px)`,
              transition: plateTransition,
              willChange: "transform",
              pointerEvents: "none",
              zIndex: 30,
            }}
          >
            <img
              src={NERACA_ASSETS.plateKanan}
              alt=""
              draggable={false}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                display: "block",
                objectFit: "fill",
                pointerEvents: "none",
                userSelect: "none",
                filter: hasSinDebt
                  ? "drop-shadow(0 0 14px rgba(245,166,35,0.45))"
                  : "none",
                transition:
                  "filter 0.25s ease",
              }}
            />
          </div>

          {/* =================================================
              AREA BEBAN DOSA
              ================================================= */}
          <div
            style={{
              ...SCALE_LAYOUT.rightPlate.weightArea,
              transform: `translateY(${rightPlateY}px)`,
              transition: plateTransition,
              pointerEvents: "none",
              zIndex: 40,
            }}
          >
            {hasSinDebt && (
              <div
                style={{
                  ...SCALE_LAYOUT.rightPlate.sinPile,
                  pointerEvents: "none",
                }}
              >
                {/* Tumpukan bagian bawah */}
                <div
                  style={{
                    position: "absolute",
                    left: "50%",
                    bottom: 2,
                    width: 58,
                    height: 24,
                    transform:
                      "translateX(-50%) rotate(-2deg)",
                    borderRadius: "50%",
                    background:
                      "linear-gradient(145deg, #785036 0%, #543621 58%, #3b2518 100%)",
                    border:
                      "2px solid #2d1d12",
                    boxShadow:
                      "0 5px 10px rgba(30,16,5,0.25)",
                  }}
                />

                {/* Tumpukan kiri */}
                <div
                  style={{
                    position: "absolute",
                    left: 10,
                    top: 17,
                    width: 34,
                    height: 20,
                    transform:
                      "rotate(-11deg)",
                    borderRadius: "50%",
                    background:
                      "linear-gradient(145deg, #8a5b3a 0%, #684329 60%, #452a1b 100%)",
                    border:
                      "2px solid #2d1d12",
                    boxShadow:
                      "0 4px 8px rgba(30,16,5,0.22)",
                  }}
                />

                {/* Tumpukan kanan */}
                <div
                  style={{
                    position: "absolute",
                    right: 10,
                    top: 16,
                    width: 30,
                    height: 19,
                    transform:
                      "rotate(9deg)",
                    borderRadius: "50%",
                    background:
                      "linear-gradient(145deg, #795032 0%, #5f3d25 60%, #402718 100%)",
                    border:
                      "2px solid #2d1d12",
                    boxShadow:
                      "0 4px 8px rgba(30,16,5,0.22)",
                  }}
                />

                {/* Highlight kiri */}
                <div
                  style={{
                    position: "absolute",
                    left: 25,
                    top: 18,
                    width: 7,
                    height: 4,
                    borderRadius: "50%",
                    background:
                      "rgba(255,220,180,0.28)",
                    transform:
                      "rotate(-20deg)",
                  }}
                />

                {/* Highlight kanan */}
                <div
                  style={{
                    position: "absolute",
                    left: 45,
                    top: 13,
                    width: 5,
                    height: 3,
                    borderRadius: "50%",
                    background:
                      "rgba(255,220,180,0.2)",
                    transform:
                      "rotate(15deg)",
                  }}
                />
              </div>
            )}

            {/* Label BEBAN DOSA */}
            {hasSinDebt && (
              <div
                style={{
                  ...SCALE_LAYOUT.rightPlate.sinLabel,
                  background:
                    "rgba(95,35,12,0.86)",
                  border:
                    "1px solid rgba(251,146,60,0.28)",
                  color: "#fed7aa",
                  fontSize: 11,
                  lineHeight: 1,
                  fontWeight: 900,
                  letterSpacing: "1px",
                  whiteSpace: "nowrap",
                  textAlign: "center",
                  boxShadow:
                    "0 4px 12px rgba(0,0,0,0.18)",
                }}
              >
                BEBAN DOSA
              </div>
            )}
          </div>

          {/* =================================================
              NILAI DOSA
              ================================================= */}
          {hasSinDebt && (
            <div
              style={{
                ...SCALE_LAYOUT.sinDebtValue,
                background:
                  "rgba(95,35,12,0.88)",
                border:
                  "1px solid rgba(251,146,60,0.25)",
                color: "#fdba74",
                fontSize: 11,
                lineHeight: 1,
                fontWeight: 900,
                whiteSpace: "nowrap",
                textAlign: "center",
                boxShadow:
                  "0 3px 10px rgba(0,0,0,0.18)",
              }}
            >
              {activeSinDebt.toLocaleString()}
            </div>
          )}

          {/* =================================================
              INDIKATOR KIRI
              ================================================= */}
          <div
            style={{
              ...SCALE_LAYOUT.leftIndicator,
              borderRadius: "50%",
              background: "#8ae280",
              border:
                "2.5px solid #1d3b20",
              boxSizing: "border-box",
              zIndex: 45,
              pointerEvents: "none",
            }}
          />

          {/* =================================================
              INDIKATOR KANAN
              ================================================= */}
          <div
            style={{
              ...SCALE_LAYOUT.rightIndicator,
              borderRadius: "50%",
              background: hasSinDebt
                ? "#f5a623"
                : "#8ae280",
              border:
                "2.5px solid #1d3b20",
              boxSizing: "border-box",
              boxShadow: hasSinDebt
                ? "0 0 12px rgba(245,166,35,0.48)"
                : "none",
              transition:
                "background 0.25s ease, box-shadow 0.25s ease",
              zIndex: 45,
              pointerEvents: "none",
            }}
          />

          {/* =================================================
              PIVOT CIRCLE
              ================================================= */}
          <div
            style={{
              ...SCALE_LAYOUT.pivot.circle,
              borderRadius: "50%",
              background:
                "rgba(255,255,255,0.96)",
              boxShadow:
                "0 3px 10px rgba(0,0,0,0.28)",
              zIndex: 60,
              pointerEvents: "none",
            }}
          />

          {/* =================================================
              PIVOT POINTER
              ================================================= */}
          <div
            style={{
              ...SCALE_LAYOUT.pivot.pointer,
              background: "#f5c242",
              border:
                "1px solid #1d3b20",
              clipPath:
                "polygon(50% 0%, 100% 100%, 0% 100%)",
              zIndex: 55,
              pointerEvents: "none",
            }}
          />
        </div>
      </div>
    </div>
  );
}