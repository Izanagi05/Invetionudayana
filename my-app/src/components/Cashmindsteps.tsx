import React, {
  useState,
  useEffect,
  useRef,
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

// ─── Helpers ──────────────────────────────────────────────────────────────────

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

function useAnimatedNumber(target: number, duration = 1200, delay = 0) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let frameId: number;
    let timeoutId: ReturnType<typeof setTimeout>;
    let startTime: number | null = null;
    timeoutId = setTimeout(() => {
      const animate = (time: number) => {
        if (!startTime) startTime = time;
        const progress = Math.min((time - startTime) / duration, 1);
        setValue(Math.round(target * easeOutCubic(progress)));
        if (progress < 1) frameId = requestAnimationFrame(animate);
      };
      frameId = requestAnimationFrame(animate);
    }, delay);
    return () => {
      clearTimeout(timeoutId);
      cancelAnimationFrame(frameId);
    };
  }, [target, duration, delay]);
  return value;
}

// ─── VISUAL 1: CONFESS ────────────────────────────────────────────────────────

const SINS = [
  { icon: "🚿", label: "Mandi 40 Menit", karma: "+15", delay: 0 },
  { icon: "❄️", label: "AC 24 Jam", karma: "+30", delay: 120 },
  { icon: "🍔", label: "Buang Makanan", karma: "+20", delay: 240 },
  { icon: "🛍️", label: "Plastik Sekali Pakai", karma: "+10", delay: 360 },
];

function ConfessVisual() {
  const [visible, setVisible] = useState(false);
  const [typed, setTyped] = useState("");
  const fullText = "Aku menyalakan AC seharian...";

  useEffect(() => {
    const frame = requestAnimationFrame(() => setVisible(true));
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setTyped(fullText.slice(0, i));
      if (i >= fullText.length) clearInterval(interval);
    }, 55);
    return () => {
      cancelAnimationFrame(frame);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="relative w-full max-w-[340px] px-3 pt-4 pb-4">
      {/* Manual input box */}
      <div
        style={{
          background: "rgba(255,255,255,0.06)",
          border: "1px solid rgba(134,239,172,0.25)",
          borderRadius: 14,
          padding: "12px 14px",
          marginBottom: 14,
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(-12px)",
          transition: "all 0.55s cubic-bezier(.16,1,.3,1)",
        }}
      >
        <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.8px", color: "#6ee7b7", marginBottom: 6 }}>
          AKUI DOSAMU
        </div>
        <div style={{ fontSize: 13, color: "#e2e8f0", minHeight: 20 }}>
          {typed}
          <span style={{ borderRight: "2px solid #6ee7b7", marginLeft: 2, animation: "cursorBlink 1s infinite" }} />
        </div>
      </div>

      {/* Sin cards grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        {SINS.map((sin) => (
          <div
            key={sin.label}
            style={{
              position: "relative",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(134,239,172,0.15)",
              borderRadius: 13,
              padding: "12px 10px",
              textAlign: "center",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0) scale(1)" : "translateY(20px) scale(0.85)",
              transition: `all 0.6s cubic-bezier(.16,1,.3,1) ${sin.delay + 200}ms`,
              cursor: "grab",
            }}
          >
            <div style={{ fontSize: 22, marginBottom: 5 }}>{sin.icon}</div>
            <div style={{ fontSize: 9, fontWeight: 700, color: "#94a3b8", marginBottom: 3 }}>{sin.label}</div>
            <div style={{ fontSize: 10, fontWeight: 800, color: "#f87171" }}>{sin.karma} Karma</div>
            {/* Drag indicator */}
            <div style={{
              position: "absolute", top: 6, right: 6,
              fontSize: 7, color: "rgba(134,239,172,0.4)", fontWeight: 700
            }}>⠿</div>
          </div>
        ))}
      </div>

      {/* Instruction */}
      <div
        style={{
          marginTop: 12,
          textAlign: "center",
          fontSize: 9,
          color: "rgba(148,163,184,0.6)",
          fontWeight: 600,
          letterSpacing: "0.5px",
          opacity: visible ? 1 : 0,
          transition: "opacity 0.6s ease 800ms",
        }}
      >
        drag ke timbangan ↓ atau ketik manual
      </div>
    </div>
  );
}

// ─── VISUAL 2: WEIGH ─────────────────────────────────────────────────────────

function WeighVisual() {
  const karma = useAnimatedNumber(68, 1800, 300);
  const [tilt, setTilt] = useState(0);
  const [smoke, setSmoke] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setTilt(18), 600);
    const t2 = setTimeout(() => setSmoke(true), 1000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  // Thermometer fill based on karma
  const thermoPct = Math.min((karma / 100) * 100, 100);

  return (
    <div className="flex w-full max-w-[340px] flex-col items-center p-4">
      {/* Karma counter */}
      <div style={{
        fontSize: 11, fontWeight: 800, letterSpacing: "1.2px",
        color: "#6ee7b7", marginBottom: 10, opacity: karma > 0 ? 1 : 0,
        transition: "opacity 0.3s ease",
      }}>
        ENVIRONMENTAL KARMA
      </div>
      <div style={{
        fontSize: 48, fontWeight: 900, color: karma > 60 ? "#f87171" : karma > 30 ? "#fbbf24" : "#6ee7b7",
        lineHeight: 1, marginBottom: 4,
        transition: "color 0.6s ease",
        textShadow: `0 0 30px ${karma > 60 ? "rgba(248,113,113,0.4)" : "rgba(110,231,183,0.3)"}`,
      }}>
        {karma}
      </div>

      {/* Scale SVG */}
      <svg width="200" height="110" viewBox="0 0 200 110" style={{ overflow: "visible" }}>
        <defs>
          <filter id="scaleGlow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        {/* Pole */}
        <rect x="98" y="20" width="4" height="70" rx="2" fill="rgba(134,239,172,0.4)" />
        {/* Base */}
        <rect x="70" y="88" width="60" height="6" rx="3" fill="rgba(134,239,172,0.3)" />
        {/* Beam */}
        <g transform={`rotate(${tilt} 100 30)`} style={{ transition: "transform 1.2s cubic-bezier(.34,1.2,.64,1)" }}>
          <rect x="30" y="28" width="140" height="4" rx="2" fill="rgba(134,239,172,0.6)" filter="url(#scaleGlow)" />
          {/* Left pan (lighter) */}
          <line x1="40" y1="32" x2="40" y2="55" stroke="rgba(134,239,172,0.4)" strokeWidth="1.5" />
          <ellipse cx="40" cy="58" rx="20" ry="6" fill="rgba(134,239,172,0.15)" stroke="rgba(134,239,172,0.4)" strokeWidth="1" />
          {/* Right pan (heavier - sins) */}
          <line x1="160" y1="32" x2="160" y2="55" stroke="rgba(248,113,113,0.5)" strokeWidth="1.5" />
          <ellipse cx="160" cy="58" rx="20" ry="6" fill="rgba(248,113,113,0.15)" stroke="rgba(248,113,113,0.4)" strokeWidth="1" />
          {/* Sin icons on right pan */}
          <text x="154" y="54" fontSize="10" textAnchor="middle">🚿❄️</text>
        </g>
      </svg>

      {/* Thermometer + smoke */}
      <div style={{ display: "flex", alignItems: "flex-end", gap: 14, marginTop: 8 }}>
        {/* Thermo */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
          <div style={{ fontSize: 8, color: "#94a3b8", fontWeight: 700, letterSpacing: "0.5px" }}>SUHU BUMI</div>
          <div style={{
            width: 10, height: 60, background: "rgba(255,255,255,0.08)",
            borderRadius: 999, overflow: "hidden", position: "relative",
            border: "1px solid rgba(134,239,172,0.2)"
          }}>
            <div style={{
              position: "absolute", bottom: 0, left: 0, right: 0,
              height: `${thermoPct}%`,
              background: `linear-gradient(to top, #f87171, #fbbf24)`,
              transition: "height 1.5s cubic-bezier(.16,1,.3,1) 300ms",
            }} />
          </div>
          <div style={{ fontSize: 8, color: "#f87171", fontWeight: 800 }}>+{Math.round(thermoPct * 0.04)}°C</div>
        </div>

        {/* Status tag */}
        <div style={{
          background: karma > 60 ? "rgba(248,113,113,0.12)" : "rgba(110,231,183,0.1)",
          border: `1px solid ${karma > 60 ? "rgba(248,113,113,0.3)" : "rgba(110,231,183,0.2)"}`,
          borderRadius: 10, padding: "8px 12px",
          opacity: karma > 0 ? 1 : 0, transition: "opacity 0.5s ease 1s",
        }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: karma > 60 ? "#f87171" : "#6ee7b7" }}>
            {karma > 60 ? "🌡️ Earth Is Watching" : karma > 30 ? "⚠️ Minor Offender" : "✦ Still Forgivable"}
          </div>
          <div style={{ fontSize: 8, color: "#64748b", marginTop: 2 }}>
            {smoke ? '"Bumi mulai mempertimbangkan\nuntuk memblokirmu."' : "Menimbang..."}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── VISUAL 3: JUDGE ─────────────────────────────────────────────────────────

const TIERS = [
  { label: "Earth Angel",         range: "0–20",   color: "#6ee7b7", active: false },
  { label: "Still Forgivable",    range: "21–40",  color: "#a3e635", active: false },
  { label: "Minor Offender",      range: "41–60",  color: "#fbbf24", active: false },
  { label: "Earth Is Watching",   range: "61–80",  color: "#fb923c", active: true  },
  { label: "Environmental Menace",range: "81–100", color: "#f87171", active: false },
];

function JudgeVisual() {
  const [revealed, setRevealed] = useState(false);
  const [showVerdict, setShowVerdict] = useState(false);
  const score = useAnimatedNumber(74, 1600, 200);

  useEffect(() => {
    const t1 = setTimeout(() => setRevealed(true), 400);
    const t2 = setTimeout(() => setShowVerdict(true), 1600);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <div className="flex w-full max-w-[340px] flex-col items-center px-3 py-4">
      {/* Verdict header */}
      <div style={{
        fontSize: 9, fontWeight: 800, letterSpacing: "1.5px",
        color: "rgba(148,163,184,0.6)", marginBottom: 4,
      }}>
        ⚖️ KARMA HAS BEEN WEIGHED
      </div>
      <div style={{
        fontSize: 52, fontWeight: 900, color: "#fb923c",
        textShadow: "0 0 40px rgba(251,146,60,0.4)",
        lineHeight: 1, marginBottom: 8,
      }}>
        {score}
      </div>

      {/* Tier list */}
      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 4 }}>
        {TIERS.map((tier, i) => (
          <div
            key={tier.label}
            style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "7px 12px", borderRadius: 10,
              background: tier.active ? `${tier.color}18` : "rgba(255,255,255,0.03)",
              border: `1px solid ${tier.active ? tier.color + "50" : "rgba(255,255,255,0.06)"}`,
              opacity: revealed ? 1 : 0,
              transform: revealed ? "translateX(0)" : "translateX(-20px)",
              transition: `all 0.5s cubic-bezier(.16,1,.3,1) ${i * 80}ms`,
              boxShadow: tier.active ? `0 0 20px ${tier.color}20` : "none",
            }}
          >
            <span style={{ fontSize: 10, fontWeight: tier.active ? 800 : 600, color: tier.active ? tier.color : "#475569" }}>
              {tier.active ? "▶ " : ""}{tier.label}
            </span>
            <span style={{ fontSize: 8, color: tier.active ? tier.color : "#334155", fontWeight: 700 }}>
              {tier.range}
            </span>
          </div>
        ))}
      </div>

      {/* Joke verdict */}
      <div style={{
        marginTop: 12, padding: "8px 14px",
        background: "rgba(251,146,60,0.08)",
        border: "1px solid rgba(251,146,60,0.2)",
        borderRadius: 10, textAlign: "center",
        opacity: showVerdict ? 1 : 0,
        transform: showVerdict ? "translateY(0)" : "translateY(10px)",
        transition: "all 0.5s cubic-bezier(.34,1.56,.64,1)",
      }}>
        <div style={{ fontSize: 10, color: "#fb923c", fontWeight: 700, fontStyle: "italic" }}>
          "Bumi sedang mempertimbangkan<br/>untuk memblokirmu."
        </div>
      </div>
    </div>
  );
}

// ─── VISUAL 4: REDEEM ─────────────────────────────────────────────────────────

const QUESTS = [
  { icon: "🚶", title: "Earth Walker",   desc: "Jalan kaki 30 menit hari ini.", diff: "MEDIUM", color: "#6ee7b7" },
  { icon: "🥤", title: "Plastic Detox",  desc: "Hindari plastik sekali pakai 24 jam.", diff: "EASY",   color: "#a3e635" },
  { icon: "💡", title: "Power Fasting",  desc: "Kurangi listrik selama 2 jam.",  diff: "HARD",   color: "#fbbf24" },
];

function RedeemVisual() {
  const [spinning, setSpinning] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [chosen, setChosen] = useState<number | null>(null);

  useEffect(() => {
    const t1 = setTimeout(() => setSpinning(true), 300);
    const t2 = setTimeout(() => { setSpinning(false); setRevealed(true); }, 1600);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <div className="flex w-full max-w-[340px] flex-col items-center px-3 py-4">
      {/* Slot header */}
      <div style={{
        display: "flex", alignItems: "center", gap: 8, marginBottom: 14,
        opacity: 1,
      }}>
        <div style={{
          fontSize: 9, fontWeight: 800, letterSpacing: "1.2px",
          color: "rgba(148,163,184,0.7)",
        }}>
          🎰 REDEMPTION SPIN
        </div>
        {spinning && (
          <div style={{
            width: 8, height: 8, borderRadius: "50%",
            background: "#6ee7b7",
            animation: "spinPulse 0.4s ease-in-out infinite alternate",
          }} />
        )}
      </div>

      {/* Quest cards */}
      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 8 }}>
        {QUESTS.map((q, i) => (
          <div
            key={q.title}
            onClick={() => { if (revealed && chosen === null) setChosen(i); }}
            style={{
              display: "flex", alignItems: "center", gap: 12,
              padding: "12px 14px", borderRadius: 13,
              background: chosen === i
                ? `${q.color}18`
                : spinning ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.05)",
              border: `1px solid ${chosen === i ? q.color + "60" : spinning ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.1)"}`,
              opacity: spinning ? 0.3 : revealed ? 1 : 0,
              transform: revealed
                ? chosen !== null && chosen !== i ? "scale(0.95)" : "scale(1)"
                : "translateY(15px)",
              transition: `all 0.5s cubic-bezier(.16,1,.3,1) ${i * 100}ms`,
              cursor: revealed && chosen === null ? "pointer" : "default",
              boxShadow: chosen === i ? `0 0 20px ${q.color}25` : "none",
            }}
          >
            <div style={{ fontSize: 24, flexShrink: 0 }}>{q.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, fontWeight: 800, color: chosen === i ? q.color : "#e2e8f0" }}>
                {q.title}
              </div>
              <div style={{ fontSize: 9, color: "#64748b", marginTop: 2 }}>{q.desc}</div>
            </div>
            <div style={{
              fontSize: 7, fontWeight: 800, letterSpacing: "0.5px",
              color: q.color, padding: "3px 7px",
              border: `1px solid ${q.color}40`, borderRadius: 999,
              opacity: revealed ? 1 : 0,
              transition: `opacity 0.3s ease ${i * 100 + 400}ms`,
            }}>
              {q.diff}
            </div>
          </div>
        ))}
      </div>

      {/* Hint */}
      <div style={{
        marginTop: 12, fontSize: 9, color: "rgba(100,116,139,0.7)",
        fontWeight: 600, textAlign: "center",
        opacity: revealed && chosen === null ? 1 : 0,
        transition: "opacity 0.5s ease 600ms",
      }}>
        pilih satu · tidak bisa diulang
      </div>

      {/* Chosen state */}
      {chosen !== null && (
        <div style={{
          marginTop: 10, padding: "8px 16px",
          background: `${QUESTS[chosen].color}15`,
          border: `1px solid ${QUESTS[chosen].color}40`,
          borderRadius: 10, textAlign: "center",
          animation: "visualEnter 0.4s cubic-bezier(.16,1,.3,1) both",
        }}>
          <div style={{ fontSize: 10, fontWeight: 800, color: QUESTS[chosen].color }}>
            ✓ Misi dipilih — nasibmu sudah ditentukan.
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Steps data ───────────────────────────────────────────────────────────────

const STEPS: Step[] = [
  {
    id: 1,
    tag: "01 — CONFESS",
    title: "Akui dosa lingkunganmu",
    description:
      "Tulis sendiri atau pilih dari daftar dosa yang tersedia. Tidak ada penghakiman di sini — hanya kejujuran.",
    visual: <ConfessVisual />,
  },
  {
    id: 2,
    tag: "02 — WEIGH",
    title: "Drag dosamu ke timbangan karma",
    description:
      "Semakin banyak dosa yang ditambahkan, semakin berat timbangan, semakin gelap duniamu. Rasakan konsekuensinya secara visual.",
    visual: <WeighVisual />,
  },
  {
    id: 3,
    tag: "03 — JUDGE",
    title: "Hadapi hasil timbanganmu",
    description:
      "Karma kamu sudah dihitung. Sistem akan menentukan seberapa parah kerusakanmu — dengan sedikit dark humor sebagai bonus.",
    visual: <JudgeVisual />,
  },
  {
    id: 4,
    tag: "04 — REDEEM",
    title: "Spin, pilih, dan tebus dosamu",
    description:
      "Tiga misi penebusan muncul secara acak. Pilih satu — tidak ada reroll. Selesaikan, upload bukti, dan biarkan pohonmu tumbuh.",
    visual: <RedeemVisual />,
  },
];

// ─── ProgressBar ──────────────────────────────────────────────────────────────

function ProgressBar({ progress }: { progress: number }) {
  return (
    <div style={{ marginTop: 14, height: 2, overflow: "hidden", borderRadius: 999, background: "rgba(255,255,255,0.08)" }}>
      <div
        style={{
          height: "100%",
          width: `${progress}%`,
          background: "linear-gradient(90deg, #6ee7b7, #34d399)",
          borderRadius: 99,
          transition: "width .08s linear",
          boxShadow: "0 0 10px rgba(110,231,183,0.5)",
        }}
      />
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function KarmaBumiSteps() {
  const [active, setActive] = useState(1);
  const [visualKey, setVisualKey] = useState(0);
  const [progress, setProgress] = useState(0);

  const progressFrame = useRef<number | null>(null);
  const startTime = useRef<number | null>(null);

  const advanceStep = useCallback(() => {
    setActive((cur) => (cur >= STEPS.length ? 1 : cur + 1));
    setVisualKey((k) => k + 1);
  }, []);

  useEffect(() => {
    startTime.current = null;
    setProgress(0);
    const animate = (time: number) => {
      if (!startTime.current) startTime.current = time;
      const elapsed = time - startTime.current;
      const percent = Math.min((elapsed / STEP_DURATION) * 100, 100);
      setProgress(percent);
      if (percent >= 100) { advanceStep(); return; }
      progressFrame.current = requestAnimationFrame(animate);
    };
    progressFrame.current = requestAnimationFrame(animate);
    return () => {
      if (progressFrame.current) cancelAnimationFrame(progressFrame.current);
    };
  }, [active, advanceStep]);

  const handleClick = (id: number) => {
    if (id === active) return;
    if (progressFrame.current) cancelAnimationFrame(progressFrame.current);
    setProgress(0);
    setActive(id);
    setVisualKey((k) => k + 1);
  };

  const activeStep = STEPS.find((s) => s.id === active)!;

  return (
    <div
      className="w-full font-sans"
      style={{
        background: "linear-gradient(135deg, #0a0f0a 0%, #0f1a12 50%, #0a0e14 100%)",
        minHeight: "100vh",
        padding: "40px 20px",
      }}
    >
      <style>{`
        @keyframes visualEnter {
          from { opacity: 0; transform: translateY(28px) scale(.96); filter: blur(5px); }
          to   { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
        }
        @keyframes activeGlow {
          0%, 100% { box-shadow: 0 4px 18px rgba(110,231,183,0.2); }
          50%       { box-shadow: 0 8px 28px rgba(110,231,183,0.45); }
        }
        @keyframes cursorBlink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0; }
        }
        @keyframes spinPulse {
          from { transform: scale(1); opacity: 0.6; }
          to   { transform: scale(1.4); opacity: 1; }
        }
        @keyframes leafFloat {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50%       { transform: translateY(-8px) rotate(5deg); }
        }
      `}</style>

      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <div style={{
          display: "inline-block",
          fontSize: 10, fontWeight: 800, letterSpacing: "2px",
          color: "rgba(110,231,183,0.6)",
          border: "1px solid rgba(110,231,183,0.2)",
          borderRadius: 999, padding: "5px 14px", marginBottom: 16,
        }}>
          🌍 KARMA BUMI
        </div>
        <h2 style={{
          fontSize: "clamp(22px, 4vw, 32px)", fontWeight: 900,
          color: "#e2e8f0", margin: 0, lineHeight: 1.2,
          letterSpacing: "-0.5px",
        }}>
          The Eco-Confession Engine
        </h2>
        <p style={{
          marginTop: 8, fontSize: 13, color: "#475569", maxWidth: 420, marginInline: "auto",
        }}>
          Akui dosamu. Timbang konsekuensinya. Hadapi penghakiman. Lalu tebus semuanya.
        </p>
      </div>

     <div className="mx-auto grid w-full max-w-[960px] grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(320px,1fr)] md:gap-10">
        {/* ── Left: Step List ── */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          {STEPS.map((step, index) => {
            const isActive = step.id === active;
            const isDone   = step.id < active;

            return (
              <div key={step.id} style={{ display: "flex" }}>
                {/* Timeline column */}
                <div style={{ marginRight: 16, display: "flex", width: 38, flexShrink: 0, flexDirection: "column", alignItems: "center" }}>
                  <button
                    onClick={() => handleClick(step.id)}
                    style={{
                      width: 36, height: 36, borderRadius: "50%", border: "none",
                      cursor: "pointer",
                      background: isActive
                        ? "linear-gradient(135deg,#22c55e,#6ee7b7)"
                        : isDone ? "rgba(110,231,183,0.15)" : "rgba(255,255,255,0.05)",
                      color: isActive ? "#0a0f0a" : isDone ? "#6ee7b7" : "#475569",
                      fontWeight: 800, fontSize: 11,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      transform: isActive ? "scale(1.1)" : "scale(1)",
                      transition: "all .45s cubic-bezier(.34,1.56,.64,1)",
                      animation: isActive ? "activeGlow 2s ease-in-out infinite" : "none",
                      position: "relative", zIndex: 2,
                    }}
                  >
                    {isDone ? "✓" : `0${step.id}`}
                  </button>

                  {index < STEPS.length - 1 && (
                    <div style={{
                      width: 2, flex: 1, minHeight: 38, margin: "5px 0",
                      background: "rgba(255,255,255,0.06)", position: "relative",
                      overflow: "hidden", borderRadius: 999,
                    }}>
                      <div style={{
                        position: "absolute", top: 0, left: 0, width: "100%",
                        height: step.id < active
                          ? "100%"
                          : step.id === active ? `${progress}%` : "0%",
                        background: "linear-gradient(to bottom,#22c55e,#6ee7b7)",
                        transition: step.id === active
                          ? "height .08s linear"
                          : "height .55s cubic-bezier(.16,1,.3,1)",
                        boxShadow: step.id <= active ? "0 0 8px rgba(110,231,183,0.35)" : "none",
                      }} />
                      {step.id === active && (
                        <div style={{
                          position: "absolute", width: 6, height: 6, borderRadius: "50%",
                          background: "#6ee7b7",
                          left: -2, top: `calc(${progress}% - 3px)`,
                          transition: "top .08s linear", zIndex: 2,
                        }} />
                      )}
                    </div>
                  )}
                </div>

                {/* Step content */}
                <div style={{ flex: 1, paddingBottom: index < STEPS.length - 1 ? 28 : 0 }}>
                  {isActive ? (
                    <div style={{
                      background: "rgba(255,255,255,0.04)",
                      borderRadius: 16, padding: 20,
                      border: "1px solid rgba(110,231,183,0.2)",
                      boxShadow: "0 12px 32px rgba(0,0,0,0.3), 0 0 0 1px rgba(110,231,183,0.05)",
                      animation: "visualEnter .5s cubic-bezier(.16,1,.3,1) both",
                    }}>
                      <div style={{
                        fontSize: 9, fontWeight: 800, letterSpacing: "1px",
                        color: "#6ee7b7", marginBottom: 6,
                      }}>
                        {step.tag}
                      </div>
                      <div style={{
                        fontSize: 17, fontWeight: 750, lineHeight: 1.3,
                        color: "#e2e8f0", marginBottom: 8, letterSpacing: "-0.2px",
                      }}>
                        {step.title}
                      </div>
                      <div style={{ fontSize: 13, lineHeight: 1.6, color: "#64748b" }}>
                        {step.description}
                      </div>
                      <ProgressBar progress={progress} />
                    </div>
                  ) : (
                    <button
                      onClick={() => handleClick(step.id)}
                      style={{
                        width: "100%", border: "none", background: "transparent",
                        padding: "10px 0", textAlign: "left", fontFamily: "inherit",
                        cursor: "pointer", transition: "all .3s ease",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget.querySelector(".step-title") as HTMLElement)!.style.color = "#6ee7b7";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget.querySelector(".step-title") as HTMLElement)!.style.color = isDone ? "#475569" : "#1e293b";
                      }}
                    >
                      <div style={{ fontSize: 8, fontWeight: 800, letterSpacing: "1px", color: "#1e293b", marginBottom: 2 }}>
                        {step.tag}
                      </div>
                      <div
                        className="step-title"
                        style={{
                          fontSize: 15, fontWeight: isDone ? 600 : 500,
                          color: isDone ? "#475569" : "#1e293b",
                          transition: "color .25s ease",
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

        {/* ── Right: Visual Card ── */}
        <div style={{
          position: "relative", minHeight: 420, overflow: "hidden",
          borderRadius: 28,
          border: "1px solid rgba(110,231,183,0.15)",
          background: "linear-gradient(145deg, #0d1a10 0%, #0a1218 60%, #0d1520 100%)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(110,231,183,0.08)",
          display: "flex", flexDirection: "column",
        }}>
          {/* Corner glow */}
          <div style={{
            position: "absolute", width: 200, height: 200, borderRadius: "50%",
            top: -100, right: -80,
            background: "rgba(110,231,183,0.07)", filter: "blur(50px)",
            pointerEvents: "none",
          }} />

          {/* Grain overlay */}
          <div style={{
            position: "absolute", inset: 0, borderRadius: 28,
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
            opacity: 0.4, pointerEvents: "none", zIndex: 1,
          }} />

          {/* Visual area */}
          <div
            key={visualKey}
            style={{
              position: "relative", flex: 1, zIndex: 2,
              display: "flex", alignItems: "center", justifyContent: "center",
              padding: 18,
              animation: "visualEnter .6s cubic-bezier(.16,1,.3,1) both",
            }}
          >
            {activeStep.visual}
          </div>

          {/* Footer */}
          <div style={{
            position: "relative", zIndex: 2,
            background: "rgba(0,0,0,0.4)",
            backdropFilter: "blur(14px)",
            padding: "16px 22px",
            borderTop: "1px solid rgba(110,231,183,0.1)",
          }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 750, color: "#e2e8f0", letterSpacing: "-0.2px" }}>
                  {activeStep.title}
                </div>
                <div style={{ marginTop: 3, fontSize: 8, fontWeight: 800, letterSpacing: "1.2px", color: "#6ee7b7" }}>
                  {activeStep.tag} — KARMA BUMI
                </div>
              </div>

              {/* Dot indicators */}
              <div style={{ display: "flex", gap: 5 }}>
                {STEPS.map((step) => (
                  <button
                    key={step.id}
                    onClick={() => handleClick(step.id)}
                    style={{
                      width: step.id === active ? 18 : 6, height: 6,
                      borderRadius: 99, border: "none", padding: 0, cursor: "pointer",
                      background: step.id === active ? "#6ee7b7" : "rgba(255,255,255,0.15)",
                      transition: "all .35s cubic-bezier(.34,1.56,.64,1)",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}