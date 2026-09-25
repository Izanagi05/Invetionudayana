import React, {
  useEffect,
  useRef,
  useState,
} from "react";

/* ============================================================================
   ASSETS — public/mascot/*.png
============================================================================ */

const SPRITES = {
  idle:    "/mascot/idle.png",
  idle2:   "/mascot/idle2.png",
  senang:  "/mascot/senang.png",
  bingung: "/mascot/bingung.png",
  sedih:   "/mascot/sedih.png",
  pose:    "/mascot/pose.png",
  marah:   "/mascot/marah.png",
} as const;

/* ============================================================================
   TYPES
============================================================================ */

type EmotionKey = keyof typeof SPRITES;

interface Step {
  emotion: EmotionKey;
  text: string;
  ms: number;
}

/* ============================================================================
   AUTO PLAY SEQUENCE
============================================================================ */

const SEQUENCE: Step[] = [
  { emotion: "idle",    text: "Hei! Siap menemanimu hari ini.",           ms: 2400 },
  { emotion: "idle2",   text: "Hmm… lagi mikirin sesuatu nih.",            ms: 2200 },
  { emotion: "senang",  text: "Yeay! Kamu keren banget, aku ikutan senang!", ms: 2600 },
  { emotion: "pose",    text: "Gimana? Kece kan? Ini pose andalanku!",      ms: 2400 },
  { emotion: "bingung", text: "Eh… aku kurang ngerti. Bisa dijelasin lagi?", ms: 2800 },
  { emotion: "sedih",   text: "Aduh… jangan nyerah ya. Aku di sini kok.",  ms: 2800 },
  { emotion: "marah",   text: "Hei! Jangan sembarangan ya. Aku serius nih!", ms: 2600 },
];

/* ============================================================================
   MOTION CLASS
============================================================================ */

const MOTION: Record<EmotionKey, string> = {
  idle:    "m-idle",
  idle2:   "m-idle2",
  senang:  "m-senang",
  bingung: "m-bingung",
  sedih:   "m-sedih",
  pose:    "m-pose",
  marah:   "m-marah",
};

/* ============================================================================
   PROPS
============================================================================ */

export interface PlantMascotProps {
  spriteWidth?: number;
  forceEmotion?: EmotionKey;
  forceLine?: string;
  className?: string;
}

/* ============================================================================
   SPARKLE
============================================================================ */

function Sparkle({
  size = 16,
  style,
}: {
  size?: number;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      style={style}
      aria-hidden="true"
    >
      <path
        d="M8 0 L9.2 6.8 L16 8 L9.2 9.2 L8 16 L6.8 9.2 L0 8 L6.8 6.8 Z"
        fill="#F5C842"
      />
    </svg>
  );
}

/* ============================================================================
   DEED CARD
============================================================================ */

export interface DeedCardProps {
  category?: string;
  title?: string;
  value?: number;
  badgeColor?: string;
  icon?: React.ReactNode;
  cta?: string;
  onDragToPlate?: () => void;
  className?: string;
}

export function DeedCard({
  category = "EARTH DEED",
  title = "PLANT A TREE",
  value = 18,
  badgeColor = "#6EC6F0",
  icon,
  cta = "drag to plate ↗",
  onDragToPlate,
  className = "",
}: DeedCardProps) {
  return (
    <div className={`deed-card-root ${className}`}>
      <div className="deed-card-back" aria-hidden="true" />
      <div
        className="deed-card-front"
        draggable
        onDragEnd={onDragToPlate}
        onClick={onDragToPlate}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") onDragToPlate?.();
        }}
      >
        <div className="deed-card-corner-glow" />
        <div className="deed-category">{category}</div>
        <div className="deed-title">{title}</div>
        <div className="deed-bottom-row">
          <div className="deed-badge" style={{ background: badgeColor }}>+{value}</div>
          {icon && <div className="deed-icon-wrap">{icon}</div>}
        </div>
        <div className="deed-cta">{cta}</div>
      </div>
      <Sparkle size={18} style={{ position:"absolute", top:-14, right:-18, animation:"sparklePop 2.4s ease-in-out infinite" }} />
      <Sparkle size={11} style={{ position:"absolute", bottom:14, left:-16, animation:"sparklePop 3.1s ease-in-out infinite .6s", opacity:0.7 }} />
      <style>{`
        .deed-card-root { position:relative; display:inline-block; cursor:grab; }
        .deed-card-root:active { cursor:grabbing; }
        .deed-card-back { position:absolute; inset:0; transform:translate(7px,7px); background:#4e9b7c; border:2px solid #174f42; border-radius:7px; z-index:0; }
        .deed-card-front { position:relative; min-height:145px; padding:14px 14px 12px; background:linear-gradient(135deg,#fffef0 0%,#f4f3d7 100%); border:2px solid #174f42; border-radius:7px; box-sizing:border-box; overflow:hidden; box-shadow:0 4px 0 rgba(23,79,66,.08); z-index:1; transition:transform .18s cubic-bezier(.16,1,.3,1),box-shadow .18s ease; }
        .deed-card-root:hover .deed-card-front { transform:translateY(-4px) rotate(-1deg); box-shadow:0 8px 0 rgba(23,79,66,.10),0 14px 22px rgba(20,70,50,.14); }
        .deed-card-corner-glow { position:absolute; width:34px; height:34px; border-radius:50%; background:rgba(91,180,139,.12); right:-13px; top:-13px; pointer-events:none; }
        .deed-category { display:inline-flex; align-items:center; padding:4px 9px; border-radius:999px; background:#b9dfa9; color:#174f42; font-size:clamp(7px,.65vw,9px); font-weight:900; letter-spacing:1px; text-transform:uppercase; margin-bottom:7px; }
        .deed-title { color:#145648; font-size:clamp(15px,1.45vw,21px); line-height:1.02; font-weight:950; letter-spacing:-0.5px; text-transform:uppercase; padding-right:3px; min-height:24px; }
        .deed-bottom-row { display:flex; align-items:flex-end; justify-content:space-between; gap:8px; margin-top:7px; }
        .deed-badge { display:inline-flex; align-items:center; padding:4px 10px 5px; border-radius:999px; color:#176050; font-size:clamp(13px,1.2vw,18px); line-height:1; font-weight:900; letter-spacing:-0.5px; }
        .deed-icon-wrap { display:flex; align-items:center; justify-content:center; font-size:34px; line-height:1; }
        .deed-cta { margin-top:7px; color:#58978a; font-size:clamp(8px,.72vw,10px); font-weight:700; letter-spacing:0.2px; }
        @keyframes sparklePop {
          0%,100% { transform:scale(1) rotate(0deg); opacity:1; }
          40%     { transform:scale(1.3) rotate(20deg); opacity:.85; }
          70%     { transform:scale(.85) rotate(-10deg); opacity:1; }
        }
      `}</style>
    </div>
  );
}

/* ============================================================================
   PLANT MASCOT
============================================================================ */

export default function PlantMascot({
  spriteWidth = 500,
  forceEmotion,
  forceLine,
  className = "",
}: PlantMascotProps) {

  /* --------------------------------------------------------------------------
     STATE
  -------------------------------------------------------------------------- */

  const [src,           setSrc]           = useState(SPRITES.idle);
  const [motionClass,   setMotionClass]   = useState(MOTION.idle);
  const [line,          setLine]          = useState("");
  const [transitionKey, setTransitionKey] = useState(0);

  /* --------------------------------------------------------------------------
     REFS
  -------------------------------------------------------------------------- */

  const typeRef    = useRef<ReturnType<typeof setInterval> | null>(null);
  const seqTimeout = useRef<ReturnType<typeof setTimeout>  | null>(null);
  const seqIdxRef  = useRef(1);
  const lockedRef  = useRef(false);

  /* --------------------------------------------------------------------------
     TYPEWRITER
  -------------------------------------------------------------------------- */

  function typeText(text: string) {
    if (typeRef.current) { clearInterval(typeRef.current); typeRef.current = null; }
    setLine("");
    if (!text) return;
    let i = 0;
    typeRef.current = setInterval(() => {
      i += 1;
      setLine(text.slice(0, i));
      if (i >= text.length && typeRef.current) { clearInterval(typeRef.current); typeRef.current = null; }
    }, 22);
  }

  /* --------------------------------------------------------------------------
     APPLY EMOTION
  -------------------------------------------------------------------------- */

  function applyEmotion(emotion: EmotionKey, text: string) {
    setSrc(SPRITES[emotion]);
    setMotionClass(MOTION[emotion]);
    typeText(text);
    setTransitionKey((prev) => prev + 1);
  }

  /* --------------------------------------------------------------------------
     SCHEDULE NEXT
  -------------------------------------------------------------------------- */

  function scheduleNext(idx: number, delay: number) {
    if (seqTimeout.current) clearTimeout(seqTimeout.current);
    seqTimeout.current = setTimeout(() => {
      if (lockedRef.current) return;
      const step = SEQUENCE[idx];
      applyEmotion(step.emotion, step.text);
      const next = (idx + 1) % SEQUENCE.length;
      seqIdxRef.current = next;
      scheduleNext(next, step.ms);
    }, delay);
  }

  /* --------------------------------------------------------------------------
     INITIAL MOUNT
  -------------------------------------------------------------------------- */

  useEffect(() => {
    const first = SEQUENCE[0];
    applyEmotion(first.emotion, first.text);
    seqIdxRef.current = 1;
    scheduleNext(1, first.ms);
    return () => {
      if (seqTimeout.current) clearTimeout(seqTimeout.current);
      if (typeRef.current)    clearInterval(typeRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* --------------------------------------------------------------------------
     FORCE EMOTION
  -------------------------------------------------------------------------- */

  useEffect(() => {
    if (!forceEmotion) {
      lockedRef.current = false;
      if (seqTimeout.current) clearTimeout(seqTimeout.current);
      const cur  = seqIdxRef.current;
      const prev = (cur - 1 + SEQUENCE.length) % SEQUENCE.length;
      scheduleNext(cur, SEQUENCE[prev].ms);
      return;
    }
    lockedRef.current = true;
    if (seqTimeout.current) clearTimeout(seqTimeout.current);
    const found = SEQUENCE.find((s) => s.emotion === forceEmotion) ?? SEQUENCE[0];
    applyEmotion(forceEmotion, forceLine ?? found.text);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [forceEmotion, forceLine]);

  /* --------------------------------------------------------------------------
     RENDER
  -------------------------------------------------------------------------- */

  return (
    <div className={`mascot-wrap ${className}`}>

      {/* ======================================================================
          MESSAGE ZONE — kanan atas
          Mascot ada di kiri-bawah, bubble di kanan-atas,
          speech dots menjembatani keduanya.
      ====================================================================== */}

      <div
        key={`msg-${transitionKey}`}
        className="mascot-message-zone"
      >

        {/* Sparkle di pojok kanan atas bubble */}
        <Sparkle
          size={16}
          style={{
            position: "absolute",
            top: 8,
            right: 18,
            animation: "sparkleSpin 3s ease-in-out infinite",
            zIndex: 30,
          }}
        />

        {/* Speech Card */}
        <div className="mascot-message-card">
          <div className="mascot-message-back" aria-hidden="true" />
          <div className="mascot-message-front">
            <div className="mascot-message-corner" aria-hidden="true" />
            <div className="mascot-message-text">
              {line}
              <span className="mascot-caret" aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* ------------------------------------------------------------------
            SPEECH DOTS
            Keluar dari kiri-bawah kartu, mengarah diagonal ke kiri-bawah
            menuju kepala maskot yang ada di sisi kiri.
        ------------------------------------------------------------------ */}
        <div className="mascot-speech-dots" aria-hidden="true">
          <span className="speech-dot speech-dot-large" />
          <span className="speech-dot speech-dot-small" />
        </div>

      </div>


      {/* ======================================================================
          MASCOT STAGE — kiri bawah
      ====================================================================== */}

      <div className="mascot-stage">
        <div className="mascot-glow" />
        <div className="mascot-rig">
          <img
            key={`sprite-${transitionKey}`}
            src={src}
            alt=""
            className={["mascot-sprite", motionClass].join(" ")}
            style={{ width: spriteWidth, height: "auto" }}
          />
        </div>
      </div>


      {/* ======================================================================
          STYLES
      ====================================================================== */}

      <style>{`

        /* ================================================================
           WRAPPER
           Layout: mascot absolute kiri-bawah, bubble absolute kanan-atas.
           Bukan flex-column lagi — keduanya overlap dalam satu kanvas.
        ================================================================ */

        .mascot-wrap {
          position: relative;
          width: 100%;
          max-width: 500px;
          margin-inline: auto;

          /* Tinggi total = tinggi stage + sedikit overlap dengan bubble */
          height: 450px;

          font-family:
            "Segoe UI", system-ui, -apple-system,
            BlinkMacSystemFont, sans-serif;
        }


        /* ================================================================
           MESSAGE ZONE
           Posisi: kanan-atas wrapper
        ================================================================ */

        .mascot-message-zone {
          position: absolute;
          right: 0;
          top: 16px;

          /* Lebar = card (305px) + padding kanan (24px) + sedikit ekstra */
          width: 345px;

          /* Tinggi = kartu (145px) + back-offset (7px) + dots (36px) + buffer */
          height: 200px;

          display: flex;
          justify-content: flex-end;
          align-items: flex-start;
          padding-right: 24px;
          box-sizing: border-box;
          z-index: 20;

          animation: messageZoneIn .65s cubic-bezier(.16,1,.3,1) both;
        }


        /* ================================================================
           MESSAGE CARD WRAPPER
        ================================================================ */

        .mascot-message-card {
          position: relative;
          width: 305px;
          min-height: 145px;
          transform: rotate(-3.5deg);
          transform-origin: center center;
          animation: messageCardFloat 5s ease-in-out infinite;
        }


        /* ================================================================
           MESSAGE BACK
        ================================================================ */

        .mascot-message-back {
          position: absolute;
          inset: 0;
          transform: translate(7px, 7px);
          background: #4e9b7c;
          border: 2px solid #174f42;
          border-radius: 7px;
          z-index: 0;
        }


        /* ================================================================
           MESSAGE FRONT
        ================================================================ */

        .mascot-message-front {
          position: relative;
          min-height: 145px;
          padding: 14px 14px 12px;
          background: linear-gradient(135deg, #fffef0 0%, #f4f3d7 100%);
          border: 2px solid #174f42;
          border-radius: 7px;
          box-sizing: border-box;
          overflow: hidden;
          box-shadow: 0 4px 0 rgba(23,79,66,.08);
          z-index: 1;
        }


        /* ================================================================
           CORNER GLOW
        ================================================================ */

        .mascot-message-corner {
          position: absolute;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: rgba(91,180,139,.12);
          right: -13px;
          top: -13px;
          pointer-events: none;
        }


        /* ================================================================
           MESSAGE TEXT
        ================================================================ */

        .mascot-message-text {
          position: relative;
          z-index: 2;
          width: 100%;
          min-height: 117px;
          box-sizing: border-box;
          color: #145648;
          font-size: 17px;
          line-height: 1.42;
          font-weight: 700;
          letter-spacing: -0.15px;
          overflow-wrap: break-word;
          text-align: left;
        }


        /* ================================================================
           CARET
        ================================================================ */

        .mascot-caret {
          display: inline-block;
          width: 5px;
          height: 15px;
          margin-left: 4px;
          vertical-align: -2px;
          border-radius: 999px;
          background: #174f42;
          animation: blink .9s steps(1) infinite;
        }


        /* ================================================================
           SPEECH DOTS
           Kalkulasi posisi dalam .mascot-message-zone (width: 345px):
             • card left edge = 345 - 24(padding) - 305(card) = 16px dari kiri zone
             • card bottom    = min-height 145px + back offset 7px = 152px dari atas zone
           Dots muncul di kiri-bawah kartu → diagonal ke kiri-bawah (arah maskot).
        ================================================================ */

        .mascot-speech-dots {
          position: absolute;
          left: 16px;   /* sejajar kiri kartu */
          top: 152px;   /* tepat di bawah kartu */
          width: 36px;
          height: 44px;
          pointer-events: none;
          z-index: 15;
        }

        .speech-dot {
          position: absolute;
          display: block;
          border-radius: 50%;
          background: #f4f3d7;
          border: 2px solid #174f42;
          box-shadow: 2px 3px 0 rgba(23,79,66,.12);
          animation: speechDotFloat 2.7s ease-in-out infinite;
        }

        /* Besar — dekat kartu (kanan-atas dalam grup dot) */
        .speech-dot-large {
          width: 13px;
          height: 13px;
          right: 2px;
          top: 0;
        }

        /* Kecil — jauh dari kartu, menuju maskot (kiri-bawah dalam grup dot) */
        .speech-dot-small {
          width: 8px;
          height: 8px;
          left: 0;
          top: 24px;
          animation-delay: .15s;
        }


        /* ================================================================
           STAGE
           Posisi: kiri-bawah wrapper, di belakang bubble (z-index lebih kecil)
        ================================================================ */

        .mascot-stage {
          position: absolute;
          left: 0;
          bottom: 0;
          width: 265px;
          height: 330px;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          overflow: visible;
          z-index: 10;
        }


        /* ================================================================
           GLOW
        ================================================================ */

        .mascot-glow {
          position: absolute;
          left: 50%;
          bottom: 10px;
          width: 180px;
          height: 44px;
          transform: translateX(-50%);
          background: radial-gradient(
            ellipse at center,
            rgba(71,137,100,.18),
            transparent 68%
          );
          filter: blur(8px);
          animation: glowPulse 3.2s ease-in-out infinite;
          pointer-events: none;
        }


        /* ================================================================
           RIG
        ================================================================ */

        .mascot-rig {
          position: relative;
          display: flex;
          align-items: flex-end;
          justify-content: center;
        }


        /* ================================================================
           SPRITE
        ================================================================ */

        .mascot-sprite {
          display: block;
          image-rendering: -webkit-optimize-contrast;
          filter: drop-shadow(0 15px 19px rgba(31,79,61,.18));
          transform-origin: 50% 92%;
          will-change: transform;
          /* Jangan overflow stage */
          max-width: 100%;
        }


        /* ================================================================
           MOTION
        ================================================================ */

        .m-idle    { animation: bobSlow        3.4s ease-in-out infinite; }
        .m-idle2   { animation: bobSlow        4.2s ease-in-out infinite; }
        .m-senang  { animation: happyHop       .72s cubic-bezier(.3,.9,.4,1) infinite; }
        .m-bingung { animation: confusedWobble 2.8s ease-in-out infinite; }
        .m-sedih   { animation: sadDroop       4.4s ease-in-out infinite; }
        .m-pose    { animation: poseLean       3.8s ease-in-out infinite; }
        .m-marah   { animation: angryShake     .20s linear infinite; }


        /* ================================================================
           KEYFRAMES
        ================================================================ */

        @keyframes messageZoneIn {
          0%   { opacity:0; transform:translate(12px,10px) scale(.86); }
          55%  { opacity:1; transform:translate(-2px,-2px) scale(1.02); }
          100% { opacity:1; transform:translate(0,0) scale(1); }
        }

        @keyframes messageCardFloat {
          0%,100% { transform:rotate(-3.5deg) translateY(0); }
          50%     { transform:rotate(-2.2deg) translateY(-4px); }
        }

        @keyframes speechDotFloat {
          0%,100% { transform:translateY(0) scale(1); }
          50%     { transform:translateY(-3px) scale(1.05); }
        }

        @keyframes blink {
          0%,49%   { opacity:1; }
          50%,100% { opacity:0; }
        }

        @keyframes glowPulse {
          0%,100% { opacity:.40; transform:translateX(-50%) scaleX(.92); }
          50%     { opacity:.80; transform:translateX(-50%) scaleX(1.05); }
        }

        @keyframes bobSlow {
          0%,100% { transform:translateY(0); }
          50%     { transform:translateY(-11px); }
        }

        @keyframes happyHop {
          0%   { transform:translateY(0)    scale(1.05,.95); }
          28%  { transform:translateY(-29px) scale(.94,1.08); }
          52%  { transform:translateY(0)    scale(1.09,.92); }
          72%  { transform:translateY(-8px) scale(.98,1.03); }
          100% { transform:translateY(0)    scale(1,1); }
        }

        @keyframes confusedWobble {
          0%,100% { transform:rotate(0deg); }
          20%     { transform:rotate(-5deg); }
          40%     { transform:rotate(5deg); }
          60%     { transform:rotate(-3deg); }
          80%     { transform:rotate(2deg); }
        }

        @keyframes sadDroop {
          0%,100% { transform:translateY(6px)  rotate(-1.5deg) scale(1,.98); }
          50%     { transform:translateY(12px) rotate(1.5deg)  scale(1,.96); }
        }

        @keyframes poseLean {
          0%,100% { transform:rotate(-3deg) translateY(0); }
          50%     { transform:rotate(3deg)  translateY(-8px); }
        }

        @keyframes angryShake {
          0%,100% { transform:translate(0,0); }
          25%     { transform:translate(-2px,1px); }
          50%     { transform:translate(1px,-1px); }
          75%     { transform:translate(2px,-1px); }
        }

        @keyframes sparkleSpin {
          0%,100% { transform:scale(1) rotate(0deg);    opacity:1; }
          45%     { transform:scale(1.3) rotate(22deg); opacity:.8; }
          70%     { transform:scale(.8) rotate(-12deg); opacity:1; }
        }


        /* ================================================================
           MOBILE  ≤ 480px
        ================================================================ */

        @media (max-width: 480px) {

          .mascot-wrap {
            height: 390px;
          }

          /* Bubble lebih kecil, tetap kanan-atas */
          .mascot-message-zone {
            width: 270px;
            height: 170px;
            top: 10px;
            padding-right: 14px;
          }

          .mascot-message-card {
            width: 242px;
            min-height: 120px;
          }

          .mascot-message-front {
            min-height: 120px;
            padding: 13px 13px 10px;
          }

          .mascot-message-text {
            min-height: 94px;
            font-size: 14px;
            line-height: 1.45;
          }

          /*
            Dots: zone(270) - padding(14) - card(242) = 14px dari kiri
                  card bottom: 120 + 7 = 127px
          */
          .mascot-speech-dots {
            left: 14px;
            top: 127px;
          }

          /* Maskot lebih kecil di mobile */
          .mascot-stage {
            width: 200px;
            height: 265px;
          }

          .mascot-glow {
            width: 140px;
            height: 36px;
          }
        }


        /* ================================================================
           REDUCED MOTION
        ================================================================ */

        @media (prefers-reduced-motion: reduce) {
          .mascot-message-zone,
          .mascot-message-card,
          .mascot-message-back,
          .mascot-speech-dots,
          .speech-dot,
          .mascot-sprite,
          .mascot-glow,
          .mascot-caret,
          .deed-card-front {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}