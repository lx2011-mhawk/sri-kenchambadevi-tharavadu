"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PageHero } from "@/components/PageHero";
import { BRAND_IMAGES, ORGANIZER_COMMITTEES } from "@/data/trustData";

export default function OrganizerPage() {
  const { lang, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);

  const activeGroup = ORGANIZER_COMMITTEES[activeIndex];

  const prevGroup = () =>
    setActiveIndex(
      (i) => (i - 1 + ORGANIZER_COMMITTEES.length) % ORGANIZER_COMMITTEES.length
    );
  const nextGroup = () =>
    setActiveIndex((i) => (i + 1) % ORGANIZER_COMMITTEES.length);

  return (
    <>
      <PageHero
        image={BRAND_IMAGES.organizerHero}
        placeholderLabel="Committee Banner Placeholder"
        title={
          lang === "en"
            ? "Trust & House Families Committee"
            : "ಟ್ರಸ್ಟ್ ಮತ್ತು ಮನೆ ಕುಟುಂಬಗಳ ಸಮಿತಿ"
        }
        subtitle={
          lang === "en"
            ? "Leadership, Jeernoddhara Samiti, Elders, and constituent house families dedicated to Koojugodu Kattemane Tharavadu."
            : "ಕೂಜುಗೋಡು ಕಟ್ಟೆಮನೆ ತರವಾಡು ಟ್ರಸ್ಟ್ (ರಿ.), ಜೀರ್ಣೋದ್ಧಾರ ಸಮಿತಿ ಹಾಗೂ ಸಮಸ್ತ ಮನೆ ಕುಟುಂಬಸ್ಥರ ಆಡಳಿತ ವಿವರ."
        }
      />

      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full -mt-20 relative z-20">
        {/* Carousel Tab Switcher Bar */}
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {ORGANIZER_COMMITTEES.map((grp, idx) => (
            <button
              key={grp.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeIndex === idx
                  ? "bg-[var(--color-saffron)] text-white shadow-lg scale-105"
                  : "bg-white text-gray-600 hover:text-[var(--color-saffron)] shadow-sm border border-gray-100"
              }`}
            >
              {t(grp.tabLabel)}
            </button>
          ))}
        </div>

        {/* Main Card Matching adyarveeranjaneya.org /organizer/ */}
        <div className="bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-100">
          <div className="bg-[var(--color-saffron)]/90 px-4 md:px-8 py-5 md:py-6 text-white text-center relative flex items-center justify-center">
            <Link
              href="/"
              aria-label="Back to Home"
              className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 p-2 hover:bg-white/20 rounded-full transition-all duration-300 group"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            </Link>

            <div className="px-12 sm:px-16">
              <h2 className="text-lg sm:text-xl md:text-2xl font-serif font-bold">
                {t(activeGroup.title)}
              </h2>
              <p className="text-xs md:text-sm text-white/90 mt-1 max-w-2xl mx-auto">
                {t(activeGroup.subtitle)}
              </p>
            </div>

            <div className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 flex items-center gap-0.5 sm:gap-1">
              <button
                type="button"
                aria-label="Previous committee"
                onClick={prevGroup}
                className="p-1.5 sm:p-2 hover:bg-white/20 rounded-full transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Next committee"
                onClick={nextGroup}
                className="p-1.5 sm:p-2 hover:bg-white/20 rounded-full transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Mobile Stacked Cards (< 768px) */}
          <div className="md:hidden divide-y divide-gray-100 p-4">
            {activeGroup.rows.map((row, idx) => (
              <div key={idx} className="py-4 space-y-2">
                <div className="font-serif font-semibold text-gray-900 text-base">
                  {t(row.name)}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-block px-3 py-1 rounded-full bg-[var(--color-light-cream)] text-[var(--color-saffron)] text-xs font-bold uppercase">
                    {t(row.designation)}
                  </span>
                  <span className="text-xs text-gray-600">
                    {t(row.houseOrBranch)}
                  </span>
                </div>
                {row.contact ? (
                  <div>
                    <a
                      href={`tel:${row.contact.replace(/\s+/g, "")}`}
                      className="text-sm font-medium text-[var(--color-text-dark)] hover:text-[var(--color-saffron)] underline decoration-orange-200"
                    >
                      {row.contact}
                    </a>
                  </div>
                ) : null}
              </div>
            ))}
          </div>

          {/* Desktop / Tablet Table (>= 768px) */}
          <div className="hidden md:block overflow-x-auto p-6 md:p-10 text-black">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b-2 border-gray-100">
                  <th className="px-6 py-4 text-left text-[var(--color-saffron)] font-bold uppercase tracking-wider text-sm">
                    {lang === "en" ? "Name" : "ಹೆಸರು"}
                  </th>
                  <th className="px-6 py-4 text-left text-[var(--color-saffron)] font-bold uppercase tracking-wider text-sm">
                    {lang === "en"
                      ? "House Family / Branch"
                      : "ಮನೆ / ಕುಟುಂಬ ಶಾಖೆ"}
                  </th>
                  <th className="px-6 py-4 text-left text-[var(--color-saffron)] font-bold uppercase tracking-wider text-sm">
                    {lang === "en" ? "Designation" : "ಹುದ್ದೆ / ಪಾತ್ರ"}
                  </th>
                  <th className="px-6 py-4 text-left text-[var(--color-saffron)] font-bold uppercase tracking-wider text-sm">
                    {lang === "en" ? "Contact" : "ಸಂಪರ್ಕ"}
                  </th>
                </tr>
              </thead>
              <tbody>
                {activeGroup.rows.map((row, idx) => (
                  <tr
                    key={idx}
                    className="hover:bg-gray-50/80 transition-colors border-b border-gray-100"
                  >
                    <td className="px-6 py-5">
                      <div className="font-serif font-medium text-gray-900 text-base md:text-lg">
                        {t(row.name)}
                      </div>
                    </td>
                    <td className="px-6 py-5 text-sm text-gray-600">
                      {t(row.houseOrBranch)}
                    </td>
                    <td className="px-6 py-5">
                      <span className="inline-block px-3 py-1 rounded-full bg-[var(--color-light-cream)] text-[var(--color-saffron)] text-xs md:text-sm font-bold uppercase tracking-tight">
                        {t(row.designation)}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-sm font-medium text-gray-700 whitespace-nowrap">
                      {row.contact ? (
                        <a
                          href={`tel:${row.contact.replace(/\s+/g, "")}`}
                          className="hover:text-[var(--color-saffron)] underline decoration-orange-200"
                        >
                          {row.contact}
                        </a>
                      ) : (
                        "—"
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
