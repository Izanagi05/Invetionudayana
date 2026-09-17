import { useMemo } from "react";

interface HomeKarmaScaleProps {
  tiltDeg: number;
  isSubmitting?: boolean;
  activeSinDebt?: number;
}

export default function HomeKarmaScale({
  tiltDeg,
  isSubmitting = false,
  activeSinDebt = 0,
}: HomeKarmaScaleProps) {
  // Clamp tilt within sensible limits for aesthetic balance
  const displayTilt = useMemo(() => {
    return Math.max(-18, Math.min(18, tiltDeg));
  }, [tiltDeg]);

  // Calculate plate offsets based on tilt
  const radians = (displayTilt * Math.PI) / 180;
  const beamHalfLength = 160;
  const leftDrop = Math.sin(radians) * beamHalfLength;
  const rightRise = -leftDrop;

  return (
    <div className="home-scale-container" aria-label="Visual Timbangan Karma">
      {/* Subtle organic ambient glow */}
      <div className="home-scale-glow" />

      {/* Floating organic nature particles */}
      <div className="home-scale-particles" aria-hidden="true">
        <span className="scale-leaf leaf-1">🍃</span>
        <span className="scale-leaf leaf-2">🌱</span>
        <span className="scale-leaf leaf-3">✨</span>
      </div>

      <svg
        viewBox="0 0 500 480"
        className={`home-scale-svg ${isSubmitting ? "is-weighing" : ""}`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="beamGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#76c86d" />
            <stop offset="50%" stopColor="#4f9f4c" />
            <stop offset="100%" stopColor="#2e642d" />
          </linearGradient>

          <linearGradient id="plateEarthGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#89d784" />
            <stop offset="100%" stopColor="#58a855" />
          </linearGradient>

          <linearGradient id="plateSinGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f5b86b" />
            <stop offset="100%" stopColor="#d97738" />
          </linearGradient>

          <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#0c2010" floodOpacity="0.25" />
          </filter>

          <filter id="weightGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="0" stdDeviation="8" floodColor="#f5a623" floodOpacity="0.6" />
          </filter>
        </defs>

        {/* Base Shadow */}
        <ellipse cx="250" cy="445" rx="140" ry="18" fill="#142617" opacity="0.22" />

        {/* Central Stand / Pedestal */}
        <g filter="url(#softShadow)">
          {/* Base bottom */}
          <rect x="175" y="420" width="150" height="24" rx="12" fill="#2d5732" stroke="#1d3b20" strokeWidth="3" />
          <rect x="190" y="412" width="120" height="12" rx="6" fill="#4f9f4c" />
          
          {/* Main vertical column */}
          <path
            d="M 238 160 L 262 160 L 268 415 L 232 415 Z"
            fill="url(#beamGrad)"
            stroke="#1d3b20"
            strokeWidth="3"
          />
          <line x1="250" y1="168" x2="250" y2="410" stroke="#8ae280" strokeWidth="2" opacity="0.6" strokeDasharray="6 4" />
          
          {/* Center fulcrum pivot hub */}
          <circle cx="250" cy="155" r="22" fill="#214224" stroke="#8ae280" strokeWidth="3.5" />
          <circle cx="250" cy="155" r="9" fill="#8ae280" />
          <circle cx="250" cy="155" r="3" fill="#1d3b20" />
        </g>

        {/* Rotating Beam Assembly */}
        <g
          style={{
            transformOrigin: "250px 155px",
            transform: `rotate(${displayTilt}deg)`,
            transition: isSubmitting ? "transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)" : "transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)",
          }}
        >
          {/* The main wooden/metal beam */}
          <rect
            x="80"
            y="148"
            width="340"
            height="14"
            rx="7"
            fill="url(#beamGrad)"
            stroke="#1d3b20"
            strokeWidth="3"
            filter="url(#softShadow)"
          />

          {/* Left hanging ring (Earth / Balance side) */}
          <circle cx="100" cy="155" r="7" fill="#8ae280" stroke="#1d3b20" strokeWidth="2.5" />

          {/* Right hanging ring (Sin / Burden side) */}
          <circle cx="400" cy="155" r="7" fill={activeSinDebt > 0 ? "#f5a623" : "#8ae280"} stroke="#1d3b20" strokeWidth="2.5" />

          {/* Scale pointer / needle */}
          <polygon points="248,155 252,155 250,95" fill="#f5c242" stroke="#1d3b20" strokeWidth="1.5" />
        </g>

        {/* LEFT PLATE (Earth / Pure Deeds) */}
        <g
          style={{
            transform: `translate(0px, ${leftDrop}px)`,
            transition: isSubmitting ? "transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)" : "transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)",
          }}
        >
          {/* Hanging cords */}
          <line x1="100" y1="162" x2="60" y2="285" stroke="#325b36" strokeWidth="2" />
          <line x1="100" y1="162" x2="140" y2="285" stroke="#325b36" strokeWidth="2" />
          <line x1="100" y1="162" x2="100" y2="285" stroke="#325b36" strokeWidth="1.5" strokeDasharray="3 3" />

          {/* Plate bowl */}
          <path
            d="M 50 285 Q 100 325 150 285 Z"
            fill="url(#plateEarthGrad)"
            stroke="#1d3b20"
            strokeWidth="3"
            filter="url(#softShadow)"
          />
          <ellipse cx="100" cy="285" rx="50" ry="8" fill="#a4e89e" stroke="#1d3b20" strokeWidth="2.5" />

          {/* Living sprout / leaves on earth plate */}
          <g transform="translate(100, 275)">
            <path d="M 0 0 Q -10 -15 -18 -8 Q -10 -3 0 0" fill="#2d6a31" />
            <path d="M 0 0 Q 10 -18 18 -10 Q 10 -3 0 0" fill="#449e49" />
            <path d="M 0 0 L 0 -12" stroke="#1d3b20" strokeWidth="2" />
          </g>
          <text
            x="100"
            y="340"
            textAnchor="middle"
            fill="#2d5732"
            style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", fontFamily: "monospace" }}
          >
            BUMI SEIMBANG
          </text>
        </g>

        {/* RIGHT PLATE (Dosa Lingkungan / Sin Burden) */}
        <g
          style={{
            transform: `translate(0px, ${rightRise}px)`,
            transition: isSubmitting ? "transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)" : "transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)",
          }}
        >
          {/* Hanging cords */}
          <line x1="400" y1="162" x2="360" y2="285" stroke="#5a3d22" strokeWidth="2" />
          <line x1="400" y1="162" x2="440" y2="285" stroke="#5a3d22" strokeWidth="2" />
          <line x1="400" y1="162" x2="400" y2="285" stroke="#5a3d22" strokeWidth="1.5" strokeDasharray="3 3" />

          {/* Plate bowl */}
          <path
            d="M 350 285 Q 400 325 450 285 Z"
            fill="url(#plateSinGrad)"
            stroke="#452712"
            strokeWidth="3"
            filter={activeSinDebt > 0 ? "url(#weightGlow)" : "url(#softShadow)"}
          />
          <ellipse cx="400" cy="285" rx="50" ry="8" fill="#fbd198" stroke="#452712" strokeWidth="2.5" />

          {/* Burden stones / weights on sin plate */}
          <g transform="translate(400, 275)">
            <ellipse cx="0" cy="2" rx="18" ry="8" fill="#543621" stroke="#2d1d12" strokeWidth="1.5" />
            <ellipse cx="-7" cy="-5" rx="12" ry="6" fill="#784f33" stroke="#2d1d12" strokeWidth="1.5" />
            <ellipse cx="8" cy="-6" rx="10" ry="5" fill="#664128" stroke="#2d1d12" strokeWidth="1.5" />
          </g>
          <text
            x="400"
            y="340"
            textAnchor="middle"
            fill="#8a4b18"
            style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", fontFamily: "monospace" }}
          >
            BEBAN DOSA
          </text>
        </g>
      </svg>

      {/* Scale status footer tag */}
      <div className="home-scale-badge">
        <span className="scale-pulse-dot" />
        <span>TIMBANGAN AKTIF</span>
      </div>
    </div>
  );
}
