import React, {
  useState,
  useEffect,
  useCallback,
} from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Step {
  id: number;
  tag: string;
  title: string;
  description: string;
  visual: React.ReactNode;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const STEP_DURATION = 4800;

// ─── Design tokens ────────────────────────────────────────────────────────────

const C = {
  green: "rgb(78, 155, 124)",
  greenDark: "rgb(52, 115, 90)",
  greenLight: "rgb(130, 195, 170)",
  greenPale: "rgb(220, 242, 235)",
  greenBg: "rgb(200, 232, 218)",
  cream: "rgb(248, 246, 234)",
  creamDark: "rgb(238, 234, 212)",
  ink: "rgb(32, 48, 40)",
  inkMid: "rgb(56, 82, 68)",
  inkLight: "rgb(68, 98, 83)",
  border: "rgb(78, 155, 124)",
  bg: "rgb(210, 235, 222)",
};

// ─── Card base style ──────────────────────────────────────────────────────────

const card = (
  rotate = "0deg",
  extraStyle: React.CSSProperties = {}
): React.CSSProperties => ({
  position: "relative",
  background: C.cream,
  borderRadius: 18,
  border: `2.5px solid ${C.border}`,
  boxShadow: `0 6px 0 ${C.greenDark}, 0 10px 24px rgba(32,48,40,0.14)`,
  overflow: "hidden",
  transform: `rotate(${rotate})`,
  ...extraStyle,
});

// ─── Label pill ───────────────────────────────────────────────────────────────

function Pill({
  children,
  color = C.greenDark,
}: {
  children: React.ReactNode;
  color?: string;
}) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "4px 10px",
        borderRadius: 999,
        background: C.greenPale,
        border: `1.5px solid ${color}55`,
        fontSize: 9,
        fontWeight: 900,
        letterSpacing: "1px",
        color,
        marginBottom: 6,
      }}
    >
      {children}
    </div>
  );
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

function useAnimatedNumber(
  target: number,
  duration = 1200,
  delay = 0
) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let frameId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout>;
    let startTime: number | null = null;

    timeoutId = setTimeout(() => {
      const animate = (time: number) => {
        if (!startTime) startTime = time;

        const progress = Math.min(
          (time - startTime) / duration,
          1
        );

        setValue(
          Math.round(target * easeOutCubic(progress))
        );

        if (progress < 1) {
          frameId = requestAnimationFrame(animate);
        }
      };

      frameId = requestAnimationFrame(animate);
    }, delay);

    return () => {
      clearTimeout(timeoutId);

      if (frameId !== undefined) {
        cancelAnimationFrame(frameId);
      }
    };
  }, [target, duration, delay]);

  return value;
}

// ─── VISUAL 1: CONFESS ────────────────────────────────────────────────────────

const SINS = [
  {
    icon: "🚿",
    label: "Mandi 40 Menit",
    karma: "+15",
    delay: 0,
  },
  {
    icon: "❄️",
    label: "AC 24 Jam",
    karma: "+30",
    delay: 120,
  },
  {
    icon: "🍔",
    label: "Buang Makanan",
    karma: "+20",
    delay: 240,
  },
  {
    icon: "🛍️",
    label: "Plastik Sekali Pakai",
    karma: "+10",
    delay: 360,
  },
];

function ConfessVisual() {
  const [visible, setVisible] = useState(false);
  const [typed, setTyped] = useState("");

  const fullText = "Aku menyalakan AC seharian...";

  useEffect(() => {
    const frame = requestAnimationFrame(() =>
      setVisible(true)
    );

    let i = 0;

    const interval = setInterval(() => {
      i++;

      setTyped(fullText.slice(0, i));

      if (i >= fullText.length) {
        clearInterval(interval);
      }
    }, 55);

    return () => {
      cancelAnimationFrame(frame);
      clearInterval(interval);
    };
  }, []);

  return (
    <div
      style={{
        width: "100%",
        maxWidth: 340,
        padding: "12px 10px",
      }}
    >
      {/* Input */}
      <div
        style={{
          ...card("-0.5deg"),
          padding: "13px 15px",
          marginBottom: 14,
          opacity: visible ? 1 : 0,
          transform: visible
            ? "translateY(0) rotate(-0.5deg)"
            : "translateY(-12px) scale(0.94)",
          transition:
            "all 0.55s cubic-bezier(.16,1,.3,1)",
        }}
      >
        <Pill>AKUI DOSAMU</Pill>

        <div
          style={{
            fontSize: 13,
            fontWeight: 700,
            color: C.ink,
            minHeight: 20,
          }}
        >
          {typed}

          <span
            style={{
              borderRight: `2px solid ${C.green}`,
              marginLeft: 2,
              animation:
                "cursorBlink 1s infinite",
            }}
          />
        </div>

        <div
          style={{
            position: "absolute",
            width: 28,
            height: 28,
            right: -8,
            top: -8,
            borderRadius: "50%",
            background: C.greenPale,
          }}
        />
      </div>

      {/* Sin cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 10,
        }}
      >
        {SINS.map((sin, i) => (
          <div
            key={sin.label}
            style={{
              ...card(
                i % 2 === 0 ? "-2deg" : "2deg",
                {
                  padding: "14px 12px 13px",
                  textAlign: "center",
                  opacity: visible ? 1 : 0,
                  transform: visible
                    ? `translateY(0) rotate(${
                        i % 2 === 0 ? "-2deg" : "2deg"
                      })`
                    : "translateY(20px) scale(0.82)",
                  transition: `all 0.6s cubic-bezier(.16,1,.3,1) ${
                    sin.delay + 200
                  }ms`,
                  cursor: "grab",
                }
              ),
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform =
                "translateY(-5px) rotate(0deg) scale(1.03)";

              e.currentTarget.style.boxShadow = `0 10px 0 ${C.greenDark}, 0 18px 28px rgba(32,48,40,0.20)`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = `translateY(0) rotate(${
                i % 2 === 0 ? "-2deg" : "2deg"
              })`;

              e.currentTarget.style.boxShadow = `0 6px 0 ${C.greenDark}, 0 10px 24px rgba(32,48,40,0.14)`;
            }}
          >
            {/* Top stripe */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: "15%",
                right: "15%",
                height: 4,
                borderRadius: "0 0 8px 8px",
                background: C.green,
              }}
            />

            {/* Drag dots */}
            <div
              style={{
                position: "absolute",
                top: 8,
                right: 9,
                fontSize: 10,
                color: C.inkLight,
                fontWeight: 900,
              }}
            >
              ⠿
            </div>

            <div style={{ marginBottom: 6 }}>
              <Pill>KEBIASAAN BURUK</Pill>
            </div>

            <div
              style={{
                fontSize: 16,
                fontWeight: 900,
                color: C.ink,
                letterSpacing: "-0.3px",
                lineHeight: 1.1,
                marginBottom: 6,
              }}
            >
              {sin.label.toUpperCase()}
            </div>

            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
                padding: "5px 11px",
                borderRadius: 999,
                background: C.greenPale,
                border: `1.5px solid ${C.green}55`,
                fontSize: 15,
                fontWeight: 900,
                color: C.green,
                marginBottom: 4,
              }}
            >
              {sin.karma}
            </div>

            <div
              style={{
                fontSize: 9,
                color: C.inkLight,
                fontWeight: 700,
                marginTop: 4,
              }}
            >
              tarik ke piring ↗
            </div>

            <div
              style={{
                position: "absolute",
                bottom: 10,
                right: 10,
                fontSize: 18,
                opacity: 0.35,
              }}
            >
              {sin.icon}
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: 12,
          textAlign: "center",
          fontSize: 9,
          color: C.inkLight,
          fontWeight: 700,
          letterSpacing: "0.4px",
          opacity: visible ? 1 : 0,
          transition: "opacity 0.6s ease 800ms",
        }}
      >
        akui satu per satu · poin dihitung otomatis
      </div>
    </div>
  );
}

// ─── VISUAL 2: AUTO WEIGH ─────────────────────────────────────────────────────

function WeighVisual() {
  const [targetScore, setTargetScore] = useState(20);
  const score = useAnimatedNumber(targetScore, 900, 150);

  const [tilt, setTilt] = useState(4);

  useEffect(() => {
    const sequence = [
      setTimeout(() => {
        setTargetScore(35);
        setTilt(9);
      }, 900),

      setTimeout(() => {
        setTargetScore(50);
        setTilt(14);
      }, 1800),

      setTimeout(() => {
        setTargetScore(68);
        setTilt(20);
      }, 2700),
    ];

    return () => {
      sequence.forEach(clearTimeout);
    };
  }, []);

  const scoreColor =
    score >= 60
      ? "#c0392b"
      : score >= 40
      ? "#d4881c"
      : C.green;

  return (
    <div
      style={{
        width: "100%",
        maxWidth: 340,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: 16,
      }}
    >
      <Pill>POIN BERTAMBAH OTOMATIS</Pill>

      {/* Score */}
      <div
        style={{
          fontSize: 56,
          fontWeight: 950,
          color: scoreColor,
          lineHeight: 1,
          marginBottom: 8,
          transition: "color 0.5s ease",
          letterSpacing: "-2px",
        }}
      >
        {score}
      </div>

      <div
        style={{
          fontSize: 10,
          color: C.inkMid,
          fontWeight: 800,
          marginBottom: 4,
        }}
      >
        POIN KARMA
      </div>

      {/* Scale */}
      <svg
        width="220"
        height="125"
        viewBox="0 0 220 125"
        style={{ overflow: "visible" }}
      >
        {/* Stand */}
        <rect
          x="108"
          y="20"
          width="4"
          height="75"
          rx="2"
          fill={C.green}
          opacity="0.6"
        />

        <rect
          x="75"
          y="92"
          width="70"
          height="8"
          rx="4"
          fill={C.green}
          opacity="0.5"
        />

        {/* Beam */}
        <g
          transform={`rotate(${tilt} 110 30)`}
          style={{
            transition:
              "transform 0.9s cubic-bezier(.34,1.2,.64,1)",
          }}
        >
          <rect
            x="35"
            y="27"
            width="150"
            height="6"
            rx="3"
            fill={C.greenLight}
          />

          {/* Left strings */}
          <line
            x1="48"
            y1="33"
            x2="48"
            y2="57"
            stroke={C.green}
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Left plate */}
          <ellipse
            cx="48"
            cy="61"
            rx="22"
            ry="7"
            fill={C.greenPale}
            stroke={C.green}
            strokeWidth="1.5"
          />

          {/* Right strings */}
          <line
            x1="172"
            y1="33"
            x2="172"
            y2="57"
            stroke="#c0392b"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Right plate */}
          <ellipse
            cx="172"
            cy="61"
            rx="22"
            ry="7"
            fill="#fde8e8"
            stroke="#c0392b"
            strokeWidth="1.5"
          />

          <text
            x="172"
            y="56"
            fontSize="12"
            textAnchor="middle"
          >
            🚿❄️🍔
          </text>
        </g>
      </svg>

      {/* Increment cards */}
      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 7,
          marginTop: 4,
        }}
      >
        {[
          {
            label: "Mandi 40 Menit",
            value: "+15",
            done: score >= 15,
          },
          {
            label: "AC 24 Jam",
            value: "+30",
            done: score >= 30,
          },
          {
            label: "Buang Makanan",
            value: "+20",
            done: score >= 50,
          },
        ].map((item, i) => (
          <div
            key={item.label}
            style={{
              ...card(i % 2 === 0 ? "-0.7deg" : "0.7deg", {
                padding: "8px 11px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                opacity: item.done ? 1 : 0.38,
                transform: item.done
                  ? `rotate(${
                      i % 2 === 0 ? "-0.7deg" : "0.7deg"
                    })`
                  : "scale(0.97)",
                transition: "all 0.4s ease",
                boxShadow: item.done
                  ? `0 4px 0 ${C.greenDark}, 0 7px 14px rgba(32,48,40,0.10)`
                  : `0 3px 0 ${C.creamDark}`,
              }),
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span style={{ fontSize: 12 }}>
                {item.done ? "✓" : "○"}
              </span>

              <span
                style={{
                  fontSize: 10,
                  fontWeight: 800,
                  color: C.inkMid,
                }}
              >
                {item.label}
              </span>
            </div>

            <span
              style={{
                fontSize: 12,
                fontWeight: 950,
                color: C.green,
              }}
            >
              {item.value}
            </span>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: 11,
          fontSize: 9,
          color: C.inkLight,
          fontWeight: 700,
          textAlign: "center",
        }}
      >
        setiap pengakuan langsung menambah beban timbangan
      </div>
    </div>
  );
}

// ─── VISUAL 3: REDEEM ─────────────────────────────────────────────────────────

const QUESTS = [
  {
    icon: "🚶",
    title: "Pejalan Bumi",
    desc: "Jalan kaki 30 menit tanpa kendaraan.",
    points: "-20 PTS",
  },
  {
    icon: "🥤",
    title: "Detoks Plastik",
    desc: "Hindari plastik sekali pakai selama 24 jam.",
    points: "-15 PTS",
  },
  {
    icon: "💡",
    title: "Puasa Listrik",
    desc: "Matikan perangkat listrik tak terpakai.",
    points: "-25 PTS",
  },
];

function RedeemVisual() {
  const [chosen, setChosen] = useState<number | null>(
    null
  );

  const [showQuest, setShowQuest] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowQuest(true);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      style={{
        width: "100%",
        maxWidth: 340,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "10px 6px",
      }}
    >
      <Pill>TEBUS DENGAN AKSI NYATA</Pill>

      {/* Top status */}
      <div
        style={{
          ...card("-1deg", {
            width: "100%",
            padding: "12px 15px",
            marginBottom: 12,
            textAlign: "center",
          }),
        }}
      >
        <div
          style={{
            fontSize: 10,
            fontWeight: 900,
            color: C.inkLight,
            letterSpacing: "1px",
          }}
        >
          KARMA BELUM LUNAS
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "baseline",
            gap: 5,
            marginTop: 3,
          }}
        >
          <span
            style={{
              fontSize: 34,
              fontWeight: 950,
              color: "#c0392b",
              lineHeight: 1,
            }}
          >
            68
          </span>

          <span
            style={{
              fontSize: 10,
              fontWeight: 800,
              color: C.inkLight,
            }}
          >
            PTS
          </span>
        </div>

        <div
          style={{
            marginTop: 5,
            fontSize: 9,
            color: C.inkMid,
            lineHeight: 1.4,
          }}
        >
          Pilih satu aksi untuk mulai menebus
          karmamu.
        </div>
      </div>

      {/* Quest list */}
      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        {QUESTS.map((q, i) => {
          const isChosen = chosen === i;
          const isOther =
            chosen !== null && chosen !== i;

          return (
            <div
              key={q.title}
              onClick={() => {
                if (showQuest && chosen === null) {
                  setChosen(i);
                }
              }}
              style={{
                ...card(
                  i === 0
                    ? "-1deg"
                    : i === 2
                    ? "1deg"
                    : "0deg",
                  {
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "10px 10px",
                    opacity: showQuest
                      ? isOther
                        ? 0.42
                        : 1
                      : 0,
                    transform: showQuest
                      ? isChosen
                        ? "translateY(-2px) scale(1.02) rotate(0deg)"
                        : `rotate(${
                            i === 0
                              ? "-1deg"
                              : i === 2
                              ? "1deg"
                              : "0deg"
                          })`
                      : "translateY(18px) scale(0.9)",
                    transition: `all 0.5s cubic-bezier(.16,1,.3,1) ${
                      i * 130
                    }ms`,
                    cursor:
                      showQuest && chosen === null
                        ? "pointer"
                        : "default",
                    background: isChosen
                      ? C.greenPale
                      : C.cream,
                    boxShadow: isChosen
                      ? `0 7px 0 ${C.greenDark}, 0 14px 24px rgba(32,48,40,0.18)`
                      : `0 4px 0 ${C.greenDark}, 0 8px 16px rgba(32,48,40,0.12)`,
                  }
                ),
              }}
              onMouseEnter={(e) => {
                if (
                  !showQuest ||
                  chosen !== null
                ) {
                  return;
                }

                e.currentTarget.style.transform =
                  "translateY(-4px) scale(1.015) rotate(0deg)";

                e.currentTarget.style.boxShadow = `0 8px 0 ${C.greenDark}, 0 14px 22px rgba(32,48,40,0.18)`;
              }}
              onMouseLeave={(e) => {
                if (
                  !showQuest ||
                  chosen !== null
                ) {
                  return;
                }

                e.currentTarget.style.transform = `rotate(${
                  i === 0
                    ? "-1deg"
                    : i === 2
                    ? "1deg"
                    : "0deg"
                })`;

                e.currentTarget.style.boxShadow = `0 4px 0 ${C.greenDark}, 0 8px 16px rgba(32,48,40,0.12)`;
              }}
            >
              {/* Left stripe */}
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: "18%",
                  bottom: "18%",
                  width: 4,
                  borderRadius: "0 5px 5px 0",
                  background: C.green,
                }}
              />

              {/* Icon */}
              <div
                style={{
                  width: 40,
                  height: 40,
                  flexShrink: 0,
                  borderRadius: 12,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: C.greenPale,
                  border: `1.5px solid ${C.border}55`,
                  boxShadow: `0 2px 0 ${C.greenDark}33`,
                }}
              >
                <div
                  style={{
                    fontSize: 21,
                  }}
                >
                  {q.icon}
                </div>
              </div>

              {/* Text */}
              <div
                style={{
                  flex: 1,
                  minWidth: 0,
                }}
              >
                <div
                  style={{
                    marginBottom: 2,
                  }}
                >
                  <Pill color={C.green}>
                    AKSI BAIK
                  </Pill>
                </div>

                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 900,
                    color: isChosen
                      ? C.green
                      : C.ink,
                    letterSpacing: "-0.2px",
                  }}
                >
                  {q.title.toUpperCase()}
                </div>

                <div
                  style={{
                    fontSize: 9,
                    color: C.inkMid,
                    marginTop: 2,
                    lineHeight: 1.35,
                  }}
                >
                  {q.desc}
                </div>
              </div>

              {/* Points */}
              <div
                style={{
                  flexShrink: 0,
                  fontSize: 9,
                  fontWeight: 950,
                  color: C.green,
                  padding: "5px 7px",
                  background: `${C.green}18`,
                  border: `1.5px solid ${C.green}44`,
                  borderRadius: 999,
                }}
              >
                {q.points}
              </div>
            </div>
          );
        })}
      </div>

      {/* Selection result */}
      {chosen !== null && (
        <div
          style={{
            ...card("-0.5deg", {
              marginTop: 11,
              padding: "10px 14px",
              textAlign: "center",
              animation:
                "visualEnter 0.4s cubic-bezier(.16,1,.3,1) both",
            }),
          }}
        >
          <Pill color={C.green}>MISI TERPILIH</Pill>

          <div
            style={{
              fontSize: 11,
              fontWeight: 900,
              color: C.green,
            }}
          >
            ✓ Saatnya buktikan aksimu.
          </div>
        </div>
      )}

      {chosen === null && (
        <div
          style={{
            marginTop: 11,
            fontSize: 9,
            color: C.inkLight,
            fontWeight: 700,
            textAlign: "center",
          }}
        >
          pilih satu misi untuk menebus karma
        </div>
      )}
    </div>
  );
}

// ─── VISUAL 4: SHARE ──────────────────────────────────────────────────────────

function ShareVisual() {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setRevealed(true);
    }, 400);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      style={{
        width: "100%",
        maxWidth: 340,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "10px 7px",
      }}
    >
      <Pill>AKSI BERHASIL DITEBUS</Pill>

      {/* Achievement card */}
      <div
        style={{
          ...card("-1.5deg", {
            width: "100%",
            padding: 0,
            opacity: revealed ? 1 : 0,
            transform: revealed
              ? "translateY(0) rotate(-1.5deg)"
              : "translateY(20px) scale(0.92)",
            transition:
              "all 0.65s cubic-bezier(.16,1,.3,1)",
          }),
        }}
      >
        {/* Decorative top */}
        <div
          style={{
            height: 78,
            background:
              "linear-gradient(135deg, rgb(78,155,124), rgb(130,195,170))",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              width: 100,
              height: 100,
              borderRadius: "50%",
              right: -24,
              top: -40,
              background: "rgba(255,255,255,0.16)",
            }}
          />

          <div
            style={{
              position: "absolute",
              width: 65,
              height: 65,
              borderRadius: "50%",
              left: -20,
              bottom: -32,
              background: "rgba(255,255,255,0.12)",
            }}
          />

          <div
            style={{
              position: "relative",
              zIndex: 2,
              padding: "14px 16px",
            }}
          >
            <div
              style={{
                fontSize: 9,
                fontWeight: 900,
                letterSpacing: "1.4px",
                color: "rgba(255,255,255,0.9)",
              }}
            >
              KARMA BUMI
            </div>

            <div
              style={{
                marginTop: 4,
                fontSize: 21,
                fontWeight: 950,
                color: "#fff",
                lineHeight: 1.1,
              }}
            >
              KARMA BERHASIL DITEBUS
            </div>
          </div>
        </div>

        {/* Achievement body */}
        <div
          style={{
            padding: "15px 16px 16px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            {/* Tree */}
            <div
              style={{
                width: 68,
                height: 68,
                flexShrink: 0,
                borderRadius: 18,
                background: C.greenPale,
                border: `2px solid ${C.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 39,
                boxShadow: `0 4px 0 ${C.greenDark}`,
              }}
            >
              🌳
            </div>

            <div
              style={{
                flex: 1,
              }}
            >
              <div
                style={{
                  fontSize: 9,
                  color: C.inkLight,
                  fontWeight: 900,
                  letterSpacing: "0.7px",
                }}
              >
                AKSI PEMULIHAN
              </div>

              <div
                style={{
                  fontSize: 15,
                  fontWeight: 950,
                  color: C.ink,
                  marginTop: 3,
                }}
              >
                PEJALAN BUMI
              </div>

              <div
                style={{
                  fontSize: 10,
                  color: C.green,
                  fontWeight: 900,
                  marginTop: 5,
                }}
              >
                -20 PTS KARMA
              </div>
            </div>
          </div>

          {/* Stats */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 7,
              marginTop: 13,
            }}
          >
            <div
              style={{
                padding: "8px 10px",
                borderRadius: 12,
                background: C.greenPale,
                border: `1.5px solid ${C.border}55`,
              }}
            >
              <div
                style={{
                  fontSize: 8,
                  fontWeight: 800,
                  color: C.inkLight,
                }}
              >
                KARMA AWAL
              </div>

              <div
                style={{
                  fontSize: 14,
                  fontWeight: 950,
                  color: "#c0392b",
                  marginTop: 2,
                }}
              >
                68 PTS
              </div>
            </div>

            <div
              style={{
                padding: "8px 10px",
                borderRadius: 12,
                background: C.greenPale,
                border: `1.5px solid ${C.border}55`,
              }}
            >
              <div
                style={{
                  fontSize: 8,
                  fontWeight: 800,
                  color: C.inkLight,
                }}
              >
                KARMA SEKARANG
              </div>

              <div
                style={{
                  fontSize: 14,
                  fontWeight: 950,
                  color: C.green,
                  marginTop: 2,
                }}
              >
                48 PTS
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: 12,
              textAlign: "center",
              fontSize: 9,
              color: C.inkMid,
              lineHeight: 1.45,
            }}
          >
            Satu aksi kecil. Satu langkah untuk bumi.
          </div>
        </div>
      </div>

      {/* Share actions */}
      <div
        style={{
          width: "100%",
          marginTop: 15,
          display: "flex",
          gap: 8,
          opacity: revealed ? 1 : 0,
          transform: revealed
            ? "translateY(0)"
            : "translateY(12px)",
          transition:
            "all 0.55s cubic-bezier(.16,1,.3,1) 350ms",
        }}
      >
        {[
          {
            icon: "📸",
            label: "Instagram",
          },
          {
            icon: "🟢",
            label: "WhatsApp",
          },
          {
            icon: "↗",
            label: "Bagikan",
          },
        ].map((item) => (
          <button
            key={item.label}
            type="button"
            style={{
              flex: 1,
              border: `2px solid ${C.border}`,
              background: C.cream,
              borderRadius: 12,
              padding: "9px 6px",
              color: C.ink,
              fontWeight: 900,
              fontSize: 9,
              cursor: "pointer",
              boxShadow: `0 3px 0 ${C.greenDark}`,
              transition:
                "transform .2s ease, box-shadow .2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform =
                "translateY(-2px)";

              e.currentTarget.style.boxShadow = `0 5px 0 ${C.greenDark}`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform =
                "translateY(0)";

              e.currentTarget.style.boxShadow = `0 3px 0 ${C.greenDark}`;
            }}
          >
            <div style={{ fontSize: 16 }}>
              {item.icon}
            </div>

            <div
              style={{
                marginTop: 3,
                letterSpacing: "0.2px",
              }}
            >
              {item.label}
            </div>
          </button>
        ))}
      </div>

      <div
        style={{
          marginTop: 11,
          fontSize: 9,
          color: C.inkLight,
          fontWeight: 700,
          textAlign: "center",
        }}
      >
        bagikan pencapaianmu dan ajak orang lain
        beraksi
      </div>
    </div>
  );
}

// ─── Steps data ───────────────────────────────────────────────────────────────

const STEPS: Step[] = [
  {
    id: 1,
    tag: "01 — PENGAKUAN",
    title: "Akui dosa lingkunganmu",
    description:
      "Kenali kebiasaan sehari-harimu dan akui tindakan yang meninggalkan jejak bagi bumi. Pilih kebiasaan yang sesuai atau tuliskan pengakuanmu sendiri.",
    visual: <ConfessVisual />,
  },

  {
    id: 2,
    tag: "02 — PENIMBANGAN",
    title: "Poin timbangan bertambah otomatis",
    description:
      "Setiap pengakuan memiliki dampaknya sendiri. Poin karma langsung bertambah otomatis sehingga kamu dapat melihat seberapa berat beban ekologismu secara nyata.",
    visual: <WeighVisual />,
  },

  {
    id: 3,
    tag: "03 — PENEBUSAN",
    title: "Tebus dosamu dengan aksi nyata",
    description:
      "Saat karmamu perlu ditebus, pilih misi ramah lingkungan yang tersedia. Selesaikan aksinya, unggah bukti, lalu lakukan verifikasi untuk mengurangi beban karma.",
    visual: <RedeemVisual />,
  },

  {
    id: 4,
    tag: "04 — BAGIKAN",
    title: "Bagikan kebaikanmu",
    description:
      "Setelah penebusan berhasil, pencapaianmu divisualisasikan melalui kartu penghargaan. Bagikan ke media sosial dan ajak lebih banyak orang ikut bergerak untuk bumi.",
    visual: <ShareVisual />,
  },
];

// ─── ProgressBar ──────────────────────────────────────────────────────────────

function ProgressBar({
  stepKey,
}: {
  stepKey: number;
}) {
  return (
    <div
      style={{
        marginTop: 14,
        height: 5,
        overflow: "hidden",
        borderRadius: 999,
        background: C.greenPale,
        border: `1.5px solid ${C.border}44`,
      }}
    >
      <div
        key={stepKey}
        style={{
          height: "100%",
          width: "0%",
          background: `linear-gradient(90deg, ${C.green}, ${C.greenLight})`,
          borderRadius: 99,
          animation: `fillStepLinear ${STEP_DURATION}ms linear forwards`,
          boxShadow: `0 2px 8px ${C.green}55`,
          willChange: "width",
        }}
      />
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function KarmaBumiSteps() {
  const [active, setActive] = useState(1);
  const [visualKey, setVisualKey] = useState(0);

  const advanceStep = useCallback(() => {
    setActive((cur) =>
      cur >= STEPS.length ? 1 : cur + 1
    );

    setVisualKey((k) => k + 1);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      advanceStep();
    }, STEP_DURATION);

    return () => clearTimeout(timer);
  }, [active, advanceStep]);

  const handleClick = (id: number) => {
    if (id === active) return;

    setActive(id);
    setVisualKey((k) => k + 1);
  };

  const activeStep = STEPS.find(
    (s) => s.id === active
  )!;

  return (
    <div
      className="w-full font-sans py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-[10%]"
      style={{
        background: C.bg,
      }}
    >
      <style>{`
        @keyframes fillStepLinear {
          from {
            width: 0%;
          }

          to {
            width: 100%;
          }
        }

        @keyframes fillTimelineHeight {
          from {
            height: 0%;
          }

          to {
            height: 100%;
          }
        }

        @keyframes fillTimelineDot {
          from {
            top: -3px;
          }

          to {
            top: calc(100% - 3px);
          }
        }

        @keyframes visualEnter {
          from {
            opacity: 0;
            transform: translateY(16px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes activeGlow {
          0%,
          100% {
            box-shadow:
              0 6px 0 ${C.greenDark},
              0 10px 22px ${C.green}30;
          }

          50% {
            box-shadow:
              0 8px 0 ${C.greenDark},
              0 14px 30px ${C.green}55;
          }
        }

        @keyframes cursorBlink {
          0%,
          100% {
            opacity: 1;
          }

          50% {
            opacity: 0;
          }
        }
      `}</style>

      {/* ─────────────────────────────────────────────────────────────
          HEADER
         ───────────────────────────────────────────────────────────── */}

      <div
        style={{
          textAlign: "center",
          marginBottom: 48,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            background: C.cream,
            border: `2px solid ${C.border}`,
            borderRadius: 999,
            padding: "6px 18px",
            marginBottom: 16,
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "1.5px",
            color: C.green,
            boxShadow: `0 3px 0 ${C.greenDark}`,
            textTransform: "uppercase",
          }}
        >
          CARA KERJA SISTEM
        </div>

        <h2
          className="font-display"
          style={{
            fontSize:
              "clamp(28px, 4.5vw, 48px)",
            color: C.ink,
            margin: 0,
            lineHeight: 1.15,
            textTransform: "uppercase",
          }}
        >
          DARI{" "}
          <span style={{ color: C.green }}>
            DOSA
          </span>{" "}
          MENJADI AKSI NYATA.
        </h2>

        <p
          style={{
            marginTop: 14,
            fontSize: 16,
            color: C.inkMid,
            maxWidth: 560,
            marginInline: "auto",
            lineHeight: 1.65,
            fontWeight: 500,
          }}
        >
          Akui kebiasaanmu. Biarkan timbangan
          menghitungnya, tebus dengan aksi nyata,
          lalu bagikan perubahanmu kepada dunia.
        </p>
      </div>

      <div className="w-full grid grid-cols-1 md:grid-cols-[55fr_45fr] items-center gap-8 md:gap-12">

        {/* ─────────────────────────────────────────────────────────
            LEFT: STEP LIST
           ───────────────────────────────────────────────────────── */}

        <div className="w-full flex flex-col">
          {STEPS.map((step, index) => {
            const isActive = step.id === active;
            const isDone = step.id < active;

            return (
              <div
                key={step.id}
                style={{
                  display: "flex",
                }}
              >
                {/* Timeline */}
                <div
                  style={{
                    marginRight: 16,
                    display: "flex",
                    width: 38,
                    flexShrink: 0,
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  <button
                    type="button"
                    onClick={() =>
                      handleClick(step.id)
                    }
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      border: `2.5px solid ${
                        isActive
                          ? C.green
                          : isDone
                          ? C.border
                          : C.creamDark
                      }`,
                      cursor: "pointer",
                      background: isActive
                        ? C.green
                        : isDone
                        ? C.greenPale
                        : C.cream,
                      color: isActive
                        ? "#fff"
                        : isDone
                        ? C.green
                        : C.inkLight,
                      fontWeight: 900,
                      fontSize: 11,
                      fontFamily:
                        "var(--font-mono, 'Space Mono', monospace)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transform: isActive
                        ? "scale(1.1)"
                        : "scale(1)",
                      transition:
                        "all .45s cubic-bezier(.34,1.56,.64,1)",
                      animation: isActive
                        ? "activeGlow 2s ease-in-out infinite"
                        : "none",
                      position: "relative",
                      zIndex: 2,
                      boxShadow: isActive
                        ? `0 5px 0 ${C.greenDark}`
                        : `0 3px 0 ${C.creamDark}`,
                    }}
                  >
                    {isDone ? "✓" : `0${step.id}`}
                  </button>

                  {index <
                    STEPS.length - 1 && (
                    <div
                      style={{
                        width: 3,
                        flex: 1,
                        minHeight: 38,
                        margin: "5px 0",
                        background: C.creamDark,
                        position: "relative",
                        overflow: "hidden",
                        borderRadius: 999,
                      }}
                    >
                      <div
                        key={`tl-fill-${step.id}-${active}`}
                        style={{
                          position: "absolute",
                          top: 0,
                          left: 0,
                          width: "100%",
                          height:
                            step.id < active
                              ? "100%"
                              : "0%",
                          background: `linear-gradient(to bottom,${C.green},${C.greenLight})`,
                          animation:
                            step.id === active
                              ? `fillTimelineHeight ${STEP_DURATION}ms linear forwards`
                              : "none",
                          transition:
                            step.id < active
                              ? "height .35s ease"
                              : "none",
                          boxShadow:
                            step.id <= active
                              ? `0 0 8px ${C.green}55`
                              : "none",
                          willChange: "height",
                        }}
                      />

                      {step.id === active && (
                        <div
                          key={`tl-dot-${step.id}-${active}`}
                          style={{
                            position: "absolute",
                            width: 7,
                            height: 7,
                            borderRadius: "50%",
                            background: C.cream,
                            border: `2px solid ${C.green}`,
                            left: -2,
                            top: -3,
                            animation: `fillTimelineDot ${STEP_DURATION}ms linear forwards`,
                            zIndex: 2,
                            willChange: "top",
                          }}
                        />
                      )}
                    </div>
                  )}
                </div>

                {/* Content */}
                <div
                  style={{
                    flex: 1,
                    paddingBottom:
                      index < STEPS.length - 1
                        ? 28
                        : 0,
                  }}
                >
                  {isActive ? (
                    <div
                      style={{
                        ...card("-0.5deg", {
                          padding: "18px 20px",
                          animation:
                            "visualEnter .45s cubic-bezier(.16,1,.3,1) both",
                          willChange:
                            "transform, opacity",
                        }),
                      }}
                    >
                      <Pill>{step.tag}</Pill>

                      <div
                        style={{
                          fontSize: 18,
                          fontWeight: 900,
                          lineHeight: 1.25,
                          color: C.ink,
                          marginBottom: 8,
                          letterSpacing: "-0.2px",
                          fontFamily:
                            "var(--font-display, 'Stojam', sans-serif)",
                          textTransform: "uppercase",
                        }}
                      >
                        {step.title}
                      </div>

                      <div
                        style={{
                          fontSize: 13.5,
                          lineHeight: 1.6,
                          color: C.inkMid,
                          fontFamily:
                            "var(--font-body, 'Manrope', sans-serif)",
                        }}
                      >
                        {step.description}
                      </div>

                      <ProgressBar
                        stepKey={active}
                      />
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        handleClick(step.id)
                      }
                      style={{
                        width: "100%",
                        border: "none",
                        background: "transparent",
                        padding: "10px 0",
                        textAlign: "left",
                        fontFamily: "inherit",
                        cursor: "pointer",
                        transition:
                          "all .3s ease",
                      }}
                      onMouseEnter={(e) => {
                        const title =
                          e.currentTarget.querySelector(
                            ".step-title"
                          ) as HTMLElement;

                        if (title) {
                          title.style.color =
                            C.green;
                        }
                      }}
                      onMouseLeave={(e) => {
                        const title =
                          e.currentTarget.querySelector(
                            ".step-title"
                          ) as HTMLElement;

                        if (title) {
                          title.style.color =
                            isDone
                              ? C.inkMid
                              : C.inkLight;
                        }
                      }}
                    >
                      <div
                        style={{
                          fontSize: 9,
                          fontWeight: 800,
                          letterSpacing: "1px",
                          color: C.inkLight,
                          marginBottom: 2,
                          fontFamily:
                            "var(--font-mono, 'Space Mono', monospace)",
                          textTransform:
                            "uppercase",
                        }}
                      >
                        {step.tag}
                      </div>

                      <div
                        className="step-title"
                        style={{
                          fontSize: 15,
                          fontWeight: isDone
                            ? 800
                            : 600,
                          color: isDone
                            ? C.inkMid
                            : C.inkLight,
                          transition:
                            "color .25s ease",
                          fontFamily:
                            "var(--font-display, 'Stojam', sans-serif)",
                          textTransform:
                            "uppercase",
                        }}
                      >
                        {step.title}
                      </div>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* ─────────────────────────────────────────────────────────
            RIGHT: VISUAL
           ───────────────────────────────────────────────────────── */}

        <div className="w-full flex justify-center md:justify-end">
          <div
            className="w-full min-h-[400px] sm:min-h-[460px] md:min-h-[500px]"
            style={{
              position: "relative",
              overflow: "hidden",
              borderRadius: 28,
              border: `3px solid ${C.border}`,
              background: C.greenPale,
              boxShadow: `0 12px 0 ${C.greenDark}, 0 20px 40px rgba(32,48,40,0.18)`,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              transform: "translateZ(0)",
            }}
          >
            {/* Top accent */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: "10%",
                right: "10%",
                height: 5,
                borderRadius: "0 0 10px 10px",
                background: `linear-gradient(90deg, ${C.green}, ${C.greenLight}, ${C.green})`,
                zIndex: 5,
              }}
            />

            {/* Background glow */}
            <div
              style={{
                position: "absolute",
                width: 220,
                height: 220,
                borderRadius: "50%",
                top: -80,
                right: -80,
                background: `radial-gradient(circle, ${C.green}35 0%, transparent 70%)`,
                pointerEvents: "none",
              }}
            />

            {/* Visual */}
            <div
              key={visualKey}
              style={{
                position: "relative",
                flex: 1,
                minHeight: 0,
                zIndex: 2,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "16px 8px",
                animation:
                  "visualEnter .45s cubic-bezier(.16,1,.3,1) both",
                willChange:
                  "transform, opacity",
              }}
            >
              {activeStep.visual}
            </div>

            {/* Footer */}
            <div
              style={{
                position: "relative",
                zIndex: 2,
                background: C.cream,
                borderTop: `2px solid ${C.border}55`,
                padding: "14px 20px",
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12,
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 800,
                      color: C.ink,
                      letterSpacing: "-0.2px",
                    }}
                  >
                    {activeStep.title}
                  </div>

                  <div
                    style={{
                      marginTop: 3,
                      fontSize: 8,
                      fontWeight: 900,
                      letterSpacing: "1.2px",
                      color: C.green,
                    }}
                  >
                    {activeStep.tag} —
                    KARMA BUMI
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    gap: 5,
                  }}
                >
                  {STEPS.map((step) => (
                    <button
                      type="button"
                      key={step.id}
                      onClick={() =>
                        handleClick(step.id)
                      }
                      aria-label={`Buka langkah ${step.id}: ${step.title}`}
                      style={
                        {
                          width:
                            step.id === active
                              ? 18
                              : 6,
                          height: 6,
                          borderRadius: 99,
                          border: `1.5px solid ${C.border}`,
                          padding: 0,
                          cursor: "pointer",
                          background:
                            step.id === active
                              ? C.green
                              : C.greenPale,
                          boxShadow:
                            step.id === active
                              ? `0 2px 0 ${C.greenDark}`
                              : "none",
                          transition:
                            "all .35s cubic-bezier(.34,1.56,.64,1)",
                        } as React.CSSProperties
                      }
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}