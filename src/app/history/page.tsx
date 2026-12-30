"use client";

import React from "react";
import Link from "next/link";
import { MediaSlot } from "@/components/MediaSlot";
import { useLanguage } from "@/context/LanguageContext";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { BRAND_IMAGES, TRUST_INFO } from "@/data/trustData";

export default function HistoryPage() {
  const { lang, t } = useLanguage();

  return (
    <>
      <PageHero
        tall
        image={BRAND_IMAGES.historyHero}
        placeholderLabel="History Banner Placeholder"
        title={
          lang === "en"
            ? "Family & Tharavadu History"
            : "ಕೂಜುಗೋಡು ಕಟ್ಟೆಮನೆ ಕುಟುಂಬದ ಇತಿಹಾಸ"
        }
        subtitle={
          lang === "en"
            ? "600–700 years of Keladi Ikkeri lineage, Sri Sringeri Matha devotion, and ancestral Kattemane stewardship."
            : "ಸುಮಾರು 600–700 ವರ್ಷಗಳ ಕೆಳದಿ ಇಕ್ಕೇರಿ ಪರಂಪರೆ, ಶ್ರೀ ಶೃಂಗೇರಿ ಮಠದ ನಿಷ್ಠೆ ಮತ್ತು ಕಟ್ಟೆಮನೆ ಇತಿಹಾಸ."
        }
      />

      {/* Introduction */}
      <section className="py-16 px-4 sm:px-6 lg:px-12 md:py-24 w-full bg-[var(--color-light-cream)]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <SectionHeader
              eyebrow={
                lang === "en"
                  ? "|| Discover the Heritage ||"
                  : "|| ಕುಟುಂಬದ ಪರಂಪರೆ ||"
              }
              title={
                lang === "en"
                  ? "Origins in Tulunadu (600–700 Years Ago)"
                  : "ಐತಿಹಾಸಿಕ ಹಿನ್ನೆಲೆ (600–700 ವರ್ಷಗಳ ಹಿಂದೆ)"
              }
              align="left"
            />
            <p className="text-lg text-gray-700 leading-relaxed text-justify">
              {lang === "en"
                ? "Historically, about 600 to 700 years ago in Tulunadu (coastal Karnataka), on the royal command of King Keladi Venkatappa Nayaka — descendant of Sadashiva Nayaka of the Keladi Ikkeri Samsthana — Commander (Dandanayaka) Keladi Timmanayaka, a direct relative of the Ikkeri King, arrived to protect the Shaiva Sampradaya, subdue rebellious Mandalika chieftains, and establish the supremacy of the Keladi Ikkeri Nayakas."
                : "ಇತಿಹಾಸಿಕವಾಗಿ ಸುಮಾರು 600 ರಿಂದ 700 ವರ್ಷಗಳ ಹಿಂದೆ ತುಳುನಾಡಿನಲ್ಲಿ (ಕರಾವಳಿ ಭಾಗದಲ್ಲಿ) ಶೈವ ಸಂಪ್ರದಾಯದ ಉಳಿವಿಗಾಗಿ ಮತ್ತು ದಂಗೆ ಎದ್ದಿರುವ ಮಾಂಡಲೀಕ ಅರಸರನ್ನು ಹತ್ತಿಕ್ಕಿ ಕೆಳದಿ ಇಕ್ಕೇರಿ ನಾಯಕರ ಪ್ರಾಬಲ್ಯ ಸ್ಥಾಪಿಸುವ ಉದ್ದೇಶಕ್ಕಾಗಿ, ಕೆಳದಿ ಇಕ್ಕೇರಿ ಸಂಸ್ಥಾನದ ಸದಾಶಿವ ನಾಯಕರ ವಂಶಸ್ಥರಾದ ಆಗಿನ ದೊರೆ ಕೆಳದಿ ವೆಂಕಟಪ್ಪ ನಾಯಕನ ಆಜ್ಞೆಯಂತೆ ಇಕ್ಕೇರಿ ರಾಜನ ನೇರ ಸಂಬಂಧಿಯಾದ ದಂಡನಾಯಕ ಕೆಳದಿ ತಿಮ್ಮನಾಯಕ ತುಳುನಾಡಿಗೆ ಆಗಮಿಸಿದರು."}
            </p>
            <p className="text-lg text-gray-700 leading-relaxed text-justify">
              {lang === "en"
                ? "Commander Timmanayaka and his descendants settled around Kukke Subrahmanya, grew prominently in strength, gained ownership and administration of lands and temples, and remained steadfastly loyal to both Sri Sringeri Matha and the Keladi Samsthana."
                : "ಆತನ ವಂಶಸ್ಥರು ಸ್ಥಳೀಯವಾಗಿ ಕುಕ್ಕೆ ಸುಬ್ರಹ್ಮಣ್ಯದ ಆಸುಪಾಸಿನಲ್ಲಿ ನೆಲೆ ನಿಂತು ಪ್ರಬಲವಾಗಿ ಬೆಳೆದು, ಭೂಮಿ ಹಾಗೂ ದೇವಾಲಯಗಳ ಆಡಳಿತದ ಒಡೆತನ ಪಡೆದು, ಶೃಂಗೇರಿ ಮಠಕ್ಕೂ ಹಾಗೂ ಅಂದಿನ ಕೆಳದಿ ಸಂಸ್ಥಾನಕ್ಕೆ ನಿಷ್ಠರಾಗಿ ಸೇವೆ ಸಲ್ಲಿಸಿದರು."}
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] max-w-md mx-auto rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <MediaSlot
                src={BRAND_IMAGES.historyLineage}
                alt="Sri Sringeri Matha Lineage & Tharavadu"
                placeholderLabel="Lineage Portrait Placeholder"
                sizes="(max-width: 1024px) 100vw, 420px"
              />
              <div className="absolute inset-0 border-8 border-[var(--color-saffron)]/20 m-4 rounded pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* Integration & Kattemane Appointment */}
      <section className="py-16 px-4 sm:px-6 lg:px-12 md:py-24 w-full bg-white">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="bg-[var(--color-light-cream)] p-8 md:p-12 rounded-3xl border border-[var(--color-saffron)]/15 shadow-lg space-y-6">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-[var(--color-text-dark)]">
              {lang === "en"
                ? "The 'Kattemane' Mandate Across Nine Maganes"
                : "ಒಕ್ಕಲಿಗ ಗೌಡ ಸಮಾಜ ಮತ್ತು 9 ಮಾಗಣೆಗಳ 'ಕಟ್ಟೆಮನೆ' ಗೌರವ"}
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed text-justify">
              {lang === "en"
                ? "Through local matrimonial alliances, the lineage integrated with the Ten Kutumbas – Eighteen Gotras and assimilated into the Vokkaliga Gowda community, earning distinction and prominence across social strata. Receiving Shishya Kartavya from Sri Sringeri Matha, they functioned as Dharmic welfare custodians delivering social justice within their community."
                : "ಸ್ಥಳೀಯ ವೈವಾಹಿಕ ಸಂಬಂಧದೊಳಗೆ ಬೆಸೆದು ಹತ್ತು ಕುಟುಂಬ-ಹದಿನೆಂಟು ಗೋತ್ರದವರೊಂದಿಗೆ ಗುರುತಿಸಿಕೊಂಡು ಗೌಡ ಜನಾಂಗಕ್ಕೆ ವಿಲೀನರಾದರು. ಒಕ್ಕಲಿಗ ಗೌಡ ಸಮಾಜದಲ್ಲಿ ವೈಶಿಷ್ಟ್ಯತೆ ಮತ್ತು ಪ್ರಾಮುಖ್ಯತೆ ಪಡೆದು, ಶ್ರೀ ಶೃಂಗೇರಿ ಮಠದಿಂದ ಶಿಷ್ಯ ಕರ್ತವ್ಯ ಪಡೆದು ಸ್ವಜಾತಿ ಜನಾಂಗದ ವಿವಿಧ ಸ್ತರಗಳಲ್ಲಿ ಸಾಮಾಜಿಕ ನ್ಯಾಯ ದಾನಕ್ಕಾಗಿ ಧಾರ್ಮಿಕ ಯೋಗಕ್ಷೇಮ ಪರಿಪಾಲಕರಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸಿದರು."}
            </p>
            <p className="text-gray-700 text-lg leading-relaxed text-justify">
              {lang === "en"
                ? "Under the pre-independence Seeme–Magane administrative division, holding traditional equal rights and authority over 9 Maganes including Panja Seeme, they were appointed as 'Kattemane' by Sri Sringeri Matha. Merging with the meaningful name of their first settlement 'Koojugodu', they became widely renowned as 'Koojugodu Kattemane' and continue to leave a lasting imprint across every sphere of society."
                : "ಸ್ವಾತಂತ್ರ್ಯ ಪೂರ್ವ ಕಾಲದ ಸೀಮೆ ಮಾಗಣೆ ಪದ್ಧತಿ ವಿಂಗಡಣೆಯಲ್ಲಿ ಪಂಜ ಸೀಮೆಯನ್ನೊಳಗೊಂಡ 9 ಮಾಗಣೆಗಳ ಸಾಂಪ್ರದಾಯಿಕ ಹಕ್ಕು ಸಾಮ್ಯದ ಅಧಿಕಾರವನ್ನು ಹೊಂದಿ ಶೃಂಗೇರಿ ಮಠದಿಂದ 'ಕಟ್ಟೆಮನೆಯೆಂದು' ನಿಯುಕ್ತರಾದರು. ಮೊದಲು ನೆಲೆನಿಂತ ಕೂಜುಗೋಡು ಎಂಬ ಸ್ಥಳದ ಅನ್ವರ್ಥಕನಾಮದೊಂದಿಗೆ ಬೆಸೆದು 'ಕೂಜುಗೋಡು ಕಟ್ಟೆಮನೆ' ಎಂದು ಪ್ರಸಿದ್ಧರಾಗಿ ಪ್ರಸ್ತುತ ಸಮಾಜದ ಎಲ್ಲಾ ಕ್ಷೇತ್ರಗಳಲ್ಲಿ ತಮ್ಮದೇ ಛಾಪು ಮೂಡಿಸಿದ್ದಾರೆ."}
            </p>
          </div>
        </div>
      </section>

      {/* Deep Red Highlight Band (Exact adyarveeranjaneya.org History pattern) */}
      <section className="py-20 md:py-24 px-4 sm:px-6 lg:px-12 w-full bg-[var(--color-deep-red)] text-white relative overflow-hidden">
        {BRAND_IMAGES.historyDeepRedBg ? (
          <div
            aria-hidden="true"
            style={{ backgroundImage: `url(${BRAND_IMAGES.historyDeepRedBg})` }}
            className="absolute inset-0 z-0 opacity-20 bg-cover bg-center bg-no-repeat"
          />
        ) : null}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--color-saffron)] opacity-10 rounded-full -mr-48 -mt-48 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white opacity-10 rounded-full -ml-48 -mb-48 blur-3xl" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
              {lang === "en"
                ? "Legacy of Freedom Struggle & Public Stewardship"
                : "ಸ್ವಾತಂತ್ರ್ಯ ಹೋರಾಟ, ಜನಸೇವೆ ಮತ್ತು ದೇವಾಲಯ ಆಡಳಿತ"}
            </h2>
            <div className="w-16 h-1 bg-[var(--color-saffron)] mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-stretch">
            <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-md border border-white/20">
              <h3 className="text-2xl font-serif font-bold text-[var(--color-light-cream)] mb-4">
                {lang === "en"
                  ? "Immortal Warriors of the Amara Sullia Rebellion"
                  : "ಅಮರ ಸುಳ್ಯ ದಂಗೆಯ ಅಮರ ಸೇನಾನಿಗಳು"}
              </h3>
              <p className="text-base leading-relaxed text-justify text-white/90 mb-4">
                {lang === "en"
                  ? "In the pre-independence era, Koojugodu Kattemane gave three immortal freedom fighters to the historic Amara Sullia Rebellion:"
                  : "ಸ್ವಾತಂತ್ರ್ಯ ಪೂರ್ವದಲ್ಲಿ ಅಮರ ಸುಳ್ಯ ದಂಗೆಗೆ ಮೂವರು ಅಮರ ಸ್ವಾತಂತ್ರ್ಯ ಹೋರಾಟಗಾರರನ್ನು ಈ ಕುಟುಂಬ ನೀಡಿದೆ:"}
              </p>
              <ul className="space-y-2 text-[var(--color-gold)] font-semibold">
                <li>
                  • {lang === "en" ? "Sri Mallappa Gowda" : "ಶ್ರೀ ಮಲ್ಲಪ್ಪ ಗೌಡ"}
                </li>
                <li>
                  • {lang === "en" ? "Sri Kumbappa Gowda" : "ಶ್ರೀ ಕುಂಬಪ್ಪ ಗೌಡ"}
                </li>
                <li>
                  • {lang === "en" ? "Sri Appayya Gowda" : "ಶ್ರೀ ಅಪ್ಪಯ್ಯ ಗೌಡ"}
                </li>
              </ul>
            </div>

            <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-md border border-white/20">
              <h3 className="text-2xl font-serif font-bold text-[var(--color-light-cream)] mb-4">
                {lang === "en"
                  ? "Three-Time MLA & Kukke Temple Trusteeship"
                  : "ಜನಪ್ರತಿನಿಧಿ ಸೇವೆ ಹಾಗೂ ಕುಕ್ಕೆ ಶ್ರೀ ಸುಬ್ರಹ್ಮಣ್ಯ ಆಡಳಿತ"}
              </h3>
              <p className="text-base leading-relaxed text-justify text-white/90 mb-4">
                {lang === "en"
                  ? "From India's very first post-independence general election onwards, proud family member Late Venkatramana Gowda — renowned as K. V. Gowda — served three terms as MLA for the undivided Puttur, Sullia, and Belthangady constituency."
                  : "ಸ್ವಾತಂತ್ರ್ಯೋತ್ತರ ಭಾರತದ ಪ್ರಥಮ ಸಾರ್ವತ್ರಿಕ ಚುನಾವಣೆಯಲ್ಲಿ ಅವಿಭಜಿತ ಪುತ್ತೂರು ಸುಳ್ಯ ಹಾಗೂ ಬೆಳ್ತಂಗಡಿ ಕ್ಷೇತ್ರಕ್ಕೆ ಕುಟುಂಬದ ಹೆಮ್ಮೆಯ ಸದಸ್ಯರಾಗಿದ್ದ ಕೆ. ವಿ. ಗೌಡರೆಂದು ಖ್ಯಾತರಾಗಿದ್ದ ದಿ. ವೆಂಕಟ್ರಮಣ ಗೌಡರನ್ನು ಮೂರು ಬಾರಿ ಶಾಸಕರನ್ನಾಗಿ ನೀಡಿದೆ."}
              </p>
              <p className="text-base leading-relaxed text-justify text-white/90">
                {lang === "en"
                  ? "Furthermore, elders of the family steered the administration of the historic Sri Kukke Subrahmanya Temple as Trustees for more than 15 years with distinction."
                  : "ಪೂರ್ವಕಾಲದಲ್ಲಿ ಇತಿಹಾಸ ಪ್ರಸಿದ್ಧ ಶ್ರೀ ಕುಕ್ಕೆ ಸುಬ್ರಹ್ಮಣ್ಯ ದೇವಸ್ಥಾನದ ಆಡಳಿತ ಚುಕ್ಕಾಣಿಯನ್ನು ಹಿಡಿದು 15 ವರ್ಷಗಳಿಗಿಂತ ಹೆಚ್ಚು ಕಾಲ ಟ್ರಸ್ಟಿಗಳಾಗಿ ಸಮರ್ಥವಾಗಿ ಮುನ್ನಡೆಸಿದ ಹಿನ್ನೆಲೆಯುಕ್ತ ಕುಟುಂಬ ಪರಂಪರೆಯುಳ್ಳವರಾಗಿದ್ದಾರೆ."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Archival Record & Jeernoddhara */}
      <section className="py-20 px-4 sm:px-6 lg:px-12 bg-white">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <SectionHeader
            eyebrow={lang === "en" ? "|| Archival Record ||" : "|| ಮೂಲ ದಾಖಲೆ ||"}
            title={
              lang === "en"
                ? "2023 Jeernoddhara & Heritage Record"
                : "2023ರ ಜೀರ್ಣೋದ್ಧಾರ ಹಾಗೂ ಕುಟುಂಬ ಇತಿಹಾಸ ಪತ್ರಿಕೆ"
            }
            align="center"
          />
          <p className="text-gray-700 text-lg max-w-3xl mx-auto leading-relaxed">
            {lang === "en"
              ? "In March–April 2023, the Jeernoddhara Samiti and Koojugodu Kattemane Tharavadu Trust (Regd.) completed the sacred renovation and celebrated the Sri Kenchambadevi Pratishtha Brahmakalashotsava & Sri Rudra Chamundi Dharma Nadavali."
              : "ಮಾರ್ಚ್–ಏಪ್ರಿಲ್ 2023ರಲ್ಲಿ ಜೀರ್ಣೋದ್ಧಾರ ಸಮಿತಿ ಹಾಗೂ ಕೂಜುಗೋಡು ಕಟ್ಟೆಮನೆ ತರವಾಡು ಟ್ರಸ್ಟ್ (ರಿ.) ವತಿಯಿಂದ ಶ್ರೀ ಕೆಂಚಾಂಬದೇವಿ ಪ್ರತಿಷ್ಠಾ ಬ್ರಹ್ಮಕಲಶೋತ್ಸವ ಹಾಗೂ ಶ್ರೀ ರುದ್ರ ಚಾಮುಂಡಿ ಧರ್ಮನಡಾವಳಿ ನೆರವೇರಿತು."}
          </p>
          <div className="relative w-full aspect-[16/11] max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-2xl border-4 border-[var(--color-light-cream)]">
            <MediaSlot
              src={BRAND_IMAGES.historyArchive}
              alt="Kutumbada Itihasa Document"
              placeholderLabel="Archival Document Photo Placeholder"
              className="object-contain bg-[var(--color-light-cream)]"
              sizes="(max-width: 1024px) 100vw, 896px"
            />
          </div>
          <div className="pt-4">
            <Link
              href="/organizer"
              className="inline-flex items-center justify-center px-8 py-3.5 text-sm font-medium uppercase rounded bg-[var(--color-saffron)] text-white hover:bg-[var(--color-saffron-light)] shadow-md"
            >
              {lang === "en"
                ? "View House Families & Trust Committee →"
                : "ಟ್ರಸ್ಟ್ ಮತ್ತು ಮನೆ ಕುಟುಂಬಗಳ ವಿವರ ನೋಡಿ →"}
            </Link>
          </div>
        </div>
      </section>

      {/* Closing Banner */}
      <section className="py-16 px-4 text-center bg-[var(--color-light-cream)] border-t border-orange-100">
        <h2 className="text-2xl md:text-4xl font-serif font-bold text-[var(--color-deep-red)]">
          {t(TRUST_INFO.invocation)}
        </h2>
      </section>
    </>
  );
}
