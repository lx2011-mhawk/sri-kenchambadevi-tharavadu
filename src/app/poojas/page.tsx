"use client";

import React, { useState } from "react";
import { Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PageHero } from "@/components/PageHero";
import { BRAND_IMAGES, SEVAS_LIST, TRUST_INFO } from "@/data/trustData";

export default function PoojasPage() {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<"all" | "daily" | "grand">("all");
  const [selectedSeva, setSelectedSeva] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    email: "",
    gotra: "",
    nakshatra: "",
    rashi: "",
    houseBranch: "",
    date: "",
  });

  const filtered = SEVAS_LIST.filter((s) =>
    filter === "all" ? true : s.category === filter
  );

  const handleBookClick = (sevaName: string) => {
    setSelectedSeva(sevaName);
    setSubmitted(false);
    const el = document.getElementById("book-seva");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHero
        image={BRAND_IMAGES.poojasHero}
        placeholderLabel="Sevas Banner Placeholder"
        title={lang === "en" ? "Sevas & Poojas" : "ಸೇವೆಗಳು ಮತ್ತು ಪೂಜಾ ವಿವರ"}
        subtitle={
          lang === "en"
            ? "Offer prayers and traditional Sevas at Sri Kenchambadevi Gudi and Sri Rudra Chamundi & Saparivara Daiva Sannidhi."
            : "ಶ್ರೀ ಕೆಂಚಾಂಬದೇವಿ ಹಾಗೂ ಸಪರಿವಾರ ದೈವಗಳ ಸನ್ನಿಧಿಯಲ್ಲಿ ಭಕ್ತಿಪೂರ್ವಕ ಸೇವೆಗಳನ್ನು ಸಲ್ಲಿಸಿ."
        }
      />

      {/* Sticky Category Filter Bar */}
      <section className="sticky top-[64px] lg:top-[64px] z-40 bg-white/90 backdrop-blur-md border-y border-gray-100 shadow-sm py-3 sm:py-4">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-3">
          {(
            [
              { id: "all", label: { en: "All Sevas", kn: "ಎಲ್ಲಾ ಸೇವೆಗಳು" } },
              {
                id: "daily",
                label: { en: "Daily & Monthly Sevas", kn: "ನಿತ್ಯ ಮತ್ತು ಮಾಸಿಕ ಸೇವೆಗಳು" },
              },
              {
                id: "grand",
                label: {
                  en: "Daiva Nadavali & Grand Sevas",
                  kn: "ದೈವ ನಡಾವಳಿ ಮತ್ತು ಮಹಾಸೇವೆಗಳು",
                },
              },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                filter === tab.id
                  ? "bg-[var(--color-light-cream)] text-[var(--color-saffron)] border border-[var(--color-saffron)]/30 shadow-sm"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              {t(tab.label)}
            </button>
          ))}
        </div>
      </section>

      {/* Seva Cards Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="mb-8 flex items-center justify-between flex-wrap gap-4">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[var(--color-text-dark)]">
            {filter === "all"
              ? lang === "en"
                ? "Sacred Seva Offerings"
                : "ಪವಿತ್ರ ಸೇವೆಗಳ ಪಟ್ಟಿ"
              : filter === "daily"
              ? lang === "en"
                ? "Daily & Monthly Offerings"
                : "ನಿತ್ಯ ಮತ್ತು ಮಾಸಿಕ ಪೂಜೆಗಳು"
              : lang === "en"
              ? "Daiva Nadavali & Grand Sevas"
              : "ದೈವ ನಡಾವಳಿ ಮತ್ತು ಮಹಾಸೇವೆಗಳು"}
          </h2>
          <p className="text-xs text-gray-500">
            {lang === "en"
              ? "Note: Official Trust Seva fee schedule can be confirmed via Trust coordinators."
              : "ಸೂಚನೆ: ಸೇವಾ ಶುಲ್ಕ ವಿವರಗಳನ್ನು ಟ್ರಸ್ಟ್ ಪದಾಧಿಕಾರಿಗಳಿಂದ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಬಹುದು."}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((seva) => {
            const titleText = t(seva.title);
            return (
              <div
                key={seva.id}
                className="bg-white rounded-2xl p-6 shadow-md border border-[var(--color-saffron)]/10 hover:shadow-xl transition-all duration-300 relative overflow-hidden group h-full flex flex-col"
              >
                <div
                  aria-hidden="true"
                  className="absolute top-4 right-4 text-4xl text-[var(--color-saffron)]/5 font-serif select-none group-hover:text-[var(--color-saffron)]/15 transition-colors"
                >
                  ॐ
                </div>
                <div className="relative z-10 flex flex-col h-full">
                  <h3 className="text-lg font-bold text-[var(--color-text-dark)] mb-2 min-h-[48px] leading-tight group-hover:text-[var(--color-saffron)] transition-colors">
                    {titleText}
                  </h3>
                  <p className="text-xs text-gray-500 mb-4 leading-relaxed">
                    {t(seva.description)}
                  </p>
                  <div className="inline-block bg-[var(--color-light-cream)] px-3 py-1 rounded-lg border border-[var(--color-saffron)]/20 mb-6 self-start">
                    <span className="text-[var(--color-saffron)] font-bold text-xs uppercase tracking-wide">
                      {seva.numericAmount
                        ? `₹ ${seva.numericAmount}`
                        : t(seva.priceLabel)}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-auto">
                    <a
                      href={`tel:${TRUST_INFO.phones[0].tel}`}
                      className="flex items-center justify-center gap-1 w-full py-2.5 px-3 rounded-lg bg-orange-50 border border-[var(--color-saffron)] text-[var(--color-saffron)] font-bold text-[10px] uppercase hover:bg-[var(--color-saffron)] hover:text-white transition-all shadow-sm"
                    >
                      <Phone className="w-3 h-3" />
                      <span>{lang === "en" ? "Call Trust" : "ಕರೆ ಮಾಡಿ"}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleBookClick(titleText)}
                      className="flex items-center justify-center w-full py-2.5 px-3 rounded-lg bg-[var(--color-saffron)] text-white font-bold text-[10px] uppercase shadow-md hover:bg-orange-600 transition-all cursor-pointer"
                    >
                      {lang === "en" ? "Request Seva" : "ಸೇವೆ ಕೋರಿ"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Online Seva Booking Form */}
      <section
        id="book-seva"
        className="py-20 bg-[var(--color-light-cream)] border-t border-orange-100 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-3xl mx-auto bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-[var(--color-saffron)]/10">
          <h3 className="text-3xl font-serif font-bold text-[var(--color-text-dark)] mb-2">
            {lang === "en"
              ? "Book Your Seva Request"
              : "ಸೇವಾ ಕಾಯ್ದಿರಿಸುವಿಕೆ ಅರ್ಜಿ"}
          </h3>
          <p className="text-sm text-gray-500 mb-8">
            {lang === "en"
              ? "Submit your family Sankalpa details (Gotra, Nakshatra, House Family). A Trust coordinator will confirm the Muhurta and Kanike details."
              : "ಗೋತ್ರ, ನಕ್ಷತ್ರ ಹಾಗೂ ಮನೆ ಕುಟುಂಬದ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ. ಟ್ರಸ್ಟ್ ಸಂಯೋಜಕರು ಶುಭದಿನವನ್ನು ಖಚಿತಪಡಿಸುತ್ತಾರೆ."}
          </p>

          {submitted ? (
            <div className="p-6 rounded-2xl bg-green-50 border border-green-200 text-green-900 space-y-3">
              <p className="font-bold text-lg">
                {lang === "en"
                  ? "Seva Request Prepared!"
                  : "ಸೇವಾ ವಿವರ ಸಿದ್ಧವಾಗಿದೆ!"}
              </p>
              <p className="text-sm">
                {lang === "en"
                  ? `Thank you, ${formState.name}. Your Sankalpa request for "${selectedSeva || "Tharavadu Seva"}" is ready to share with the Trust office via WhatsApp or phone.`
                  : `ಧನ್ಯವಾದಗಳು, ${formState.name}. ನಿಮ್ಮ ಸೇವಾ ಕೋರಿಕೆಯನ್ನು ಟ್ರಸ್ಟ್ ಸಂಯೋಜಕರಿಗೆ ವಾಟ್ಸಾಪ್ ಅಥವಾ ಕರೆ ಮೂಲಕ ಕಳುಹಿಸಬಹುದು.`}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={`https://wa.me/919448888929?text=${encodeURIComponent(
                    `Namaskara, Seva Request for Koojugodu Kattemane Tharavadu:\nName: ${formState.name}\nPhone: ${formState.phone}\nHouse/Branch: ${formState.houseBranch}\nSeva: ${selectedSeva}\nGotra: ${formState.gotra}\nNakshatra: ${formState.nakshatra}\nDate: ${formState.date}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-5 py-2.5 rounded-lg bg-[#25D366] text-white text-xs font-bold uppercase"
                >
                  {lang === "en"
                    ? "Send to Coordinator on WhatsApp"
                    : "ವಾಟ್ಸಾಪ್ ಮೂಲಕ ಕಳುಹಿಸಿ"}
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="inline-flex items-center px-5 py-2.5 rounded-lg border border-gray-300 text-xs font-bold uppercase text-gray-700 cursor-pointer"
                >
                  {lang === "en" ? "Edit Details" : "ತಿದ್ದುಪಡಿ ಮಾಡಿ"}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">
                    {lang === "en" ? "Devotee Full Name *" : "ಭಕ್ತರ ಹೆಸರು *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) =>
                      setFormState({ ...formState, name: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[var(--color-saffron)] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">
                    {lang === "en" ? "Phone Number *" : "ದೂರವಾಣಿ ಸಂಖ್ಯೆ *"}
                  </label>
                  <input
                    type="tel"
                    required
                    value={formState.phone}
                    onChange={(e) =>
                      setFormState({ ...formState, phone: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[var(--color-saffron)] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">
                    {lang === "en" ? "Email (Optional)" : "ಇಮೇಲ್ (ಐಚ್ಛಿಕ)"}
                  </label>
                  <input
                    type="email"
                    placeholder="example@gmail.com"
                    value={formState.email}
                    onChange={(e) =>
                      setFormState({ ...formState, email: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[var(--color-saffron)] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">
                    {lang === "en"
                      ? "House Family / Kutumba (Optional)"
                      : "ಮನೆ / ಕುಟುಂಬ ಶಾಖೆ"}
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Koojugodu Kattemane"
                    value={formState.houseBranch}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        houseBranch: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[var(--color-saffron)] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">
                    {lang === "en" ? "Gotra" : "ಗೋತ್ರ"}
                  </label>
                  <input
                    type="text"
                    placeholder="E.g. Kashyapa"
                    value={formState.gotra}
                    onChange={(e) =>
                      setFormState({ ...formState, gotra: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[var(--color-saffron)] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">
                    {lang === "en" ? "Nakshatra" : "ನಕ್ಷತ್ರ"}
                  </label>
                  <input
                    type="text"
                    placeholder="E.g. Ashwini"
                    value={formState.nakshatra}
                    onChange={(e) =>
                      setFormState({ ...formState, nakshatra: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[var(--color-saffron)] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">
                    {lang === "en" ? "Selected Seva *" : "ಆಯ್ಕೆ ಮಾಡಿದ ಸೇವೆ *"}
                  </label>
                  <select
                    required
                    value={selectedSeva}
                    onChange={(e) => setSelectedSeva(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[var(--color-saffron)] focus:outline-none bg-white"
                  >
                    <option value="">
                      {lang === "en" ? "-- Select Seva --" : "-- ಸೇವೆ ಆಯ್ಕೆಮಾಡಿ --"}
                    </option>
                    {SEVAS_LIST.map((s) => {
                      const lbl = t(s.title);
                      return (
                        <option key={s.id} value={lbl}>
                          {lbl}
                        </option>
                      );
                    })}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">
                    {lang === "en" ? "Preferred Date" : "ಆಶಿಸುವ ದಿನಾಂಕ"}
                  </label>
                  <input
                    type="date"
                    value={formState.date}
                    onChange={(e) =>
                      setFormState({ ...formState, date: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[var(--color-saffron)] focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center px-6 py-4 text-sm font-bold uppercase tracking-wider transition-all duration-300 rounded-xl bg-[var(--color-saffron)] text-white hover:bg-[var(--color-saffron-light)] shadow-lg cursor-pointer"
              >
                {lang === "en" ? "Proceed to Book Seva" : "ಸೇವಾ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ"}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
