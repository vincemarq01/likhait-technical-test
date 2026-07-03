import React from "react";
import { LayoutProps, getLayoutStyles } from "./layoutProps";

interface StackProps
  extends React.HTMLAttributes<HTMLDivElement>,
    LayoutProps {
  children: React.ReactNode;
  gap?: number | string;
  alignItems?: React.CSSProperties["alignItems"];
  justifyContent?: React.CSSProperties["justifyContent"];
  fullWidth?: boolean;
}

const toGap = (value: number | string | undefined) => {
  if (value === undefined) return undefined;
  return typeof value === "number" ? `${value * 0.5}rem` : value;
};

function Stack({
  children,
  direction,
  gap,
  alignItems,
  justifyContent,
  fullWidth = false,
  style,
  mt,
  mb,
  ml,
  mr,
  ...props
}: StackProps & { direction: "row" | "column" }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: direction,
        gap: toGap(gap),
        alignItems,
        justifyContent,
        width: fullWidth ? "100%" : undefined,
        ...getLayoutStyles({ mt, mb, ml, mr }),
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
}

export function HStack(props: StackProps) {
  return <Stack direction="row" {...props} />;
}

export function VStack(props: StackProps) {
  return <Stack direction="column" {...props} />;
}
