import React from "react";
import { LayoutProps, getLayoutStyles } from "./layoutProps";

interface MarginBaseProps
  extends React.HTMLAttributes<HTMLDivElement>,
    LayoutProps {
  children: React.ReactNode;
}

export function MarginBase({
  children,
  style,
  mt,
  mb,
  ml,
  mr,
  ...props
}: MarginBaseProps) {
  return (
    <div style={{ ...getLayoutStyles({ mt, mb, ml, mr }), ...style }} {...props}>
      {children}
    </div>
  );
}
