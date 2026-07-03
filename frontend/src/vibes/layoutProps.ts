import React from "react";

export interface LayoutProps {
  mt?: number | string;
  mb?: number | string;
  ml?: number | string;
  mr?: number | string;
}

const toSpacing = (value: number | string | undefined) => {
  if (value === undefined) return undefined;
  return typeof value === "number" ? `${value * 0.5}rem` : value;
};

export const getLayoutStyles = ({
  mt,
  mb,
  ml,
  mr,
}: LayoutProps): React.CSSProperties => ({
  marginTop: toSpacing(mt),
  marginBottom: toSpacing(mb),
  marginLeft: toSpacing(ml),
  marginRight: toSpacing(mr),
});
