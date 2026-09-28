import React, { useId } from "react";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      helperText,
      leftIcon,
      rightIcon,
      id,
      className = "",
      disabled,
      ...props
    },
    ref,
  ) => {
    const generatedId = useId();
    const inputId = id || generatedId;
    const errorId = `${inputId}-error`;
    const helperId = `${inputId}-helper`;

    const hasError = Boolean(error);

    return (
      <div className="w-full space-y-1.5 text-left font-sans">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase"
          >
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {leftIcon && (
            <span
              className="absolute left-3.5 text-[var(--text-muted)] pointer-events-none flex items-center justify-center"
              aria-hidden="true"
            >
              {leftIcon}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            disabled={disabled}
            aria-invalid={hasError}
            aria-describedby={
              hasError ? errorId : helperText ? helperId : undefined
            }
            className={`w-full bg-[var(--bg-surface)] text-[var(--text-primary)] placeholder-[var(--text-muted)]
              border rounded-[var(--radius-md)] text-sm px-4 py-2.5 transition-all duration-200
              ${leftIcon ? "pl-10" : "pl-4"}
              ${rightIcon ? "pr-10" : "pr-4"}
              ${
                hasError
                  ? "border-[var(--color-critical)] focus:ring-2 focus:ring-[var(--color-critical)] focus:border-transparent"
                  : "border-[var(--color-border)] hover:border-[var(--text-muted)] focus:border-[var(--green-glow)] focus:ring-2 focus:ring-[var(--green-glow)]/30 focus:outline-none"
              }
              ${disabled ? "opacity-50 cursor-not-allowed bg-[var(--bg-elevated)]" : ""}
              ${className}`}
            {...props}
          />
          {rightIcon && (
            <span
              className="absolute right-3.5 text-[var(--text-muted)] flex items-center justify-center"
              aria-hidden="true"
            >
              {rightIcon}
            </span>
          )}
        </div>
        {error ? (
          <p id={errorId} className="text-xs text-[var(--color-critical)] flex items-center gap-1 font-medium">
            <span aria-hidden="true">⚠</span> {error}
          </p>
        ) : helperText ? (
          <p id={helperId} className="text-xs text-[var(--text-muted)]">
            {helperText}
          </p>
        ) : null}
      </div>
    );
  },
);

Input.displayName = "Input";
