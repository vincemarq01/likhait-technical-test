/**
 * Reusable SelectBox component
 */

import React from "react";
import { COLORS } from "../constants/colors";
import { LayoutProps, getLayoutStyles } from "./layoutProps";

interface SelectBoxProps
  extends React.SelectHTMLAttributes<HTMLSelectElement>,
    LayoutProps {
  label?: string;
  error?: string;
  fullWidth?: boolean;
  options: Array<{ value: string; label: string }>;
  visuallyHiddenLabel?: boolean;
}

export function SelectBox({
  label,
  error,
  fullWidth = false,
  options,
  visuallyHiddenLabel = false,
  id,
  mt,
  mb,
  ml,
  mr,
  ...props
}: SelectBoxProps) {
  const generatedId = React.useId();
  const selectId = id || generatedId;

  const containerStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    width: fullWidth ? "100%" : "auto",
    ...getLayoutStyles({ mt, mb, ml, mr }),
  };

  const labelStyle: React.CSSProperties = visuallyHiddenLabel
    ? {
        position: "absolute",
        width: "1px",
        height: "1px",
        padding: 0,
        margin: "-1px",
        overflow: "hidden",
        clip: "rect(0, 0, 0, 0)",
        whiteSpace: "nowrap",
        border: 0,
      }
    : {
        fontSize: "0.875rem",
        fontWeight: 600,
        color: COLORS.text.primary,
      };

  const selectStyle: React.CSSProperties = {
    padding: "0.5rem 0.75rem",
    fontSize: "1rem",
    border: `1px solid ${error ? COLORS.danger : COLORS.border}`,
    borderRadius: "0.375rem",
    outline: "none",
    transition: "border-color 0.2s",
    backgroundColor: COLORS.background.main,
    color: COLORS.text.primary,
    cursor: "pointer",
  };

  const errorStyle: React.CSSProperties = {
    fontSize: "0.75rem",
    color: COLORS.danger,
    marginTop: "-0.25rem",
  };

  return (
    <div style={containerStyle}>
      {label && (
        <label htmlFor={selectId} style={labelStyle}>
          {label}
        </label>
      )}
      <select id={selectId} style={selectStyle} {...props}>
        <option value="">Select...</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <span style={errorStyle}>{error}</span>}
    </div>
  );
}
