"use client";

import React, { useState } from "react";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PageHero } from "@/components/PageHero";
import { BRAND_IMAGES, TRUST_INFO } from "@/data/trustData";

export default function ContactPage() {
  const { lang, t } = useLanguage();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <PageHero
        image={BRAND_IMAGES.contactHero}
        placeholderLabel="Contact Banner Placeholder"
        title={lang === "en" ? "Contact Us" : "ಸಂಪರ್ಕಿಸಿ"}
        subtitle={
          lang === "en"
            ? "Reach the Koojugodu Kattemane Tharavadu Trust (Regd.) coordinators for Seva enquiries, family directory updates, or visits."
            : "ಸೇವಾ ವಿವರ, ಕುಟುಂಬ ಮಾಹಿತಿ ಹಾಗೂ ಭೇಟಿಗಾಗಿ ಕೂಜುಗೋಡು ಕಟ್ಟೆಮನೆ ತರವಾಡು ಟ್ರಸ್ಟ್ ಸಂಯೋಜಕರನ್ನು ಸಂಪರ್ಕಿಸಿ."
        }
      />

      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full -mt-16 relative z-20">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 border border-gray-100">
          {/* Left Saffron Info Panel */}
          <div className="lg:col-span-5 bg-[var(--color-saffron)] p-8 md:p-12 text-white space-y-8">
            <h2 className="text-3xl font-serif font-bold text-white">
              {lang === "en" ? "Get in Touch" : "ಸಂಪರ್ಕ ಮಾಹಿತಿ"}
            </h2>

            <div className="space-y-6">
              <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-5 flex items-start gap-4">
                <MapPin className="w-5 h-5 shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold uppercase text-xs tracking-wider mb-1">
                    {lang === "en" ? "Address" : "ವಿಳಾಸ"}
                  </h3>
                  <p className="text-sm text-white/95 leading-relaxed">
                    {t(TRUST_INFO.trustName)}
                    <br />
                    {t(TRUST_INFO.address)}
                  </p>
                </div>
              </div>

              <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-5 flex items-start gap-4">
                <Clock className="w-5 h-5 shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold uppercase text-xs tracking-wider mb-1">
                    {lang === "en" ? "Shrine Visits & Rituals" : "ಸನ್ನಿಧಿ ಭೇಟಿ"}
                  </h3>
                  <p className="text-sm text-white/95 leading-relaxed">
                    {lang === "en"
                      ? "Please contact Trust coordinators prior to group visits, Sankranti poojas, or Seva bookings."
                      : "ಸಂಕ್ರಾಂತಿ ಪೂಜೆ, ಸೇವೆಗಳು ಅಥವಾ ವಿಶೇಷ ಭೇಟಿಗಾಗಿ ಮುಂಚಿತವಾಗಿ ಸಂಪರ್ಕಿಸಿ."}
                  </p>
                </div>
              </div>

              <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-5 flex items-start gap-4">
                <Phone className="w-5 h-5 shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold uppercase text-xs tracking-wider mb-2">
                    {lang === "en" ? "Trust Coordinators" : "ಟ್ರಸ್ಟ್ ಸಂಪರ್ಕ"}
                  </h3>
                  <div className="space-y-1.5 text-sm">
                    {TRUST_INFO.phones.map((p) => (
                      <div key={p.tel}>
                        <a
                          href={`tel:${p.tel}`}
                          className="font-semibold hover:underline"
                        >
                          {t(p.name)}: {p.display}
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-5 flex items-start gap-4">
                <Mail className="w-5 h-5 shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold uppercase text-xs tracking-wider mb-1">
                    {lang === "en" ? "Email" : "ಇಮೇಲ್"}
                  </h3>
                  <a
                    href={`mailto:${TRUST_INFO.email}`}
                    className="text-sm text-white/95 break-all hover:underline"
                  >
                    {TRUST_INFO.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Message Form */}
          <div className="lg:col-span-7 p-8 md:p-12">
            <h2 className="text-2xl font-serif font-bold text-[var(--color-text-dark)] mb-8">
              {lang === "en" ? "Send Us a Message" : "ಸಂದೇಶ ಕಳುಹಿಸಿ"}
            </h2>

            {sent ? (
              <div className="p-6 rounded-2xl bg-green-50 border border-green-200 text-green-900 space-y-4">
                <p className="font-bold text-lg">
                  {lang === "en"
                    ? "Thank you for reaching out!"
                    : "ನಿಮ್ಮ ಸಂದೇಶಕ್ಕೆ ಧನ್ಯವಾದಗಳು!"}
                </p>
                <p className="text-sm">
                  {lang === "en"
                    ? "You can also forward this message directly to our coordinator on WhatsApp or via email."
                    : "ನೀವು ಈ ಸಂದೇಶವನ್ನು ನೇರವಾಗಿ ವಾಟ್ಸಾಪ್ ಅಥವಾ ಇಮೇಲ್ ಮೂಲಕ ಕಳುಹಿಸಬಹುದು."}
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={`mailto:${TRUST_INFO.email}?subject=${encodeURIComponent(
                      form.subject || "Tharavadu Trust Enquiry"
                    )}&body=${encodeURIComponent(
                      `From: ${form.name} (${form.email})\n\n${form.message}`
                    )}`}
                    className="px-5 py-2.5 rounded-lg bg-[var(--color-saffron)] text-white text-xs font-bold uppercase"
                  >
                    {lang === "en" ? "Open in Email App" : "ಇಮೇಲ್ ಮೂಲಕ ಕಳುಹಿಸಿ"}
                  </a>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="px-5 py-2.5 rounded-lg border border-gray-300 text-xs font-bold uppercase text-gray-700 cursor-pointer"
                  >
                    {lang === "en" ? "Send Another" : "ಮತ್ತೊಂದು ಸಂದೇಶ"}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">
                    {lang === "en" ? "Your Name *" : "ನಿಮ್ಮ ಹೆಸರು *"}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[var(--color-saffron)] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">
                    {lang === "en" ? "Email Address *" : "ಇಮೇಲ್ ವಿಳಾಸ *"}
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[var(--color-saffron)] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">
                    {lang === "en" ? "Subject *" : "ವಿಷಯ *"}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={
                      lang === "en"
                        ? "How can we help you?"
                        : "ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?"
                    }
                    value={form.subject}
                    onChange={(e) =>
                      setForm({ ...form, subject: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[var(--color-saffron)] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">
                    {lang === "en" ? "Message *" : "ಸಂದೇಶ *"}
                  </label>
                  <textarea
                    rows={5}
                    required
                    placeholder={
                      lang === "en"
                        ? "Write your message here..."
                        : "ನಿಮ್ಮ ಸಂದೇಶವನ್ನು ಇಲ್ಲಿ ಬರೆಯಿರಿ..."
                    }
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[var(--color-saffron)] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-8 py-3.5 text-sm font-bold uppercase tracking-wider transition-all duration-300 rounded-xl bg-[var(--color-saffron)] text-white hover:bg-[var(--color-saffron-light)] shadow-lg cursor-pointer"
                >
                  {lang === "en" ? "Send Message" : "ಸಂದೇಶ ಕಳುಹಿಸಿ"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
