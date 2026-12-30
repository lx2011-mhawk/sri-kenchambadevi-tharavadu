"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import { MediaSlot } from "@/components/MediaSlot";
import { assetPath } from "@/lib/assetPath";
import { useLanguage } from "@/context/LanguageContext";
import { PageHero } from "@/components/PageHero";
import { BRAND_IMAGES, GALLERY_PHOTOS } from "@/data/trustData";

export default function GalleryPage() {
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<"photos" | "videos">("photos");
  const [lightboxSrc, setLightboxSrc] = useState<{
    src: string;
    title: string;
  } | null>(null);

  return (
    <>
      <PageHero
        image={BRAND_IMAGES.galleryHero}
        placeholderLabel="Gallery Banner Placeholder"
        title={lang === "en" ? "Tharavadu Gallery" : "ತರವಾಡು ಚಿತ್ರ ಸಂಪುಟ"}
        subtitle={
          lang === "en"
            ? "Sacred darshan, ancestral Tharavadu architecture, Brahmakalashotsava invitations, and heritage archives."
            : "ಶ್ರೀ ಕೆಂಚಾಂಬದೇವಿ ದರ್ಶನ, ಮೂಲ ತರವಾಡು ಮನೆ, ಬ್ರಹ್ಮಕಲಶೋತ್ಸವ ಪತ್ರಿಕೆ ಹಾಗೂ ಐತಿಹಾಸಿಕ ದಾಖಲೆಗಳು."
        }
      />

      {/* Sticky Photos / Videos Tab Switcher */}
      <section className="sticky top-[64px] lg:top-[64px] z-40 bg-white/90 backdrop-blur-md border-y border-gray-100 shadow-sm py-3 sm:py-4">
        <div className="max-w-7xl mx-auto px-4 flex justify-center gap-8">
          <button
            id="photos"
            type="button"
            onClick={() => setActiveTab("photos")}
            className={`text-xl font-medium pb-2 px-4 transition-all cursor-pointer ${
              activeTab === "photos"
                ? "text-[var(--color-saffron)] border-b-4 border-[var(--color-saffron)]"
                : "text-gray-400 hover:text-gray-600"
            }`}
          >
            {lang === "en" ? "Photos" : "ಚಿತ್ರಗಳು"}
          </button>
          <button
            id="videos"
            type="button"
            onClick={() => setActiveTab("videos")}
            className={`text-xl font-medium pb-2 px-4 transition-all cursor-pointer ${
              activeTab === "videos"
                ? "text-[var(--color-saffron)] border-b-4 border-[var(--color-saffron)]"
                : "text-gray-400 hover:text-gray-600"
            }`}
          >
            {lang === "en" ? "Videos" : "ವೀಡಿಯೊಗಳು"}
          </button>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {activeTab === "photos" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {GALLERY_PHOTOS.map((photo) => {
              const title = t(photo.title);
              return (
                <div
                  key={photo.id}
                  onClick={() => setLightboxSrc({ src: photo.src, title })}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setLightboxSrc({ src: photo.src, title });
                    }
                  }}
                  className="group relative rounded-2xl overflow-hidden shadow-lg bg-white border border-gray-100 cursor-pointer hover:shadow-2xl transition-all duration-300"
                >
                  <div className="relative h-64 w-full overflow-hidden bg-[var(--color-light-cream)]">
                    <MediaSlot
                      src={photo.src}
                      alt={title}
                      placeholderLabel="Gallery Photo Placeholder"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-saffron)] block mb-1">
                      {t(photo.category)}
                    </span>
                    <h3 className="font-serif font-bold text-base text-[var(--color-text-dark)]">
                      {title}
                    </h3>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-6 md:p-10 shadow-xl border border-[var(--color-saffron)]/15 max-w-4xl mx-auto space-y-6">
            <div className="text-center">
              <span className="text-xs uppercase font-bold tracking-[0.2em] text-[var(--color-saffron)] block mb-2">
                {lang === "en" ? "|| Sacred Darshan ||" : "|| ಪವಿತ್ರ ದರ್ಶನ ||"}
              </span>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-[var(--color-text-dark)]">
                {lang === "en"
                  ? "Tharavadu & Sanctum Darshan Video"
                  : "ತರವಾಡು ಹಾಗೂ ಗರ್ಭಗುಡಿ ದರ್ಶನ ವೀಡಿಯೊ"}
              </h2>
            </div>
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-lg bg-black">
              <video
                controls
                playsInline
                className="w-full h-full object-cover"
              >
                <source src={assetPath("/videos/hero-attached.mp4")} type="video/mp4" />
              </video>
            </div>
          </div>
        )}
      </section>

      {lightboxSrc ? (
        <div
          className="fixed inset-0 z-[120] bg-black/85 flex items-center justify-center p-4"
          onClick={() => setLightboxSrc(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setLightboxSrc(null)}
              className="absolute top-3 right-3 z-10 bg-white/90 text-[var(--color-text-dark)] p-2 rounded-full shadow cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="relative h-[70vh] w-full bg-black">
              <MediaSlot
                src={lightboxSrc.src}
                alt={lightboxSrc.title}
                variant="dark"
                placeholderLabel="Gallery Photo Placeholder"
                className="object-contain"
                sizes="100vw"
              />
            </div>
            <div className="p-4 text-center font-serif font-bold text-[var(--color-text-dark)]">
              {lightboxSrc.title}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
