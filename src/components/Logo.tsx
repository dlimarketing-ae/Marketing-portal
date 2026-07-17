import React from "react";

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
  theme?: "dark" | "light";
}

export default function Logo({ className = "", iconOnly = false, theme = "dark" }: LogoProps) {
  const isDark = theme === "dark";
  return (
    <div className={`flex items-center select-none ${className}`}>
      <span className={`text-sm font-normal font-sans transition-colors duration-300 ${
        isDark ? "text-white" : "text-[#1e1b29]"
      }`}>
        Marketing Connect
      </span>
    </div>
  );
}
