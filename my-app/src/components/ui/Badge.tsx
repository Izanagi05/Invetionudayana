import React from "react";

export type BadgeVariant =
  | "growth"
  | "karma"
  | "critical"
  | "neutral"
  | "outline";

export type BadgeSize = "sm" | "md";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  icon?: React.ReactNode;
  indicatorText?: string;
  children: React.ReactNode;
}

const VARIANT_STYLES: Record<BadgeVariant, { container: string; dot: string; defaultIndicator: string }> = {
  growth: {
    container:
      "bg-[var(--green-deep)]/20 text-[var(--green-glow)] border border-[var(--green-glow)]/30",
    dot: "bg-[var(--green-glow)]",
    defaultIndicator: "✦",
  },
  karma: {
    container:
      "bg-[var(--amber-dim)]/20 text-[var(--amber-sin)] border border-[var(--amber-sin)]/30",
    dot: "bg-[var(--amber-sin)]",
    defaultIndicator: "▲",
  },
  critical: {
    container:
      "bg-[var(--color-critical)]/15 text-[var(--color-critical)] border border-[var(--color-critical)]/40",
    dot: "bg-[var(--color-critical)]",
    defaultIndicator: "●",
  },
  neutral: {
    container:
      "bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--color-border)]",
    dot: "bg-[var(--text-muted)]",
    defaultIndicator: "•",
  },
  outline: {
    container:
      "bg-transparent text-[var(--text-primary)] border border-[var(--color-border)]",
    dot: "bg-[var(--text-primary)]",
    defaultIndicator: "—",
  },
};

const SIZE_STYLES: Record<BadgeSize, string> = {
  sm: "text-[10px] px-2 py-0.5 rounded-[var(--radius-xs)] gap-1 tracking-wider uppercase font-mono font-medium",
  md: "text-xs px-2.5 py-1 rounded-[var(--radius-sm)] gap-1.5 tracking-wide font-sans font-medium",
};

export function Badge({
  variant = "neutral",
  size = "sm",
  icon,
  indicatorText,
  children,
  className = "",
  ...props
}: BadgeProps) {
  const currentVariant = VARIANT_STYLES[variant];
  const symbol = indicatorText ?? currentVariant.defaultIndicator;

  return (
    <span
      className={`inline-flex items-center justify-center font-medium select-none
        ${currentVariant.container}
        ${SIZE_STYLES[size]}
        ${className}`}
      {...props}
    >
      {icon ? (
        <span className="shrink-0 flex items-center" aria-hidden="true">
          {icon}
        </span>
      ) : (
        <span
          className="font-bold text-[0.8em] opacity-80 shrink-0"
          aria-hidden="true"
        >
          {symbol}
        </span>
      )}
      <span>{children}</span>
    </span>
  );
}
