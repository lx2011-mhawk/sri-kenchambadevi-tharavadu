"use client";

import React from "react";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  align?: "center" | "left";
  showDivider?: boolean;
  dividerOpacityClass?: string;
  watermark?: string;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  align = "center",
  showDivider = true,
  dividerOpacityClass = "bg-[var(--color-saffron)]",
  watermark = "ॐ",
  className = "",
}: SectionHeaderProps) {
  const isCentered = align === "center";

  return (
    <div
      className={`flex flex-col ${
        isCentered
          ? "items-center text-center"
          : "items-center md:items-start text-center md:text-left"
      } ${className}`}
    >
      <div className="relative inline-block mb-4">
        <span
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center text-6xl opacity-[0.06] pointer-events-none select-none font-serif -z-0"
        >
          {watermark}
        </span>
        <span className="relative z-10 text-[var(--color-saffron)] font-bold uppercase text-sm block tracking-[0.2em]">
          {eyebrow}
        </span>
      </div>
      <h2 className="text-3xl md:text-5xl font-serif font-bold text-[var(--color-text-dark)] leading-tight">
        {title}
      </h2>
      {showDivider ? (
        <div
          className={`w-24 h-1 ${dividerOpacityClass} mt-6 ${
            isCentered ? "mx-auto" : ""
          }`}
        />
      ) : null}
    </div>
  );
}
