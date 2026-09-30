import { useEffect } from "react";
import Lenis from "lenis";
import { PixelCursorTrail } from "./ui/pixel-trail";

function isLandingPage() {
  return window.location.pathname === "/";
}

export default function GlobalMotion() {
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

  return <PixelCursorTrail />;
}

