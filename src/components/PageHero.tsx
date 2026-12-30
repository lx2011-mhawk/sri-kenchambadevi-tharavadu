"use client";

import React from "react";
import { MediaSlot } from "@/components/MediaSlot";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  image?: string;
  tall?: boolean;
  cuteHeading?: boolean;
  placeholderLabel?: string;
}

export function PageHero({
  title,
  subtitle,
  image = "",
  tall = false,
  cuteHeading = false,
  placeholderLabel = "Hero Banner Placeholder",
}: PageHeroProps) {
  return (
    <section
      className={`relative w-full flex items-center justify-center overflow-hidden bg-[#1a100c] pt-20 ${
        tall
          ? "h-[56vh] sm:h-[64vh] md:h-[70vh] min-h-[380px]"
          : "h-[340px] sm:h-[400px] md:h-[460px]"
      }`}
    >
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <MediaSlot
          src={image}
          alt={title}
          variant="dark"
          placeholderLabel={placeholderLabel}
          priority
          className="object-cover object-center opacity-80"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/65" />
        <div className="absolute inset-0 bg-[var(--color-saffron)]/10 mix-blend-overlay" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-10">
        <h1
          className={`${
            cuteHeading
              ? "text-4xl md:text-6xl font-cute-latin tracking-wide"
              : "text-3xl md:text-5xl lg:text-6xl font-serif tracking-tight"
          } font-bold text-white mb-4 drop-shadow-lg`}
        >
          {title}
        </h1>
        {subtitle ? (
          <p className="text-base md:text-lg text-white/90 max-w-2xl mx-auto font-medium leading-relaxed">
            {subtitle}
          </p>
        ) : null}
      </div>
    </section>
  );
}
