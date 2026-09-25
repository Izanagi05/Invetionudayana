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
  eyebrow = "ABOUT",
  lines = [
    "Powered by intelligent insights,",
    "CashMind monitors every financial flow",
    "across your accounts — helping you",
    "save smarter, spend wiser,",
    "and take full control of your financial future.",
  ],
  height = 70,
  scrollRoom = 150,
  textSize = "text-4xl md:text-5xl",
  maxWidth = "max-w-4xl",
  filledColor = "#ffffff",
  emptyColor = "#2a2a2a",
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
      className={`relative ${className} bg-white`}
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
          alignItems: "center",
          justifyContent: "center",
          padding: "0 1.5rem",
          zIndex: phase === "active" ? 10 : "auto",
        }}
      >
        <div className={`w-full ${maxWidth} text-center`}>
          {eyebrow && (
            <div className="mb-8 flex justify-center">
              <span
                className="rounded-full px-4 py-1.5 text-xs font-semibold tracking-[0.18em]"
                style={{
                  border: "1px solid rgba(255,255,255,0.15)",
                  backgroundColor: "rgba(255,255,255,0.06)",
                  color: "rgba(255,255,255,0.5)",
                }}
              >
                {eyebrow}
              </span>
            </div>
          )}

          <div className={`${textSize} font-medium leading-[1.25] tracking-[-0.04em]`}>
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