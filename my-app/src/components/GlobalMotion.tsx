import { useEffect, useRef } from "react";
import Lenis from "lenis";

const INTERACTIVE_SELECTOR =
  "a, button, input, textarea, select, summary, [role=button], [draggable=true], [data-cursor]";

function isLandingPage() {
  return window.location.pathname === "/";
}

export default function GlobalMotion() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const isTouchDevice = navigator.maxTouchPoints > 0;
    if (!finePointer.matches || isTouchDevice) return;

    const root = document.documentElement;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    root.classList.add("kb-custom-cursor-enabled");

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let ringX = targetX;
    let ringY = targetY;
    let frameId = 0;
    let isVisible = false;

    const render = () => {
      const ease = reducedMotion.matches ? 1 : 0.18;
      ringX += (targetX - ringX) * ease;
      ringY += (targetY - ringY) * ease;
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      frameId = window.requestAnimationFrame(render);
    };

    const handlePointerMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!isVisible) {
        isVisible = true;
        root.classList.add("kb-cursor-visible");
      }
    };

    const handlePointerOver = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest(INTERACTIVE_SELECTOR)) {
        root.classList.add("kb-cursor-hover");
      }
    };

    const handlePointerOut = (event: PointerEvent) => {
      const relatedTarget = event.relatedTarget as HTMLElement | null;
      if (!relatedTarget?.closest(INTERACTIVE_SELECTOR)) {
        root.classList.remove("kb-cursor-hover");
      }
    };

    const handleWindowBlur = () => {
      root.classList.remove("kb-cursor-visible", "kb-cursor-hover");
      isVisible = false;
    };

    document.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    document.addEventListener("pointerover", handlePointerOver, {
      passive: true,
    });
    document.addEventListener("pointerout", handlePointerOut, {
      passive: true,
    });
    window.addEventListener("blur", handleWindowBlur);
    frameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(frameId);
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerover", handlePointerOver);
      document.removeEventListener("pointerout", handlePointerOut);
      window.removeEventListener("blur", handleWindowBlur);
      root.classList.remove(
        "kb-custom-cursor-enabled",
        "kb-cursor-visible",
        "kb-cursor-hover",
      );
    };
  }, []);

  useEffect(() => {
    if (!isLandingPage()) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const lenis = new Lenis({
      anchors: true,
      autoRaf: true,
      smoothWheel: true,
    });
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    return () => {
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
      lenis.destroy();
    };
  }, []);

  return (
    <div className="kb-cursor" aria-hidden="true">
      <div className="kb-cursor-ring" ref={ringRef} />
      <div className="kb-cursor-dot" ref={dotRef} />
    </div>
  );
}
