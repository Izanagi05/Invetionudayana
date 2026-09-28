import React, { useEffect, useRef, useState } from "react";

interface ScrollFillTextProps {
  eyebrow?: string;
  lines?: string[];
  height?: number;
  scrollRoom?: number;
  textSize?: string;
  maxWidth?: string;
  filledColor?: string;
  emptyColor?: string;
  className?: string;
}

const ScrollFillText: React.FC<ScrollFillTextProps> = ({
  eyebrow = "TENTANG KARMA BUMI",
  lines = [
    "Setiap pilihan meninggalkan jejak.",
    "Karma Bumi menimbang beban ekologismu —",
    "dari mandi 40 menit hingga sampah plastik.",
    "Akui dosamu secara jujur dan anonim,",
    "lalu tebus dengan aksi nyata untuk bumi kita.",
  ],
  height = 100,
  scrollRoom = 110,
  textSize = "text-2xl sm:text-3xl md:text-4xl lg:text-5xl",
  maxWidth = "max-w-4xl",
  filledColor = "#203028",
  emptyColor = "#5c7d6c",
  className = "",
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"before" | "active" | "after">("before");

  useEffect(() => {
    let ticking = false;

    const updateProgress = () => {
      const wrapper = wrapperRef.current;
      if (!wrapper) return;

      const rect = wrapper.getBoundingClientRect();
      const vh = window.innerHeight;
      const scrollRoomPx = (scrollRoom / 100) * vh;
      const heightPx = (height / 100) * vh;

      if (rect.top > 0) {
        // Wrapper belum mencapai atas viewport
        setPhase("before");
        setProgress(0);
      } else if (rect.bottom <= heightPx) {
        // Wrapper sudah habis dilewati
        setPhase("after");
        setProgress(1);
      } else {
        // Aktif: wrapper sedang di zona scroll animasi
        setPhase("active");
        const scrolled = -rect.top;
        const raw = scrolled / scrollRoomPx;
        setProgress(Math.min(Math.max(raw, 0), 1));
      }

      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateProgress);
        ticking = true;
      }
    };

    updateProgress();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateProgress);
    };
  }, [scrollRoom, height]);

  const totalHeight = height + scrollRoom;

  return (
    <div
      ref={wrapperRef}
      className={`relative ${className} bg-[#f8f6ea]`}
      style={{ height: `${totalHeight}vh` }}
    >
      <div
        style={{
          position: phase === "active" ? "fixed" : "absolute",
          top: phase === "after" ? "auto" : 0,
          bottom: phase === "after" ? 0 : "auto",
          left: 0,
          right: 0,
          height: `${height}vh`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "clamp(48px, 8vh, 100px) clamp(16px, 4vw, 10%) clamp(24px, 4vh, 48px) clamp(16px, 4vw, 10%)",
          boxSizing: "border-box",
          zIndex: phase === "active" ? 10 : "auto",
        }}
      >
        <div className={`w-full mx-auto ${maxWidth} text-center`}>
          {eyebrow && (
            <div className="mb-4 sm:mb-6 md:mb-8 flex justify-center">
              <span
                className="rounded-full px-4 py-1.5 text-xs font-bold tracking-[0.18em]"
                style={{
                  border: "1.5px solid #4e9b7c",
                  backgroundColor: "#dcf2eb",
                  color: "#235c46",
                  boxShadow: "0 2px 0 #34735a",
                }}
              >
                {eyebrow}
              </span>
            </div>
          )}

          <div className={`${textSize} font-medium leading-[1.3] sm:leading-[1.25] tracking-[-0.03em] sm:tracking-[-0.04em] flex flex-col gap-1 sm:gap-1.5`}>
            {lines.map((line, index) => {
              const start = index / lines.length;
              const end = (index + 1) / lines.length;
              const lineProgress = Math.min(
                Math.max((progress - start) / (end - start), 0),
                1
              );

              return (
                <div key={index} className="relative">
                  <span style={{ color: emptyColor }}>{line}</span>
                  <span
                    className="absolute inset-0"
                    style={{
                      color: filledColor,
                      clipPath: `inset(0 ${(1 - lineProgress) * 100}% 0 0)`,
                    }}
                  >
                    {line}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScrollFillText;