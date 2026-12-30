"use client";

import React from "react";
import Image from "next/image";
import { Image as ImageIcon } from "lucide-react";
import { assetPath } from "@/lib/assetPath";

interface MediaSlotProps {
  src?: string;
  alt: string;
  placeholderLabel?: string;
  variant?: "light" | "dark" | "crest";
  sizes?: string;
  priority?: boolean;
  className?: string;
  compact?: boolean;
}

export function MediaSlot({
  src,
  alt,
  placeholderLabel = "Image Placeholder",
  variant = "light",
  sizes = "100vw",
  priority = false,
  className = "object-cover",
  compact = false,
}: MediaSlotProps) {
  if (src) {
    return (
      <Image
        src={assetPath(src)}
        alt={alt}
        fill
        priority={priority}
        className={className}
        sizes={sizes}
      />
    );
  }

  if (variant === "crest") {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#fffbf0] to-[#f7e7c4] text-[var(--color-saffron)] select-none">
        <span className="font-serif font-bold text-lg md:text-2xl leading-none">
          ॐ
        </span>
        {!compact ? (
          <span className="text-[8px] md:text-[9px] font-bold uppercase tracking-widest text-[var(--color-text-dark)]/60 mt-1">
            Logo
          </span>
        ) : null}
      </div>
    );
  }

  if (variant === "dark") {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#2a1c15] via-[#3c2218] to-[#1a100c] text-white/40 select-none p-4 text-center">
        <ImageIcon
          className={compact ? "w-5 h-5 mb-1 opacity-50" : "w-8 h-8 mb-2 opacity-40"}
        />
        {!compact ? (
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45">
            {placeholderLabel}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-[#f6efe2] border border-dashed border-[var(--color-saffron)]/25 text-[var(--color-text-dark)]/45 select-none p-4 text-center">
      <ImageIcon
        className={compact ? "w-5 h-5 opacity-55" : "w-8 h-8 mb-2 opacity-50"}
      />
      {!compact ? (
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--color-text-dark)]/55">
          {placeholderLabel}
        </span>
      ) : null}
    </div>
  );
}
