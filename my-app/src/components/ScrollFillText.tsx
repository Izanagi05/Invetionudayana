import React, { useEffect, useRef, useState } from "react";

interface ScrollFillTextProps {
  eyebrow?: string;
  lines?: string[];

  /**
   * Tinggi tampilan utama.
   * Contoh:
   * 100 = full screen
   * 80  = lebih kecil
   * 70  = lebih pendek
   */
  height?: number;

  /**
   * Jarak scroll yang digunakan untuk animasi.
   * Tidak mempengaruhi tinggi visual konten.
   */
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
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let ticking = false;

    const updateProgress = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      /*
       * Section mulai mengaktifkan animasi ketika
       * bagian atas section mulai masuk viewport.
       */

      const start = viewportHeight;

      /*
       * scrollRoom hanya mengatur seberapa jauh
       * user harus scroll untuk menyelesaikan animasi.
       */

      const scrollRoomPx =
        (scrollRoom / 100) * viewportHeight;

      const distance =
        start - rect.top;

      const rawProgress =
        distance / scrollRoomPx;

      const nextProgress = Math.min(
        Math.max(rawProgress, 0),
        1
      );

      setProgress(nextProgress);

      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateProgress);
        ticking = true;
      }
    };

    updateProgress();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateProgress);
    };
  }, [scrollRoom]);

  return (
    <section
      ref={sectionRef}
      className={`relative ${className}`}
      style={{
        height: `${height}vh`,
      }}
    >
      {/* 
        Visual container.
        Tingginya mengikuti height.
      */}
      <div
        className="
          relative
          flex
          w-full
          items-center
          justify-center
          px-6
        "
        style={{
          height: `${height}vh`,
        }}
      >
        <div
          className={`w-full ${maxWidth} text-center`}
        >
          {/* Eyebrow */}
          {eyebrow && (
            <div className="mb-8 flex justify-center">
              <span
                className="
                  rounded-full
                  px-4
                  py-1.5
                  text-xs
                  font-semibold
                  tracking-[0.18em]
                "
                style={{
                  border:
                    "1px solid rgba(255,255,255,0.15)",
                  backgroundColor:
                    "rgba(255,255,255,0.06)",
                  color:
                    "rgba(255,255,255,0.5)",
                }}
              >
                {eyebrow}
              </span>
            </div>
          )}

          {/* Text */}
          <div
            className={`
              ${textSize}
              font-medium
              leading-[1.25]
              tracking-[-0.04em]
            `}
          >
            {lines.map((line, index) => {
              /*
               * Membagi progress secara merata
               * ke masing-masing baris.
               */

              const start =
                index / lines.length;

              const end =
                (index + 1) / lines.length;

              const lineProgress = Math.min(
                Math.max(
                  (progress - start) /
                    (end - start),
                  0
                ),
                1
              );

              return (
                <div
                  key={index}
                  className="relative"
                >
                  {/* Empty */}
                  <span
                    style={{
                      color: emptyColor,
                    }}
                  >
                    {line}
                  </span>

                  {/* Filled */}
                  <span
                    className="
                      absolute
                      inset-0
                    "
                    style={{
                      color: filledColor,

                      clipPath: `inset(
                        0
                        ${(1 - lineProgress) * 100}%
                        0
                        0
                      )`,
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
    </section>
  );
};

export default ScrollFillText;