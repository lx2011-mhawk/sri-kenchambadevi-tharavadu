"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import { MediaSlot } from "@/components/MediaSlot";
import { useLanguage } from "@/context/LanguageContext";
import { PageHero } from "@/components/PageHero";
import {
  AttractionItem,
  BRAND_IMAGES,
  DISCOVER_ATTRACTIONS,
} from "@/data/trustData";

export default function DiscoverPage() {
  const { lang, t } = useLanguage();
  const [selected, setSelected] = useState<AttractionItem | null>(null);

  return (
    <>
      <PageHero
        image={BRAND_IMAGES.discoverHero}
        placeholderLabel="Discover Banner Placeholder"
        title={
          lang === "en"
            ? "Discover Nearby Sacred Sites"
            : "ಸುತ್ತಮುತ್ತಲಿನ ಪುಣ್ಯ ಕ್ಷೇತ್ರಗಳು"
        }
        subtitle={
          lang === "en"
            ? "Explore ancient temples, ancestral heritage corridors, and Western Ghats foothills surrounding Ainekidu."
            : "ಐನೆಕಿದು ತರವಾಡಿನ ಸುತ್ತಮುತ್ತಲಿನ ಪ್ರಮುಖ ದೇವಾಲಯಗಳು, ಐತಿಹಾಸಿಕ ತಾಣಗಳು ಹಾಗೂ ಪ್ರಕೃತಿ ಸೌಂದರ್ಯ."
        }
      />

      <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-24">
        {DISCOVER_ATTRACTIONS.map((item, idx) => (
          <section
            key={item.id}
            className={`flex flex-col md:flex-row gap-10 lg:gap-16 items-center ${
              idx % 2 === 1 ? "md:flex-row-reverse" : ""
            }`}
          >
            <div className="w-full md:w-1/2">
              <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white group">
                <MediaSlot
                  src={item.image}
                  alt={t(item.title)}
                  placeholderLabel="Landmark Photo Placeholder"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>

            <div className="w-full md:w-1/2 space-y-5 text-center md:text-left">
              <span className="text-xs uppercase font-bold tracking-[0.2em] text-[var(--color-saffron)] block">
                {t(item.distance)}
              </span>
              <h2 className="text-2xl md:text-4xl font-serif font-medium text-[var(--color-text-dark)] leading-tight">
                {t(item.title)}
              </h2>
              <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                {t(item.summary)}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setSelected(item)}
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium uppercase tracking-wider transition-all duration-300 rounded border-2 border-[var(--color-saffron)] text-[var(--color-saffron)] hover:bg-[var(--color-saffron)] hover:text-white cursor-pointer"
                >
                  {lang === "en" ? "More Info" : "ಹೆಚ್ಚಿನ ಮಾಹಿತಿ"}
                </button>
              </div>
            </div>
          </section>
        ))}
      </div>

      {selected ? (
        <div
          className="fixed inset-0 z-[120] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl animate-zoom-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-60 w-full">
              <MediaSlot
                src={selected.image}
                alt={t(selected.title)}
                placeholderLabel="Landmark Photo Placeholder"
                sizes="512px"
              />
              <button
                type="button"
                aria-label="Close"
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 bg-white/90 text-[var(--color-text-dark)] p-2 rounded-full shadow cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-8 space-y-4">
              <span className="text-xs uppercase font-bold tracking-widest text-[var(--color-saffron)] block">
                {t(selected.distance)}
              </span>
              <h3 className="text-2xl font-serif font-bold text-[var(--color-text-dark)]">
                {t(selected.title)}
              </h3>
              <p className="text-gray-600 leading-relaxed">{t(selected.detail)}</p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
