import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

interface HomeKarmaScaleProps {
  tiltDeg: number;
  isSubmitting?: boolean;
  activeSinDebt?: number;
}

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

const SCALE_LAYOUT = {
  stand: {
    left: 410,
    bottom: 0,
    width: 180,
    height: 390,
  },

  beam: {
    left: 350,
    top: 0,
    width: 300,
    height: 82,
  },

  leftPlate: {
    left: 120,
    top: 58,
    width: 280,
    height: 225,
  },

  rightPlate: {
    left: 600,
    top: 58,
    width: 280,
    height: 225,
  },

  leftWeightArea: {
    left: 120,
    top: 58,
    width: 280,
    height: 225,
  },

  rightWeightArea: {
    left: 600,
    top: 58,
    width: 280,
    height: 225,
  },

  pivot: {
    left: 500,
    top: 0,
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

      const nextScale = Math.min(
        1,
        availableWidth / DESIGN_WIDTH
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
        height: `${DESIGN_HEIGHT * scale}px`,
        minHeight: `${DESIGN_HEIGHT * scale}px`,
        overflow: "visible",
        pointerEvents: "none",
        userSelect: "none",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: `${DESIGN_WIDTH}px`,
          height: `${DESIGN_HEIGHT}px`,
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
            width: `${DESIGN_WIDTH}px`,
            height: `${DESIGN_HEIGHT}px`,
            overflow: "visible",
          }}
        >
          <img
            src={NERACA_ASSETS.tiangGabung}
            alt=""
            draggable={false}
            style={{
              position: "absolute",
              left: `${SCALE_LAYOUT.stand.left}px`,
              bottom: `${SCALE_LAYOUT.stand.bottom}px`,
              width: `${SCALE_LAYOUT.stand.width}px`,
              height: `${SCALE_LAYOUT.stand.height}px`,
              display: "block",
              objectFit: "fill",
              pointerEvents: "none",
              userSelect: "none",
            }}
          />

          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: `${DESIGN_WIDTH}px`,
              height: `${SCALE_LAYOUT.beam.height}px`,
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
                position: "absolute",
                left: `${SCALE_LAYOUT.beam.left}px`,
                top: `${SCALE_LAYOUT.beam.top}px`,
                width: `${SCALE_LAYOUT.beam.width}px`,
                height: `${SCALE_LAYOUT.beam.height}px`,
                display: "block",
                objectFit: "fill",
                pointerEvents: "none",
                userSelect: "none",
              }}
            />
          </div>

          <div
            style={{
              position: "absolute",
              left: `${SCALE_LAYOUT.leftPlate.left}px`,
              top: `${SCALE_LAYOUT.leftPlate.top}px`,
              width: `${SCALE_LAYOUT.leftPlate.width}px`,
              height: `${SCALE_LAYOUT.leftPlate.height}px`,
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

            <div
              style={{
                position: "absolute",
                left: "50%",
                top: "76%",
                transform: "translate(-50%, -50%)",
                width: "74px",
                height: "62px",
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

          <div
            style={{
              position: "absolute",
              left: `${SCALE_LAYOUT.rightPlate.left}px`,
              top: `${SCALE_LAYOUT.rightPlate.top}px`,
              width: `${SCALE_LAYOUT.rightPlate.width}px`,
              height: `${SCALE_LAYOUT.rightPlate.height}px`,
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

          <div
            style={{
              position: "absolute",
              left: `${SCALE_LAYOUT.rightWeightArea.left}px`,
              top: `${SCALE_LAYOUT.rightWeightArea.top}px`,
              width: `${SCALE_LAYOUT.rightWeightArea.width}px`,
              height: `${SCALE_LAYOUT.rightWeightArea.height}px`,
              transform: `translateY(${rightPlateY}px)`,
              transition: plateTransition,
              pointerEvents: "none",
              zIndex: 40,
            }}
          >
            {hasSinDebt && (
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "56%",
                  transform:
                    "translate(-50%, -50%)",
                  width: "86px",
                  height: "68px",
                  pointerEvents: "none",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: "50%",
                    bottom: "2px",
                    width: "58px",
                    height: "24px",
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

                <div
                  style={{
                    position: "absolute",
                    left: "10px",
                    top: "17px",
                    width: "34px",
                    height: "20px",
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

                <div
                  style={{
                    position: "absolute",
                    right: "10px",
                    top: "16px",
                    width: "30px",
                    height: "19px",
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

                <div
                  style={{
                    position: "absolute",
                    left: "25px",
                    top: "18px",
                    width: "7px",
                    height: "4px",
                    borderRadius: "50%",
                    background:
                      "rgba(255,220,180,0.28)",
                    transform:
                      "rotate(-20deg)",
                  }}
                />

                <div
                  style={{
                    position: "absolute",
                    left: "45px",
                    top: "13px",
                    width: "5px",
                    height: "3px",
                    borderRadius: "50%",
                    background:
                      "rgba(255,220,180,0.2)",
                    transform:
                      "rotate(15deg)",
                  }}
                />
              </div>
            )}

            {hasSinDebt && (
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  bottom: "7px",
                  transform:
                    "translateX(-50%)",
                  padding: "5px 13px",
                  borderRadius: 999,
                  background:
                    "rgba(95,35,12,0.86)",
                  border:
                    "1px solid rgba(251,146,60,0.28)",
                  color: "#fed7aa",
                  fontSize: "11px",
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

          {hasSinDebt && (
            <div
              style={{
                position: "absolute",
                left: "740px",
                top: "304px",
                transform:
                  "translateX(-50%)",
                padding: "4px 10px",
                borderRadius: 999,
                background:
                  "rgba(95,35,12,0.88)",
                border:
                  "1px solid rgba(251,146,60,0.25)",
                color: "#fdba74",
                fontSize: "11px",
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

          <div
            style={{
              position: "absolute",
              left: "195px",
              top: "42px",
              width: "16px",
              height: "16px",
              borderRadius: "50%",
              background: "#8ae280",
              border:
                "2.5px solid #1d3b20",
              boxSizing: "border-box",
              zIndex: 45,
              pointerEvents: "none",
            }}
          />

          <div
            style={{
              position: "absolute",
              left: "789px",
              top: "42px",
              width: "16px",
              height: "16px",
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

          <div
            style={{
              position: "absolute",
              left: `${SCALE_LAYOUT.pivot.left}px`,
              top: `${SCALE_LAYOUT.pivot.top}px`,
              transform:
                "translate(-50%, -50%)",
              width: "18px",
              height: "18px",
              borderRadius: "50%",
              background:
                "rgba(255,255,255,0.96)",
              boxShadow:
                "0 3px 10px rgba(0,0,0,0.28)",
              zIndex: 60,
              pointerEvents: "none",
            }}
          />

          <div
            style={{
              position: "absolute",
              left: `${SCALE_LAYOUT.pivot.left}px`,
              top: "0px",
              width: "4px",
              height: "62px",
              transform:
                "translateX(-50%)",
              background:
                "#f5c242",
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