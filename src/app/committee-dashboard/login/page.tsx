"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Lock } from "lucide-react";
import { MediaSlot } from "@/components/MediaSlot";
import { useLanguage } from "@/context/LanguageContext";
import { BRAND_IMAGES, TRUST_INFO } from "@/data/trustData";

export default function CommitteeLoginPage() {
  const { lang, t } = useLanguage();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [notice, setNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(true);
  };

  return (
    <div className="min-h-screen bg-[var(--color-light-cream)] pt-32 pb-20 px-4 flex items-center justify-center">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl border border-[var(--color-saffron)]/15 overflow-hidden">
        <div className="bg-[var(--color-saffron)] p-8 text-center text-white">
          <div className="relative w-16 h-16 mx-auto mb-3 rounded-full overflow-hidden border-2 border-[var(--color-gold)] bg-white">
            <MediaSlot
              src={BRAND_IMAGES.crestLogo}
              alt="Crest"
              variant="crest"
              compact
              className="object-contain bg-[#fffbf0]"
              sizes="64px"
            />
          </div>
          <h1 className="text-2xl font-serif font-bold">
            {lang === "en"
              ? "Committee Dashboard Login"
              : "ಸಮಿತಿ ಪೋರ್ಟಲ್ ಲಾಗಿನ್"}
          </h1>
          <p className="text-xs text-white/90 mt-1">{t(TRUST_INFO.trustName)}</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          {notice ? (
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs leading-relaxed">
              {lang === "en"
                ? "Trustee authentication backend is not yet connected. Please configure committee credentials / Supabase or NextAuth when deploying."
                : "ಟ್ರಸ್ಟಿ ಲಾಗಿನ್ ಸರ್ವರ್ ಸಂಪರ್ಕ ಇನ್ನೂ ಸಕ್ರಿಯಗೊಳಿಸಿಲ್ಲ."}
            </div>
          ) : null}

          <div>
            <label className="block text-xs font-bold uppercase text-gray-700 mb-2">
              {lang === "en"
                ? "Trustee Email / Phone"
                : "ಟ್ರಸ್ಟಿ ಇಮೇಲ್ / ಫೋನ್"}
            </label>
            <input
              type="text"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={TRUST_INFO.email}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[var(--color-saffron)] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-gray-700 mb-2">
              {lang === "en" ? "Password" : "ಪಾಸ್‌ವರ್ಡ್"}
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[var(--color-saffron)] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[var(--color-saffron)] text-white text-xs font-bold uppercase tracking-wider hover:bg-[var(--color-saffron-light)] shadow-md cursor-pointer"
          >
            <Lock className="w-4 h-4" />
            <span>{lang === "en" ? "Sign In" : "ಲಾಗಿನ್ ಆಗಿ"}</span>
          </button>

          <div className="text-center pt-2">
            <Link
              href="/"
              className="text-xs font-semibold text-gray-500 hover:text-[var(--color-saffron)]"
            >
              {lang === "en" ? "← Return to Website" : "← ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ"}
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
