import React, { useState } from "react";

export interface CustomButtonProps {
  name: string;
  onClick?: () => void;
  href?: string;
  disabled?: boolean;
}

export function CustomButton({
  name,
  onClick,
  href,
  disabled = false,
}: CustomButtonProps) {
  const [pressed, setPressed] = useState(false);
  const [hovered, setHovered] = useState(false);

  const content = (
    <>
      {/* DECORATION */}
      <div
        style={{
          position: "absolute",
          width: 34,
          height: 34,
          borderRadius: "50%",
          background: "rgba(91,180,139,0.12)",
          right: -13,
          top: -13,
          pointerEvents: "none",
        }}
      />

      {/* TEXT */}
      <span
        style={{
          position: "relative",
          zIndex: 2,
          color: "#145648",
          fontSize: "clamp(12px, 1vw, 15px)",
          lineHeight: 1,
          fontWeight: 900,
          letterSpacing: "-0.2px",
          textTransform: "uppercase",
        }}
      >
        {name}
      </span>

      {/* ARROW */}
      <span
        style={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          alignItems: "center",
          color: "#145648",
        }}
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 14 14"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path
            d="M2 7h10M8 3l4 4-4 4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </>
  );

  const buttonStyle: React.CSSProperties = {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",

    minWidth: "clamp(150px, 13vw, 205px)",
    minHeight: "clamp(46px, 4vw, 58px)",

    padding: "12px 18px",
    border: "none",
    background: "transparent",

    cursor: disabled ? "not-allowed" : "pointer",
    userSelect: "none",

    opacity: disabled ? 0.55 : 1,

    filter: pressed
      ? "drop-shadow(0 5px 5px rgba(20,70,50,0.12))"
      : hovered
        ? "drop-shadow(0 18px 18px rgba(20,70,50,0.22))"
        : "drop-shadow(0 12px 10px rgba(20,70,50,0.14))",

    transform:
      hovered && !pressed
        ? "translateY(-5px)"
        : "translateY(0)",

    transition:
      "transform 0.28s cubic-bezier(.16,1,.3,1), " +
      "filter 0.28s ease, " +
      "opacity 0.25s ease",
  };

  const handleMouseEnter = () => {
    if (disabled) return;
    setHovered(true);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setPressed(false);
  };

  const handleMouseDown = () => {
    if (disabled) return;
    setPressed(true);
  };

  const handleMouseUp = () => {
    if (disabled) return;
    setPressed(false);
  };

  const innerContent = (
    <>
      {/* BUTTON BACK / GREEN 3D DEPTH */}
      <div
        style={{
          position: "absolute",
          inset: 0,

          /*
           * Layer hijau SELALU tetap di belakang.
           * Tidak digeser ke 0 saat click,
           * supaya tidak muncul di bagian atas/kiri.
           */
          transform: "translate(7px, 7px)",

          background: "#4e9b7c",
          border: "2px solid #174f42",
          borderRadius: 7,

          zIndex: 0,
        }}
      />

      {/* BUTTON MAIN / WHITE FACE */}
      <div
        style={{
          position: "absolute",
          inset: 0,

          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 9,

          padding: "12px 18px",

          background:
            "linear-gradient(135deg, #fffef0 0%, #f4f3d7 100%)",

          border: "2px solid #174f42",
          borderRadius: 7,

          boxSizing: "border-box",
          overflow: "hidden",

          /*
           * NORMAL:
           * putih = 0
           *
           * CLICK:
           * putih bergerak mendekati layer hijau,
           * sehingga green depth tertutup.
           */
          transform: pressed
            ? "translate(4px, 4px)"
            : "translate(0, 0)",

          boxShadow: pressed
            ? "0 1px 0 rgba(23,79,66,0.05)"
            : "0 4px 0 rgba(23,79,66,0.08)",

          zIndex: 1,

          transition:
            "transform 0.12s cubic-bezier(.2,.8,.2,1), " +
            "box-shadow 0.12s ease",
        }}
      >
        {content}
      </div>
    </>
  );

  if (href) {
    return (
      <a
        href={disabled ? undefined : href}
        aria-disabled={disabled}
        style={buttonStyle}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      style={buttonStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
    >
      {innerContent}
    </button>
  );
} 