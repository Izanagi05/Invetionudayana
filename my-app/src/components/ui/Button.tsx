import React from "react";
import { Loader2 } from "lucide-react";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "amber"
  | "critical"
  | "ghost"
  | "outline";

export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--green-glow)] text-[var(--bg-void)] font-semibold shadow-[var(--shadow-sm)] hover:brightness-110 hover:shadow-[var(--shadow-glow-green)] active:scale-[0.98]",
  secondary:
    "bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--color-border)] hover:border-[var(--green-glow)] hover:bg-[var(--bg-elevated)] active:scale-[0.98]",
  amber:
    "bg-[var(--amber-sin)] text-[var(--bg-void)] font-semibold shadow-[var(--shadow-sm)] hover:brightness-110 hover:shadow-[var(--shadow-glow-amber)] active:scale-[0.98]",
  critical:
    "bg-[var(--color-critical)] text-white font-semibold hover:brightness-110 active:scale-[0.98]",
  ghost:
    "bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--white-glass)] active:scale-[0.98]",
  outline:
    "bg-transparent text-[var(--text-primary)] border border-[var(--color-border)] hover:border-[var(--green-glow)] hover:bg-[var(--white-glass)] active:scale-[0.98]",
};

const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-xs rounded-[var(--radius-sm)] gap-1.5 tracking-wider",
  md: "px-4 py-2 text-sm rounded-[var(--radius-md)] gap-2 tracking-wide",
  lg: "px-6 py-3 text-base rounded-[var(--radius-md)] gap-2.5 font-semibold",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = "primary",
      size = "md",
      isLoading = false,
      leftIcon,
      rightIcon,
      fullWidth = false,
      disabled,
      className = "",
      type = "button",
      ...props
    },
    ref,
  ) => {
    const isDisabled = disabled || isLoading;

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-busy={isLoading}
        className={`inline-flex items-center justify-center select-none font-medium transition-all duration-200
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--green-glow)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-void)]
          ${VARIANT_STYLES[variant]}
          ${SIZE_STYLES[size]}
          ${fullWidth ? "w-full" : ""}
          ${isDisabled ? "opacity-50 cursor-not-allowed pointer-events-none" : "cursor-pointer"}
          ${className}`}
        {...props}
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin text-current" aria-hidden="true" />
        ) : (
          leftIcon && <span className="inline-flex shrink-0" aria-hidden="true">{leftIcon}</span>
        )}
        <span>{children}</span>
        {!isLoading && rightIcon && (
          <span className="inline-flex shrink-0" aria-hidden="true">{rightIcon}</span>
        )}
      </button>
    );
  },
);

Button.displayName = "Button";
