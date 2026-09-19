import {
  useCallback,
  useEffect,
  useRef,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import rainforestImage from "../assets/karma-rainforest.jpg";

type ScrollExpandProps = HTMLAttributes<HTMLDivElement> & {
  src?: string;
  mediaType?: "image" | "video";
  poster?: string;
  alt?: string;
  title?: string;
  scrollHint?: string;
  startWidth?: number;
  startHeight?: number;
  startRadius?: number;
  endRadius?: number;
  mediaZoom?: number;
  scrollDistance?: number;
  holdDistance?: number;
  smoothing?: number;
  overlayScrim?: number;
  useWindowScroll?: boolean;
  enabled?: boolean;
  children?: ReactNode;
};

type ScrollConfig = Required<Pick<ScrollExpandProps,
  "startWidth" | "startHeight" | "startRadius" | "endRadius" | "mediaZoom" |
  "scrollDistance" | "holdDistance" | "smoothing" | "overlayScrim" |
  "useWindowScroll" | "enabled"
>>;

const clamp = (value: number, min: number, max: number) =>
  value < min ? min : value > max ? max : value;

const smoothstep = (edge0: number, edge1: number, value: number) => {
  const progress = clamp((value - edge0) / (edge1 - edge0 || 0.000001), 0, 1);
  return progress * progress * (3 - 2 * progress);
};

export default function ScrollExpand({
  src = rainforestImage,
  mediaType = "image",
  poster = "",
  alt = "Kanopi hutan hijau yang disinari matahari pagi",
  title = "Every Action Leaves a Mark.",
  scrollHint = "SCROLL TO REFLECT",
  startWidth = 42,
  startHeight = 58,
  startRadius = 24,
  endRadius = 0,
  mediaZoom = 1.3,
  scrollDistance = 1.35,
  holdDistance = 0.35,
  smoothing = 0.1,
  overlayScrim = 0.42,
  useWindowScroll = true,
  enabled = true,
  children,
  className = "",
  style,
  ...rest
}: ScrollExpandProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLImageElement | HTMLVideoElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const propsRef = useRef<ScrollConfig>({
    startWidth, startHeight, startRadius, endRadius, mediaZoom, scrollDistance,
    holdDistance, smoothing, overlayScrim, useWindowScroll, enabled,
  });

  propsRef.current = {
    startWidth, startHeight, startRadius, endRadius, mediaZoom, scrollDistance,
    holdDistance, smoothing, overlayScrim, useWindowScroll, enabled,
  };

  const applyProgress = useCallback((progress: number) => {
    const frame = frameRef.current;
    const media = mediaRef.current;
    if (!frame || !media) return;
    const config = propsRef.current;
    const eased = smoothstep(0, 1, progress);
    const width = config.startWidth + (100 - config.startWidth) * eased;
    const height = config.startHeight + (100 - config.startHeight) * eased;
    const insetX = Math.max(0, (100 - width) / 2);
    const insetY = Math.max(0, (100 - height) / 2);
    const radius = config.startRadius + (config.endRadius - config.startRadius) * eased;

    frame.style.clipPath = `inset(${insetY}% ${insetX}% ${insetY}% ${insetX}% round ${radius}px)`;
    media.style.transform = `scale(${config.mediaZoom + (1 - config.mediaZoom) * eased})`;
    if (scrimRef.current) scrimRef.current.style.opacity = `${config.overlayScrim * eased}`;

    if (titleRef.current) {
      const out = smoothstep(0.4, 0.88, progress);
      titleRef.current.style.opacity = `${1 - out}`;
      titleRef.current.style.transform = `translate3d(0, ${-28 * out}px, 0) scale(${1 + 0.06 * out})`;
    }
    if (hintRef.current) {
      const gone = smoothstep(0, 0.12, progress);
      hintRef.current.style.opacity = `${1 - gone}`;
      hintRef.current.style.transform = `translate3d(0, ${8 * gone}px, 0)`;
    }
    if (overlayRef.current) {
      const entered = smoothstep(0.68, 1, progress);
      overlayRef.current.style.opacity = `${entered}`;
      overlayRef.current.style.transform = `translate3d(0, ${18 * (1 - entered)}px, 0)`;
    }
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!root || !track || !stage) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animationFrame = 0;
    let current = 0;
    let target = 0;
    let stageHeight = 0;
    let running = false;

    const measure = () => {
      const config = propsRef.current;
      stageHeight = config.useWindowScroll ? window.innerHeight : root.clientHeight;
      if (!stageHeight) return;
      stage.style.height = `${stageHeight}px`;
      track.style.height = `${stageHeight * (1 + Math.max(0, config.scrollDistance) + Math.max(0, config.holdDistance))}px`;
      stage.style.setProperty("--se-title-size", `${clamp((root.clientWidth || stageHeight) * 0.075, 20, 84)}px`);
    };

    const readProgress = () => {
      const config = propsRef.current;
      if (!config.enabled) return 1;
      const span = stageHeight * Math.max(0.01, config.scrollDistance);
      if (config.useWindowScroll) return clamp(-track.getBoundingClientRect().top / span, 0, 1);
      return clamp(root.scrollTop / span, 0, 1);
    };

    const tick = () => {
      const config = propsRef.current;
      const follow = config.smoothing <= 0 ? 1 : 1 - Math.exp(-1 / (60 * config.smoothing));
      current += (target - current) * follow;
      if (Math.abs(target - current) < 0.0004) {
        current = target;
        running = false;
      }
      applyProgress(current);
      animationFrame = running ? window.requestAnimationFrame(tick) : 0;
    };

    const onScroll = () => {
      target = readProgress();
      if (propsRef.current.smoothing <= 0 || reduceMotion) {
        current = target;
        applyProgress(current);
      } else if (!running) {
        running = true;
        animationFrame = window.requestAnimationFrame(tick);
      }
    };

    const onResize = () => {
      measure();
      target = readProgress();
      current = target;
      applyProgress(current);
    };

    onResize();
    const scroller: Window | HTMLDivElement = useWindowScroll ? window : root;
    scroller.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    const observer = new ResizeObserver(onResize);
    observer.observe(root);

    return () => {
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      scroller.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      observer.disconnect();
    };
  }, [applyProgress, useWindowScroll]);

  const media = mediaType === "video" ? (
    <video ref={(node) => { mediaRef.current = node; }} className="scroll-expand__media" src={src} poster={poster} autoPlay muted loop playsInline />
  ) : (
    <img ref={(node) => { mediaRef.current = node; }} className="scroll-expand__media" src={src} alt={alt} draggable={false} />
  );

  return (
    <div ref={rootRef} className={`scroll-expand ${useWindowScroll ? "" : "scroll-expand--scroller"} ${className}`.trim()} style={style as CSSProperties} {...rest}>
      <div ref={trackRef} className="scroll-expand__track">
        <div ref={stageRef} className="scroll-expand__stage">
          <div className="scroll-expand__atmosphere" aria-hidden="true"><img src={src} alt="" /></div>
          <div ref={frameRef} className="scroll-expand__frame">
            {media}
            <div ref={scrimRef} className="scroll-expand__scrim" />
            {children ? <div ref={overlayRef} className="scroll-expand__overlay">{children}</div> : null}
          </div>
          {title ? <div ref={titleRef} className="scroll-expand__title">{title}</div> : null}
          {scrollHint ? <div ref={hintRef} className="scroll-expand__hint">{scrollHint}</div> : null}
        </div>
      </div>
    </div>
  );
}
