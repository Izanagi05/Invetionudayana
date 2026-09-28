import React, { useId } from "react";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  characterCount?: number;
  maxCharacters?: number;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      error,
      helperText,
      characterCount,
      maxCharacters,
      id,
      className = "",
      disabled,
      rows = 4,
      ...props
    },
    ref,
  ) => {
    const generatedId = useId();
    const textareaId = id || generatedId;
    const errorId = `${textareaId}-error`;
    const helperId = `${textareaId}-helper`;

    const hasError = Boolean(error);

    return (
      <div className="w-full space-y-1.5 text-left font-sans">
        <div className="flex items-center justify-between">
          {label && (
            <label
              htmlFor={textareaId}
              className="block text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase"
            >
              {label}
            </label>
          )}
          {maxCharacters !== undefined && (
            <span className="text-[10px] text-[var(--text-muted)] font-mono">
              {characterCount ?? 0}/{maxCharacters}
            </span>
          )}
        </div>
        <textarea
          ref={ref}
          id={textareaId}
          rows={rows}
          disabled={disabled}
          aria-invalid={hasError}
          aria-describedby={
            hasError ? errorId : helperText ? helperId : undefined
          }
          className={`w-full bg-[var(--bg-surface)] text-[var(--text-primary)] placeholder-[var(--text-muted)]
            border rounded-[var(--radius-md)] text-sm p-4 transition-all duration-200 resize-y
            ${
              hasError
                ? "border-[var(--color-critical)] focus:ring-2 focus:ring-[var(--color-critical)] focus:border-transparent"
                : "border-[var(--color-border)] hover:border-[var(--text-muted)] focus:border-[var(--green-glow)] focus:ring-2 focus:ring-[var(--green-glow)]/30 focus:outline-none"
            }
            ${disabled ? "opacity-50 cursor-not-allowed bg-[var(--bg-elevated)]" : ""}
            ${className}`}
          {...props}
        />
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

Textarea.displayName = "Textarea";
