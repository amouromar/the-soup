"use client";

import React from "react";

interface IconifyProps {
  icon: string;
  className?: string;
  strokeWidth?: string | number;
  style?: React.CSSProperties;
  width?: string | number;
  height?: string | number;
}

export function Iconify({
  icon,
  className = "",
  strokeWidth = "1.5",
  style,
  width,
  height,
}: IconifyProps) {
  return React.createElement("iconify-icon", {
    icon,
    class: className,
    style: {
      strokeWidth,
      ...style,
    },
    width,
    height,
  });
}
