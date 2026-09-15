// @ts-nocheck
import React, { useState, useEffect, useRef, useCallback } from "react";

const SIN_CARDS = [
  { id: "s1", label: "40 MIN SHOWER", karma: 15, detail: "Uses ~200L of water — 4× a normal shower.", rot: -5, dur: 6.5, delay: 0 },
  { id: "s2", label: "AC ON 24H",     karma: 30, detail: "Roughly 3kWh/day — burns coal equivalently.", rot: 4, dur: 8.2, delay: 1.4 },
  { id: "s3", label: "FOOD WASTE",    karma: 20, detail: "8% of global emissions come from food waste.", rot: -3, dur: 7.1, delay: 0.7 },
  { id: "s4", label: "PLASTIC BAG",   karma: 8,  detail: "Takes 500 years to decompose.", rot: 6, dur: 9.0, delay: 2.1 },
  { id: "s5", label: "LONG DRIVE",    karma: 25, detail: "Avg car emits 21lbs CO₂ per 100km driven.", rot: -2, dur: 7.6, delay: 0.3 },
];
const EARTH_CARDS = [
  { id: "e1", label: "PLANT A TREE", karma: 18, detail: "Absorbs ~22kg CO₂ per year when mature.", rot: 3, dur: 7.2, delay: 0.5 },
  { id: "e2", label: "BIKE TO WORK", karma: 12, detail: "Zero emissions, saves ~4kg CO₂ per 10km.", rot: -4, dur: 8.5, delay: 1.8 },
  { id: "e3", label: "SOLAR PANEL",  karma: 30, detail: "Offsets ~1 tonne CO₂/year on avg roof.", rot: 2, dur: 6.8, delay: 0.9 },
  { id: "e4", label: "NO MEAT DAY",  karma: 10, detail: "Saves ~2.5kg CO₂ vs. a beef-based meal.", rot: -6, dur: 9.2, delay: 2.4 },
];
const SIN_POSITIONS = [
  { right: "1%", top: "4%" },
  { right: "1%", top: "22%" },
  { right: "1%", top: "40%" },
  { right: "1%", top: "57%" },
  { right: "1%", top: "72%" },
];
const EARTH_POSITIONS = [
  { left: "1%", top: "6%" },
  { left: "1%", top: "22%" },
  { left: "1%", top: "38%" },
  { left: "1%", top: "55%" },
];

// ── MODAL ────────────────────────────────────────────────────────────────────
function OrbModal({ orb, side, onClose }) {
  if (!orb) return null;
  const color = side === "sin" ? "#4ade80" : "#60a5fa";
  const bg    = side === "sin" ? "rgba(74,222,128,0.08)" : "rgba(96,165,250,0.08)";
  return (
    <div
      onClick={onClose}
      style={{ position:"fixed", inset:0, zIndex:999, display:"flex", alignItems:"center", justifyContent:"center", background:"rgba(0,0,0,0.6)", backdropFilter:"blur(6px)" }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{ background:"#060d08", border:`1px solid ${color}44`, padding:"24px 28px", minWidth:220, maxWidth:300, boxShadow:`0 0 40px ${color}22`, animation:"orbModalIn .22s ease" }}
      >
        <div style={{ fontFamily:"JetBrains Mono,monospace", fontSize:8, color:"#3d4d3e", letterSpacing:"0.14em", marginBottom:6 }}>
          {side === "sin" ? "CONFESSED SIN" : "EARTH DEED"}
        </div>
        <div style={{ fontFamily:"JetBrains Mono,monospace", fontSize:14, color:"#e2ebe3", fontWeight:600, marginBottom:8 }}>{orb.label}</div>
        <div style={{ fontFamily:"JetBrains Mono,monospace", fontSize:11, color, marginBottom:12, textShadow:`0 0 10px ${color}55` }}>+{orb.karma} KARMA</div>
        <div style={{ fontFamily:"JetBrains Mono,monospace", fontSize:9, color:"rgba(200,220,202,0.6)", lineHeight:1.7, padding:"10px 12px", background:bg, borderLeft:`2px solid ${color}55` }}>
          {orb.detail}
        </div>
        <button onClick={onClose} style={{ display:"block", marginTop:16, width:"100%", fontFamily:"JetBrains Mono,monospace", fontSize:9, color:`${color}88`, border:`1px solid ${color}22`, background:"transparent", padding:"5px", cursor:"pointer", letterSpacing:"0.1em" }}>
          ✕ CLOSE
        </button>
      </div>
    </div>
  );
}
function SVGScale({ tiltDeg, leftPlateRef, rightPlateRef }) {
  return (
    <svg
      viewBox="0 0 440 520"
      style={{
        width: "100%",
        height: "100%",
        display: "block",
        overflow: "visible",
      }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Main green */}
        <linearGradient id="cuteGreen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#76c86d" />
          <stop offset="100%" stopColor="#4f9f4c" />
        </linearGradient>

        {/* Light green */}
        <linearGradient id="lightGreen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9bdd8f" />
          <stop offset="100%" stopColor="#69bc68" />
        </linearGradient>

        {/* Dark green */}
        <linearGradient id="darkGreen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3f8742" />
          <stop offset="100%" stopColor="#286332" />
        </linearGradient>

        {/* Earth blue */}
        <linearGradient id="earthBlue" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#76b8e8" />
          <stop offset="100%" stopColor="#4c88c2" />
        </linearGradient>

        {/* Warm cream */}
        <linearGradient id="cream" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe7a3" />
          <stop offset="100%" stopColor="#efc76f" />
        </linearGradient>

        {/* soft shadow */}
        <filter id="cartoonShadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow
            dx="0"
            dy="7"
            stdDeviation="7"
            floodColor="#172719"
            floodOpacity="0.28"
          />
        </filter>

        <filter id="smallShadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow
            dx="0"
            dy="3"
            stdDeviation="3"
            floodColor="#172719"
            floodOpacity="0.25"
          />
        </filter>
      </defs>

      {/* ─────────────────────────────
          FLOOR SHADOW
      ───────────────────────────── */}
      <ellipse
        cx="220"
        cy="478"
        rx="115"
        ry="18"
        fill="#132116"
        opacity="0.35"
      />

      {/* ─────────────────────────────
          BASE
      ───────────────────────────── */}
      <g filter="url(#cartoonShadow)">
        {/* pedestal body */}
        <path
          d="
            M220 392
            C210 405 194 426 174 448
            Q170 452 176 454
            H264
            Q270 452 266 448
            C246 426 230 405 220 392
            Z
          "
          fill="url(#darkGreen)"
          stroke="#1f3922"
          strokeWidth="5"
          strokeLinejoin="round"
        />

        {/* pedestal highlight */}
        <path
          d="
            M220 403
            C211 417 202 429 194 438
            H246
            C238 427 229 415 220 403
            Z
          "
          fill="#68ad5d"
          opacity="0.75"
        />

        {/* base foot */}
        <rect
          x="143"
          y="448"
          width="154"
          height="27"
          rx="13.5"
          fill="url(#cuteGreen)"
          stroke="#1f3922"
          strokeWidth="5"
        />

        {/* base top */}
        <rect
          x="158"
          y="442"
          width="124"
          height="15"
          rx="7.5"
          fill="#8bd181"
          stroke="#1f3922"
          strokeWidth="4"
        />
      </g>

      {/* base labels */}
      <text
        x="220"
        y="463"
        textAnchor="middle"
        fill="#244a29"
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 10,
          fontWeight: 700,
          letterSpacing: "0.16em",
        }}
      >
        KARMA SCALE
      </text>

      {/* ─────────────────────────────
          CENTER COLUMN
      ───────────────────────────── */}
      <g filter="url(#smallShadow)">
        <rect
          x="201"
          y="181"
          width="38"
          height="228"
          rx="19"
          fill="url(#cuteGreen)"
          stroke="#1f3922"
          strokeWidth="5"
        />

        {/* center highlight */}
        <rect
          x="210"
          y="194"
          width="9"
          height="195"
          rx="4.5"
          fill="#a5df96"
          opacity="0.55"
        />
      </g>

      {/* ─────────────────────────────
          ROTATING BEAM
      ───────────────────────────── */}
      <g
        style={{
          transformOrigin: "220px 185px",
          transform: `rotate(${tiltDeg}deg)`,
          transition: "none",
        }}
      >
        {/* beam shadow */}
        <line
          x1="52"
          y1="190"
          x2="388"
          y2="190"
          stroke="#1b3020"
          strokeWidth="24"
          strokeLinecap="round"
          opacity="0.32"
        />

        {/* main beam */}
        <line
          x1="55"
          y1="185"
          x2="385"
          y2="185"
          stroke="url(#cuteGreen)"
          strokeWidth="20"
          strokeLinecap="round"
        />

        {/* beam light */}
        <line
          x1="67"
          y1="180"
          x2="373"
          y2="180"
          stroke="#a5df96"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.8"
        />

        {/* left beam cap */}
        <circle
          cx="55"
          cy="185"
          r="13"
          fill="#68ad5d"
          stroke="#1f3922"
          strokeWidth="5"
        />

        <circle
          cx="55"
          cy="185"
          r="5"
          fill="#c3edb7"
        />

        {/* right beam cap */}
        <circle
          cx="385"
          cy="185"
          r="13"
          fill="#68ad5d"
          stroke="#1f3922"
          strokeWidth="5"
        />

        <circle
          cx="385"
          cy="185"
          r="5"
          fill="#c3edb7"
        />

        {/* ─────────────────────────
            LEFT CABLES
        ───────────────────────── */}
        {[0, 1, 2, 3].map((i) => (
          <line
            key={`lc${i}`}
            x1={48 + i * 5}
            y1="194"
            x2={48 + i * 5}
            y2="262"
            stroke="#4d6d9e"
            strokeWidth="4"
            strokeLinecap="round"
          />
        ))}

        {/* right cables */}
        {[0, 1, 2, 3].map((i) => (
          <line
            key={`rc${i}`}
            x1={378 + i * 5}
            y1="194"
            x2={378 + i * 5}
            y2="262"
            stroke="#4f8b4e"
            strokeWidth="4"
            strokeLinecap="round"
          />
        ))}

        {/* cable hooks */}
        <path
          d="M39 262 Q55 281 71 262"
          fill="none"
          stroke="#365f8e"
          strokeWidth="5"
          strokeLinecap="round"
        />

        <path
          d="M369 262 Q385 281 401 262"
          fill="none"
          stroke="#39743c"
          strokeWidth="5"
          strokeLinecap="round"
        />

        {/* ─────────────────────────
            LEFT PLATE
        ───────────────────────── */}

        {/* bottom shadow */}
        <ellipse
          cx="55"
          cy="300"
          rx="67"
          ry="20"
          fill="#16251b"
          opacity="0.25"
        />

        {/* plate body */}
        <path
          d="
            M-15 278
            Q55 309 125 278
            L112 305
            Q55 335 -2 305
            Z
          "
          fill="url(#earthBlue)"
          stroke="#223a2a"
          strokeWidth="5"
          strokeLinejoin="round"
        />

        {/* plate rim */}
        <ellipse
          ref={leftPlateRef}
          cx="55"
          cy="279"
          rx="67"
          ry="20"
          fill="#75b8e3"
          stroke="#223a2a"
          strokeWidth="5"
        />

        {/* inner plate */}
        <ellipse
          cx="55"
          cy="276"
          rx="53"
          ry="12"
          fill="#93caec"
          opacity="0.9"
        />

        {/* inner shadow */}
        <ellipse
          cx="55"
          cy="278"
          rx="47"
          ry="9"
          fill="#467da8"
          opacity="0.28"
        />

        {/* ─────────────────────────
            RIGHT PLATE
        ───────────────────────── */}

        <ellipse
          cx="385"
          cy="300"
          rx="67"
          ry="20"
          fill="#16251b"
          opacity="0.25"
        />

        <path
          d="
            M315 278
            Q385 309 455 278
            L442 305
            Q385 335 328 305
            Z
          "
          fill="url(#cuteGreen)"
          stroke="#223a2a"
          strokeWidth="5"
          strokeLinejoin="round"
        />

        <ellipse
          ref={rightPlateRef}
          cx="385"
          cy="279"
          rx="67"
          ry="20"
          fill="#7cc874"
          stroke="#223a2a"
          strokeWidth="5"
        />

        <ellipse
          cx="385"
          cy="276"
          rx="53"
          ry="12"
          fill="#a2df95"
          opacity="0.9"
        />

        <ellipse
          cx="385"
          cy="278"
          rx="47"
          ry="9"
          fill="#4f9a4b"
          opacity="0.25"
        />
      </g>

      {/* ─────────────────────────────
          CENTER HUB
      ───────────────────────────── */}
      <g filter="url(#cartoonShadow)">
        {/* little top crown */}
        <path
          d="
            M220 142
            C228 149 234 159 234 171
            C234 179 230 185 220 189
            C210 185 206 179 206 171
            C206 159 212 149 220 142
            Z
          "
          fill="url(#cream)"
          stroke="#5a4926"
          strokeWidth="5"
          strokeLinejoin="round"
        />

        {/* round hub */}
        <circle
          cx="220"
          cy="184"
          r="21"
          fill="#79c873"
          stroke="#1f3922"
          strokeWidth="5"
        />

        {/* hub highlight */}
        <circle
          cx="214"
          cy="178"
          r="6"
          fill="#b5e5a8"
          opacity="0.9"
        />

        {/* center bolt */}
        <circle
          cx="220"
          cy="185"
          r="8"
          fill="#f4d985"
          stroke="#5b4b26"
          strokeWidth="4"
        />
      </g>

      {/* tiny decorative leaves */}
      <path
        d="M190 161 Q184 151 191 146 Q200 150 198 160 Z"
        fill="#63a85c"
        stroke="#284529"
        strokeWidth="3"
      />

      <path
        d="M250 160 Q249 150 258 146 Q264 154 258 163 Z"
        fill="#63a85c"
        stroke="#284529"
        strokeWidth="3"
      />

      {/* decorative ground dots */}
      <circle cx="133" cy="467" r="4" fill="#5d9f56" />
      <circle cx="308" cy="467" r="4" fill="#5d9f56" />
    </svg>
  );
}

// ── FLOATING CARD ─────────────────────────────────────────────────────────────
function FloatingCard({ data, side, index, placed, onDrop, stageRef }) {
  const elRef  = useRef(null);
  const drag   = useRef({ active: false });
  const color  = side === "sin" ? "#4ade80" : "#60a5fa";
  const label  = side === "sin" ? "SIN" : "EARTH DEED";
  const pos    = side === "sin" ? SIN_POSITIONS[index] : EARTH_POSITIONS[index];

  useEffect(() => {
    const el = elRef.current;
    if (!el || placed) return;
    const getXY = e => e.touches ? [e.touches[0].clientX, e.touches[0].clientY] : [e.clientX, e.clientY];

    const onStart = e => {
      e.preventDefault();
      const [cx, cy] = getXY(e);
      const er = el.getBoundingClientRect();
      drag.current = { active:true, offX: cx-er.left, offY: cy-er.top,
                       origLeft:el.style.left, origRight:el.style.right,
                       origTop:el.style.top,   origBottom:el.style.bottom };
      el.style.animation = "none";
      el.style.zIndex    = "300";
      el.style.transform = "scale(1.06)";
      el.style.boxShadow = `0 0 32px ${color}44`;
    };
    const onMove = e => {
      if (!drag.current.active) return;
      e.preventDefault();
      const [cx, cy] = getXY(e);
      const sr = stageRef.current.getBoundingClientRect();
      el.style.left   = cx - sr.left - drag.current.offX + "px";
      el.style.top    = cy - sr.top  - drag.current.offY + "px";
      el.style.right  = "auto";
      el.style.bottom = "auto";
    };
    const onEnd = () => {
      if (!drag.current.active) return;
      drag.current.active = false;
      el.style.zIndex    = "10";
      el.style.transform = "";
      el.style.boxShadow = "";
      const er = el.getBoundingClientRect();
      const sr = stageRef.current.getBoundingClientRect();
      const hit = onDrop(data, side, er.left - sr.left + er.width*0.5, er.top - sr.top + er.height*0.5);
      if (!hit) {
        el.style.left   = drag.current.origLeft;
        el.style.right  = drag.current.origRight;
        el.style.top    = drag.current.origTop;
        el.style.bottom = drag.current.origBottom;
        el.style.animation = "";
      }
    };
    el.addEventListener("mousedown",  onStart);
    el.addEventListener("touchstart", onStart, { passive:false });
    document.addEventListener("mousemove",  onMove);
    document.addEventListener("touchmove",  onMove, { passive:false });
    document.addEventListener("mouseup",    onEnd);
    document.addEventListener("touchend",   onEnd);
    return () => {
      el.removeEventListener("mousedown",  onStart);
      el.removeEventListener("touchstart", onStart);
      document.removeEventListener("mousemove",  onMove);
      document.removeEventListener("touchmove",  onMove);
      document.removeEventListener("mouseup",    onEnd);
      document.removeEventListener("touchend",   onEnd);
    };
  }, [placed, data, side, onDrop, stageRef, color]);

  if (placed) return null;
  return (
    <div ref={elRef} style={{
      position:"absolute", zIndex:10, minWidth:116, padding:"9px 13px",
      background:"rgba(6,11,7,0.93)", border:`1px solid ${color}30`,
      backdropFilter:"blur(12px)", cursor:"grab", userSelect:"none", touchAction:"none",
      "--rot":`${data.rot}deg`, "--dur":`${data.dur}s`,
      animation:`fcFloat var(--dur) ${data.delay}s ease-in-out infinite`,
      ...pos,
    }}>
      <div style={{ fontFamily:"JetBrains Mono,monospace", fontSize:8,  color:"#3d4d3e",  letterSpacing:"0.12em", marginBottom:3 }}>{label}</div>
      <div style={{ fontFamily:"JetBrains Mono,monospace", fontSize:10, color:"#bdd0be",  fontWeight:500 }}>{data.label}</div>
      <div style={{ fontFamily:"JetBrains Mono,monospace", fontSize:13, color,            fontWeight:700, marginTop:4, textShadow:`0 0 10px ${color}55` }}>+{data.karma}</div>
      <div style={{ fontFamily:"JetBrains Mono,monospace", fontSize:7,  color:`${color}55`, marginTop:3 }}>drag to plate ↗</div>
    </div>
  );
}

// ── PLATE ORB ─────────────────────────────────────────────────────────────────
// Uses the SVG ellipse DOM node to find real screen position of the plate,
// so orbs always sit exactly on the plate regardless of tilt or container size.
function PlateOrb({ orb, index, side, plateEllipseRef, stageRef, onDragToPalette, onClick }) {
  const elRef  = useRef(null);
  const drag   = useRef({ active:false, moved:false });
  const posRef = useRef({ x:0, y:0 });
  const color  = side === "sin" ? "#4ade80" : "#60a5fa";
  const R      = 15;

  const STACK = [
    { x:  0, y:  0, rot: -7 },
    { x: -8, y: -6, rot:  5 },
    { x:  8, y:-10, rot: -3 },
    { x: -5, y:-14, rot:  7 },
    { x:  6, y:-18, rot: -5 },
  ];
  const off  = STACK[index % STACK.length];
  const extraY = Math.floor(index / STACK.length) * -5;

  // Compute position from the real SVG ellipse bounding box
  const computePos = useCallback(() => {
    const ellipse = plateEllipseRef?.current;
    const stage   = stageRef?.current;
    if (!ellipse || !stage) return null;
    const er = ellipse.getBoundingClientRect();
    const sr = stage.getBoundingClientRect();
    // center of ellipse relative to stage
    const cx = er.left + er.width  * 0.5 - sr.left;
    const cy = er.top  + er.height * 0.5 - sr.top;
    return {
      x: cx - R + off.x,
      y: cy - R + off.y + extraY,
    };
  }, [plateEllipseRef, stageRef, off.x, off.y, extraY]);

  // Position the orb on mount and whenever refs change
  useEffect(() => {
    const el = elRef.current;
    if (!el) return;
    const p = computePos();
    if (!p) return;
    posRef.current = p;
    el.style.left = p.x + "px";
    el.style.top  = p.y + "px";

    // Also re-position on resize / tilt animation frames
    let raf;
    const loop = () => {
      const np = computePos();
      if (np && !drag.current.active) {
        el.style.left = np.x + "px";
        el.style.top  = np.y + "px";
        posRef.current = np;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [computePos]);

  // Drag handlers
  useEffect(() => {
    const el = elRef.current;
    if (!el) return;
    const getXY = e => e.touches ? [e.touches[0].clientX, e.touches[0].clientY] : [e.clientX, e.clientY];

    const onStart = e => {
      e.stopPropagation();
      e.preventDefault();
      const [cx, cy] = getXY(e);
      const er = el.getBoundingClientRect();
      drag.current = { active:true, moved:false, offX: cx-er.left, offY: cy-er.top, startX: cx, startY: cy };
      el.style.zIndex    = "600";
      el.style.cursor    = "grabbing";
      el.style.animation = "none";
    };
    const onMove = e => {
      if (!drag.current.active) return;
      e.preventDefault();
      const [cx, cy] = getXY(e);
      if (Math.abs(cx - drag.current.startX) > 5 || Math.abs(cy - drag.current.startY) > 5)
        drag.current.moved = true;
      if (!drag.current.moved) return;
      // Use fixed positioning while dragging so it floats over everything
      el.style.position = "fixed";
      el.style.left     = cx - drag.current.offX + "px";
      el.style.top      = cy - drag.current.offY + "px";
    };
    const onEnd = e => {
      if (!drag.current.active) return;
      drag.current.active = false;

      // restore absolute position on stage
      el.style.position  = "absolute";
      el.style.zIndex    = String(100 + index);
      el.style.cursor    = "grab";
      const p = posRef.current;
      el.style.left = p.x + "px";
      el.style.top  = p.y + "px";

      if (!drag.current.moved) {
        onClick(orb, side);
        return;
      }
      const [cx, cy] = e.changedTouches
        ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY]
        : [e.clientX, e.clientY];
      onDragToPalette(orb, side, cx, cy);
    };

    el.addEventListener("mousedown",  onStart);
    el.addEventListener("touchstart", onStart, { passive:false });
    document.addEventListener("mousemove",  onMove);
    document.addEventListener("touchmove",  onMove, { passive:false });
    document.addEventListener("mouseup",    onEnd);
    document.addEventListener("touchend",   onEnd);
    return () => {
      el.removeEventListener("mousedown",  onStart);
      el.removeEventListener("touchstart", onStart);
      document.removeEventListener("mousemove",  onMove);
      document.removeEventListener("touchmove",  onMove);
      document.removeEventListener("mouseup",    onEnd);
      document.removeEventListener("touchend",   onEnd);
    };
  }, [orb, side, index, onClick, onDragToPalette]);

  return (
    <div ref={elRef} title={`${orb.label} · +${orb.karma} — drag to palette below`}
      style={{
        position:"absolute", left:0, top:0,
        width: R*2, height: R*2, borderRadius:"50%",
        background:`radial-gradient(circle at 38% 36%, ${color}66 0%, ${color}18 38%, #0a140b 72%)`,
        border:`1.5px solid ${color}99`,
        boxShadow:`0 0 18px ${color}44, inset 0 0 8px ${color}11`,
        display:"flex", alignItems:"center", justifyContent:"center",
        cursor:"grab", zIndex: 100 + index,
        transform:`rotate(${off.rot}deg)`,
        fontFamily:"JetBrains Mono,monospace", fontSize:9, fontWeight:700, color,
        textShadow:`0 0 6px ${color}`,
        userSelect:"none", touchAction:"none",
        animation:`orbIn .35s ${index*0.05}s both`,
      }}
    >{index+1}</div>
  );
}

// ── PALETTE TRAY ──────────────────────────────────────────────────────────────
function PaletteTray({ orbs, paletteRef, onOrbClick }) {
  const scrollRef = useRef(null);
  const scrollDrag = useRef({ active:false, startX:0, startLeft:0 });

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onDown = e => {
      scrollDrag.current = { active:true, startX: e.touches?.[0].clientX??e.clientX, startLeft: el.scrollLeft };
    };
    const onMove = e => {
      if (!scrollDrag.current.active) return;
      const x = e.touches?.[0].clientX ?? e.clientX;
      el.scrollLeft = scrollDrag.current.startLeft - (x - scrollDrag.current.startX);
    };
    const onUp = () => { scrollDrag.current.active = false; };
    el.addEventListener("mousedown",  onDown);
    el.addEventListener("touchstart", onDown, { passive:true });
    document.addEventListener("mousemove",  onMove);
    document.addEventListener("touchmove",  onMove, { passive:true });
    document.addEventListener("mouseup",    onUp);
    document.addEventListener("touchend",   onUp);
    return () => {
      el.removeEventListener("mousedown",  onDown);
      el.removeEventListener("touchstart", onDown);
      document.removeEventListener("mousemove",  onMove);
      document.removeEventListener("touchmove",  onMove);
      document.removeEventListener("mouseup",    onUp);
      document.removeEventListener("touchend",   onUp);
    };
  }, []);

  return (
    <div ref={paletteRef}
      style={{ borderTop:"1px solid rgba(74,222,128,0.12)", background:"rgba(4,10,5,0.96)", padding:"6px 0 10px" }}
    >
      <div style={{ fontFamily:"JetBrains Mono,monospace", fontSize:7, color:"rgba(74,222,128,0.28)", letterSpacing:"0.2em", textAlign:"center", marginBottom:5 }}>
        ↓ DROP ORBS HERE · SCROLL TO BROWSE · CLICK TO INSPECT ↓
      </div>
      <div ref={scrollRef}
        style={{ display:"flex", gap:8, overflowX:"auto", overflowY:"hidden", padding:"2px 14px 4px",
                 scrollbarWidth:"none", msOverflowStyle:"none", minHeight:52, alignItems:"center",
                 userSelect:"none", cursor: orbs.length ? "grab" : "default" }}
      >
        {orbs.length === 0 && (
          <div style={{ fontFamily:"JetBrains Mono,monospace", fontSize:9, color:"rgba(74,222,128,0.15)", letterSpacing:"0.1em", whiteSpace:"nowrap", margin:"0 auto" }}>
            drag plate orbs here to collect them
          </div>
        )}
        {orbs.map((orb, i) => {
          const color = orb.side === "sin" ? "#4ade80" : "#60a5fa";
          return (
            <div key={orb.id} onClick={() => onOrbClick(orb, orb.side)} title={`${orb.label} · +${orb.karma}`}
              style={{
                flexShrink:0, width:44, height:44, borderRadius:"50%",
                background:`radial-gradient(circle at 38% 36%, ${color}66 0%, ${color}18 38%, #0a140b 72%)`,
                border:`1.5px solid ${color}99`, boxShadow:`0 0 14px ${color}44`,
                display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
                cursor:"pointer", fontFamily:"JetBrains Mono,monospace", fontSize:7, fontWeight:700,
                color, textShadow:`0 0 6px ${color}`, animation:`orbIn .3s ${i*0.04}s both`, gap:1,
                userSelect:"none",
              }}
            >
              <span style={{ fontSize:10 }}>{i+1}</span>
              <span style={{ fontSize:5, opacity:0.7, letterSpacing:"0.05em", maxWidth:38, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap", textAlign:"center", padding:"0 2px" }}>
                {orb.label.split(" ")[0]}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── HUD ───────────────────────────────────────────────────────────────────────
function HUD({ sinPts, earthPts, onReset }) {
  const diff  = sinPts - earthPts;
  const total = sinPts + earthPts;
  const pct   = total === 0 ? 50 : Math.max(2, Math.min(98, 50 + (diff / Math.max(total,30)) * 46));
  const verdict = total === 0 ? "DRAG CARDS ONTO THE PLATES"
    : diff > 30 ? "SINS OUTWEIGH — ADD REDEMPTION"
    : diff > 10 ? "TIPPING TOWARD SINS"
    : diff > -10 ? "IN BALANCE"
    : diff > -30 ? "EARTH PREVAILS"
    : "FULLY REDEEMED";
  return (
    <div style={{ padding:"8px 16px 4px", display:"flex", flexDirection:"column", gap:6 }}>
      <div style={{ display:"flex", alignItems:"center", gap:10 }}>
        <span style={{ fontFamily:"JetBrains Mono,monospace", fontSize:9, color:"rgba(96,165,250,0.6)", letterSpacing:"0.1em" }}>EARTH</span>
        <div style={{ flex:1, height:3, background:"rgba(255,255,255,0.06)", borderRadius:99, overflow:"hidden" }}>
          <div style={{ height:"100%", width:`${pct}%`, borderRadius:99, background:"linear-gradient(90deg,#60a5fa,#4ade80)", transition:"width .25s cubic-bezier(.4,0,.2,1)", boxShadow:"0 0 8px rgba(74,222,128,0.4)" }}/>
        </div>
        <span style={{ fontFamily:"JetBrains Mono,monospace", fontSize:9, color:"rgba(74,222,128,0.6)", letterSpacing:"0.1em" }}>SINS</span>
      </div>
      <div style={{ display:"flex", justifyContent:"space-between", padding:"0 2px" }}>
        <span style={{ fontFamily:"JetBrains Mono,monospace", fontSize:10, color:"#60a5fa" }}>{earthPts} pts</span>
        <span style={{ fontFamily:"JetBrains Mono,monospace", fontSize:9,  color:"rgba(255,255,255,0.25)", letterSpacing:"0.12em" }}>{verdict}</span>
        <span style={{ fontFamily:"JetBrains Mono,monospace", fontSize:10, color:"#4ade80" }}>{sinPts} pts</span>
      </div>
      <button onClick={onReset}
        style={{ display:"block", margin:"2px auto 0", fontFamily:"JetBrains Mono,monospace", fontSize:9, color:"rgba(74,222,128,0.38)", border:"1px solid rgba(74,222,128,0.18)", background:"transparent", padding:"3px 14px", cursor:"pointer", letterSpacing:"0.1em" }}>
        ↺ RESET
      </button>
    </div>
  );
}

// ── ROOT ──────────────────────────────────────────────────────────────────────
export default function KarmaScale() {
  const [sinPts,   setSinPts]   = useState(0);
  const [earthPts, setEarthPts] = useState(0);
  const [sinOrbs,  setSinOrbs]  = useState([]);
  const [earthOrbs,setEarthOrbs]= useState([]);
  const [placedIds,setPlacedIds]= useState(new Set());
  const [tilt,     setTilt]     = useState(0);
  const [modal,    setModal]    = useState(null);
  const [paletteOrbs, setPaletteOrbs] = useState([]);   // { ...orb, side }

  const stageRef       = useRef(null);
  const svgContainerRef= useRef(null);
  const leftPlateRef   = useRef(null);   // SVG ellipse DOM node — earth
  const rightPlateRef  = useRef(null);   // SVG ellipse DOM node — sin
  const paletteRef     = useRef(null);
  const tiltRef        = useRef(0);
  const targetRef      = useRef(0);
  const rafRef         = useRef(null);
  const plateRectsRef  = useRef(null);   // for hit-test on card drop

  // tilt animation loop
  useEffect(() => {
    const loop = () => {
      const next = tiltRef.current + (targetRef.current - tiltRef.current) * 0.22;
      tiltRef.current = Math.abs(targetRef.current - next) < 0.01 ? targetRef.current : next;
      setTilt(tiltRef.current);
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, []);

  useEffect(() => {
    targetRef.current = Math.max(-18, Math.min(18, ((sinPts - earthPts) / 110) * 18));
  }, [sinPts, earthPts]);

  // Keep plateRectsRef up to date so handleDrop can do hit-test
  // We read from SVG ellipse DOM nodes directly (same method PlateOrb uses)
  useEffect(() => {
    const measure = () => {
      const le = leftPlateRef.current;
      const re = rightPlateRef.current;
      const stage = stageRef.current;
      if (!le || !re || !stage) return;
      const sr  = stage.getBoundingClientRect();
      const ler = le.getBoundingClientRect();
      const rer = re.getBoundingClientRect();
      plateRectsRef.current = {
        earth: { cx: ler.left + ler.width*0.5 - sr.left, cy: ler.top + ler.height*0.5 - sr.top, rx: ler.width*0.5, ry: ler.height*0.5 },
        sin:   { cx: rer.left + rer.width*0.5 - sr.left, cy: rer.top + rer.height*0.5 - sr.top, rx: rer.width*0.5, ry: rer.height*0.5 },
      };
    };
    measure();
    window.addEventListener("resize", measure);
    // re-measure every frame while tilt is animating
    let raf2;
    const loop2 = () => { measure(); raf2 = requestAnimationFrame(loop2); };
    raf2 = requestAnimationFrame(loop2);
    return () => { window.removeEventListener("resize", measure); cancelAnimationFrame(raf2); };
  }, []);

  // Drop card → plate
  const handleDrop = useCallback((data, side, cardCX, cardCY) => {
    if (placedIds.has(data.id)) return false;
    const rects = plateRectsRef.current;
    if (!rects) return false;
    const t  = side === "sin" ? rects.sin : rects.earth;
    const dx = (cardCX - t.cx) / (t.rx * 1.8);
    const dy = (cardCY - t.cy) / (t.ry * 5);
    const hit = dx*dx + dy*dy < 1;
    if (hit) {
      setPlacedIds(prev => new Set([...prev, data.id]));
      if (side === "sin") { setSinPts(p => p + data.karma);   setSinOrbs(p => [...p, data]); }
      else                { setEarthPts(p => p + data.karma); setEarthOrbs(p => [...p, data]); }
    }
    return hit;
  }, [placedIds]);

  // Drag orb off plate → palette tray
  const handleOrbDragToPalette = useCallback((orb, side, dropX, dropY) => {
    const pal = paletteRef.current;
    if (!pal) return;
    const r = pal.getBoundingClientRect();
    if (dropX < r.left || dropX > r.right || dropY < r.top || dropY > r.bottom) return;
    // Remove from plate stack
    if (side === "sin") { setSinOrbs(p => p.filter(o => o.id !== orb.id));   setSinPts(p => Math.max(0, p - orb.karma)); }
    else                { setEarthOrbs(p => p.filter(o => o.id !== orb.id)); setEarthPts(p => Math.max(0, p - orb.karma)); }
    setPaletteOrbs(p => [...p.filter(o => o.id !== orb.id), { ...orb, side }]);
  }, []);

  const paletteOrbIds = new Set(paletteOrbs.map(o => o.id));
  const activeSinOrbs   = sinOrbs.filter(o  => !paletteOrbIds.has(o.id));
  const activeEarthOrbs = earthOrbs.filter(o => !paletteOrbIds.has(o.id));

  function handleReset() {
    setSinPts(0); setEarthPts(0);
    setSinOrbs([]); setEarthOrbs([]);
    setPlacedIds(new Set());
    setPaletteOrbs([]);
    tiltRef.current = 0; targetRef.current = 0; setTilt(0);
  }

  return (
    <>
     <style>{`
  @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&display=swap');

  .karma-scale,
  .karma-scale * {
    box-sizing: border-box;
  }

  .karma-scale {
    margin: 0;
    padding: 0;
    background: #040a05;
    font-family: "JetBrains Mono", monospace;
  }

  .karma-scale * {
    margin: 0;
    padding: 0;
  }

  .karma-scale ::-webkit-scrollbar {
    display: none;
  }

  @keyframes ksGlow {
    0%,100% {
      filter: drop-shadow(0 0 18px rgba(74,222,128,0.15));
    }
    50% {
      filter: drop-shadow(0 0 32px rgba(74,222,128,0.30));
    }
  }

  @keyframes fcFloat {
    0% {
      transform: translate(0,0) rotate(var(--rot,0deg));
    }
    35% {
      transform: translate(5px,-9px)
        rotate(calc(var(--rot,0deg) + 1.5deg));
    }
    70% {
      transform: translate(-4px,-5px)
        rotate(calc(var(--rot,0deg) - 1deg));
    }
    100% {
      transform: translate(0,0)
        rotate(var(--rot,0deg));
    }
  }

  @keyframes orbIn {
    from {
      transform: scale(0) rotate(-180deg);
      opacity: 0;
    }
    to {
      transform: scale(1) rotate(0deg);
      opacity: 1;
    }
  }

  @keyframes orbPulse {
    0%,100% {
      box-shadow: 0 0 14px rgba(74,222,128,0.2);
    }
    50% {
      box-shadow: 0 0 28px rgba(74,222,128,0.5);
    }
  }

  @keyframes orbModalIn {
    from {
      opacity: 0;
      transform: scale(.92) translateY(8px);
    }
    to {
      opacity: 1;
      transform: scale(1) translateY(0);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .karma-scale *,
    .karma-scale *::before,
    .karma-scale *::after {
      animation: none !important;
      transition: none !important;
    }
  }
`}</style>

      <div className="karma-scale-shell" style={{ fontFamily:"JetBrains Mono,monospace",  minHeight:600, overflow:"hidden" }}>
        {/* STAGE */}
        <div className="karma-scale-stage" ref={stageRef} style={{ position:"relative", width:"100%", height:"clamp(500px,55vw,580px)", overflow:"visible" }}>
          {/* SVG */}
          <div ref={svgContainerRef} style={{ position:"absolute", inset:0 }}>
            <SVGScale tiltDeg={tilt} leftPlateRef={leftPlateRef} rightPlateRef={rightPlateRef}/>
          </div>

          {/* Floating cards */}
          {SIN_CARDS.map((d,i) => (
            <FloatingCard key={d.id} data={d} side="sin"   index={i} placed={placedIds.has(d.id)} onDrop={handleDrop} stageRef={stageRef}/>
          ))}
          {EARTH_CARDS.map((d,i) => (
            <FloatingCard key={d.id} data={d} side="earth" index={i} placed={placedIds.has(d.id)} onDrop={handleDrop} stageRef={stageRef}/>
          ))}

          {/* Plate orbs — earth (left plate) */}
          {activeEarthOrbs.map((orb,i) => (
            <PlateOrb key={orb.id} orb={orb} index={i} side="earth"
              plateEllipseRef={leftPlateRef} stageRef={stageRef}
              onDragToPalette={handleOrbDragToPalette}
              onClick={(o,s) => setModal({orb:o,side:s})}
            />
          ))}
          {/* Plate orbs — sin (right plate) */}
          {activeSinOrbs.map((orb,i) => (
            <PlateOrb key={orb.id} orb={orb} index={i} side="sin"
              plateEllipseRef={rightPlateRef} stageRef={stageRef}
              onDragToPalette={handleOrbDragToPalette}
              onClick={(o,s) => setModal({orb:o,side:s})}
            />
          ))}
        </div>

        <HUD sinPts={sinPts} earthPts={earthPts} onReset={handleReset}/>

        <PaletteTray
          orbs={paletteOrbs}
          paletteRef={paletteRef}
          onOrbClick={(o,s) => setModal({orb:o,side:s})}
        />
      </div>

      {modal && <OrbModal orb={modal.orb} side={modal.side} onClose={() => setModal(null)}/>}
    </>
  );
}