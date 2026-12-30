"use client";

import React from "react";
import Link from "next/link";
import { Calendar, Clock, Sparkles } from "lucide-react";
import { MediaSlot } from "@/components/MediaSlot";
import { useLanguage } from "@/context/LanguageContext";
import { SectionHeader } from "@/components/SectionHeader";
import {
  BRAHMAKALASHA_TIMETABLE,
  BRAND_IMAGES,
  TRUST_INFO,
} from "@/data/trustData";

export default function EventsPage() {
  const { lang, t } = useLanguage();

  return (
    <div className="pt-24 sm:pt-28 pb-16 sm:pb-20 bg-[var(--color-light-cream)] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <SectionHeader
            eyebrow={
              lang === "en"
                ? "|| Ceremonial Calendar ||"
                : "|| ಧಾರ್ಮಿಕ ಕಾರ್ಯಕ್ರಮಗಳು ||"
            }
            title={
              lang === "en"
                ? "Tharavadu Events & Dharma Nadavali"
                : "ಪ್ರತಿಷ್ಠಾ ಬ್ರಹ್ಮಕಲಶೋತ್ಸವ ಹಾಗೂ ಧರ್ಮನಡಾವಳಿ"
            }
            align="center"
          />
          <p className="text-gray-600 max-w-2xl mx-auto mt-6 leading-relaxed">
            {t(TRUST_INFO.sringeriLineage)}
          </p>
        </div>

        {/* Highlight Banner for Landmark Brahmakalashotsava */}
        <div className="bg-white rounded-3xl shadow-xl border border-[var(--color-saffron)]/15 overflow-hidden mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 relative min-h-[280px]">
              <MediaSlot
                src={BRAND_IMAGES.eventsInviteBanner}
                alt="Sri Kenchambadevi Brahmakalashotsava Invitation"
                placeholderLabel="Event Banner Placeholder"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
            <div className="lg:col-span-7 p-8 md:p-12 flex flex-col justify-center space-y-4">
              <span className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-[var(--color-saffron)]">
                <Sparkles className="w-4 h-4" />
                {lang === "en"
                  ? "Landmark 4-Day Utsava Record (Shobhakrit Samvatsara)"
                  : "ಶೋಭಕೃತ್ ಸಂವತ್ಸರದ 4 ದಿನಗಳ ಮಹೋತ್ಸವ ದಾಖಲೆ"}
              </span>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-[var(--color-text-dark)]">
                {lang === "en"
                  ? "Sri Kenchambadevi Pratishtha Brahmakalashotsava & Sri Rudra Chamundi Dharma Nadavali"
                  : "ಶ್ರೀ ಕೆಂಚಾಂಬದೇವಿ ಪ್ರತಿಷ್ಠಾ ಬ್ರಹ್ಮಕಲಶೋತ್ಸವ ಮತ್ತು ಶ್ರೀ ರುದ್ರ ಚಾಮುಂಡಿ ಹಾಗೂ ಸಪರಿವಾರ ದೈವಗಳ ಪ್ರತಿಷ್ಠೆ ಮತ್ತು ಧರ್ಮನಡಾವಳಿ"}
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                {lang === "en"
                  ? `Held 29 March – 02 April 2023 under the Vedic Tantric leadership of ${TRUST_INFO.tantriName.en}, jointly hosted by the Jeernoddhara Samiti, Koojugodu Kattemane Tharavadu Trust (Regd.), Family Elder Sriman Nagappa Gowda, Yajamana Sri Harish K. M., and all member house families.`
                  : `${TRUST_INFO.tantriName.kn}ಗಳ ನೇತೃತ್ವದಲ್ಲಿ ಜೀರ್ಣೋದ್ಧಾರ ಸಮಿತಿ, ಕೂಜುಗೋಡು ಕಟ್ಟೆಮನೆ ತರವಾಡು ಟ್ರಸ್ಟ್ (ರಿ.), ಕುಟುಂಬದ ಹಿರಿಯರಾದ ಶ್ರೀಮಾನ್ ನಾಗಪ್ಪ ಗೌಡ, ಯಜಮಾನರಾದ ಶ್ರೀ ಹರೀಶ್ ಕೆ. ಎಂ. ಹಾಗೂ ಸಮಸ್ತ ಕುಟುಂಬಸ್ಥರ ಸಹಕಾರದೊಂದಿಗೆ 29-03-2023 ರಿಂದ 02-04-2023ರ ವರೆಗೆ ನಡೆಯಿತು.`}
              </p>
            </div>
          </div>
        </div>

        {/* 4-Day Detailed Timetable */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {BRAHMAKALASHA_TIMETABLE.map((day, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-8 shadow-lg border border-[var(--color-saffron)]/15 hover:border-[var(--color-saffron)] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-deep-red)] text-white text-xs font-bold">
                    <Calendar className="w-3.5 h-3.5" />
                    {t(day.date)}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--color-saffron)]">
                    <Clock className="w-3.5 h-3.5" />
                    {t(day.time)}
                  </span>
                </div>
                {day.sectionTitle ? (
                  <h3 className="text-xl font-serif font-bold text-[var(--color-text-dark)] mb-3">
                    {t(day.sectionTitle)}
                  </h3>
                ) : null}
                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                  {t(day.details)}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Upcoming Events Notice Card */}
        <div className="bg-[var(--color-deep-red)] text-white rounded-3xl p-8 md:p-12 text-center space-y-5 shadow-xl">
          <h3 className="text-2xl md:text-3xl font-serif font-bold">
            {lang === "en"
              ? "Upcoming Annual Nemotsava & Family Sabha"
              : "ಮುಂಬರುವ ವಾರ್ಷಿಕ ನೇಮೋತ್ಸವ ಮತ್ತು ಕುಟುಂಬ ಸಭೆ"}
          </h3>
          <p className="text-white/90 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            {lang === "en"
              ? "Annual Sankranti observances, Dharma Nadavali dates, and Trust General Body meetings are circulated to all constituent house families. Contact the Trust coordinators for upcoming Muhurta announcements."
              : "ವಾರ್ಷಿಕ ಧರ್ಮನಡಾವಳಿ, ಸಂಕ್ರಾಂತಿ ಪೂಜೆ ಹಾಗೂ ಟ್ರಸ್ಟ್ ಮಹಾಸಭೆಯ ದಿನಾಂಕಗಳನ್ನು ಸಮಸ್ತ ಮನೆ ಕುಟುಂಬಸ್ಥರಿಗೆ ತಿಳಿಸಲಾಗುತ್ತದೆ."}
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              href="/contact"
              className="px-7 py-3 rounded bg-[var(--color-saffron)] text-white text-xs font-bold uppercase tracking-wider hover:bg-[var(--color-saffron-light)]"
            >
              {lang === "en" ? "Enquire Upcoming Dates" : "ದಿನಾಂಕ ವಿಚಾರಿಸಿ"}
            </Link>
            <Link
              href="/organizer"
              className="px-7 py-3 rounded border border-white/40 text-white text-xs font-bold uppercase tracking-wider hover:bg-white/10"
            >
              {lang === "en" ? "Committee Directory" : "ಸಮಿತಿ ವಿವರ"}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
