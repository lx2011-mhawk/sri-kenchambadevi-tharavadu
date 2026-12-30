"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { MediaSlot } from "@/components/MediaSlot";
import { useLanguage } from "@/context/LanguageContext";
import {
  BRAND_IMAGES,
  LEFT_NAV_LINKS,
  RIGHT_NAV_LINKS,
  TRUST_INFO,
} from "@/data/trustData";

const LIGHT_HEADER_ROUTES = new Set(["/events", "/committee-dashboard/login"]);

export function Navbar() {
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === pathname;

  const setMobileOpen = (open: boolean) => {
    setOpenForPath(open ? pathname : null);
  };

  const normalizedPath =
    pathname && pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname || "/";
  const forceLight = LIGHT_HEADER_ROUTES.has(normalizedPath);
  const isSolid = scrolled || forceLight;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenForPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[90] transition-all duration-300 ${
          isSolid
            ? "bg-white/95 backdrop-blur-md text-[var(--color-text-dark)] py-2 shadow-md border-b border-orange-100"
            : "bg-black/35 lg:bg-black/30 backdrop-blur-md text-white py-2.5 border-b border-white/10"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Desktop / Laptop Header (>= 1024px): Sleek Symmetrical 3-Track Bar */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center w-full"
          >
            {/* Left Nav Links */}
            <div className="flex items-center justify-end gap-5 xl:gap-8 pr-6 xl:pr-8">
              {LEFT_NAV_LINKS.map((item) => {
                const active = normalizedPath === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative py-1 text-[11px] xl:text-xs uppercase font-bold tracking-[0.14em] whitespace-nowrap transition-colors duration-200 hover:text-[var(--color-saffron)] ${
                      active
                        ? "text-[var(--color-saffron)] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-[var(--color-saffron)]"
                        : ""
                    }`}
                  >
                    {t(item.label)}
                  </Link>
                );
              })}
            </div>

            {/* Center Emblem */}
            <div className="flex justify-center px-3 shrink-0 relative">
              <Link
                href="/"
                aria-label={t(TRUST_INFO.shortName)}
                className="group flex items-center"
              >
                <div
                  className={`relative transition-all duration-300 transform group-hover:scale-105 rounded-full shadow-2xl overflow-hidden bg-[#faf4dc] border-2 border-[var(--color-gold)] p-0.5 ${
                    isSolid
                      ? "h-14 w-14 -my-1.5 shadow-lg"
                      : "h-20 w-20 xl:h-24 xl:w-24 -my-5 xl:-my-6 ring-4 ring-black/25"
                  }`}
                >
                  <MediaSlot
                    src={BRAND_IMAGES.crestLogo}
                    alt="Koojugodu Kattemane Tharavadu Trust Logo"
                    variant="crest"
                    priority
                    compact
                    className="object-contain bg-[#faf4dc]"
                    sizes="(min-width: 1280px) 96px, 80px"
                  />
                </div>
              </Link>
            </div>

            {/* Right Nav Links + Language Switcher */}
            <div className="flex items-center justify-between gap-4 xl:gap-6 pl-6 xl:pl-8">
              <div className="flex items-center gap-5 xl:gap-8">
                {RIGHT_NAV_LINKS.map((item) => {
                  const active = normalizedPath === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`relative py-1 text-[11px] xl:text-xs uppercase font-bold tracking-[0.14em] whitespace-nowrap transition-colors duration-200 hover:text-[var(--color-saffron)] ${
                        active
                          ? "text-[var(--color-saffron)] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-[var(--color-saffron)]"
                          : ""
                      }`}
                    >
                      {t(item.label)}
                    </Link>
                  );
                })}
              </div>

              <div
                className={`flex rounded-full p-0.5 border shrink-0 transition-colors ${
                  isSolid
                    ? "bg-orange-50/80 border-orange-200/80"
                    : "bg-white/15 border-white/20 backdrop-blur-sm"
                }`}
              >
                {(["en", "kn"] as const).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase transition-all duration-200 cursor-pointer ${
                      lang === code
                        ? "bg-[var(--color-saffron)] text-white shadow-sm"
                        : isSolid
                        ? "text-gray-600 hover:text-[var(--color-saffron)]"
                        : "text-white/85 hover:text-white"
                    }`}
                  >
                    {code.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </nav>

          {/* Mobile & Tablet Header (< 1024px): Clean Brand + Quick Language + Menu */}
          <div className="flex items-center justify-between gap-3 lg:hidden h-14">
            <Link
              href="/"
              className="flex items-center gap-2.5 min-w-0 group"
            >
              <div className="relative h-12 w-12 sm:h-13 sm:w-13 rounded-full overflow-hidden border-2 border-[var(--color-gold)] bg-[#faf4dc] p-0.5 shadow-md shrink-0">
                <MediaSlot
                  src={BRAND_IMAGES.crestLogo}
                  alt="Koojugodu Kattemane Logo"
                  variant="crest"
                  priority
                  compact
                  className="object-contain bg-[#faf4dc]"
                  sizes="52px"
                />
              </div>
              <div className="min-w-0 leading-tight">
                <span className="block font-serif font-bold text-xs sm:text-sm truncate">
                  {t(TRUST_INFO.shortName)}
                </span>
                <span
                  className={`block text-[10px] font-medium truncate ${
                    isSolid ? "text-[var(--color-saffron)]" : "text-[var(--color-gold)]"
                  }`}
                >
                  {lang === "en" ? "Ainekidu • Tharavadu Trust" : "ಐನೆಕಿದು • ತರವಾಡು ಟ್ರಸ್ಟ್"}
                </span>
              </div>
            </Link>

            <div className="flex items-center gap-2 shrink-0">
              <div
                className={`flex rounded-full p-0.5 border ${
                  isSolid
                    ? "bg-orange-50 border-orange-200"
                    : "bg-white/15 border-white/20"
                }`}
              >
                {(["en", "kn"] as const).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase transition-all cursor-pointer ${
                      lang === code
                        ? "bg-[var(--color-saffron)] text-white"
                        : isSolid
                        ? "text-gray-600"
                        : "text-white/85"
                    }`}
                  >
                    {code.toUpperCase()}
                  </button>
                ))}
              </div>

              <button
                type="button"
                aria-label="Open menu"
                onClick={() => setMobileOpen(true)}
                className={`p-2 rounded-full transition-colors cursor-pointer ${
                  isSolid
                    ? "bg-orange-50 text-[var(--color-text-dark)] hover:bg-orange-100"
                    : "bg-white/15 text-white hover:bg-white/25"
                }`}
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Fullscreen Drawer */}
      <div
        className={`fixed inset-0 bg-white z-[100] transition-transform duration-300 ease-out h-[100dvh] lg:hidden ${
          mobileOpen
            ? "translate-x-0 pointer-events-auto"
            : "translate-x-full pointer-events-none"
        }`}
      >
        <div className="h-full flex flex-col relative overflow-hidden">
          <div className="flex justify-between items-center px-5 py-3.5 border-b border-gray-100 bg-white sticky top-0 z-10">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 min-w-0"
            >
              <div className="relative h-10 w-10 rounded-full overflow-hidden border border-[var(--color-gold)] bg-[#fffbf0] shrink-0">
                <MediaSlot
                  src={BRAND_IMAGES.crestLogo}
                  alt="Crest"
                  variant="crest"
                  compact
                  className="object-contain bg-[#fffbf0]"
                  sizes="40px"
                />
              </div>
              <span className="font-serif font-bold text-sm text-[var(--color-text-dark)] truncate">
                {t(TRUST_INFO.shortName)}
              </span>
            </Link>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
              className="p-2 rounded-full bg-gray-50 text-gray-800 hover:text-[var(--color-saffron)] transition-colors cursor-pointer shrink-0"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 space-y-8 pb-12">
            <div>
              <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">
                {lang === "en" ? "Explore Tharavadu" : "ತರವಾಡು ಮಾಹಿತಿ"}
              </h3>
              <div className="border-l-2 border-orange-100 pl-5 space-y-3.5">
                {[...LEFT_NAV_LINKS, ...RIGHT_NAV_LINKS].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block text-lg font-semibold transition-colors ${
                      normalizedPath === item.href
                        ? "text-[var(--color-saffron)]"
                        : "text-[var(--color-text-dark)] hover:text-[var(--color-saffron)]"
                    }`}
                  >
                    {t(item.label)}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">
                {lang === "en" ? "Trust & Directions" : "ಸಮಿತಿ ಮತ್ತು ಮಾರ್ಗ"}
              </h3>
              <div className="border-l-2 border-orange-100 pl-5 space-y-3.5">
                <Link
                  href="/organizer"
                  onClick={() => setMobileOpen(false)}
                  className={`block text-base font-medium ${
                    normalizedPath === "/organizer"
                      ? "text-[var(--color-saffron)] font-semibold"
                      : "text-gray-700 hover:text-[var(--color-saffron)]"
                  }`}
                >
                  {lang === "en"
                    ? "Trust & House Families"
                    : "ಟ್ರಸ್ಟ್ ಮತ್ತು ಮನೆ ಕುಟುಂಬಗಳು"}
                </Link>
                <Link
                  href="/how-to-reach"
                  onClick={() => setMobileOpen(false)}
                  className={`block text-base font-medium ${
                    normalizedPath === "/how-to-reach"
                      ? "text-[var(--color-saffron)] font-semibold"
                      : "text-gray-700 hover:text-[var(--color-saffron)]"
                  }`}
                >
                  {lang === "en" ? "How to Reach" : "ಮಾರ್ಗಸೂಚಿ"}
                </Link>
                <Link
                  href="/committee-dashboard/login"
                  onClick={() => setMobileOpen(false)}
                  className={`block text-base font-medium ${
                    normalizedPath === "/committee-dashboard/login"
                      ? "text-[var(--color-saffron)] font-semibold"
                      : "text-gray-700 hover:text-[var(--color-saffron)]"
                  }`}
                >
                  {lang === "en" ? "Committee Portal" : "ಸಮಿತಿ ಪೋರ್ಟಲ್"}
                </Link>
              </div>
            </div>

            <div className="pt-6 border-t border-gray-100 flex flex-col gap-5">
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">
                  {lang === "en" ? "Language" : "ಭಾಷೆ"}
                </p>
                <div className="flex bg-gray-50 rounded-xl p-1.5 border border-gray-100 w-fit gap-1">
                  {(["en", "kn"] as const).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLang(code)}
                      className={`px-4 py-2 rounded-lg text-xs font-bold uppercase transition-all cursor-pointer ${
                        lang === code
                          ? "bg-[var(--color-saffron)] text-white shadow-md"
                          : "text-gray-500"
                      }`}
                    >
                      {code === "en" ? "English" : "ಕನ್ನಡ"}
                    </button>
                  ))}
                </div>
              </div>

              <a
                href={`tel:${TRUST_INFO.phones[0].tel}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[var(--color-light-cream)] border border-orange-200 text-xs font-bold uppercase tracking-wider text-[var(--color-text-dark)]"
              >
                <Phone className="w-4 h-4 text-[var(--color-saffron)]" />
                <span>
                  {TRUST_INFO.phones[0].display} ({t(TRUST_INFO.phones[0].name)})
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
