import React from "react";

export type TypographyVariant =
  | "display"
  | "headline-lg"
  | "headline-md"
  | "headline-sm"
  | "title-lg"
  | "title-md"
  | "title-sm"
  | "body-lg"
  | "body-md"
  | "body-sm"
  | "caption"
  | "mono";

export type TypographyColor =
  | "primary"
  | "secondary"
  | "muted"
  | "accent"
  | "amber"
  | "critical"
  | "inherit";

export interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  as?: React.ElementType;
  variant?: TypographyVariant;
  color?: TypographyColor;
  children: React.ReactNode;
}

const VARIANT_STYLES: Record<TypographyVariant, string> = {
  display: "font-display text-[var(--text-headline-xl)] uppercase tracking-wider leading-none",
  "headline-lg": "font-sans font-extrabold text-[var(--text-headline-lg)] tracking-tight leading-tight",
  "headline-md": "font-sans font-bold text-[var(--text-headline-md)] tracking-tight leading-tight",
  "headline-sm": "font-sans font-bold text-[var(--text-headline-sm)] tracking-tight leading-snug",
  "title-lg": "font-sans font-bold text-xl sm:text-2xl tracking-normal leading-snug",
  "title-md": "font-sans font-semibold text-lg sm:text-xl tracking-normal leading-snug",
  "title-sm": "font-sans font-semibold text-base sm:text-lg tracking-normal leading-normal",
  "body-lg": "font-sans text-base sm:text-lg leading-relaxed font-normal",
  "body-md": "font-sans text-sm sm:text-base leading-relaxed font-normal",
  "body-sm": "font-sans text-xs sm:text-sm leading-normal font-normal",
  caption: "font-sans text-xs tracking-wider uppercase font-semibold text-[var(--text-muted)]",
  mono: "font-mono text-xs sm:text-sm tracking-wide font-medium",
};

const COLOR_STYLES: Record<TypographyColor, string> = {
  primary: "text-[var(--text-primary)]",
  secondary: "text-[var(--text-secondary)]",
  muted: "text-[var(--text-muted)]",
  accent: "text-[var(--green-glow)]",
  amber: "text-[var(--amber-sin)]",
  critical: "text-[var(--color-critical)]",
  inherit: "text-inherit",
};

export function Typography({
  as: Component = "p",
  variant = "body-md",
  color = "inherit",
  children,
  className = "",
  ...props
}: TypographyProps) {
  return (
    <Component
      className={`${VARIANT_STYLES[variant]} ${COLOR_STYLES[color]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
