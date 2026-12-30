"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { Pause, Play, Volume2, VolumeX, X } from "lucide-react";
import { MediaSlot } from "@/components/MediaSlot";
import { assetPath } from "@/lib/assetPath";
import { useLanguage } from "@/context/LanguageContext";
import { SectionHeader } from "@/components/SectionHeader";
import {
  ABOUT_CONTENT,
  BRAND_IMAGES,
  HERO_CONTENT,
  HOME_COMMITTEE_CARDS,
  HOME_EVENTS_CONTENT,
  HOME_TOP_LEADERS,
  TIMINGS_CONTENT,
  TRADITIONS_MARQUEE,
  TRUST_INFO,
  TraditionCard,
} from "@/data/trustData";

export function HomePageClient() {
  const { lang, t } = useLanguage();
  const [selectedTradition, setSelectedTradition] =
    useState<TraditionCard | null>(null);
  const [videoPlaying, setVideoPlaying] = useState(true);
  const [videoMuted, setVideoMuted] = useState(true);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);

  const toggleHeroVideo = () => {
    const vid = heroVideoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setVideoPlaying(true);
    } else {
      vid.pause();
      setVideoPlaying(false);
    }
  };

  const toggleHeroMute = () => {
    const vid = heroVideoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setVideoMuted(vid.muted);
  };

  const marqueeItems = [...TRADITIONS_MARQUEE, ...TRADITIONS_MARQUEE];

  return (
    <>
      {/* 1. HERO SECTION WITH RESPONSIVE CINEMATIC VIDEO (PC FULLSCREEN + MOBILE FULL-FRAME) */}
      <section className="relative bg-gradient-to-b from-[#160d09] via-[#1c100a] to-[#120b07] pt-[84px] pb-10 px-3 sm:px-6 md:p-0 md:h-[100svh] md:min-h-[620px] md:max-h-[960px] flex flex-col md:justify-end overflow-hidden">
        {/* Video Viewport: crisp 16:9 widescreen frame on mobile, edge-to-edge fullscreen on PC */}
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-black md:border-0 md:rounded-none md:shadow-none md:aspect-auto md:absolute md:inset-0 md:h-full md:w-full">
          <video
            ref={heroVideoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="w-full h-full object-cover object-center"
          >
            <source src={assetPath("/videos/hero-attached.mp4")} type="video/mp4" />
          </video>

          <div className="hidden md:block absolute inset-0 bg-[var(--color-saffron)]/10 mix-blend-overlay pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/25 pointer-events-none md:from-black/85 md:via-black/25 md:to-black/35" />

          {/* Mobile Video Controls tucked neatly inside video corner */}
          <div className="md:hidden absolute bottom-3 right-3 z-20 flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleHeroVideo}
              aria-label={videoPlaying ? "Pause video" : "Play video"}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-black/60 text-white text-[10px] font-semibold uppercase tracking-wider backdrop-blur-md border border-white/20 cursor-pointer"
            >
              {videoPlaying ? (
                <Pause className="w-3 h-3" />
              ) : (
                <Play className="w-3 h-3" />
              )}
              <span>
                {videoPlaying
                  ? lang === "en"
                    ? "Pause"
                    : "ವಿರಾಮ"
                  : lang === "en"
                  ? "Play"
                  : "ಪ್ಲೇ"}
              </span>
            </button>
            <button
              type="button"
              onClick={toggleHeroMute}
              aria-label={videoMuted ? "Unmute audio" : "Mute audio"}
              className="inline-flex items-center justify-center p-1.5 rounded-full bg-black/60 text-white backdrop-blur-md border border-white/20 cursor-pointer"
            >
              {videoMuted ? (
                <VolumeX className="w-3.5 h-3.5" />
              ) : (
                <Volume2 className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* Lower-Third Editorial Content on PC / Clean Card Stack Below Video on Mobile */}
        <div className="relative z-20 max-w-7xl mx-auto w-full pt-6 md:pt-0 md:px-8 lg:px-12 md:pb-12 lg:pb-16 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 text-center md:text-left animate-fade-in-up">
          <div className="max-w-3xl mx-auto md:mx-0">
            <p className="text-[10px] sm:text-xs md:text-sm uppercase tracking-[0.18em] sm:tracking-[0.24em] text-[var(--color-gold)] font-bold mb-2.5 sm:mb-3 drop-shadow">
              {t(TRUST_INFO.invocation)}
            </p>
            <h1 className="text-2xl sm:text-4xl lg:text-5xl xl:text-6xl font-serif font-bold text-white leading-tight mb-3 drop-shadow-2xl">
              {t(HERO_CONTENT.title)}
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-[var(--color-light-cream)]/95 font-medium drop-shadow-md max-w-2xl mx-auto md:mx-0 leading-relaxed">
              {t(HERO_CONTENT.subtitle)}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start lg:justify-end gap-3 sm:gap-4 shrink-0">
            <Link
              href="/poojas"
              className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all duration-300 rounded-lg bg-[var(--color-saffron)] text-white hover:bg-[var(--color-saffron-light)] shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              {t(HERO_CONTENT.primaryCta)}
            </Link>
            <Link
              href="/donation"
              className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all duration-300 rounded-lg border-2 border-[var(--color-saffron)] text-white bg-black/40 backdrop-blur-sm hover:bg-[var(--color-saffron)] shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              {t(HERO_CONTENT.secondaryCta)}
            </Link>

            {/* Desktop Video Controls */}
            <div className="hidden md:flex items-center gap-2 ml-1">
              <button
                type="button"
                onClick={toggleHeroVideo}
                aria-label={videoPlaying ? "Pause video" : "Play video"}
                className="inline-flex items-center gap-1.5 px-3.5 py-3 rounded-lg bg-black/45 hover:bg-black/65 text-white/95 text-xs font-semibold uppercase tracking-wider backdrop-blur-md border border-white/20 transition-all cursor-pointer"
              >
                {videoPlaying ? (
                  <Pause className="w-3.5 h-3.5" />
                ) : (
                  <Play className="w-3.5 h-3.5" />
                )}
                <span>
                  {videoPlaying
                    ? lang === "en"
                      ? "Pause"
                      : "ವಿರಾಮ"
                    : lang === "en"
                    ? "Play"
                    : "ಪ್ಲೇ"}
                </span>
              </button>

              <button
                type="button"
                onClick={toggleHeroMute}
                aria-label={videoMuted ? "Unmute audio" : "Mute audio"}
                className="inline-flex items-center justify-center p-3 rounded-lg bg-black/45 hover:bg-black/65 text-white/95 backdrop-blur-md border border-white/20 transition-all cursor-pointer"
              >
                {videoMuted ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 1B. DOMINANT THARAVADU SACRED CREST SHOWCASE SECTION */}
      <section
        aria-label={t(TRUST_INFO.trustName)}
        className="relative py-14 sm:py-16 md:py-20 px-4 sm:px-8 lg:px-16 bg-gradient-to-b from-[#fff7e2] via-[#fffbf0] to-white border-b border-[var(--color-gold)]/25 overflow-hidden"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-8 sm:gap-10 lg:gap-16 items-center">
          {/* Dominant Big Emblem Medallion */}
          <div className="relative flex justify-center">
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full bg-[var(--color-gold)]/20 blur-2xl pointer-events-none"
            />
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-[340px] md:h-[340px] lg:w-[380px] lg:h-[380px] rounded-full overflow-hidden bg-[#faf4dc] border-4 border-[var(--color-gold)] shadow-[0_24px_65px_-12px_rgba(127,29,29,0.28)] ring-8 ring-[var(--color-saffron)]/10 p-1.5">
              <MediaSlot
                src={BRAND_IMAGES.crestLogo}
                alt="Koojugodu Kattemane Tharavadu Trust (Regd.) Sri Kenchambadevi Sacred Emblem"
                variant="crest"
                priority
                className="object-contain bg-[#faf4dc]"
                sizes="(max-width: 640px) 256px, (max-width: 1024px) 340px, 380px"
              />
            </div>
          </div>

          {/* Trust Seal Identity & Quick Heritage Navigation */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-4">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[var(--color-deep-red)]/10 border border-[var(--color-deep-red)]/20 text-[var(--color-deep-red)] text-xs sm:text-sm font-bold uppercase tracking-[0.2em]">
              {t(TRUST_INFO.kuladevataLine)}
            </span>

            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.65rem] font-serif font-bold text-[var(--color-text-dark)] leading-tight">
              {t(TRUST_INFO.trustName)}
            </h2>

            <div className="w-24 h-1 bg-[var(--color-saffron)] rounded-full" />

            <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed max-w-2xl">
              {t(TRUST_INFO.sringeriLineage)}
            </p>

            <p className="text-xs sm:text-sm font-semibold text-[var(--color-deep-red)] tracking-wide">
              {t(TRUST_INFO.address)}
            </p>

            <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 w-full sm:w-auto">
              <Link
                href="/organizer"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[var(--color-saffron)] text-white hover:bg-[var(--color-saffron-light)] text-xs sm:text-sm font-semibold uppercase tracking-wider shadow-md hover:shadow-lg transition-all"
              >
                {lang === "en"
                  ? "Trust & House Families"
                  : "ಟ್ರಸ್ಟ್ ಮತ್ತು ಮನೆ ಕುಟುಂಬಗಳು"}
              </Link>
              <Link
                href="/history"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-lg border-2 border-[var(--color-deep-red)] text-[var(--color-deep-red)] hover:bg-[var(--color-deep-red)] hover:text-white text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all"
              >
                {lang === "en"
                  ? "Ancestral Lineage"
                  : "ತರವಾಡು ವಂಶ ಪರಂಪರೆ"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT SECTION */}
      <section
        id="about"
        className="py-20 px-4 sm:px-8 lg:px-16 mx-auto w-full scroll-mt-20 bg-white"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-24 gap-y-10 items-start">
          <div className="order-1 md:col-start-1 md:row-start-1 flex flex-col items-center md:items-start text-center md:text-left">
            <SectionHeader
              eyebrow={t(ABOUT_CONTENT.eyebrow)}
              title={t(ABOUT_CONTENT.heading)}
              align="left"
              dividerOpacityClass="bg-[var(--color-saffron)]/30"
              className="mb-2 md:mb-6"
            />
          </div>

          <div className="order-2 md:col-start-2 md:row-start-1 md:row-span-2 relative w-full max-w-[450px] aspect-[4/5] mx-auto rounded-2xl overflow-hidden shadow-2xl self-center">
            <MediaSlot
              src={BRAND_IMAGES.aboutPortrait}
              alt="Sri Kenchambadevi Darshan"
              placeholderLabel="About Shrine / Deity Photo"
              sizes="(max-width: 768px) 100vw, 450px"
            />
            <div className="absolute inset-0 border-8 border-[var(--color-saffron)]/20 z-10 m-4 rounded pointer-events-none" />
          </div>

          <div className="order-3 md:col-start-1 md:row-start-2 flex flex-col items-center md:items-start text-center md:text-left">
            <div className="w-full space-y-6">
              {ABOUT_CONTENT.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="text-lg text-gray-700 text-justify leading-relaxed"
                >
                  {t(p)}
                </p>
              ))}
              <div className="pt-2">
                <Link
                  href="/history"
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium uppercase transition-all duration-300 rounded border-2 border-[var(--color-saffron)] text-[var(--color-saffron)] hover:bg-[var(--color-saffron)] hover:text-white"
                >
                  {lang === "en" ? "Read Full History →" : "ಸಂಪೂರ್ಣ ಇತಿಹಾಸ ಓದಿ →"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. RITUALS & NADAVALI TIMINGS SECTION */}
      <section
        id="timings"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-[var(--color-cream)] w-full scroll-mt-20"
      >
        <div className="mb-16">
          <SectionHeader
            eyebrow={t(TIMINGS_CONTENT.eyebrow)}
            title={t(TIMINGS_CONTENT.heading)}
            align="center"
            dividerOpacityClass="bg-[var(--color-saffron)]/80"
          />
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-0">
            {TIMINGS_CONTENT.columns.map((col, idx) => (
              <div
                key={idx}
                className={`flex flex-col items-center md:items-start text-center md:text-left px-8 md:px-12 ${
                  idx > 0 ? "md:border-l border-orange-200" : ""
                }`}
              >
                <h3 className="text-2xl lg:text-3xl font-bold text-black mb-6 font-sans tracking-tight">
                  {t(col.title)}
                </h3>
                <div className="space-y-3">
                  <span className="text-xs uppercase font-bold text-[var(--color-saffron)] block tracking-wider">
                    {t(col.subtitle)}
                  </span>
                  <p className="text-sm text-gray-500 leading-relaxed max-w-[280px]">
                    {t(col.description)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-16 text-center px-4">
          <div className="inline-block px-6 py-2 rounded-full bg-gray-50 border border-gray-100 italic text-gray-400 text-[10px] uppercase tracking-widest">
            {t(TIMINGS_CONTENT.note)}
          </div>
        </div>
      </section>

      {/* 4. SPIRIT OF COMMUNITY & EVENTS SHOWCASE */}
      <section
        id="events"
        className="py-24 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto">
          <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeader
              eyebrow={t(HOME_EVENTS_CONTENT.eyebrow)}
              title={t(HOME_EVENTS_CONTENT.heading)}
              align="left"
              showDivider={false}
            />
            <p className="text-gray-600 max-w-md text-sm md:text-base leading-relaxed">
              {t(HOME_EVENTS_CONTENT.intro)}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Large Featured Image Card */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div className="relative h-[400px] md:h-[520px] rounded-3xl overflow-hidden shadow-2xl group border-4 border-white">
                <MediaSlot
                  src={HOME_EVENTS_CONTENT.featuredImage}
                  alt={t(HOME_EVENTS_CONTENT.featuredCaptionTitle)}
                  variant="dark"
                  placeholderLabel="Featured Grounds Photo"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8 text-white">
                  <p className="text-xs uppercase font-bold tracking-[0.2em] text-[var(--color-gold)] mb-2">
                    {t(HOME_EVENTS_CONTENT.featuredCaptionEyebrow)}
                  </p>
                  <p className="text-2xl md:text-3xl font-serif font-bold">
                    {t(HOME_EVENTS_CONTENT.featuredCaptionTitle)}
                  </p>
                </div>
              </div>
            </div>

            {/* Right 3 Pill Event Cards + Dashed Calendar CTA */}
            <div className="lg:col-span-5 flex flex-col gap-6 justify-center">
              {HOME_EVENTS_CONTENT.items.map((ev) => (
                <div
                  key={ev.id}
                  className="bg-white rounded-[2rem] p-4 flex flex-row items-center gap-4 sm:gap-6 group hover:translate-x-2 transition-all duration-300 shadow-xl border border-gray-100"
                >
                  <div className="relative w-24 sm:w-28 h-24 sm:h-28 flex-shrink-0 rounded-2xl overflow-hidden">
                    <MediaSlot
                      src={ev.image}
                      alt={t(ev.title)}
                      compact
                      placeholderLabel="Event Photo"
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                      sizes="112px"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[var(--color-saffron)] block mb-1">
                      {t(ev.tag)}
                    </span>
                    <h3 className="text-base sm:text-lg font-serif font-bold text-[var(--color-text-dark)] mb-1 leading-snug">
                      {t(ev.title)}
                    </h3>
                    <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                      {t(ev.description)}
                    </p>
                  </div>
                </div>
              ))}

              <div className="mt-2 p-8 rounded-3xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-center">
                <p className="text-sm text-gray-600 mb-4">
                  {t(HOME_EVENTS_CONTENT.calendarCtaSub)}
                </p>
                <Link
                  href="/events"
                  className="inline-flex items-center justify-center px-6 py-2.5 text-xs font-bold uppercase tracking-wider rounded bg-[var(--color-saffron)] text-white hover:bg-[var(--color-saffron-light)] transition-all shadow-md"
                >
                  {t(HOME_EVENTS_CONTENT.calendarCta)}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CATALOG OF SACRED TRADITIONS MARQUEE */}
      <section
        id="festivals"
        className="py-24 bg-[var(--color-cream)] w-full scroll-mt-20 overflow-hidden"
      >
        <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-8">
          <div className="max-w-2xl text-left">
            <div className="relative inline-block mb-4">
              <span
                aria-hidden="true"
                className="absolute -top-6 -left-1 flex items-center justify-center pl-4 text-7xl opacity-[0.08] pointer-events-none select-none font-serif -z-0"
              >
                ॐ
              </span>
              <span className="relative z-10 text-[var(--color-saffron)] font-bold uppercase text-xs tracking-[0.2em] block">
                {lang === "en" ? "|| Traditions ||" : "|| ದೈವ-ದೇವರ ಪರಂಪರೆ ||"}
              </span>
            </div>
            <h2 className="text-2xl md:text-5xl font-serif font-bold text-[var(--color-text-dark)] leading-tight">
              {lang === "en"
                ? "Catalog of our Sacred Traditions & Daivas"
                : "ನಮ್ಮ ಪವಿತ್ರ ದೈವ-ದೇವರ ಹಾಗೂ ಉತ್ಸವಗಳ ಪರಂಪರೆ"}
            </h2>
          </div>

          <div className="md:max-w-xs text-right hidden lg:block pb-2">
            <p className="text-gray-500 text-sm leading-relaxed italic">
              {lang === "en"
                ? "Experience 600+ years of Tulunadu Daivaradhane and Sri Kenchambadevi devotion preserved by our Tharavadu."
                : "ತುಳುನಾಡ ದೈವಾರಾಧನೆ ಮತ್ತು ಶ್ರೀ ಕೆಂಚಾಂಬದೇವಿ ಭಕ್ತಿಯ 600+ ವರ್ಷಗಳ ಪರಂಪರೆಯನ್ನು ಅನುಭವಿಸಿ."}
            </p>
          </div>
        </div>

        <div className="relative overflow-x-auto scrollbar-hide md:overflow-hidden mb-10 snap-x snap-mandatory">
          <div className="flex gap-6 w-max animate-marquee px-4 md:px-0 py-4">
            {marqueeItems.map((card, i) => (
              <div
                key={`${card.title.en}-${i}`}
                onClick={() => setSelectedTradition(card)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedTradition(card);
                  }
                }}
                className="group relative h-[370px] w-[260px] sm:h-[440px] sm:w-[320px] rounded-2xl overflow-hidden shadow-2xl transition-all duration-700 hover:-translate-y-3 shrink-0 cursor-pointer snap-center bg-[var(--color-text-dark)]"
              >
                <MediaSlot
                  src={card.image}
                  alt={t(card.title)}
                  variant="dark"
                  placeholderLabel="Tradition Card Photo"
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                  sizes="320px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent opacity-85 transition-opacity" />
                <div className="absolute bottom-10 left-8 right-8 text-white">
                  <h3 className="text-2xl font-serif font-bold mb-1.5">
                    {t(card.title)}
                  </h3>
                  <p className="text-xs uppercase tracking-widest text-[var(--color-gold)] font-semibold">
                    {t(card.subtitle)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center items-center">
          <Link
            href="/events"
            className="inline-flex items-center justify-center px-8 py-3 text-sm font-medium uppercase tracking-wider transition-all duration-300 rounded border-2 border-[var(--color-saffron)] text-[var(--color-saffron)] hover:bg-[var(--color-saffron)] hover:text-white"
          >
            {lang === "en" ? "Explore More" : "ಇನ್ನಷ್ಟು ತಿಳಿಯಿರಿ"}
          </Link>
        </div>
      </section>

      {/* 6. OUR ORGANIZATION — THARAVADU TRUST & HOUSE FAMILIES */}
      <section id="organization" className="py-20 bg-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <SectionHeader
              eyebrow={lang === "en" ? "|| Governance ||" : "|| ಆಡಳಿತ ಮಂಡಳಿ ||"}
              title={
                lang === "en"
                  ? "Tharavadu Trust & House Families"
                  : "ತರವಾಡು ಟ್ರಸ್ಟ್ ಮತ್ತು ಮನೆ ಕುಟುಂಬಗಳು"
              }
              align="center"
            />
          </div>

          {/* Tier 1: Top 2 Featured Elders / Yajamana */}
          <div className="grid grid-cols-2 md:flex md:justify-center gap-4 sm:gap-8 md:gap-12 mb-12">
            {HOME_TOP_LEADERS.map((member) => (
              <div key={member.name.en} className="w-full md:w-64 flex justify-center">
                <div className="group flex flex-col items-center w-full max-w-[200px] sm:max-w-[224px]">
                  <div className="relative w-full aspect-[3/4] mb-4 sm:mb-6 rounded-2xl overflow-hidden shadow-lg border-2 border-[var(--color-saffron)]/15 group-hover:border-[var(--color-saffron)] transition-colors duration-300 bg-[var(--color-light-cream)]">
                    <MediaSlot
                      src={member.image}
                      alt={t(member.name)}
                      placeholderLabel="Elder / Yajamana Photo"
                      className="object-cover transition-all duration-500 scale-105 group-hover:scale-100"
                      sizes="224px"
                    />
                  </div>
                  <div className="text-center px-1 sm:px-2">
                    <h3 className="text-base sm:text-lg md:text-xl font-serif font-bold text-[var(--color-text-dark)] mb-1">
                      {t(member.name)}
                    </h3>
                    <p className="text-[var(--color-saffron)] font-bold text-[11px] sm:text-xs md:text-sm uppercase">
                      {t(member.designation)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Tier 2: 5-Column Committee / Coordinator Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 md:gap-8 mb-14">
            {HOME_COMMITTEE_CARDS.map((member) => (
              <div
                key={member.name.en}
                className="group flex flex-col items-center w-full"
              >
                <div className="relative w-full h-44 sm:h-52 md:h-60 mb-4 sm:mb-5 rounded-2xl overflow-hidden shadow-lg border-2 border-[var(--color-saffron)]/10 group-hover:border-[var(--color-saffron)] transition-colors duration-300 bg-gradient-to-br from-[#fffbf0] via-orange-50 to-amber-100 flex flex-col items-center justify-center p-3 sm:p-4 text-center">
                  <span className="text-4xl font-serif text-[var(--color-saffron)]/15 absolute top-3 right-3">
                    ॐ
                  </span>
                  <div className="w-16 h-16 rounded-full bg-white border-2 border-[var(--color-gold)] flex items-center justify-center text-xl font-bold text-[var(--color-deep-red)] shadow-sm mb-3 group-hover:scale-110 transition-transform">
                    {member.initials}
                  </div>
                  {member.subDetail ? (
                    <span className="text-xs font-semibold text-gray-600">
                      {t(member.subDetail)}
                    </span>
                  ) : null}
                </div>
                <div className="text-center px-1">
                  <h3 className="text-base md:text-lg font-serif font-bold text-[var(--color-text-dark)] mb-1">
                    {t(member.name)}
                  </h3>
                  <p className="text-[var(--color-saffron)] font-bold text-xs uppercase">
                    {t(member.designation)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/organizer"
              className="inline-flex items-center justify-center px-8 py-3 text-sm font-medium uppercase tracking-wider transition-all duration-300 rounded border-2 border-[var(--color-saffron)] text-[var(--color-saffron)] hover:bg-[var(--color-saffron)] hover:text-white"
            >
              {lang === "en"
                ? "More Committee & House Family Details"
                : "ಸಮಿತಿ ಮತ್ತು ಮನೆ ಕುಟುಂಬಗಳ ಸಂಪೂರ್ಣ ವಿವರ"}
            </Link>
          </div>
        </div>
      </section>

      {/* 7. FIND US LOCATION SECTION */}
      <section
        id="location"
        className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 bg-[var(--color-light-cream)] w-full scroll-mt-20 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
              <SectionHeader
                eyebrow={lang === "en" ? "|| Location ||" : "|| ಸ್ಥಳ ಮಾಹಿತಿ ||"}
                title={
                  lang === "en" ? "Find Us in Ainekidu" : "ಐನೆಕಿದು ತರವಾಡು ಸನ್ನಿಧಿ"
                }
                align="left"
                showDivider={false}
                className="mb-8"
              />

              <div className="space-y-6 mb-10 w-full flex flex-col items-center lg:items-start">
                <div className="bg-[var(--color-light-cream)] p-6 rounded-2xl border border-[var(--color-saffron)]/15 shadow-sm inline-block w-full max-w-md">
                  <p className="text-xl font-semibold text-[var(--color-text-dark)] mb-2">
                    {t(TRUST_INFO.trustName)}
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    {t(TRUST_INFO.address)}
                  </p>
                </div>

                <div className="flex items-center gap-4 text-gray-500 italic text-sm">
                  <span className="w-10 h-[1px] bg-gray-300" />
                  <span>{t(TRUST_INFO.landmarkNote)}</span>
                  <span className="w-10 h-[1px] bg-gray-300" />
                </div>
              </div>

              <Link
                href="/how-to-reach"
                className="inline-flex items-center justify-center px-10 py-3.5 text-sm font-medium uppercase tracking-wider transition-all duration-300 rounded bg-[var(--color-saffron)] text-white hover:bg-[var(--color-saffron-light)] shadow-xl shadow-[var(--color-saffron)]/20 transform hover:-translate-y-0.5"
              >
                {lang === "en" ? "How to Reach" : "ಮಾರ್ಗಸೂಚಿ ನೋಡಿ"}
              </Link>
            </div>

            <div className="relative h-[300px] sm:h-[400px] lg:h-[520px] w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white order-1 lg:order-2 group">
              <iframe
                title="Koojugodu Kattemane Tharavadu Location Map"
                src={TRUST_INFO.googleMapEmbedUrl}
                className="w-full h-full border-0 grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-black/5 rounded-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Tradition Detail Modal */}
      {selectedTradition ? (
        <div
          className="fixed inset-0 z-[120] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedTradition(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl animate-zoom-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 w-full">
              <MediaSlot
                src={selectedTradition.image}
                alt={t(selectedTradition.title)}
                variant="dark"
                placeholderLabel="Tradition Photo"
                sizes="512px"
              />
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setSelectedTradition(null)}
                className="absolute top-4 right-4 bg-white/90 text-[var(--color-text-dark)] p-2 rounded-full shadow-md hover:bg-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-8">
              <span className="text-xs uppercase font-bold tracking-widest text-[var(--color-saffron)] block mb-2">
                {t(selectedTradition.subtitle)}
              </span>
              <h3 className="text-2xl font-serif font-bold text-[var(--color-text-dark)] mb-4">
                {t(selectedTradition.title)}
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                {t(selectedTradition.detail)}
              </p>
              <div className="flex gap-3">
                <Link
                  href="/events"
                  className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold uppercase rounded bg-[var(--color-saffron)] text-white hover:bg-[var(--color-saffron-light)]"
                >
                  {lang === "en" ? "View Nadavali" : "ನಡಾವಳಿ ನೋಡಿ"}
                </Link>
                <Link
                  href="/poojas"
                  className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold uppercase rounded border border-[var(--color-saffron)] text-[var(--color-saffron)] hover:bg-orange-50"
                >
                  {lang === "en" ? "Book Seva" : "ಸೇವೆ ಬುಕ್ ಮಾಡಿ"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
