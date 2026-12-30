"use client";

import React from "react";
import { MapPin, Navigation } from "lucide-react";
import { MediaSlot } from "@/components/MediaSlot";
import { useLanguage } from "@/context/LanguageContext";
import { PageHero } from "@/components/PageHero";
import { BRAND_IMAGES, ROUTE_DIRECTIONS, TRUST_INFO } from "@/data/trustData";

export default function HowToReachPage() {
  const { lang, t } = useLanguage();

  return (
    <>
      <PageHero
        cuteHeading
        image={BRAND_IMAGES.howToReachHero}
        placeholderLabel="How to Reach Banner Placeholder"
        title={
          lang === "en" ? "How to Reach the Tharavadu" : "ತರವಾಡಿಗೆ ಮಾರ್ಗಸೂಚಿ"
        }
        subtitle={
          lang === "en"
            ? "Clear road routes from Kukke Subrahmanya, Sullia, and Harihara–Pallathadka to Ainekidu, Kadaba Taluk."
            : "ಸುಬ್ರಹ್ಮಣ್ಯ, ಸುಳ್ಯ ಮತ್ತು ಹರಿಹರ-ಪಳ್ಳತ್ತಡ್ಕ ಕಡೆಯಿಂದ ಐನೆಕಿದು ತರವಾಡಿಗೆ ತಲುಪುವ ಮಾರ್ಗ."
        }
      />

      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
        {/* Top Grid: Map + Scan For Location QR & Margasoochi Diagram */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 bg-white rounded-3xl shadow-xl border border-gray-100 p-6 md:p-8 flex flex-col">
            <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
              <div>
                <h2 className="text-2xl font-serif font-bold text-[var(--color-text-dark)]">
                  {lang === "en" ? "Tharavadu Location" : "ತರವಾಡು ಸ್ಥಳ ನಕ್ಷೆ"}
                </h2>
                <p className="text-sm text-gray-600">{t(TRUST_INFO.address)}</p>
              </div>
              <a
                href={TRUST_INFO.googleMapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--color-saffron)] text-white text-xs font-bold uppercase tracking-wider hover:bg-[var(--color-saffron-light)]"
              >
                <Navigation className="w-4 h-4" />
                <span>{lang === "en" ? "Open Google Maps" : "ಗೂಗಲ್ ಮ್ಯಾಪ್"}</span>
              </a>
            </div>
            <div className="relative flex-grow min-h-[340px] rounded-2xl overflow-hidden border border-gray-200">
              <iframe
                title="Ainekidu Tharavadu Location"
                src={TRUST_INFO.googleMapEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="lg:col-span-5 bg-[var(--color-light-cream)] rounded-3xl shadow-xl border border-[var(--color-saffron)]/15 p-6 md:p-8 flex flex-col justify-between space-y-6">
            <div>
              <span className="text-xs uppercase font-bold tracking-[0.2em] text-[var(--color-saffron)] block mb-2">
                {lang === "en" ? "|| Margasoochi ||" : "|| ಮಾರ್ಗಸೂಚಿ ||"}
              </span>
              <h3 className="text-2xl font-serif font-bold text-[var(--color-text-dark)] mb-4">
                {lang === "en"
                  ? "Scan For Location & Route Map"
                  : "ಸ್ಥಳದ QR ಕೋಡ್ ಮತ್ತು ನಕ್ಷೆ"}
              </h3>
              <div className="flex flex-col sm:flex-row items-center gap-5 bg-white p-4 rounded-2xl border border-orange-100 shadow-sm mb-5">
                <div className="relative w-28 h-28 shrink-0 rounded-xl overflow-hidden border border-gray-200">
                  <MediaSlot
                    src={BRAND_IMAGES.locationQr}
                    alt="Scan for Google Maps location"
                    compact
                    placeholderLabel="QR Code"
                    className="object-contain p-1"
                    sizes="112px"
                  />
                </div>
                <div className="text-center sm:text-left">
                  <p className="font-bold text-sm text-[var(--color-text-dark)] mb-1">
                    {lang === "en"
                      ? "Scan with Phone Camera"
                      : "ಫೋನ್ ಕ್ಯಾಮರಾ ಮೂಲಕ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ"}
                  </p>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {lang === "en"
                      ? "Official Google Maps QR from the Koojugodu Kattemane Tharavadu invitation."
                      : "ಕೂಜುಗೋಡು ಕಟ್ಟೆಮನೆ ಆಮಂತ್ರಣ ಪತ್ರಿಕೆಯ ಅಧಿಕೃತ ಗೂಗಲ್ ಮ್ಯಾಪ್ QR ಕೋಡ್."}
                  </p>
                </div>
              </div>
            </div>

            <div className="relative h-56 w-full rounded-2xl overflow-hidden border border-orange-100 bg-white">
              <MediaSlot
                src={BRAND_IMAGES.margasoochiMap}
                alt="Margasoochi Route Diagram"
                placeholderLabel="Route Map Diagram Placeholder"
                className="object-contain p-2"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </div>
        </div>

        {/* 3 Route Cards matching reference + invitation landmarks */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ROUTE_DIRECTIONS.map((route) => (
            <div
              key={route.id}
              className="bg-white rounded-2xl p-8 shadow-lg border border-[var(--color-saffron)]/15 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 text-[var(--color-saffron)] text-xs font-bold uppercase tracking-wider mb-3">
                  <MapPin className="w-4 h-4" />
                  <span>{t(route.totalDistance)}</span>
                </div>
                <h3 className="text-xl font-serif font-bold text-[var(--color-text-dark)] mb-6">
                  {t(route.title)}
                </h3>
                <ol className="space-y-3 border-l-2 border-orange-200 pl-4">
                  {route.steps.map((st, idx) => (
                    <li
                      key={idx}
                      className="text-sm text-gray-700 leading-relaxed font-medium"
                    >
                      {t(st)}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
