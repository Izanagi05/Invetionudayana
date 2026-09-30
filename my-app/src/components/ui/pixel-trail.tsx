"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { cn } from "@/lib/utils";

export interface PixelCursorTrailProps {
  className?: string;
  leafSize?: number;
  trailLength?: number;
  fadeSpeed?: number;
  colors?: string[];
  hoverColors?: string[];
  showDot?: boolean;
  showRing?: boolean;
}

interface LeafPixel {
  id: number;
  x: number;
  y: number;
  opacity: number;
  age: number;
  rotation: number;
  color: string;
}

// Warna kursor bawaan Karma Bumi (green-glow, green-deep, muted)
const DEFAULT_LEAF_COLORS = [
  "#4e9b7c", // var(--green-glow)
  "#34735a", // var(--green-deep)
  "#8ae280", // bright leaf green
  "#82c3aa", // var(--green-muted)
  "#5ca88b", // mid tone
];

// Warna kursor saat melayang di atas elemen interaktif (amber sin)
const HOVER_LEAF_COLORS = [
  "#f5a623", // var(--amber-sin)
  "#d4880a",
  "#f7ba54",
];

const INTERACTIVE_SELECTOR =
  "a, button, input, textarea, select, summary, [role=button], [draggable=true], [data-cursor]";

/**
 * PixelCursorTrail (Leaf Cursor Trail)
 * Menerapkan animasi trail kursor dengan bentuk aset daun botani dari Splash Screen Karma Bumi,
 * sembari mempertahankan kondisi pointer (non-touch, fine-pointer) serta warna kursor asli.
 */
export function PixelCursorTrail({
  className,
  leafSize = 16,
  trailLength = 35,
  fadeSpeed = 0.032,
  colors = DEFAULT_LEAF_COLORS,
  hoverColors = HOVER_LEAF_COLORS,
  showDot = true,
  showRing = true,
}: PixelCursorTrailProps) {
  const [pixels, setPixels] = useState<LeafPixel[]>([]);
  const [isSupported, setIsSupported] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const pixelIdRef = useRef(0);
  const lastPositionRef = useRef({ x: 0, y: 0 });
  const mousePosRef = useRef({ x: -100, y: -100 });
  const ringPosRef = useRef({ x: -100, y: -100 });
  const animationRef = useRef<number | null>(null);
  const isHoveringRef = useRef(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const createPixel = useCallback(
    (x: number, y: number, angle: number) => {
      const palette = isHoveringRef.current ? hoverColors : colors;
      const color = palette[Math.floor(Math.random() * palette.length)];
      return {
        id: pixelIdRef.current++,
        x,
        y,
        opacity: 0.9,
        age: 0,
        rotation: angle + (Math.random() * 40 - 20),
        color,
      };
    },
    [colors, hoverColors]
  );

  useEffect(() => {
    // Kondisi kursor: hanya aktif jika desktop/fine pointer & bukan perangkat layar sentuh
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const isTouchDevice = navigator.maxTouchPoints > 0;

    if (!finePointer.matches || isTouchDevice) {
      setIsSupported(false);
      return;
    }

    setIsSupported(true);
    const root = document.documentElement;
    root.classList.add("kb-custom-cursor-enabled");

    const handlePointerMove = (e: PointerEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      mousePosRef.current = { x, y };

      if (!isVisible) {
        setIsVisible(true);
        root.classList.add("kb-cursor-visible");
      }

      const dx = x - lastPositionRef.current.x;
      const dy = y - lastPositionRef.current.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance > leafSize * 0.75) {
        const movementAngle = (Math.atan2(dy, dx) * 180) / Math.PI;
        const newPixel = createPixel(x, y, movementAngle);
        setPixels((prev) => [...prev.slice(-trailLength), newPixel]);
        lastPositionRef.current = { x, y };
      }
    };

    const handlePointerOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest(INTERACTIVE_SELECTOR)) {
        setIsHovering(true);
        isHoveringRef.current = true;
        root.classList.add("kb-cursor-hover");
      }
    };

    const handlePointerOut = (e: PointerEvent) => {
      const related = e.relatedTarget as HTMLElement | null;
      if (!related?.closest(INTERACTIVE_SELECTOR)) {
        setIsHovering(false);
        isHoveringRef.current = false;
        root.classList.remove("kb-cursor-hover");
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
      root.classList.remove("kb-cursor-visible", "kb-cursor-hover");
    };

    const handleWindowBlur = () => {
      setIsVisible(false);
      root.classList.remove("kb-cursor-visible", "kb-cursor-hover");
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerover", handlePointerOver, { passive: true });
    document.addEventListener("pointerout", handlePointerOut, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("blur", handleWindowBlur);

    // Animasi requestAnimationFrame loop
    const animate = () => {
      // Update posisi dot dan ring follower
      const targetX = mousePosRef.current.x;
      const targetY = mousePosRef.current.y;

      ringPosRef.current.x += (targetX - ringPosRef.current.x) * 0.2;
      ringPosRef.current.y += (targetY - ringPosRef.current.y) * 0.2;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPosRef.current.x}px, ${ringPosRef.current.y}px, 0)`;
      }

      // Update partikel daun dari trail
      setPixels((prev) => {
        if (prev.length === 0) return prev;
        return prev
          .map((pixel) => ({
            ...pixel,
            opacity: pixel.opacity - fadeSpeed,
            age: pixel.age + 1,
            y: pixel.y - 0.2, // Daun perlahan melayang naik secara halus
          }))
          .filter((pixel) => pixel.opacity > 0);
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerover", handlePointerOver);
      document.removeEventListener("pointerout", handlePointerOut);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("blur", handleWindowBlur);
      root.classList.remove(
        "kb-custom-cursor-enabled",
        "kb-cursor-visible",
        "kb-cursor-hover"
      );
    };
  }, [createPixel, fadeSpeed, leafSize, trailLength, isVisible]);

  if (!isSupported) {
    return null;
  }

  return (
    <div
      className={cn(
        "pointer-events-none fixed inset-0 z-[99999] overflow-hidden select-none",
        className
      )}
      aria-hidden="true"
    >
      {/* ── Partikel Daun Melayang (Asset Splash Screen) ── */}
      {pixels.map((pixel) => {
        const sizeMultiplier = Math.max(0.35, 1 - pixel.age / 45);
        const currentSize = leafSize * sizeMultiplier;

        return (
          <div
            key={pixel.id}
            className="absolute pointer-events-none will-change-transform"
            style={{
              left: pixel.x,
              top: pixel.y,
              width: currentSize,
              height: currentSize,
              opacity: pixel.opacity,
              transform: `translate(-50%, -50%) rotate(${pixel.rotation}deg)`,
              color: pixel.color,
              filter: `drop-shadow(0 0 4px ${pixel.color}88)`,
              transition: "opacity 0.05s linear",
            }}
          >
            {/* SVG Daun dari Splash Screen */}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-full h-full"
            >
              <path
                d="M12 2C6.5 2 3 6.5 3 12c0 4.5 3 8 7 9 0-3 1-6 3-8 2-2 5-3 8-3 0-5.5-3.5-8-9-8z"
                fill="currentColor"
              />
            </svg>
          </div>
        );
      })}

      {/* ── Ring Follower Kursor (Kondisi & Warna Dipertahankan) ── */}
      {showRing && (
        <div
          ref={ringRef}
          className={cn(
            "fixed top-0 left-0 pointer-events-none rounded-full will-change-transform border transition-[width,height,margin,border-color,background-color] duration-200",
            isHovering
              ? "w-[37px] h-[37px] -mt-[18.5px] -ml-[18.5px] border-[#f5a623] bg-[#f5a623]/10"
              : "w-[27px] h-[27px] -mt-[13.5px] -ml-[13.5px] border-[#4e9b7c]/70 bg-transparent"
          )}
          style={{ opacity: isVisible ? 1 : 0 }}
        />
      )}

      {/* ── Dot Inti Kursor (Kondisi & Warna Dipertahankan) ── */}
      {showDot && (
        <div
          ref={dotRef}
          className="fixed top-0 left-0 pointer-events-none rounded-full will-change-transform w-[5px] h-[5px] -mt-[2.5px] -ml-[2.5px] bg-[#4e9b7c]"
          style={{
            boxShadow: isHovering
              ? "0 0 12px rgba(245, 166, 35, 0.85)"
              : "0 0 12px rgba(78, 155, 124, 0.8)",
            opacity: isVisible ? 1 : 0,
          }}
        />
      )}
    </div>
  );
}

export default PixelCursorTrail;
