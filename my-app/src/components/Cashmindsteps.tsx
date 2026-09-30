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

// ─── Design tokens (from reference image) ────────────────────────────────────
// Primary green accent from image
const C = {
  green:      "rgb(78, 155, 124)",
  greenDark:  "rgb(52, 115, 90)",
  greenLight: "rgb(130, 195, 170)",
  greenPale:  "rgb(220, 242, 235)",
  greenBg:    "rgb(200, 232, 218)",
  cream:      "rgb(248, 246, 234)",   // card background
  creamDark:  "rgb(238, 234, 212)",   // card bottom shadow
  ink:        "rgb(32, 48, 40)",      // main text
  inkMid:     "rgb(56, 82, 68)",      // secondary text (>7:1 contrast)
  inkLight:   "rgb(68, 98, 83)",      // muted text (>5.7:1 contrast)
  border:     "rgb(78, 155, 124)",    // card border
  bg:         "rgb(210, 235, 222)",   // page / panel bg
};

// ─── Card base style (reference: cream card, thick border, bottom-shadow) ─────
const card = (rotate = "0deg", extraStyle: React.CSSProperties = {}): React.CSSProperties => ({
  background: C.cream,
  borderRadius: 18,
  border: `2.5px solid ${C.border}`,
  boxShadow: `0 6px 0 ${C.greenDark}, 0 10px 24px rgba(32,48,40,0.14)`,
  overflow: "hidden",
  transform: `rotate(${rotate})`,
  ...extraStyle,
});

// ─── Label pill (BAD HABIT / GOOD DEED style) ─────────────────────────────────
function Pill({ children, color = C.greenDark }: { children: React.ReactNode; color?: string }) {
  return (
    <div style={{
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
    }}>
      {children}
    </div>
  );
}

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
    return () => { clearTimeout(timeoutId); cancelAnimationFrame(frameId); };
  }, [target, duration, delay]);
  return value;
}

// ─── VISUAL 1: CONFESS ────────────────────────────────────────────────────────

const SINS = [
  { icon: "🚿", label: "Mandi 40 Menit",       karma: "+15", delay: 0   },
  { icon: "❄️", label: "AC 24 Jam",             karma: "+30", delay: 120 },
  { icon: "🍔", label: "Buang Makanan",          karma: "+20", delay: 240 },
  { icon: "🛍️", label: "Plastik Sekali Pakai", karma: "+10", delay: 360 },
];

function ConfessVisual() {
  const [visible, setVisible] = useState(false);
  const [typed, setTyped]     = useState("");
  const fullText = "Aku menyalakan AC seharian...";

  useEffect(() => {
    const frame = requestAnimationFrame(() => setVisible(true));
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setTyped(fullText.slice(0, i));
      if (i >= fullText.length) clearInterval(interval);
    }, 55);
    return () => { cancelAnimationFrame(frame); clearInterval(interval); };
  }, []);

  return (
    <div style={{ width: "100%", maxWidth: 340, padding: "12px 10px" }}>
      {/* Input card */}
      <div style={{
        ...card("-0.5deg"),
        padding: "13px 15px",
        marginBottom: 14,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) rotate(-0.5deg)" : "translateY(-12px) scale(0.94)",
        transition: "all 0.55s cubic-bezier(.16,1,.3,1)",
      }}>
        <Pill>AKUI DOSAMU</Pill>
        <div style={{ fontSize: 13, fontWeight: 700, color: C.ink, minHeight: 20 }}>
          {typed}
          <span style={{ borderRight: `2px solid ${C.green}`, marginLeft: 2, animation: "cursorBlink 1s infinite" }} />
        </div>
        <div style={{ position: "absolute", width: 28, height: 28, right: -8, top: -8, borderRadius: "50%", background: C.greenPale }} />
      </div>

      {/* Sin cards grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {SINS.map((sin, i) => (
          <div
            key={sin.label}
            style={{
              ...card(i % 2 === 0 ? "-2deg" : "2deg", {
                padding: "14px 12px 13px",
                textAlign: "center",
                opacity: visible ? 1 : 0,
                transform: visible
                  ? `translateY(0) rotate(${i % 2 === 0 ? "-2deg" : "2deg"})`
                  : "translateY(20px) scale(0.82)",
                transition: `all 0.6s cubic-bezier(.16,1,.3,1) ${sin.delay + 200}ms`,
                cursor: "grab",
              }),
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "translateY(-5px) rotate(0deg) scale(1.03)";
              e.currentTarget.style.boxShadow = `0 10px 0 ${C.greenDark}, 0 18px 28px rgba(32,48,40,0.20)`;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = `translateY(0) rotate(${i % 2 === 0 ? "-2deg" : "2deg"})`;
              e.currentTarget.style.boxShadow = `0 6px 0 ${C.greenDark}, 0 10px 24px rgba(32,48,40,0.14)`;
            }}
          >
            {/* Top stripe */}
            <div style={{ position: "absolute", top: 0, left: "15%", right: "15%", height: 4, borderRadius: "0 0 8px 8px", background: C.green }} />

            {/* Drag dots */}
            <div style={{ position: "absolute", top: 8, right: 9, fontSize: 10, color: C.inkLight, fontWeight: 900 }}>⠿</div>

            {/* Label */}
            <div style={{ marginBottom: 6 }}>
              <Pill>KEBIASAAN BURUK</Pill>
            </div>

            {/* Title */}
            <div style={{ fontSize: 16, fontWeight: 900, color: C.ink, letterSpacing: "-0.3px", lineHeight: 1.1, marginBottom: 6 }}>
              {sin.label.toUpperCase()}
            </div>

            {/* Karma badge */}
            <div style={{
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
            }}>
              {sin.karma}
            </div>

            {/* Drag hint */}
            <div style={{ fontSize: 9, color: C.inkLight, fontWeight: 700, marginTop: 4 }}>
              tarik ke piring ↗
            </div>

            {/* Emoji */}
            <div style={{ position: "absolute", bottom: 10, right: 10, fontSize: 18, opacity: 0.35 }}>
              {sin.icon}
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 12, textAlign: "center", fontSize: 9, color: C.inkLight, fontWeight: 700, letterSpacing: "0.4px", opacity: visible ? 1 : 0, transition: "opacity 0.6s ease 800ms" }}>
        tarik ke timbangan ↓ atau ketik manual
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

  return (
    <div style={{ width: "100%", maxWidth: 340, display: "flex", flexDirection: "column", alignItems: "center", padding: 16 }}>
      {/* Label */}
      <Pill>KARMA LINGKUNGAN</Pill>

      {/* Big number */}
      <div style={{
        fontSize: 56,
        fontWeight: 950,
        color: karma > 60 ? "#c0392b" : karma > 30 ? "#d4881c" : C.green,
        lineHeight: 1,
        marginBottom: 8,
        transition: "color 0.6s ease",
        letterSpacing: "-2px",
      }}>{karma}</div>

      {/* Scale SVG */}
      <svg width="200" height="110" viewBox="0 0 200 110" style={{ overflow: "visible" }}>
        <rect x="98" y="20" width="4" height="70" rx="2" fill={C.green} opacity="0.6" />
        <rect x="70" y="88" width="60" height="7" rx="3.5" fill={C.green} opacity="0.5" />
        <g transform={`rotate(${tilt} 100 30)`} style={{ transition: "transform 1.2s cubic-bezier(.34,1.2,.64,1)" }}>
          <rect x="30" y="27" width="140" height="6" rx="3" fill={C.greenLight} opacity="0.95" />
          <line x1="40" y1="33" x2="40" y2="55" stroke={C.green} strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="40" cy="58" rx="20" ry="6" fill={C.greenPale} stroke={C.green} strokeWidth="1.5" opacity="0.9" />
          <line x1="160" y1="33" x2="160" y2="55" stroke="#c0392b" strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="160" cy="58" rx="20" ry="6" fill="#fde8e8" stroke="#c0392b" strokeWidth="1.5" opacity="0.95" />
          <text x="154" y="54" fontSize="10" textAnchor="middle">🚿❄️</text>
        </g>
      </svg>

      {/* Status card */}
      <div style={{ display: "flex", alignItems: "flex-end", gap: 14, marginTop: 8 }}>
        {/* Thermometer */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
          <div style={{ fontSize: 8, color: C.inkMid, fontWeight: 800, letterSpacing: "0.5px" }}>SUHU BUMI</div>
          <div style={{ width: 12, height: 60, background: C.greenPale, borderRadius: 999, overflow: "hidden", position: "relative", border: `2px solid ${C.border}`, boxShadow: `0 2px 0 ${C.greenDark}` }}>
            <div style={{ position: "absolute", bottom: 0, left: 1, right: 1, height: `${Math.min((karma / 100) * 100, 100)}%`, borderRadius: 999, background: "linear-gradient(to top, #c0392b, #d4881c)", transition: "height 1.5s cubic-bezier(.16,1,.3,1) 300ms" }} />
          </div>
          <div style={{ fontSize: 8, color: "#c0392b", fontWeight: 900 }}>+{Math.round(Math.min((karma / 100) * 100, 100) * 0.04)}°C</div>
        </div>

        {/* Status card */}
        <div style={{ ...card("1deg", { padding: "9px 12px", opacity: karma > 0 ? 1 : 0, transition: "opacity 0.5s ease 1s" }) }}>
          <Pill color={karma > 60 ? "#c0392b" : C.green}>{karma > 60 ? "DOSA BESAR" : "MASIH AMAN"}</Pill>
          <div style={{ fontSize: 11, fontWeight: 900, color: karma > 60 ? "#c0392b" : C.green }}>
            {karma > 60 ? "🌡️ Bumi Mengawasimu" : karma > 30 ? "⚠️ Pelanggar Ringan" : "✦ Masih Diampuni"}
          </div>
          <div style={{ fontSize: 9, color: C.inkMid, marginTop: 3, lineHeight: 1.35 }}>
            {smoke ? '"Bumi mulai mempertimbangkan\nuntuk memblokirmu."' : "Menimbang..."}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── VISUAL 3: JUDGE ─────────────────────────────────────────────────────────

const TIERS = [
  { label: "Malaikat Bumi",         range: "0–20",   active: false },
  { label: "Masih Diampuni",        range: "21–40",  active: false },
  { label: "Pelanggar Ringan",      range: "41–60",  active: false },
  { label: "Bumi Mengawasimu",      range: "61–80",  active: true  },
  { label: "Perusak Lingkungan",    range: "81–100", active: false },
];

function JudgeVisual() {
  const [revealed,    setRevealed]    = useState(false);
  const [showVerdict, setShowVerdict] = useState(false);
  const score = useAnimatedNumber(74, 1600, 200);

  useEffect(() => {
    const t1 = setTimeout(() => setRevealed(true), 400);
    const t2 = setTimeout(() => setShowVerdict(true), 1600);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <div style={{ width: "100%", maxWidth: 340, display: "flex", flexDirection: "column", alignItems: "center", padding: "12px 10px" }}>
      <Pill>⚖️ KARMA TELAH DITIMBANG</Pill>

      <div style={{ fontSize: 58, fontWeight: 950, color: "#d4881c", letterSpacing: "-2px", lineHeight: 1, marginBottom: 10 }}>
        {score}
      </div>

      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 6 }}>
        {TIERS.map((tier, i) => (
          <div
            key={tier.label}
            style={{
              ...card(
                i % 2 === 0 ? "-0.5deg" : "0.5deg",
                {
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "10px 14px",
                  opacity: revealed ? 1 : 0,
                  transform: revealed
                    ? `translateX(0) rotate(${i % 2 === 0 ? "-0.5deg" : "0.5deg"})`
                    : "translateX(-20px) scale(0.94)",
                  transition: `all 0.5s cubic-bezier(.16,1,.3,1) ${i * 80}ms`,
                  background: tier.active ? C.greenPale : C.cream,
                  border: tier.active ? `2.5px solid ${C.border}` : `2px solid ${C.creamDark}`,
                  boxShadow: tier.active
                    ? `0 6px 0 ${C.greenDark}, 0 10px 22px rgba(32,48,40,0.14)`
                    : `0 4px 0 ${C.creamDark}, 0 7px 14px rgba(32,48,40,0.08)`,
                }
              ),
            }}
          >
            <span style={{ fontSize: 11, fontWeight: tier.active ? 900 : 600, color: tier.active ? C.green : C.inkMid }}>
              {tier.active ? "▶ " : ""}{tier.label}
            </span>
            <span style={{ fontSize: 9, color: tier.active ? C.green : C.inkLight, fontWeight: 800 }}>{tier.range}</span>
          </div>
        ))}
      </div>

      {showVerdict && (
        <div style={{
          ...card("-1deg", { marginTop: 12, padding: "10px 14px", textAlign: "center", animation: "visualEnter 0.4s cubic-bezier(.16,1,.3,1) both" }),
        }}>
          <Pill color="#d4881c">VONIS</Pill>
          <div style={{ fontSize: 10, color: "#d4881c", fontWeight: 800, fontStyle: "italic", lineHeight: 1.5 }}>
            "Bumi sedang mempertimbangkan<br/>untuk memblokirmu."
          </div>
        </div>
      )}
    </div>
  );
}

// ─── VISUAL 4: REDEEM ─────────────────────────────────────────────────────────

const QUESTS = [
  { icon: "🚶", title: "Pejalan Bumi",  desc: "Jalan kaki 30 menit hari ini tanpa kendaraan.", diff: "SEDANG" },
  { icon: "🥤", title: "Detoks Plastik", desc: "Hindari kemasan plastik sekali pakai 24 jam.",  diff: "MUDAH"   },
  { icon: "💡", title: "Puasa Listrik", desc: "Matikan peralatan listrik tak terpakai 2 jam.",  diff: "SULIT"   },
];

function RedeemVisual() {
  const [spinning, setSpinning] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [chosen,   setChosen]   = useState<number | null>(null);

  useEffect(() => {
    const t1 = setTimeout(() => setSpinning(true), 300);
    const t2 = setTimeout(() => { setSpinning(false); setRevealed(true); }, 1600);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const diffColor = (d: string) =>
    d === "MUDAH" ? C.green : d === "SEDANG" ? "#d4881c" : "#c0392b";

  return (
    <div style={{ width: "100%", maxWidth: "100%", display: "flex", flexDirection: "column", alignItems: "center", padding: "8px 4px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
        <Pill>PUTAR PENEBUSAN</Pill>
        {spinning && (
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: C.green, animation: "spinPulse 0.4s ease-in-out infinite alternate", boxShadow: `0 2px 6px ${C.green}55` }} />
        )}
      </div>

      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 8 }}>
        {QUESTS.map((q, i) => (
          <div
            key={q.title}
            onClick={() => { if (revealed && chosen === null) setChosen(i); }}
            style={{
              ...card(
                i === 0 ? "-1deg" : i === 2 ? "1deg" : "0deg",
                {
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "10px 10px",
                  opacity: spinning ? 0.3 : revealed ? 1 : 0,
                  transform: revealed
                    ? chosen !== null && chosen !== i
                      ? "scale(0.94)"
                      : `scale(1) rotate(${i === 0 ? "-1deg" : i === 2 ? "1deg" : "0deg"})`
                    : "translateY(15px) scale(0.88)",
                  transition: `all 0.5s cubic-bezier(.16,1,.3,1) ${i * 100}ms`,
                  cursor: revealed && chosen === null ? "pointer" : "default",
                  background: chosen === i ? C.greenPale : C.cream,
                  border: chosen === i ? `2.5px solid ${C.border}` : `2.5px solid ${C.border}`,
                  boxShadow: chosen === i
                    ? `0 6px 0 ${C.greenDark}, 0 12px 20px rgba(32,48,40,0.16)`
                    : `0 4px 0 ${C.greenDark}, 0 8px 16px rgba(32,48,40,0.12)`,
                }
              ),
            }}
            onMouseEnter={e => {
              if (!revealed || chosen !== null) return;
              e.currentTarget.style.transform = "translateY(-3px) scale(1.01) rotate(0deg)";
              e.currentTarget.style.boxShadow = `0 8px 0 ${C.greenDark}, 0 14px 22px rgba(32,48,40,0.18)`;
            }}
            onMouseLeave={e => {
              if (!revealed || chosen !== null) return;
              e.currentTarget.style.transform = `scale(1) rotate(${i === 0 ? "-1deg" : i === 2 ? "1deg" : "0deg"})`;
              e.currentTarget.style.boxShadow = `0 4px 0 ${C.greenDark}, 0 8px 16px rgba(32,48,40,0.12)`;
            }}
          >
            {/* Left stripe */}
            <div style={{ position: "absolute", left: 0, top: "18%", bottom: "18%", width: 4, borderRadius: "0 5px 5px 0", background: C.green }} />

            {/* Icon */}
            <div style={{ width: 38, height: 38, flexShrink: 0, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", background: C.greenPale, border: `1.5px solid ${C.border}55`, boxShadow: `0 2px 0 ${C.greenDark}33` }}>
              <div style={{ fontSize: 20 }}>{q.icon}</div>
            </div>

            {/* Text */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ marginBottom: 2 }}>
                <Pill color={C.green}>AKSI BAIK</Pill>
              </div>
              <div style={{ fontSize: 13, fontWeight: 900, color: chosen === i ? C.green : C.ink, letterSpacing: "-0.2px" }}>
                {q.title.toUpperCase()}
              </div>
              <div style={{ fontSize: 9, color: C.inkMid, marginTop: 2, lineHeight: 1.35 }}>{q.desc}</div>
            </div>

            {/* Difficulty */}
            <div style={{
              flexShrink: 0,
              fontSize: 8,
              fontWeight: 900,
              letterSpacing: "0.5px",
              color: diffColor(q.diff),
              padding: "4px 8px",
              background: `${diffColor(q.diff)}18`,
              border: `1.5px solid ${diffColor(q.diff)}44`,
              borderRadius: 999,
              opacity: revealed ? 1 : 0,
              transition: `opacity 0.3s ease ${i * 100 + 400}ms`,
            }}>
              {q.diff}
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 12, fontSize: 9, color: C.inkLight, fontWeight: 700, textAlign: "center", opacity: revealed && chosen === null ? 1 : 0, transition: "opacity 0.5s ease 600ms" }}>
        pilih satu · tidak bisa diulang
      </div>

      {chosen !== null && (
        <div style={{ ...card("-0.5deg", { marginTop: 10, padding: "9px 16px", textAlign: "center", animation: "visualEnter 0.4s cubic-bezier(.16,1,.3,1) both" }) }}>
          <div style={{ fontSize: 11, fontWeight: 900, color: C.green }}>✓ Misi dipilih — nasibmu sudah ditentukan.</div>
        </div>
      )}
    </div>
  );
}

// ─── Steps data ───────────────────────────────────────────────────────────────

const STEPS: Step[] = [
  {
    id: 1,
    tag: "01 — PENGAKUAN",
    title: "Akui dosa lingkunganmu",
    description: "Tulis sendiri atau pilih dari daftar kebiasaan buruk yang tersedia. Tidak ada penghakiman di sini — hanya kejujuran.",
    visual: <ConfessVisual />,
  },
  {
    id: 2,
    tag: "02 — PENIMBANGAN",
    title: "Tarik dosamu ke timbangan karma",
    description: "Semakin banyak dosa yang ditambahkan, semakin berat timbangan, semakin muram duniamu. Rasakan konsekuensinya secara visual.",
    visual: <WeighVisual />,
  },
  {
    id: 3,
    tag: "03 — PENGHAKIMAN",
    title: "Hadapi hasil timbanganmu",
    description: "Karma kamu sudah dihitung. Sistem akan menentukan seberapa parah kerusakanmu — dengan sedikit evaluasi yang jujur.",
    visual: <JudgeVisual />,
  },
  {
    id: 4,
    tag: "04 — PENEBUSAN",
    title: "Putar, pilih, dan tebus dosamu",
    description: "Tiga misi penebusan muncul secara acak. Pilih satu tanpa pengulangan. Selesaikan, unggah bukti, dan biarkan pohonmu tumbuh.",
    visual: <RedeemVisual />,
  },
];

// ─── ProgressBar ──────────────────────────────────────────────────────────────

function ProgressBar({ stepKey }: { stepKey: number }) {
  return (
    <div style={{ marginTop: 14, height: 5, overflow: "hidden", borderRadius: 999, background: C.greenPale, border: `1.5px solid ${C.border}44` }}>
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
  const [active,     setActive]     = useState(1);
  const [visualKey,  setVisualKey]  = useState(0);

  const advanceStep = useCallback(() => {
    setActive(cur => cur >= STEPS.length ? 1 : cur + 1);
    setVisualKey(k => k + 1);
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
    setVisualKey(k => k + 1);
  };

  const activeStep = STEPS.find(s => s.id === active)!;

  return (
    <div
      className="w-full font-sans py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-[10%]"
      style={{ background: C.bg }}
    >
      <style>{`
        @keyframes fillStepLinear {
          from { width: 0%; }
          to   { width: 100%; }
        }
        @keyframes fillTimelineHeight {
          from { height: 0%; }
          to   { height: 100%; }
        }
        @keyframes fillTimelineDot {
          from { top: -3px; }
          to   { top: calc(100% - 3px); }
        }
        @keyframes visualEnter {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes activeGlow {
          0%,100% { box-shadow: 0 6px 0 ${C.greenDark}, 0 10px 22px ${C.green}30; }
          50%      { box-shadow: 0 8px 0 ${C.greenDark}, 0 14px 30px ${C.green}55; }
        }
        @keyframes cursorBlink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes spinPulse   { from{transform:scale(1);opacity:.6} to{transform:scale(1.4);opacity:1} }
      `}</style>

      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <div style={{ display: "inline-flex", alignItems: "center", background: C.cream, border: `2px solid ${C.border}`, borderRadius: 999, padding: "6px 18px", marginBottom: 16, fontSize: 12, fontWeight: 700, letterSpacing: "1.5px", color: C.green, boxShadow: `0 3px 0 ${C.greenDark}`, textTransform: "uppercase" }}>
          CARA KERJA SISTEM
        </div>
        <h2 className="font-display" style={{ fontSize: "clamp(28px, 4.5vw, 48px)", color: C.ink, margin: 0, lineHeight: 1.15, textTransform: "uppercase" }}>
          SISTEM PENGAKUAN <span style={{ color: C.green }}>DOSA EKOLOGIS.</span>
        </h2>
        <p style={{ marginTop: 14, fontSize: 16, color: C.inkMid, maxWidth: 520, marginInline: "auto", lineHeight: 1.65, fontWeight: 500 }}>
          Akui dosamu secara jujur. Biarkan timbangan mengukur beban ekologismu, dan tebus semuanya lewat aksi nyata.
        </p>
      </div>

      <div className="w-full grid grid-cols-1 md:grid-cols-[55fr_45fr] items-center gap-8 md:gap-12">

        {/* ── Left: Step List (55%) ── */}
        <div className="w-full flex flex-col">
          {STEPS.map((step, index) => {
            const isActive = step.id === active;
            const isDone   = step.id < active;
            return (
              <div key={step.id} style={{ display: "flex" }}>
                {/* Timeline */}
                <div style={{ marginRight: 16, display: "flex", width: 38, flexShrink: 0, flexDirection: "column", alignItems: "center" }}>
                  <button
                    onClick={() => handleClick(step.id)}
                    style={{
                      width: 36, height: 36, borderRadius: "50%",
                      border: `2.5px solid ${isActive ? C.green : isDone ? C.border : C.creamDark}`,
                      cursor: "pointer",
                      background: isActive ? C.green : isDone ? C.greenPale : C.cream,
                      color: isActive ? "#fff" : isDone ? C.green : C.inkLight,
                      fontWeight: 900, fontSize: 11,
                      fontFamily: "var(--font-mono, 'Space Mono', monospace)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      transform: isActive ? "scale(1.1)" : "scale(1)",
                      transition: "all .45s cubic-bezier(.34,1.56,.64,1)",
                      animation: isActive ? "activeGlow 2s ease-in-out infinite" : "none",
                      position: "relative", zIndex: 2,
                      boxShadow: isActive ? `0 5px 0 ${C.greenDark}` : `0 3px 0 ${C.creamDark}`,
                    }}
                  >
                    {isDone ? "✓" : `0${step.id}`}
                  </button>

                  {index < STEPS.length - 1 && (
                    <div style={{ width: 3, flex: 1, minHeight: 38, margin: "5px 0", background: C.creamDark, position: "relative", overflow: "hidden", borderRadius: 999 }}>
                      <div
                        key={`tl-fill-${step.id}-${active}`}
                        style={{
                          position: "absolute",
                          top: 0,
                          left: 0,
                          width: "100%",
                          height: step.id < active ? "100%" : step.id === active ? "0%" : "0%",
                          background: `linear-gradient(to bottom,${C.green},${C.greenLight})`,
                          animation: step.id === active ? `fillTimelineHeight ${STEP_DURATION}ms linear forwards` : "none",
                          transition: step.id < active ? "height .35s ease" : "none",
                          boxShadow: step.id <= active ? `0 0 8px ${C.green}55` : "none",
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
                <div style={{ flex: 1, paddingBottom: index < STEPS.length - 1 ? 28 : 0 }}>
                  {isActive ? (
                    <div style={{ ...card("-0.5deg", { padding: "18px 20px", animation: "visualEnter .45s cubic-bezier(.16,1,.3,1) both", willChange: "transform, opacity" }) }}>
                      <Pill>{step.tag}</Pill>
                      <div style={{ fontSize: 18, fontWeight: 900, lineHeight: 1.25, color: C.ink, marginBottom: 8, letterSpacing: "-0.2px", fontFamily: "var(--font-display, 'Stojam', sans-serif)", textTransform: "uppercase" }}>
                        {step.title}
                      </div>
                      <div style={{ fontSize: 13.5, lineHeight: 1.6, color: C.inkMid, fontFamily: "var(--font-body, 'Manrope', sans-serif)" }}>
                        {step.description}
                      </div>
                      <ProgressBar stepKey={active} />
                    </div>
                  ) : (
                    <button
                      onClick={() => handleClick(step.id)}
                      style={{ width: "100%", border: "none", background: "transparent", padding: "10px 0", textAlign: "left", fontFamily: "inherit", cursor: "pointer", transition: "all .3s ease" }}
                      onMouseEnter={e => { (e.currentTarget.querySelector(".step-title") as HTMLElement).style.color = C.green; }}
                      onMouseLeave={e => { (e.currentTarget.querySelector(".step-title") as HTMLElement).style.color = isDone ? C.inkMid : C.inkLight; }}
                    >
                      <div style={{ fontSize: 9, fontWeight: 800, letterSpacing: "1px", color: C.inkLight, marginBottom: 2, fontFamily: "var(--font-mono, 'Space Mono', monospace)", textTransform: "uppercase" }}>{step.tag}</div>
                      <div className="step-title" style={{ fontSize: 15, fontWeight: isDone ? 800 : 600, color: isDone ? C.inkMid : C.inkLight, transition: "color .25s ease", fontFamily: "var(--font-display, 'Stojam', sans-serif)", textTransform: "uppercase" }}>
                        {step.title}
                      </div>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Right: Visual Card (45%) ── */}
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
            {/* Top stripe accent */}
            <div style={{ position: "absolute", top: 0, left: "10%", right: "10%", height: 5, borderRadius: "0 0 10px 10px", background: `linear-gradient(90deg, ${C.green}, ${C.greenLight}, ${C.green})`, zIndex: 5 }} />

            {/* Background glow using lightweight radial gradient instead of runtime blur filter */}
            <div style={{ position: "absolute", width: 220, height: 220, borderRadius: "50%", top: -80, right: -80, background: `radial-gradient(circle, ${C.green}35 0%, transparent 70%)`, pointerEvents: "none" }} />

            {/* Visual */}
            <div key={visualKey} style={{ position: "relative", flex: 1, minHeight: 0, zIndex: 2, display: "flex", alignItems: "center", justifyContent: "center", padding: "16px 8px", animation: "visualEnter .45s cubic-bezier(.16,1,.3,1) both", willChange: "transform, opacity" }}>
              {activeStep.visual}
            </div>

            {/* Footer */}
            <div style={{ position: "relative", zIndex: 2, background: C.cream, borderTop: `2px solid ${C.border}55`, padding: "14px 20px", flexShrink: 0 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 800, color: C.ink, letterSpacing: "-0.2px" }}>{activeStep.title}</div>
                  <div style={{ marginTop: 3, fontSize: 8, fontWeight: 900, letterSpacing: "1.2px", color: C.green }}>{activeStep.tag} — KARMA BUMI</div>
                </div>
                <div style={{ display: "flex", gap: 5 }}>
                  {STEPS.map(step => (
                    <button
                      key={step.id}
                      onClick={() => handleClick(step.id)}
                      aria-label={`Buka langkah ${step.id}: ${step.title}`}
                      style={{ width: step.id === active ? 18 : 6, height: 6, borderRadius: 99, border: "none", padding: 0, cursor: "pointer", background: step.id === active ? C.green : C.greenPale, border: `1.5px solid ${C.border}`, boxShadow: step.id === active ? `0 2px 0 ${C.greenDark}` : "none", transition: "all .35s cubic-bezier(.34,1.56,.64,1)" } as React.CSSProperties}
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