import React from "react";
import { COLORS } from "../constants/colors";
import { LayoutProps, getLayoutStyles } from "./layoutProps";

interface MessageBlockProps
  extends React.HTMLAttributes<HTMLDivElement>,
    LayoutProps {
  children: React.ReactNode;
  error?: boolean;
}

export function MessageBlock({
  children,
  error = false,
  style,
  mt,
  mb,
  ml,
  mr,
  ...props
}: MessageBlockProps) {
  const styles: React.CSSProperties = {
    padding: "0.75rem 1rem",
    borderRadius: "0.375rem",
    border: `1px solid ${error ? COLORS.red.re04 : COLORS.blueGreen.bg04}`,
    backgroundColor: error ? COLORS.red.re02 : COLORS.blueGreen.bg02,
    color: error ? COLORS.red.re10 : COLORS.blueGreen.bg10,
    fontSize: "0.875rem",
    ...getLayoutStyles({ mt, mb, ml, mr }),
    ...style,
  };

  return (
    <div role={error ? "alert" : "status"} style={styles} {...props}>
      {children}
    </div>
  );
}
