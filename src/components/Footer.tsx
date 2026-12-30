"use client";

import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { MediaSlot } from "@/components/MediaSlot";
import { useLanguage } from "@/context/LanguageContext";
import { BRAND_IMAGES, FOOTER_QUICK_LINKS, TRUST_INFO } from "@/data/trustData";

function FloralCorner({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 220"
      className={`pointer-events-none select-none w-32 h-32 sm:w-44 sm:h-44 md:w-56 md:h-56 text-[var(--color-saffron)] opacity-[0.07] ${
        flip ? "-scale-x-100" : ""
      }`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M12 208 C45 170, 55 120, 110 100 C150 85, 185 55, 208 18" />
      <path d="M22 198 C80 185, 115 155, 140 120 C165 85, 190 60, 208 48" />
      <circle cx="110" cy="100" r="18" />
      <circle cx="110" cy="100" r="7" />
      <path d="M110 62 C118 76, 118 82, 110 82 C102 82, 102 76, 110 62 Z" />
      <path d="M148 100 C134 108, 128 108, 128 100 C128 92, 134 92, 148 100 Z" />
      <path d="M110 138 C102 124, 102 118, 110 118 C118 118, 118 124, 110 138 Z" />
      <path d="M72 100 C86 92, 92 92, 92 100 C92 108, 86 108, 72 100 Z" />
      <path d="M55 162 C68 148, 76 150, 74 166 C72 174, 62 174, 55 162 Z" />
      <path d="M160 54 C146 66, 148 75, 164 73 C172 71, 172 61, 160 54 Z" />
    </svg>
  );
}

export function Footer() {
  const { lang, t } = useLanguage();

  return (
    <footer className="relative bg-[#FEFEFD] text-gray-700 pt-14 md:pt-16 pb-24 md:pb-10 border-t-8 border-[var(--color-saffron)] shadow-[0_-10px_20px_rgba(0,0,0,0.02)] overflow-hidden">
      {/* Symmetrical Floral Corner Motifs */}
      <div className="absolute -bottom-4 -left-4 z-0">
        <FloralCorner />
      </div>
      <div className="absolute -bottom-4 -right-4 z-0">
        <FloralCorner flip />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Column 1: Brand & Mission */}
          <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left space-y-4">
            <div className="flex flex-col sm:flex-row items-center gap-3.5 text-[var(--color-saffron)]">
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-[var(--color-gold)] bg-[#faf4dc] p-0.5 shadow-md shrink-0">
                <MediaSlot
                  src={BRAND_IMAGES.crestLogo}
                  alt="Koojugodu Kattemane Crest"
                  variant="crest"
                  compact
                  className="object-contain bg-[#faf4dc]"
                  sizes="80px"
                />
              </div>
              <span className="font-serif font-bold text-base text-[var(--color-text-dark)] leading-snug">
                {t(TRUST_INFO.trustName)}
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-sm text-gray-600">
              {lang === "en"
                ? "Preserving centuries of Keladi–Kattemane heritage, Sri Kenchambadevi & Saparivara Daiva worship, and unity across our constituent house families under Sri Sringeri Sharada Peetham's blessings."
                : "ದಕ್ಷಿಣಾಮ್ನಾಯ ಶ್ರೀ ಶೃಂಗೇರಿ ಶಾರದಾಪೀಠದ ಆಶೀರ್ವಾದದೊಂದಿಗೆ ಶ್ರೀ ಕೆಂಚಾಂಬದೇವಿ ಮತ್ತು ಸಪರಿವಾರ ದೈವಗಳ ಆರಾಧನೆ ಹಾಗೂ ಸಮಸ್ತ ಮನೆ ಕುಟುಂಬಗಳ ಏಕತೆ ಮತ್ತು ಪರಂಪರೆಯನ್ನು ಸಂರಕ್ಷಿಸುವ ಟ್ರಸ್ಟ್."}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-4 flex flex-col space-y-4 items-center md:items-start">
            <h3 className="text-base md:text-lg font-serif font-semibold text-[var(--color-saffron)] uppercase tracking-wider">
              {lang === "en" ? "Quick Links" : "ತ್ವರಿತ ಕೊಂಡಿಗಳು"}
            </h3>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-left w-full max-w-xs md:max-w-none">
              {FOOTER_QUICK_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-gray-600 hover:text-[var(--color-saffron)] transition-colors py-0.5"
                >
                  {t(item.label)}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 3: Contact Us */}
          <div className="md:col-span-4 flex flex-col space-y-4 items-center md:items-start">
            <h3 className="text-base md:text-lg font-serif font-semibold text-[var(--color-saffron)] uppercase tracking-wider">
              {lang === "en" ? "Contact Us" : "ಸಂಪರ್ಕಿಸಿ"}
            </h3>
            <div className="space-y-3.5 text-sm text-gray-600 text-left w-full max-w-xs md:max-w-none">
              <a
                href={TRUST_INFO.googleMapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 hover:text-[var(--color-saffron)] transition-colors"
              >
                <MapPin className="w-4 h-4 text-[var(--color-saffron)] shrink-0 mt-1" />
                <span>{t(TRUST_INFO.address)}</span>
              </a>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[var(--color-saffron)] shrink-0 mt-1" />
                <div className="flex flex-col space-y-1">
                  {TRUST_INFO.phones.map((p) => (
                    <a
                      key={p.tel}
                      href={`tel:${p.tel}`}
                      className="hover:text-[var(--color-saffron)] transition-colors"
                    >
                      {p.display} ({t(p.name)})
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[var(--color-saffron)] shrink-0 mt-1" />
                <a
                  href={`mailto:${TRUST_INFO.email}`}
                  className="hover:text-[var(--color-saffron)] transition-colors break-all"
                >
                  {TRUST_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-100 text-center text-xs text-gray-500">
          <p className="text-[var(--color-saffron)] font-medium">
            {t(TRUST_INFO.invocation)}
          </p>
        </div>

        <div className="mt-4 flex flex-col md:flex-row justify-between items-center text-xs sm:text-sm text-center md:text-left gap-2 text-gray-500">
          <p>
            © 2026 {t(TRUST_INFO.trustName)}.{" "}
            {lang === "en"
              ? "All Rights Reserved."
              : "ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ."}
          </p>
          <p className="text-xs">
            {lang === "en"
              ? "Administered by the Committee of House Families • Ainekidu, Kadaba"
              : "ಮನೆ ಕುಟುಂಬಗಳ ಸಮಿತಿ ಆಡಳಿತ • ಐನೆಕಿದು, ಕಡಬ"}
          </p>
        </div>
      </div>
    </footer>
  );
}
