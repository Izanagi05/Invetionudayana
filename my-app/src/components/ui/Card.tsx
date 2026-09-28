import React from "react";

export type CardVariant =
  | "default"
  | "interactive"
  | "elevated"
  | "glow-green"
  | "glow-amber"
  | "critical";

export type CardPadding = "none" | "sm" | "md" | "lg";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: React.ElementType;
  variant?: CardVariant;
  padding?: CardPadding;
  children: React.ReactNode;
}

const VARIANT_STYLES: Record<CardVariant, string> = {
  default:
    "bg-[var(--bg-surface)] border border-[var(--color-border)] shadow-[var(--shadow-sm)]",
  interactive:
    "bg-[var(--bg-surface)] border border-[var(--color-border)] shadow-[var(--shadow-sm)] hover:border-[var(--green-glow)]/60 hover:shadow-[var(--shadow-glow-green)] hover:-translate-y-0.5 cursor-pointer transition-all duration-200",
  elevated:
    "bg-[var(--bg-elevated)] border border-[var(--color-border)] shadow-[var(--shadow-md)]",
  "glow-green":
    "bg-[var(--bg-surface)] border border-[var(--green-glow)]/40 shadow-[var(--shadow-glow-green)]",
  "glow-amber":
    "bg-[var(--bg-surface)] border border-[var(--amber-sin)]/40 shadow-[var(--shadow-glow-amber)]",
  critical:
    "bg-[var(--bg-surface)] border border-[var(--color-critical)]/60 shadow-[0_0_24px_rgba(228,91,91,0.25)]",
};

const PADDING_STYLES: Record<CardPadding, string> = {
  none: "p-0",
  sm: "p-3 sm:p-4",
  md: "p-5 sm:p-6",
  lg: "p-6 sm:p-8",
};

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      as: Component = "div",
      variant = "default",
      padding = "md",
      children,
      className = "",
      ...props
    },
    ref,
  ) => {
    return (
      <Component
        ref={ref}
        className={`rounded-[var(--radius-lg)] transition-colors overflow-hidden
          ${VARIANT_STYLES[variant]}
          ${PADDING_STYLES[padding]}
          ${className}`}
        {...props}
      >
        {children}
      </Component>
    );
  },
);

Card.displayName = "Card";
