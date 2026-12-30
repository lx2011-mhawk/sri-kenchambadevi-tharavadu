"use client";

import React, { useState } from "react";
import { Check, X } from "lucide-react";
import { MediaSlot } from "@/components/MediaSlot";
import { useLanguage } from "@/context/LanguageContext";
import { PageHero } from "@/components/PageHero";
import {
  BANK_UPI_PLACEHOLDER,
  BRAND_IMAGES,
  TRUST_INFO,
} from "@/data/trustData";

const PRESET_AMOUNTS = [500, 1000, 5000, 10000];

export default function DonationPage() {
  const { lang, t } = useLanguage();
  const [category, setCategory] = useState("general");
  const [amount, setAmount] = useState<number>(1000);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [houseFamily, setHouseFamily] = useState("");
  const [email, setEmail] = useState("");
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const effectiveAmount = customAmount ? Number(customAmount) || amount : amount;

  const categories = [
    {
      id: "general",
      label: { en: "General Trust Fund", kn: "ಸಾಮಾನ್ಯ ಟ್ರಸ್ಟ್ ನಿಧಿ" },
      desc: {
        en: "Supports shrine upkeep, Nitya Pooja, and administrative stewardship.",
        kn: "ದೈವಸ್ಥಾನ ನಿರ್ವಹಣೆ, ನಿತ್ಯ ಪೂಜೆ ಹಾಗೂ ಟ್ರಸ್ಟ್ ಕಾರ್ಯಗಳಿಗೆ.",
      },
    },
    {
      id: "festival",
      label: {
        en: "Annual Festival & Nadavali",
        kn: "ವಾರ್ಷಿಕ ಉತ್ಸವ ಮತ್ತು ಧರ್ಮನಡಾವಳಿ",
      },
      desc: {
        en: "Contributes toward Sri Kenchambadevi celebrations and Saparivara Daiva Nemotsava.",
        kn: "ಶ್ರೀ ಕೆಂಚಾಂಬದೇವಿ ಉತ್ಸವ ಹಾಗೂ ಸಪರಿವಾರ ದೈವಗಳ ನೇಮೋತ್ಸವ ಸೇವೆಗೆ.",
      },
    },
    {
      id: "annadanam",
      label: { en: "Annasantarpane", kn: "ಅನ್ನಸಂತರ್ಪಣೆ" },
      desc: {
        en: "Supports sacred community meals for devotees and family gatherings.",
        kn: "ಭಕ್ತಾದಿಗಳು ಹಾಗೂ ಕುಟುಂಬಸ್ಥರ ಅನ್ನಸಂತರ್ಪಣೆ ಸೇವೆಗೆ.",
      },
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowPaymentModal(true);
  };

  return (
    <>
      <PageHero
        image={BRAND_IMAGES.donationHero}
        placeholderLabel="Donation Banner Placeholder"
        title={
          lang === "en"
            ? "Support the Tharavadu & Trust"
            : "ತರವಾಡು ಮತ್ತು ಟ್ರಸ್ಟ್‌ಗೆ ಕಾಣಿಕೆ ಸಲ್ಲಿಸಿ"
        }
        subtitle={
          lang === "en"
            ? "Your generous Kanike sustains daily worship, annual Dharma Nadavali, Annasantarpane, and ancestral shrine preservation."
            : "ನಿಮ್ಮ ಭಕ್ತಿಪೂರ್ವಕ ಕಾಣಿಕೆಯು ನಿತ್ಯ ಪೂಜೆ, ಧರ್ಮನಡಾವಳಿ, ಅನ್ನಸಂತರ್ಪಣೆ ಹಾಗೂ ಸನ್ನಿಧಿಯ ಸಂರಕ್ಷಣೆಗೆ ನೆರವಾಗುತ್ತದೆ."
        }
      />

      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full mb-10 -mt-12 relative z-20">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row border border-gray-100">
          {/* Left Saffron Info Column (matching adyarveeranjaneya.org) */}
          <div className="lg:w-2/5 bg-[var(--color-saffron)] p-10 text-white relative flex flex-col justify-between overflow-hidden">
            <div className="absolute -top-12 -right-12 w-56 h-56 rounded-full overflow-hidden opacity-25 pointer-events-none border-4 border-white/30">
              <MediaSlot
                src={BRAND_IMAGES.donationWatermark}
                alt="Sri Kenchambadevi"
                variant="crest"
                compact
                sizes="224px"
              />
            </div>

            <div className="relative z-10 pt-8">
              <span className="text-xs uppercase font-bold tracking-[0.2em] text-white/80 block mb-2">
                {t(TRUST_INFO.kuladevataLine)}
              </span>
              <h3 className="text-2xl md:text-3xl font-serif font-bold mb-8 text-white drop-shadow-sm">
                {lang === "en" ? "Why Contribute?" : "ಕಾಣಿಕೆಯ ಮಹತ್ವ"}
              </h3>

              <ul className="space-y-6">
                {categories.map((cat) => (
                  <li key={cat.id} className="flex items-start gap-3">
                    <span className="mt-1 w-5 h-5 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 text-white" />
                    </span>
                    <p className="text-white/95 text-sm md:text-base leading-relaxed">
                      <strong className="text-white">{t(cat.label)}:</strong>{" "}
                      {t(cat.desc)}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative z-10 mt-10 pt-6 border-t border-white/20 text-xs text-white/90">
              <p className="font-semibold">{t(TRUST_INFO.trustName)}</p>
              <p>{t(TRUST_INFO.address)}</p>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:w-3/5 p-8 md:p-12 bg-white">
            <h2 className="text-2xl font-serif font-bold text-[var(--color-text-dark)] mb-8 border-b border-gray-100 pb-4">
              {lang === "en" ? "Contribution Details" : "ಕಾಣಿಕೆ ವಿವರಗಳು"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Category Radio Pills */}
              <div>
                <label className="block text-xs font-bold uppercase text-gray-700 mb-3">
                  {lang === "en" ? "Select Category *" : "ವಿಭಾಗ ಆಯ್ಕೆಮಾಡಿ *"}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {categories.map((cat) => (
                    <label
                      key={cat.id}
                      className={`flex items-center justify-center text-center p-3.5 rounded-xl border text-xs font-bold cursor-pointer transition-all ${
                        category === cat.id
                          ? "bg-[var(--color-light-cream)] border-[var(--color-saffron)] text-[var(--color-saffron)] shadow-sm"
                          : "border-gray-200 text-gray-600 hover:border-gray-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="category"
                        value={cat.id}
                        checked={category === cat.id}
                        onChange={(e) => setCategory(e.target.value)}
                        className="sr-only"
                      />
                      {t(cat.label)}
                    </label>
                  ))}
                </div>
              </div>

              {/* Amount Pills + Custom */}
              <div>
                <label className="block text-xs font-bold uppercase text-gray-700 mb-3">
                  {lang === "en" ? "Contribution Amount (₹) *" : "ಕಾಣಿಕೆ ಮೊತ್ತ (₹) *"}
                </label>
                <div className="flex flex-wrap gap-3 mb-4">
                  {PRESET_AMOUNTS.map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => {
                        setAmount(amt);
                        setCustomAmount("");
                      }}
                      className={`px-6 py-2 rounded-full border text-sm font-medium transition-colors cursor-pointer ${
                        !customAmount && amount === amt
                          ? "bg-[var(--color-saffron)] text-white border-[var(--color-saffron)]"
                          : "bg-white text-gray-700 border-gray-300 hover:border-[var(--color-saffron)]"
                      }`}
                    >
                      ₹ {amt}
                    </button>
                  ))}
                </div>
                <input
                  type="number"
                  min={1}
                  placeholder={
                    lang === "en" ? "Enter custom amount" : "ಬೇರೆ ಮೊತ್ತ ನಮೂದಿಸಿ"
                  }
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[var(--color-saffron)] focus:outline-none"
                />
              </div>

              {/* Donor Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">
                    {lang === "en" ? "Full Name *" : "ಪೂರ್ಣ ಹೆಸರು *"}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={lang === "en" ? "Your name" : "ನಿಮ್ಮ ಹೆಸರು"}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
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
                    placeholder="+91"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[var(--color-saffron)] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">
                    {lang === "en"
                      ? "House Family Name (Optional)"
                      : "ಮನೆ ಕುಟುಂಬದ ಹೆಸರು (ಐಚ್ಛಿಕ)"}
                  </label>
                  <input
                    type="text"
                    placeholder={
                      lang === "en" ? "e.g. Koojugodu Kattemane" : "ಉದಾ. ಕೂಜುಗೋಡು ಕಟ್ಟೆಮನೆ"
                    }
                    value={houseFamily}
                    onChange={(e) => setHouseFamily(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[var(--color-saffron)] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">
                    {lang === "en" ? "Email Address (Optional)" : "ಇಮೇಲ್ (ರಶೀದಿಗಾಗಿ)"}
                  </label>
                  <input
                    type="email"
                    placeholder={
                      lang === "en" ? "For receipt" : "ರಶೀದಿಗಾಗಿ ಇಮೇಲ್"
                    }
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[var(--color-saffron)] focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center px-6 py-4 text-sm font-bold uppercase tracking-wider transition-all duration-300 rounded-xl bg-[var(--color-saffron)] text-white hover:bg-[var(--color-saffron-light)] shadow-lg cursor-pointer"
              >
                {lang === "en"
                  ? `Donate Securely (₹ ${effectiveAmount}) →`
                  : `ಕಾಣಿಕೆ ಸಲ್ಲಿಸಿ (₹ ${effectiveAmount}) →`}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Official Trust Bank / UPI Modal */}
      {showPaymentModal ? (
        <div
          className="fixed inset-0 z-[120] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowPaymentModal(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl animate-zoom-in relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setShowPaymentModal(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-[var(--color-text-dark)] p-1.5 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-xs uppercase font-bold tracking-widest text-[var(--color-saffron)] block mb-1">
              {t(TRUST_INFO.trustName)}
            </span>
            <h3 className="text-2xl font-serif font-bold text-[var(--color-text-dark)] mb-4">
              {lang === "en"
                ? `Kanike Transfer: ₹ ${effectiveAmount}`
                : `ಕಾಣಿಕೆ ಪಾವತಿ: ₹ ${effectiveAmount}`}
            </h3>

            <div className="bg-[var(--color-light-cream)] rounded-2xl p-5 border border-[var(--color-saffron)]/20 space-y-2.5 text-sm mb-6">
              <p>
                <strong>{lang === "en" ? "Donor:" : "ದಾನಿಗಳು:"}</strong> {name} (
                {phone})
              </p>
              {houseFamily ? (
                <p>
                  <strong>{lang === "en" ? "House Family:" : "ಕುಟುಂಬ:"}</strong>{" "}
                  {houseFamily}
                </p>
              ) : null}
              <hr className="border-orange-200 my-2" />
              <p>
                <strong>{lang === "en" ? "Account Name:" : "ಖಾತೆ ಹೆಸರು:"}</strong>{" "}
                {BANK_UPI_PLACEHOLDER.accountName}
              </p>
              <p>
                <strong>UPI ID:</strong> {BANK_UPI_PLACEHOLDER.upiId}
              </p>
              <p>
                <strong>{lang === "en" ? "Bank:" : "ಬ್ಯಾಂಕ್:"}</strong>{" "}
                {BANK_UPI_PLACEHOLDER.bankName}
              </p>
              <p>
                <strong>{lang === "en" ? "Account No:" : "ಖಾತೆ ಸಂಖ್ಯೆ:"}</strong>{" "}
                {BANK_UPI_PLACEHOLDER.accountNumber}
              </p>
              <p>
                <strong>IFSC:</strong> {BANK_UPI_PLACEHOLDER.ifsc}
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href={`https://wa.me/919448888929?text=${encodeURIComponent(
                  `Namaskara, Kanike Pledge for Koojugodu Kattemane Tharavadu Trust:\nName: ${name}\nPhone: ${phone}\nHouse Family: ${houseFamily}\nCategory: ${category}\nAmount: Rs ${effectiveAmount}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-3 rounded-xl bg-[#25D366] text-white text-xs font-bold uppercase tracking-wider"
              >
                {lang === "en"
                  ? "Confirm / Request Receipt on WhatsApp"
                  : "ರಶೀದಿಗಾಗಿ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ತಿಳಿಸಿ"}
              </a>
              <p className="text-[11px] text-gray-500 text-center">
                {lang === "en"
                  ? "Or call Sri Damodar K. S. (+91 94488 88929) for official receipt."
                  : "ಅಧಿಕೃತ ರಶೀದಿಗಾಗಿ +91 94488 88929 ಸಂಪರ್ಕಿಸಿ."}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
