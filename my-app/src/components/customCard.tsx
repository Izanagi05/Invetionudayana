import React from "react";

export interface CustomCardProps {
  nama: string;
  poin: number;
  side?: "dosa" | "tebusan";
  rotation?: number;
  scale?: number;
  draggable?: boolean;
  onDragStart?: (
    e: React.DragEvent<HTMLDivElement>
  ) => void;
  onDragEnd?: (
    e: React.DragEvent<HTMLDivElement>
  ) => void;
}

export function CustomCard({
  nama,
  poin,
  side = "dosa",
  rotation = 0,
  scale = 0.7,
  draggable = false,
  onDragStart,
  onDragEnd,
}: CustomCardProps) {
  const isDosa = side === "dosa";

  const baseTransform =
    `rotate(${rotation}deg) ` +
    `scale(${scale})`;

  const hoverTransform =
    `rotate(0deg) ` +
    `translateY(-6px) ` +
    `scale(${scale * 1.035})`;

  return (
    <div
      draggable={draggable}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      title={
        draggable
          ? "Drag kartu ke piring"
          : undefined
      }
      style={{
        position: "relative",
        width: "clamp(145px, 15vw, 205px)",
        minHeight: "clamp(112px, 11vw, 145px)",
        cursor: draggable ? "grab" : "default",
        userSelect: "none",
        transform: baseTransform,
        transformOrigin:
          "center center",
        transition:
          "transform 0.28s cubic-bezier(.16,1,.3,1), " +
          "filter 0.28s ease, " +
          "opacity 0.25s ease",
        filter:
          "drop-shadow(0 12px 10px rgba(20,70,50,0.14))",
        willChange: "transform",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform =
          hoverTransform;

        e.currentTarget.style.filter =
          "drop-shadow(0 18px 18px rgba(20,70,50,0.22))";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform =
          baseTransform;

        e.currentTarget.style.filter =
          "drop-shadow(0 12px 10px rgba(20,70,50,0.14))";
      }}
    >
      {/* CARD BACK */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform:
            "translate(7px, 7px)",
          background: "#4e9b7c",
          border:
            "2px solid #174f42",
          borderRadius: 7,
          zIndex: 0,
        }}
      />

      {/* CARD MAIN */}
      <div
        style={{
          position: "relative",
          minHeight: "inherit",
          padding:
            "14px 14px 12px",
          background:
            "linear-gradient(135deg, #fffef0 0%, #f4f3d7 100%)",
          border:
            "2px solid #174f42",
          borderRadius: 7,
          boxSizing: "border-box",
          overflow: "hidden",
          boxShadow:
            "0 4px 0 rgba(23,79,66,0.08)",
          zIndex: 1,
        }}
      >
        {/* DECORATION */}
        <div
          style={{
            position: "absolute",
            width: 34,
            height: 34,
            borderRadius: "50%",
            background:
              "rgba(91,180,139,0.12)",
            right: -13,
            top: -13,
            pointerEvents: "none",
          }}
        />

        {/* LABEL */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            padding: "4px 9px",
            borderRadius: 999,
            background: "#b9dfa9",
            color: "#174f42",
            fontSize:
              "clamp(7px, 0.65vw, 9px)",
            fontWeight: 900,
            letterSpacing: "1px",
            textTransform: "uppercase",
            marginBottom: 7,
          }}
        >
          {isDosa
            ? "BAD HABIT"
            : "GOOD DEED"}
        </div>

        {/* NAME */}
        <div
          style={{
            color: "#145648",
            fontSize:
              "clamp(15px, 1.45vw, 21px)",
            lineHeight: 1.02,
            fontWeight: 950,
            letterSpacing: "-0.5px",
            textTransform: "uppercase",
            paddingRight: 3,
            minHeight: 24,
          }}
        >
          {nama}
        </div>

        {/* POINT */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            marginTop: 7,
            padding:
              "4px 10px 5px",
            borderRadius: 999,
            background: isDosa
              ? "#c9e8e9"
              : "#b9e5c1",
            color: "#176050",
            fontSize:
              "clamp(13px, 1.2vw, 18px)",
            lineHeight: 1,
            fontWeight: 900,
            letterSpacing: "-0.5px",
          }}
        >
          +{poin}
        </div>

        {/* FOOTER */}
        <div
          style={{
            marginTop: 7,
            color: "#58978a",
            fontSize:
              "clamp(8px, 0.72vw, 10px)",
            fontWeight: 700,
            letterSpacing: "0.2px",
          }}
        >
          drag to plate ↗
        </div>
      </div>
    </div>
  );
}