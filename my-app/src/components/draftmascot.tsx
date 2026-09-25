import React, {
  useEffect,
  useRef,
  useState,
  useCallback,
} from "react";

/* ============================================================================
   ASSETS — sprite PNG dari public/mascot/
   Path: my-app/public/mascot/*.png
   File: idle.png, idle2.png, senang.png, bingung.png, sedih.png, pose.png, marah.png
============================================================================ */

const spriteIdle    = "/mascot/idle.png";
const spriteIdle2   = "/mascot/idle2.png";
const spriteSenang  = "/mascot/senang.png";
const spriteBingung = "/mascot/bingung.png";
const spriteSedih   = "/mascot/sedih.png";
const spritePose    = "/mascot/pose.png";
const spriteMarah   = "/mascot/marah.png";

/* ============================================================================
   TYPES
============================================================================ */

export type EmotionKey =
  | "idle"
  | "idle2"
  | "senang"
  | "bingung"
  | "sedih"
  | "pose"
  | "marah";

interface EmotionDef {
  src: string;
  label: string;
  line: string;
  motionClass: string;
}

/* ============================================================================
   EMOTION MAP
============================================================================ */

const EMOTIONS: Record<EmotionKey, EmotionDef> = {
  idle: {
    src: spriteIdle,
    label: "Idle",
    line: "Hei! Siap menemanimu hari ini.",
    motionClass: "m-idle",
  },
  idle2: {
    src: spriteIdle2,
    label: "Idle 2",
    line: "Hmm… kamu mau ngapain nih?",
    motionClass: "m-idle2",
  },
  senang: {
    src: spriteSenang,
    label: "Senang",
    line: "Yeay! Itu luar biasa! Kamu keren banget!",
    motionClass: "m-senang",
  },
  bingung: {
    src: spriteBingung,
    label: "Bingung",
    line: "Eh… tunggu, aku kurang ngerti nih. Bisa dijelasin lagi?",
    motionClass: "m-bingung",
  },
  sedih: {
    src: spriteSedih,
    label: "Sedih",
    line: "Aduh… jangan nyerah ya. Aku di sini kok.",
    motionClass: "m-sedih",
  },
  pose: {
    src: spritePose,
    label: "Pose",
    line: "Gimana? Kece kan? Ini pose andalanku!",
    motionClass: "m-pose",
  },
  marah: {
    src: spriteMarah,
    label: "Marah",
    line: "Hei! Jangan sembarangan ya! Aku serius nih.",
    motionClass: "m-marah",
  },
};

const EMOTION_KEYS = Object.keys(EMOTIONS) as EmotionKey[];

/* ============================================================================
   SCRIPTED SEQUENCE
============================================================================ */

interface ScriptStep {
  emotion: EmotionKey;
  text: string;
  ms: number;
}

const SCRIPT: ScriptStep[] = [
  { emotion: "idle",    text: "Hei! Kenalin aku maskot kamu…",                   ms: 1600 },
  { emotion: "idle2",   text: "Kadang aku bisa diem dulu mikirin sesuatu.",       ms: 2200 },
  { emotion: "senang",  text: "Tapi kalau kamu berhasil, aku ikutan seneng!",     ms: 2600 },
  { emotion: "pose",    text: "Dan aku bisa pose kece kayak gini dong.",           ms: 2400 },
  { emotion: "bingung", text: "Kalau bingung, bilang aja — aku juga kadang bingung sih.", ms: 2800 },
  { emotion: "sedih",   text: "Kalau sedih… tenang, aku selalu ada buat kamu.",   ms: 2800 },
  { emotion: "marah",   text: "Tapi kalau kamu nakal… awas ya!",                  ms: 2600 },
  { emotion: "idle",    text: "Oke, sekarang giliranmu. Mau ngapain?",            ms: 2000 },
];

/* ============================================================================
   PROPS
============================================================================ */

export interface PlantMascotProps {
  /** Ukuran sprite dalam px (default 242) */
  spriteWidth?: number;
  /** Tampilkan tombol kontrol state (default true) */
  showControls?: boolean;
  /** Tampilkan tombol play sequence (default true) */
  showPlayButton?: boolean;
  /** Override state dari luar */
  forceEmotion?: EmotionKey;
  /** Custom speech line dari luar */
  forceLine?: string;
  className?: string;
}

/* ============================================================================
   COMPONENT
============================================================================ */

export default function PlantMascot({
  spriteWidth = 242,
  showControls = true,
  showPlayButton = true,
  forceEmotion,
  forceLine,
  className = "",
}: PlantMascotProps) {
  const [emotion, setEmotionState] = useState<EmotionKey>("idle");
  const [displayedLine, setDisplayedLine] = useState("");
  const [isPopping, setIsPopping] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const rigRef = useRef<HTMLDivElement>(null);
  const typeTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const prevEmotionRef = useRef<EmotionKey | null>(null);
  const leanTx = useRef(0);
  const leanTy = useRef(0);
  const leanCx = useRef(0);
  const leanCy = useRef(0);
  const rafRef = useRef<number | null>(null);

  /* ── TYPEWRITER ─────────────────────────────────────────── */
  const typeText = useCallback((text: string) => {
    if (typeTimerRef.current) clearInterval(typeTimerRef.current);
    setDisplayedLine("");
    let i = 0;
    typeTimerRef.current = setInterval(() => {
      i++;
      setDisplayedLine(text.slice(0, i));
      if (i >= text.length && typeTimerRef.current) {
        clearInterval(typeTimerRef.current);
      }
    }, 22);
  }, []);

  /* ── SET EMOTION ────────────────────────────────────────── */
  const setEmotion = useCallback(
    (name: EmotionKey, customLine?: string) => {
      if (name === prevEmotionRef.current) return;
      prevEmotionRef.current = name;
      setIsPopping(true);
      setTimeout(() => {
        setEmotionState(name);
        setIsPopping(false);
      }, 80);
      typeText(customLine ?? EMOTIONS[name].line);
    },
    [typeText]
  );

  /* ── EXTERNAL FORCE ─────────────────────────────────────── */
  useEffect(() => {
    if (forceEmotion) setEmotion(forceEmotion, forceLine);
  }, [forceEmotion, forceLine, setEmotion]);

  /* ── CURSOR FOLLOW ──────────────────────────────────────── */
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const rig = rigRef.current;
      if (!rig) return;
      const r = rig.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
      const dy = (e.clientY - (r.top  + r.height / 2)) / window.innerHeight;
      leanTx.current = Math.max(-1, Math.min(1, dx * 2.2));
      leanTy.current = Math.max(-1, Math.min(1, dy * 2.2));
    };

    window.addEventListener("pointermove", handlePointerMove);

    const follow = () => {
      leanCx.current += (leanTx.current - leanCx.current) * 0.08;
      leanCy.current += (leanTy.current - leanCy.current) * 0.08;
      if (rigRef.current) {
        rigRef.current.style.transform = `
          rotateY(${leanCx.current * 14}deg)
          rotateX(${-leanCy.current * 8}deg)
          translateX(${leanCx.current * 14}px)
        `;
      }
      rafRef.current = requestAnimationFrame(follow);
    };
    rafRef.current = requestAnimationFrame(follow);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (typeTimerRef.current) clearInterval(typeTimerRef.current);
    };
  }, []);

  /* ── PLAY SEQUENCE ──────────────────────────────────────── */
  const playSequence = useCallback(async () => {
    if (isPlaying) return;
    setIsPlaying(true);
    for (const step of SCRIPT) {
      prevEmotionRef.current = null; // force re-trigger even same state
      setEmotion(step.emotion, step.text);
      await new Promise<void>((res) => setTimeout(res, step.ms));
    }
    setIsPlaying(false);
  }, [isPlaying, setEmotion]);

  /* ── SPRITE & MOTION ────────────────────────────────────── */
  const def = EMOTIONS[emotion];
  const spriteClass = [
    "mascot-sprite",
    isPopping ? "m-pop" : def.motionClass,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={`mascot-wrap ${className}`}>

      {/* ── STAGE ─────────────────────────────────────── */}
      <div className="mascot-stage">
        <div className="mascot-glow" />
        <div className="mascot-rig" ref={rigRef}>
          <img
            src={def.src}
            alt={def.label}
            className={spriteClass}
            style={{ width: spriteWidth, height: "auto" }}
          />
        </div>
      </div>

      {/* ── SPEECH BUBBLE ─────────────────────────────── */}
      <div className="mascot-bubble" aria-live="polite">
        <span>{displayedLine}</span>
        <span className="mascot-caret" aria-hidden="true" />
      </div>

      {/* ── CONTROLS ──────────────────────────────────── */}
      {showControls && (
        <div className="mascot-controls">
          {EMOTION_KEYS.map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={emotion === key}
              onClick={() => {
                prevEmotionRef.current = null;
                setEmotion(key);
              }}
              className="mascot-btn"
            >
              {EMOTIONS[key].label}
            </button>
          ))}
        </div>
      )}

      {/* ── PLAY BUTTON ───────────────────────────────── */}
      {showPlayButton && (
        <button
          type="button"
          onClick={playSequence}
          disabled={isPlaying}
          className="mascot-play-btn"
        >
          {isPlaying ? "Memutar…" : "▶ Play Sequence"}
        </button>
      )}

      <p className="mascot-hint">Gerakkan kursor — dia mengikutimu</p>

      {/* ── STYLES ────────────────────────────────────── */}
      <style>{`
        /* ── ROOT ─────────────────────────────────── */
        .mascot-wrap {
          --void:   #0C091F;
          --deep:   #15102E;
          --peri:   #6B63A8;
          --silver: #C9CBD8;
          --cyan:   #35D6E5;
          --dim:    #6E6A8C;

          width: 100%;
          max-width: 560px;
          margin-inline: auto;
          font-family: ui-sans-serif, -apple-system, "Segoe UI", Roboto, sans-serif;
          color: var(--silver);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0;
        }

        /* ── STAGE ────────────────────────────────── */
        .mascot-stage {
          position: relative;
          width: 100%;
          height: 280px;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          perspective: 900px;
        }

        .mascot-glow {
          position: absolute;
          bottom: 18px;
          left: 50%;
          width: 240px;
          height: 54px;
          transform: translateX(-50%);
          background: radial-gradient(
            ellipse at center,
            rgba(53, 214, 229, .22),
            transparent 68%
          );
          filter: blur(7px);
          animation: glowPulse 3.2s ease-in-out infinite;
          pointer-events: none;
        }

        .mascot-rig {
          position: relative;
          transform-style: preserve-3d;
          will-change: transform;
          /* transition only for non-JS fallback; JS drives it via rAF */
        }

        /* ── SPRITE ───────────────────────────────── */
        .mascot-sprite {
          display: block;
          image-rendering: -webkit-optimize-contrast;
          filter: drop-shadow(0 18px 22px rgba(0,0,0,.55));
          transform-origin: 50% 92%;
          will-change: transform;
        }

        /* ── PER-EMOTION MOTION ───────────────────── */
        .m-idle    { animation: bobSlow  3.4s ease-in-out infinite; }
        .m-idle2   { animation: bobSlow  4.2s ease-in-out infinite; }
        .m-senang  { animation: hop      .54s cubic-bezier(.3,.9,.4,1) infinite; }
        .m-bingung { animation: wobble   2.8s ease-in-out infinite; }
        .m-sedih   { animation: droop    4.4s ease-in-out infinite; }
        .m-pose    { animation: lean     3.8s ease-in-out infinite; }
        .m-marah   { animation: tremble  .22s linear infinite; }

        /* squash-pop on state change */
        .m-pop { animation: pop .42s cubic-bezier(.2,1.5,.4,1) forwards; }

        /* ── KEYFRAMES ────────────────────────────── */
        @keyframes bobSlow {
          0%,100% { transform: translateY(0); }
          50%     { transform: translateY(-11px); }
        }
        @keyframes hop {
          0%   { transform: translateY(0)     scale(1.06,.94); }
          30%  { transform: translateY(-34px) scale(.94,1.08); }
          60%  { transform: translateY(0)     scale(1.08,.92); }
          100% { transform: translateY(0)     scale(1,1); }
        }
        @keyframes wobble {
          0%,100% { transform: rotate(0deg); }
          20%     { transform: rotate(-5deg); }
          40%     { transform: rotate(5deg); }
          60%     { transform: rotate(-3deg); }
          80%     { transform: rotate(2deg); }
        }
        @keyframes droop {
          0%,100% { transform: translateY(6px)  rotate(-1.5deg) scale(1,.98); }
          50%     { transform: translateY(12px) rotate( 1.5deg) scale(1,.96); }
        }
        @keyframes lean {
          0%,100% { transform: rotate(-3deg) translateY(0); }
          50%     { transform: rotate( 3deg) translateY(-8px); }
        }
        @keyframes tremble {
          0%,100% { transform: translate(0,0); }
          25%     { transform: translate(-2px, 1px); }
          75%     { transform: translate( 2px,-1px); }
        }
        @keyframes pop {
          0%   { transform: scale(1.18,.80) translateY(9px); }
          55%  { transform: scale(.94,1.08) translateY(-6px); }
          100% { transform: scale(1,1)      translateY(0); }
        }
        @keyframes glowPulse {
          0%,100% { opacity: .5; }
          50%     { opacity: 1; }
        }

        /* ── SPEECH BUBBLE ────────────────────────── */
        .mascot-bubble {
          position: relative;
          margin-top: 24px;
          width: min(92%, 420px);
          min-height: 62px;
          background: var(--deep);
          border: 1px solid rgba(107,99,168,.5);
          border-radius: 14px;
          padding: 14px 18px;
          font-size: 15px;
          line-height: 1.55;
          color: #E4E5EE;
        }
        .mascot-bubble::before {
          content: "";
          position: absolute;
          top: -7px; left: 50%;
          width: 12px; height: 12px;
          margin-left: -6px;
          background: var(--deep);
          border-left: 1px solid rgba(107,99,168,.5);
          border-top:  1px solid rgba(107,99,168,.5);
          transform: rotate(45deg);
        }
        .mascot-caret {
          display: inline-block;
          width: 7px; height: 16px;
          margin-left: 2px;
          background: var(--cyan);
          vertical-align: -2px;
          animation: blink .9s steps(1) infinite;
        }
        @keyframes blink {
          0%,49%  { opacity: 1; }
          50%,100% { opacity: 0; }
        }

        /* ── CONTROLS ─────────────────────────────── */
        .mascot-controls {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          justify-content: center;
          margin-top: 22px;
          width: 100%;
        }

        .mascot-btn {
          font: inherit;
          font-size: 11px;
          letter-spacing: .07em;
          text-transform: uppercase;
          color: var(--silver);
          background: transparent;
          border: 1px solid rgba(107,99,168,.45);
          border-radius: 999px;
          padding: 8px 15px;
          cursor: pointer;
          transition: border-color .18s, color .18s, background .18s;
        }
        .mascot-btn:hover {
          border-color: var(--cyan);
          color: #fff;
        }
        .mascot-btn[aria-pressed="true"] {
          background: rgba(53,214,229,.12);
          border-color: var(--cyan);
          color: var(--cyan);
        }
        .mascot-btn:focus-visible {
          outline: 2px solid var(--cyan);
          outline-offset: 2px;
        }

        /* ── PLAY BUTTON ──────────────────────────── */
        .mascot-play-btn {
          font: inherit;
          font-size: 13px;
          letter-spacing: .06em;
          margin-top: 14px;
          color: var(--cyan);
          background: transparent;
          border: 1px solid rgba(53,214,229,.6);
          border-radius: 999px;
          padding: 10px 24px;
          cursor: pointer;
          transition: background .18s, color .18s, border-color .18s;
        }
        .mascot-play-btn:hover:not(:disabled) {
          background: rgba(53,214,229,.1);
          border-color: var(--cyan);
        }
        .mascot-play-btn:disabled {
          opacity: .5;
          cursor: not-allowed;
        }
        .mascot-play-btn:focus-visible {
          outline: 2px solid var(--cyan);
          outline-offset: 2px;
        }

        /* ── HINT ─────────────────────────────────── */
        .mascot-hint {
          margin-top: 18px;
          font-size: 11px;
          letter-spacing: .1em;
          text-transform: uppercase;
          color: var(--dim);
          text-align: center;
        }

        /* ── REDUCED MOTION ───────────────────────── */
        @media (prefers-reduced-motion: reduce) {
          .mascot-sprite,
          .mascot-glow,
          .mascot-caret,
          [class*="m-"] {
            animation: none !important;
          }
          .mascot-rig {
            transition: none !important;
          }
        }
      `}</style>
    </div>
  );
}