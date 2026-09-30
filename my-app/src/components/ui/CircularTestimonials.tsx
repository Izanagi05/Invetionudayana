"use client";
import React, {
  useEffect,
  useRef,
  useState,
  useMemo,
  useCallback,
} from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export interface TeamMember {
  quote: string;
  name: string;
  designation: string;
  src: string;
}

interface Colors {
  name?: string;
  designation?: string;
  testimony?: string;
  arrowBackground?: string;
  arrowForeground?: string;
  arrowHoverBackground?: string;
}

interface FontSizes {
  name?: string;
  designation?: string;
  quote?: string;
}

interface CircularTestimonialsProps {
  testimonials: TeamMember[];
  autoplay?: boolean;
  colors?: Colors;
  fontSizes?: FontSizes;
}

function calculateGap(width: number) {
  const minWidth = 1024;
  const maxWidth = 1456;
  const minGap = 60;
  const maxGap = 86;
  if (width <= minWidth) return minGap;
  if (width >= maxWidth) return Math.max(minGap, maxGap + 0.06018 * (width - maxWidth));
  return minGap + (maxGap - minGap) * ((width - minWidth) / (maxWidth - minWidth));
}

export const CircularTestimonials = ({
  testimonials,
  autoplay = true,
  colors = {},
  fontSizes = {},
}: CircularTestimonialsProps) => {
  const colorName = colors.name ?? "#203028";
  const colorDesignation = colors.designation ?? "#24634c";
  const colorTestimony = colors.testimony ?? "#385244";
  const colorArrowBg = colors.arrowBackground ?? "#203028";
  const colorArrowFg = colors.arrowForeground ?? "#f8f6ea";
  const colorArrowHoverBg = colors.arrowHoverBackground ?? "#4e9b7c";
  const fontSizeName = fontSizes.name ?? "1.5rem";
  const fontSizeDesignation = fontSizes.designation ?? "0.8rem";
  const fontSizeQuote = fontSizes.quote ?? "1.05rem";

  const [activeIndex, setActiveIndex] = useState(0);
  const [hoverPrev, setHoverPrev] = useState(false);
  const [hoverNext, setHoverNext] = useState(false);
  const [containerWidth, setContainerWidth] = useState(600);

  const imageContainerRef = useRef<HTMLDivElement>(null);
  const autoplayIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const testimonialsLength = useMemo(() => testimonials.length, [testimonials]);
  const activeTestimonial = useMemo(
    () => testimonials[activeIndex],
    [activeIndex, testimonials]
  );

  useEffect(() => {
    function handleResize() {
      if (imageContainerRef.current) {
        setContainerWidth(imageContainerRef.current.offsetWidth);
      }
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % testimonialsLength);
    if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
  }, [testimonialsLength]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + testimonialsLength) % testimonialsLength);
    if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
  }, [testimonialsLength]);

  useEffect(() => {
    if (autoplay) {
      autoplayIntervalRef.current = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % testimonialsLength);
      }, 5000);
    }
    return () => {
      if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
    };
  }, [autoplay, testimonialsLength]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handlePrev, handleNext]);

  function getImageStyle(index: number): React.CSSProperties {
    const gap = calculateGap(containerWidth);
    const maxStickUp = gap * 0.8;
    const isActive = index === activeIndex;
    const isLeft = (activeIndex - 1 + testimonialsLength) % testimonialsLength === index;
    const isRight = (activeIndex + 1) % testimonialsLength === index;

    if (isActive) {
      return {
        zIndex: 3,
        opacity: 1,
        pointerEvents: "auto",
        transform: "translateX(0px) translateY(0px) scale(1) rotateY(0deg)",
        transition: "all 0.8s cubic-bezier(.4,2,.3,1)",
      };
    }
    if (isLeft) {
      return {
        zIndex: 2,
        opacity: 1,
        pointerEvents: "auto",
        transform: `translateX(-${gap}px) translateY(-${maxStickUp}px) scale(0.85) rotateY(15deg)`,
        transition: "all 0.8s cubic-bezier(.4,2,.3,1)",
      };
    }
    if (isRight) {
      return {
        zIndex: 2,
        opacity: 1,
        pointerEvents: "auto",
        transform: `translateX(${gap}px) translateY(-${maxStickUp}px) scale(0.85) rotateY(-15deg)`,
        transition: "all 0.8s cubic-bezier(.4,2,.3,1)",
      };
    }
    return {
      zIndex: 1,
      opacity: 0,
      pointerEvents: "none",
      transition: "all 0.8s cubic-bezier(.4,2,.3,1)",
    };
  }

  const quoteVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  return (
    <div className="w-full py-4">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 lg:gap-16 items-center">
        {/* Images carousel */}
        <div className="md:col-span-5 flex justify-center py-2 sm:py-4">
          <div
            ref={imageContainerRef}
            className="w-full max-w-[200px] sm:max-w-[260px] md:max-w-[340px]"
            style={{
              position: "relative",
              aspectRatio: "723/1043",
              perspective: "1000px",
            }}
          >
            {testimonials.map((testimonial, index) => (
              <img
                key={testimonial.src}
                src={testimonial.src}
                alt={`Foto profil ${testimonial.name}, ${testimonial.designation}`}
                loading="lazy"
                decoding="async"
                width={360}
                height={520}
                style={{
                  position: "absolute",
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center top",
                  borderRadius: "1.5rem",
                  boxShadow: "0 10px 30px rgba(32,48,40,0.22)",
                  ...getImageStyle(index),
                }}
              />
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="md:col-span-7 flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              variants={quoteVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              <h3
                style={{
                  fontWeight: 800,
                  marginBottom: "0.2rem",
                  color: colorName,
                  fontSize: fontSizeName,
                  fontFamily: "var(--font-display, 'Stojam', sans-serif)",
                  letterSpacing: "0.02em",
                  textTransform: "uppercase",
                }}
              >
                {activeTestimonial.name}
              </h3>
              <p
                style={{
                  marginBottom: "1.2rem",
                  color: colorDesignation,
                  fontSize: fontSizeDesignation,
                  fontFamily: "var(--font-mono, 'Space Mono', monospace)",
                  fontWeight: 900,
                  letterSpacing: "1.2px",
                  textTransform: "uppercase",
                }}
              >
                {activeTestimonial.designation}
              </p>
              <motion.p
                style={{
                  color: colorTestimony,
                  fontSize: fontSizeQuote,
                  fontFamily: "var(--font-body, 'Manrope', sans-serif)",
                  lineHeight: 1.75,
                }}
              >
                {activeTestimonial.quote.split(" ").map((word, i) => (
                  <motion.span
                    key={i}
                    initial={{ filter: "blur(8px)", opacity: 0, y: 5 }}
                    animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, ease: "easeInOut", delay: 0.025 * i }}
                    style={{ display: "inline-block" }}
                  >
                    {word}&nbsp;
                  </motion.span>
                ))}
              </motion.p>
            </motion.div>
          </AnimatePresence>

          {/* Arrow buttons + dots */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", paddingTop: "2rem" }}>
            <button
              onClick={handlePrev}
              onMouseEnter={() => setHoverPrev(true)}
              onMouseLeave={() => setHoverPrev(false)}
              aria-label="Sebelumnya"
              style={{
                width: "2.75rem",
                height: "2.75rem",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "none",
                cursor: "pointer",
                transition: "background-color 0.25s, transform 0.15s",
                backgroundColor: hoverPrev ? colorArrowHoverBg : colorArrowBg,
                boxShadow: `0 4px 0 rgba(0,0,0,0.2)`,
                transform: hoverPrev ? "translateY(-1px)" : "translateY(0)",
              }}
            >
              <ArrowLeft size={16} color={colorArrowFg} />
            </button>
            <button
              onClick={handleNext}
              onMouseEnter={() => setHoverNext(true)}
              onMouseLeave={() => setHoverNext(false)}
              aria-label="Berikutnya"
              style={{
                width: "2.75rem",
                height: "2.75rem",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "none",
                cursor: "pointer",
                transition: "background-color 0.25s, transform 0.15s",
                backgroundColor: hoverNext ? colorArrowHoverBg : colorArrowBg,
                boxShadow: `0 4px 0 rgba(0,0,0,0.2)`,
                transform: hoverNext ? "translateY(-1px)" : "translateY(0)",
              }}
            >
              <ArrowRight size={16} color={colorArrowFg} />
            </button>

            {/* Dot indicators */}
            <div style={{ display: "flex", alignItems: "center", gap: "5px", marginLeft: "4px" }}>
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  aria-label={`Ke anggota ${i + 1}`}
                  style={{
                    width: i === activeIndex ? "18px" : "6px",
                    height: "6px",
                    borderRadius: "99px",
                    border: "none",
                    padding: 0,
                    cursor: "pointer",
                    background: i === activeIndex ? colorArrowHoverBg : "#c8e8da",
                    transition: "all 0.35s cubic-bezier(.34,1.56,.64,1)",
                    boxShadow: i === activeIndex ? `0 2px 0 #34735a` : "none",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CircularTestimonials;
