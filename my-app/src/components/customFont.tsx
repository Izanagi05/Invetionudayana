
import React from "react";

export interface CustomFontProps {
  children: React.ReactNode;

  // HTML tag
  as?: React.ElementType;

  // Additional class
  className?: string;

  // Optional styling overrides
  size?: string;
  color?: string;
  weight?: number;
  lineHeight?: number | string;
  letterSpacing?: string;
  uppercase?: boolean;

  // Additional inline style
  style?: React.CSSProperties;
}

export function CustomFont({
  children,
  as: Component = "div",
  className,

  // SAME STYLE AS CUSTOM CARD NAME
  size = "clamp(15px, 1.45vw, 21px)",
  color = "#145648",
  weight = 950,
  lineHeight = 1.02,
  letterSpacing = "-0.5px",
  uppercase = true,

  style,
}: CustomFontProps) {
  const fontStyle: React.CSSProperties = {
    margin: 0,
    padding: 0,

    color,
    fontSize: size,
    lineHeight,
    fontWeight: weight,
    letterSpacing,

    textTransform: uppercase ? "uppercase" : "none",

    // Same feel as the card typography
    fontFamily: "inherit",

    ...style,
  };

  return (
    <Component
      className={className}
      style={fontStyle}
    >
      {children}
    </Component>
  );
}
