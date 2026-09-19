import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type OptionWheelProps = {
  items: string[];
  defaultSelected?: number;
  onChange?: (index: number, item: string) => void;
  textColor?: string;
  activeColor?: string;
  side?: "left" | "right";
  fontSize?: number;
  spacing?: number;
  curve?: number;
  tilt?: number;
  blur?: number;
  fade?: number;
  minOpacity?: number;
  smoothing?: number;
  inset?: number;
  loop?: boolean;
  draggable?: boolean;
  className?: string;
};

export default function OptionWheel({
  items,
  defaultSelected = 0,
  onChange,
  textColor = "#78917e",
  activeColor = "#e8f2ec",
  side = "left",
  fontSize = 2.4,
  spacing = 1.38,
  curve = 1,
  tilt = 6,
  blur = 1.5,
  fade = 0.22,
  minOpacity = 0.05,
  smoothing = 200,
  inset = 48,
  loop = false,
  draggable = true,
  className = "",
}: OptionWheelProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const position = useRef(defaultSelected);
  const target = useRef(defaultSelected);
  const frame = useRef(0);
  const lastTime = useRef(0);
  const drag = useRef<{ y: number; start: number } | null>(null);
  const [selected, setSelected] = useState(defaultSelected);
  const [dragging, setDragging] = useState(false);

  const select = useCallback((value: number, snap = false) => {
    if (!items.length) return;
    let next = value;
    if (!loop) next = Math.min(Math.max(next, 0), items.length - 1);
    if (snap) next = Math.round(next);
    target.current = next;
    const index = ((Math.round(next) % items.length) + items.length) % items.length;
    setSelected((current) => {
      if (current !== index) onChange?.(index, items[index]);
      return index;
    });
  }, [items, loop, onChange]);

  const animate = useCallback((now: number) => {
    const root = rootRef.current;
    if (!root || !items.length) return;
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const rowHeight = Math.max(fontSize * spacing * rem, 1);
    const dt = Math.min((now - lastTime.current) / 1000, 0.05);
    lastTime.current = now;
    const ease = 1 - Math.exp(-dt / (Math.max(smoothing, 1) / 1000));
    const next = position.current + (target.current - position.current) * ease;
    position.current = Math.abs(target.current - next) < 0.001 ? target.current : next;
    const radius = tilt > 0.0005 ? rowHeight / ((tilt * Math.PI) / 180) : 0;
    const mirror = side === "right" ? -1 : 1;

    itemRefs.current.forEach((element, index) => {
      if (!element) return;
      let distance = index - position.current;
      if (loop && items.length > 1) {
        distance = ((distance % items.length) + items.length) % items.length;
        if (distance > items.length / 2) distance -= items.length;
      }
      const absolute = Math.abs(distance);
      const angle = radius ? Math.max(-Math.PI / 2, Math.min(Math.PI / 2, distance * (tilt * Math.PI / 180))) : 0;
      const y = radius ? radius * Math.sin(angle) : distance * rowHeight;
      const x = radius ? -mirror * radius * (1 - Math.cos(angle)) * curve : 0;
      const rotation = radius ? (mirror * angle * 180) / Math.PI : 0;
      element.style.transform = `translate(${x.toFixed(2)}px, calc(${y.toFixed(2)}px - 50%)) rotate(${rotation.toFixed(2)}deg)`;
      element.style.opacity = String(Math.max(minOpacity, 1 - absolute * fade));
      element.style.filter = blur ? `blur(${(absolute * blur).toFixed(2)}px)` : "none";
      element.style.setProperty("--ow-p", String(Math.max(0, 1 - Math.min(absolute, 1))));
    });

    if (position.current !== target.current) frame.current = requestAnimationFrame(animate);
  }, [blur, curve, fade, fontSize, items.length, loop, minOpacity, side, smoothing, spacing, tilt]);

  const start = useCallback(() => {
    cancelAnimationFrame(frame.current);
    lastTime.current = performance.now();
    frame.current = requestAnimationFrame(animate);
  }, [animate]);

  useEffect(() => {
    select(defaultSelected, true);
    start();
    return () => cancelAnimationFrame(frame.current);
  }, [defaultSelected, select, start]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      select(target.current + Math.max(-1, Math.min(1, event.deltaY / 80)));
      start();
    };
    root.addEventListener("wheel", onWheel, { passive: false });
    return () => root.removeEventListener("wheel", onWheel);
  }, [select, start]);

  const rootStyle = {
    "--ow-text-color": textColor,
    "--ow-active-color": activeColor,
    "--ow-font-size": `${fontSize}rem`,
    "--ow-inset": `${inset}px`,
  } as CSSProperties;

  return (
    <div
      ref={rootRef}
      role="listbox"
      tabIndex={0}
      aria-label="Pilihan aksi lingkungan"
      className={`option-wheel${side === "right" ? " option-wheel--right" : ""}${dragging ? " option-wheel--dragging" : ""} ${className}`}
      style={rootStyle}
      onPointerDown={(event) => {
        if (!draggable) return;
        drag.current = { y: event.clientY, start: target.current };
        setDragging(true);
      }}
      onPointerMove={(event) => {
        if (!drag.current) return;
        select(drag.current.start - (event.clientY - drag.current.y) / (fontSize * spacing * 16));
        start();
      }}
      onPointerUp={() => { if (drag.current) select(target.current, true); drag.current = null; setDragging(false); }}
      onPointerCancel={() => { drag.current = null; setDragging(false); }}
      onKeyDown={(event) => {
        const direction = event.key === "ArrowUp" || event.key === "ArrowLeft" ? -1 : event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : 0;
        if (!direction) return;
        event.preventDefault();
        select(Math.round(target.current) + direction, true);
        start();
      }}
    >
      {items.map((item, index) => (
        <button
          key={item}
          ref={(element) => { itemRefs.current[index] = element; }}
          type="button"
          role="option"
          aria-selected={selected === index}
          className={`option-wheel__item${selected === index ? " option-wheel__item--selected" : ""}`}
          onClick={() => { select(index, true); start(); }}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
