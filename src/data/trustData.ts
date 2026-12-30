import { BilingualText } from "@/context/LanguageContext";

/**
 * Centralized image slots — leave empty ("") for blank placeholders until final member-approved photos are added.
 */
export const BRAND_IMAGES = {
  crestLogo: "/images/tharavadu-devi-logo.png",
  aboutPortrait: "",
  historyHero: "",
  historyLineage: "",
  historyDeepRedBg: "",
  historyArchive: "",
  discoverHero: "",
  poojasHero: "",
  eventsInviteBanner: "",
  galleryHero: "",
  donationHero: "",
  donationWatermark: "",
  organizerHero: "",
  howToReachHero: "",
  locationQr: "",
  margasoochiMap: "",
  contactHero: "",
};

export const TRUST_INFO = {
  shortName: {
    en: "Koojugodu Kattemane Tharavadu",
    kn: "ಕೂಜುಗೋಡು ಕಟ್ಟೆಮನೆ ತರವಾಡು",
  },
  trustName: {
    en: "Koojugodu Kattemane Tharavadu Trust (Regd.)",
    kn: "ಕೂಜುಗೋಡು ಕಟ್ಟೆಮನೆ ತರವಾಡು ಟ್ರಸ್ಟ್ (ರಿ.)",
  },
  invocation: {
    en: "|| Sri Kenchamba Prasanna • Sri Harihareshwara Prasanna ||",
    kn: "|| ಶ್ರೀ ಕೆಂಚಾಂಬ ಪ್ರಸನ್ನ || ಶ್ರೀ ಹರಿಹರೇಶ್ವರ ಪ್ರಸನ್ನ ||",
  },
  kuladevataLine: {
    en: "|| Kuladevata Prasanna ||",
    kn: "|| ಕುಲದೇವತಾ ಪ್ರಸನ್ನ ||",
  },
  address: {
    en: "Ainekidu, Kadaba Taluk, Dakshina Kannada, Karnataka – 574 218",
    kn: "ಐನೆಕಿದು, ಕಡಬ ತಾಲೂಕು, ದಕ್ಷಿಣ ಕನ್ನಡ, ಕರ್ನಾಟಕ – 574 218",
  },
  landmarkNote: {
    en: "Approximately 8 km from Kukke Subrahmanya via Malekala",
    kn: "ಕುಕ್ಕೆ ಸುಬ್ರಹ್ಮಣ್ಯದಿಂದ ಮಲೆಕಾಲ ಮಾರ್ಗವಾಗಿ ಸುಮಾರು 8 ಕಿ.ಮೀ. ದೂರ",
  },
  email: "koojugodukattemanetharavadu@gmail.com",
  phones: [
    {
      name: { en: "Sri Damodar K. S.", kn: "ಶ್ರೀ ದಾಮೋದರ್ ಕೆ. ಎಸ್." },
      display: "+91 94488 88929",
      tel: "+919448888929",
    },
    {
      name: { en: "Dr. Somashekar K. L.", kn: "ಡಾ. ಸೋಮಶೇಖರ್ ಕೆ. ಎಲ್." },
      display: "+91 87625 61484",
      tel: "+918762561484",
    },
    {
      name: { en: "Dr. Purushothama K. G.", kn: "ಡಾ. ಪುರುಷೋತ್ತಮ ಕೆ. ಜಿ." },
      display: "+91 72048 32002",
      tel: "+917204832002",
    },
  ],
  whatsappUrl:
    "https://wa.me/+919448888929?text=Namaskara!%20I%20would%20like%20to%20know%20more%20about%20Koojugodu%20Kattemane%20Tharavadu%20Trust.",
  googleMapEmbedUrl:
    "https://www.google.com/maps?q=Ainekidu,Kadaba,Dakshina+Kannada,Karnataka+574218&output=embed",
  googleMapDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Ainekidu+Kadaba+Dakshina+Kannada+574218",
  sringeriLineage: {
    en: "Guided by the Divine Blessings of Dakshinamnaya Sri Sringeri Sharada Peethadheeshwara Jagadguru Shankaracharya Sri Sri Bharati Tirtha Mahasannidhanam & Sri Sri Vidhushekhara Bharati Sannidhanam",
    kn: "ದಕ್ಷಿಣಾಮ್ನಾಯ ಶ್ರೀ ಶೃಂಗೇರಿ ಶಾರದಾಪೀಠಾಧೀಶ್ವರ ಜಗದ್ಗುರು ಶಂಕರಾಚಾರ್ಯ ಶ್ರೀ ಶ್ರೀ ಭಾರತೀ ತೀರ್ಥ ಮಹಾಸನ್ನಿಧಾನಂಗಳವರ ಮತ್ತು ಜಗದ್ಗುರು ಶ್ರೀ ಶ್ರೀ ವಿಧುಶೇಖರ ಭಾರತೀ ಸನ್ನಿಧಾನಂಗಳವರ ಪರಮಾನುಗ್ರಹಪುರಸ್ಸರ ಆಶೀರ್ವಾದಗಳೊಂದಿಗೆ",
  },
  tantriName: {
    en: "Brahmashri Nileshwara Uchhilattaya Padmanabha Tantri",
    kn: "ಬ್ರಹ್ಮಶ್ರೀ ನೀಲೇಶ್ವರ ಉಚ್ಚಿಲತ್ತಾಯ ಪದ್ಮನಾಭ ತಂತ್ರಿ",
  },
};

export interface NavItem {
  href: string;
  label: BilingualText;
}

export const LEFT_NAV_LINKS: NavItem[] = [
  { href: "/history", label: { en: "History", kn: "ಇತಿಹಾಸ" } },
  { href: "/discover", label: { en: "Discover", kn: "ಸುತ್ತಮುತ್ತ" } },
  { href: "/poojas", label: { en: "Sevas & Poojas", kn: "ಸೇವೆಗಳು" } },
  { href: "/events", label: { en: "Events", kn: "ಕಾರ್ಯಕ್ರಮಗಳು" } },
];

export const RIGHT_NAV_LINKS: NavItem[] = [
  { href: "/donation", label: { en: "Kanike / Donation", kn: "ಕಾಣಿಕೆ / ದೇಣಿಗೆ" } },
  { href: "/gallery", label: { en: "Gallery", kn: "ಗ್ಯಾಲರಿ" } },
  { href: "/contact", label: { en: "Contact", kn: "ಸಂಪರ್ಕ" } },
];

export const FOOTER_QUICK_LINKS: NavItem[] = [
  { href: "/history", label: { en: "History", kn: "ಇತಿಹಾಸ" } },
  { href: "/discover", label: { en: "Discover", kn: "ಸುತ್ತಮುತ್ತ" } },
  { href: "/poojas", label: { en: "Sevas & Poojas", kn: "ಸೇವೆಗಳು" } },
  { href: "/events", label: { en: "Events", kn: "ಕಾರ್ಯಕ್ರಮಗಳು" } },
  { href: "/gallery", label: { en: "Gallery", kn: "ಗ್ಯಾಲರಿ" } },
  { href: "/donation", label: { en: "Kanike / Donation", kn: "ಕಾಣಿಕೆ / ದೇಣಿಗೆ" } },
  { href: "/how-to-reach", label: { en: "How to Reach", kn: "ಮಾರ್ಗಸೂಚಿ" } },
  { href: "/contact", label: { en: "Contact", kn: "ಸಂಪರ್ಕ" } },
  { href: "/organizer", label: { en: "Trust & Families", kn: "ಟ್ರಸ್ಟ್ ಮತ್ತು ಕುಟುಂಬಗಳು" } },
  {
    href: "/committee-dashboard/login",
    label: { en: "Committee Portal", kn: "ಸಮಿತಿ ಪೋರ್ಟಲ್" },
  },
];

export const HERO_CONTENT = {
  title: {
    en: "Koojugodu Kattemane Tharavadu",
    kn: "ಕೂಜುಗೋಡು ಕಟ್ಟೆಮನೆ ತರವಾಡು",
  },
  subtitle: {
    en: "Sacred Ancestral Abode of Sri Kenchambadevi, Sri Rudra Chamundi & Saparivara Daivas — Guided by Our Constituent House Families Trust",
    kn: "ಶ್ರೀ ಕೆಂಚಾಂಬದೇವಿ, ಶ್ರೀ ರುದ್ರ ಚಾಮುಂಡಿ ಮತ್ತು ಸಪರಿವಾರ ದೈವಗಳ ಪುಣ್ಯ ತರವಾಡು ಸನ್ನಿಧಿ — ಸಮಸ್ತ ಕುಟುಂಬಸ್ಥರ ಟ್ರಸ್ಟ್ ಆಡಳಿತದಡಿ",
  },
  primaryCta: { en: "Book Seva", kn: "ಸೇವೆ ಕಾಯ್ದಿರಿಸಿ" },
  secondaryCta: { en: "Trust Kanike", kn: "ಕಾಣಿಕೆ ಸಲ್ಲಿಸಿ" },
};

export const ABOUT_CONTENT = {
  eyebrow: { en: "|| Overview ||", kn: "|| ಪರಿಚಯ ||" },
  heading: {
    en: "About the Tharavadu & Trust",
    kn: "ತರವಾಡು ಮತ್ತು ಟ್ರಸ್ಟ್ ಪರಿಚಯ",
  },
  paragraphs: [
    {
      en: "Nestled in the serene greenery of Ainekidu in Kadaba Taluk, Dakshina Kannada, the Koojugodu Kattemane Tharavadu is a centuries-old ancestral sanctuary dedicated to Sri Kenchambadevi, Sri Rudra Chamundi Dharmadaiva, and Saparivara Daivas. Blessed by Dakshinamnaya Sri Sringeri Sharada Peetham, this sacred seat unites spiritual devotion with deep-rooted familial heritage.",
      kn: "ದಕ್ಷಿಣ ಕನ್ನಡ ಜಿಲ್ಲೆಯ ಕಡಬ ತಾಲೂಕಿನ ಐನೆಕಿದು ಗ್ರಾಮದ ಪ್ರಶಾಂತ ಪರಿಸರದಲ್ಲಿರುವ ಕೂಜುಗೋಡು ಕಟ್ಟೆಮನೆ ತರವಾಡು ಶ್ರೀ ಕೆಂಚಾಂಬದೇವಿ, ಶ್ರೀ ರುದ್ರಚಾಮುಂಡಿ ಧರ್ಮದೈವ ಹಾಗೂ ಸಪರಿವಾರ ದೈವಗಳ ಶತಮಾನಗಳ ಇತಿಹಾಸವುಳ್ಳ ಪವಿತ್ರ ಸನ್ನಿಧಿಯಾಗಿದೆ. ದಕ್ಷಿಣಾಮ್ನಾಯ ಶ್ರೀ ಶೃಂಗೇರಿ ಶಾರದಾಪೀಠದ ಆಶೀರ್ವಾದದೊಂದಿಗೆ ಈ ತರವಾಡು ಧಾರ್ಮಿಕ ಭಕ್ತಿ ಹಾಗೂ ಕುಟುಂಬ ಪರಂಪರೆಯನ್ನು ಬೆಸೆದಿದೆ.",
    },
    {
      en: "Tracing its lineage over 600–700 years to Keladi Ikkeri commander Keladi Timmanayaka near Kukke Subrahmanya, the family integrated into the Vokkaliga Gowda community across the Ten Kutumbas and Eighteen Gotras and received the prestigious 'Kattemane' mandate across nine Maganes including Panja Seeme. Today, the Koojugodu Kattemane Tharavadu Trust (Regd.), a committee representing our constituent house families, preserves daily traditions, annual Dharma Nadavali, and community service.",
      kn: "ಸುಮಾರು 600–700 ವರ್ಷಗಳ ಹಿಂದೆ ಕೆಳದಿ ಇಕ್ಕೇರಿ ದಂಡನಾಯಕ ಕೆಳದಿ ತಿಮ್ಮನಾಯಕರಿಂದ ಕುಕ್ಕೆ ಸುಬ್ರಹ್ಮಣ್ಯದ ಆಸುಪಾಸಿನಲ್ಲಿ ನೆಲೆನಿಂತ ಈ ವಂಶವು ಹತ್ತು ಕುಟುಂಬ-ಹದಿನೆಂಟು ಗೋತ್ರಗಳ ಒಕ್ಕಲಿಗ ಗೌಡ ಸಮಾಜದಲ್ಲಿ ಬೆಸೆದು, ಪಂಜ ಸೀಮೆ ಸೇರಿದಂತೆ 9 ಮಾಗಣೆಗಳ 'ಕಟ್ಟೆಮನೆ' ಗೌರವವನ್ನು ಶ್ರೀ ಶೃಂಗೇರಿ ಮಠದಿಂದ ಪಡೆಯಿತು. ಇಂದು ಕೂಜುಗೋಡು ಕಟ್ಟೆಮನೆ ತರವಾಡು ಟ್ರಸ್ಟ್ (ರಿ.) ಮೂಲಕ ಸಮಸ್ತ ಮನೆ ಕುಟುಂಬಗಳ ಸಮಿತಿಯು ನಿತ್ಯ ಪೂಜೆ, ವಾರ್ಷಿಕ ಧರ್ಮನಡಾವಳಿ ಹಾಗೂ ಸಮಾಜ ಸೇವೆಯನ್ನು ಮುನ್ನಡೆಸುತ್ತಿದೆ.",
    },
  ],
};

export const TIMINGS_CONTENT = {
  eyebrow: { en: "|| Observances ||", kn: "|| ಪೂಜಾ ವಿಧಿಗಳು ||" },
  heading: {
    en: "Rituals & Nadavali Schedule",
    kn: "ಪೂಜೆ ಮತ್ತು ಧರ್ಮನಡಾವಳಿ ವೇಳಾಪಟ್ಟಿ",
  },
  columns: [
    {
      title: { en: "Sankranti & Nitya", kn: "ಸಂಕ್ರಾಂತಿ ಮತ್ತು ನಿತ್ಯ" },
      subtitle: {
        en: "Regular Shrine Worship",
        kn: "ನಿಯಮಿತ ಶ್ರೀ ಕೆಂಚಾಂಬದೇವಿ ಪೂಜೆ",
      },
      description: {
        en: "Sacred lamp lighting, Sankranti offerings, and traditional rituals at the Sri Kenchambadevi Gudi.",
        kn: "ಶ್ರೀ ಕೆಂಚಾಂಬದೇವಿ ಸನ್ನಿಧಿಯಲ್ಲಿ ದೀಪಾರಾಧನೆ, ಸಂಕ್ರಾಂತಿ ಪೂಜೆ ಹಾಗೂ ಸಾಂಪ್ರದಾಯಿಕ ವಿಧಿವಿಧಾನಗಳು.",
      },
    },
    {
      title: { en: "Dharma Nadavali", kn: "ಧರ್ಮನಡಾವಳಿ" },
      subtitle: {
        en: "Annual Daiva Nemotsava",
        kn: "ಸಪರಿವಾರ ದೈವಗಳ ನೇಮೋತ್ಸವ",
      },
      description: {
        en: "Sacred Bhandara, Kulabhoota, Jyawatha, Kallurti, Kuppe Panjurli, Rudra Chamundi, Purusha Bhoota, Varnara Panjurli, Angara Bakuda, Pilibhoota & Guliga Nemotsava.",
        kn: "ಶ್ರೀ ಭಂಡಾರ ಹಿಡಿದು ಕುಲಭೂತ, ಜ್ಯಾವತ, ಕಲ್ಲುರ್ಟಿ, ಕುಪ್ಪೆ ಪಂಜುರ್ಲಿ ಹಾಗೂ ಶ್ರೀ ರುದ್ರಚಾಮುಂಡಿ, ಪುರುಷಭೂತ, ವರ್ಣಾರ ಪಂಜುರ್ಲಿ, ಅಂಗರ ಬಾಕುಡ, ಪಿಲಿಭೂತ, ಗುಳಿಗ ದೈವಗಳ ನೇಮೋತ್ಸವ.",
      },
    },
    {
      title: { en: "Prasada & Sabha", kn: "ಪ್ರಸಾದ ಮತ್ತು ಸಭೆ" },
      subtitle: {
        en: "Annasantarpane & Trust Meet",
        kn: "ಅನ್ನಸಂತರ್ಪಣೆ ಮತ್ತು ಕುಟುಂಬ ಸಭೆ",
      },
      description: {
        en: "Mahapooje, Mantrakshate, community Annasantarpane, and annual meetings of member house families.",
        kn: "ಮಹಾಪೂಜೆ, ಮಂತ್ರಾಕ್ಷತೆ, ಸಮಸ್ತ ಭಕ್ತಾದಿಗಳಿಗೆ ಅನ್ನಸಂತರ್ಪಣೆ ಹಾಗೂ ಮನೆ ಕುಟುಂಬಸ್ಥರ ವಾರ್ಷಿಕ ಸಭೆ.",
      },
    },
  ],
  note: {
    en: "All sacred rituals follow Vedic Tantric traditions & ancestral Tharavadu customs",
    kn: "ಎಲ್ಲಾ ಧಾರ್ಮಿಕ ಕಾರ್ಯಕ್ರಮಗಳು ತಂತ್ರಿಗಳ ಮಾರ್ಗದರ್ಶನ ಹಾಗೂ ತರವಾಡು ಪರಂಪರೆಯಂತೆ ನಡೆಯುತ್ತವೆ",
  },
};

export interface FeaturedEventItem {
  id: string;
  tag: BilingualText;
  title: BilingualText;
  description: BilingualText;
  image: string;
}

export const HOME_EVENTS_CONTENT = {
  eyebrow: { en: "|| Events ||", kn: "|| ಕಾರ್ಯಕ್ರಮಗಳು ||" },
  heading: {
    en: "Spirit of Heritage & Devotion",
    kn: "ಭಕ್ತಿ ಮತ್ತು ಪರಂಪರೆಯ ಸಂಗಮ",
  },
  intro: {
    en: "Join our constituent house families and devotees in sacred rituals, annual Daiva Nemotsavas, and community celebrations rooted in centuries of faith.",
    kn: "ಶತಮಾನಗಳ ನಂಬಿಕೆ ಮತ್ತು ಪರಂಪರೆಯಲ್ಲಿ ನೆಲೆಗೊಂಡಿರುವ ದೈವಾರಾಧನೆ, ವಾರ್ಷಿಕ ನೇಮೋತ್ಸವ ಹಾಗೂ ಕುಟುಂಬ ಸಮ್ಮಿಲನಗಳಲ್ಲಿ ಪಾಲ್ಗೊಳ್ಳಿ.",
  },
  featuredImage: "",
  featuredCaptionEyebrow: { en: "Sacred Grounds", kn: "ಪವಿತ್ರ ಸನ್ನಿಧಿ" },
  featuredCaptionTitle: {
    en: "Koojugodu Kattemane Tharavadu, Ainekidu",
    kn: "ಕೂಜುಗೋಡು ಕಟ್ಟೆಮನೆ ತರವಾಡು, ಐನೆಕಿದು",
  },
  items: [
    {
      id: "brahmakalashotsava",
      tag: { en: "Landmark Milestone", kn: "ಪ್ರತಿಷ್ಠಾ ಮಹೋತ್ಸವ" },
      title: {
        en: "Sri Kenchambadevi Brahmakalashotsava",
        kn: "ಶ್ರೀ ಕೆಂಚಾಂಬದೇವಿ ಪ್ರತಿಷ್ಠಾ ಬ್ರಹ್ಮಕಲಶೋತ್ಸವ",
      },
      description: {
        en: "Pratishtha Kalashabhisheka, Ganapathi Homa, Vastu Homa, and Mahapooje led by Brahmashri Nileshwara Uchhilattaya Padmanabha Tantri.",
        kn: "ಬ್ರಹ್ಮಶ್ರೀ ನೀಲೇಶ್ವರ ಉಚ್ಚಿಲತ್ತಾಯ ಪದ್ಮನಾಭ ತಂತ್ರಿಗಳ ನೇತೃತ್ವದಲ್ಲಿ ಪ್ರತಿಷ್ಠಾ ಕಲಶಾಭಿಷೇಕ, ಗಣಪತಿ ಹೋಮ ಹಾಗೂ ಮಹಾಪೂಜೆ.",
      },
      image: "",
    },
    {
      id: "dharma-nadavali",
      tag: { en: "Daiva Tradition", kn: "ಧರ್ಮನಡಾವಳಿ" },
      title: {
        en: "Sri Rudra Chamundi & Saparivara Nemotsava",
        kn: "ಶ್ರೀ ರುದ್ರ ಚಾಮುಂಡಿ ಮತ್ತು ಸಪರಿವಾರ ದೈವಗಳ ನೇಮೋತ್ಸವ",
      },
      description: {
        en: "Sacred nocturnal & daytime Nemotsavas honoring all guardian Daivas of the Tharavadu.",
        kn: "ತರವಾಡಿನ ಸಪರಿವಾರ ದೈವಗಳ ಭಂಡಾರ, ನೇಮೋತ್ಸವ ಹಾಗೂ ಪ್ರಸಾದ ವಿತರಣೆ.",
      },
      image: "",
    },
    {
      id: "kutumba-sammilana",
      tag: { en: "House Families Trust", kn: "ಕುಟುಂಬ ಸಮ್ಮಿಲನ" },
      title: {
        en: "Annual Tharavadu Sabha & Annasantarpane",
        kn: "ವಾರ್ಷಿಕ ತರವಾಡು ಸಭೆ ಮತ್ತು ಅನ್ನಸಂತರ್ಪಣೆ",
      },
      description: {
        en: "Bringing together all constituent house families under the Trust & Elders' guidance.",
        kn: "ಸಮಸ್ತ ತರವಾಡು ಮನೆ ಕುಟುಂಬಸ್ಥರ ವಾರ್ಷಿಕ ಸಮ್ಮಿಲನ, ಟ್ರಸ್ಟ್ ಸಭೆ ಮತ್ತು ಅನ್ನಸಂತರ್ಪಣೆ.",
      },
      image: "",
    },
  ] as FeaturedEventItem[],
  calendarCtaSub: {
    en: "Explore our ceremonial timetable & past Brahmakalashotsava milestones.",
    kn: "ಪೂಜಾ ವೇಳಾಪಟ್ಟಿ ಮತ್ತು ಬ್ರಹ್ಮಕಲಶೋತ್ಸವ ಕಾರ್ಯಕ್ರಮಗಳ ಸಂಪೂರ್ಣ ವಿವರ ನೋಡಿ.",
  },
  calendarCta: { en: "View Full Calendar →", kn: "ಸಂಪೂರ್ಣ ಕ್ಯಾಲೆಂಡರ್ ನೋಡಿ →" },
};

export interface TraditionCard {
  title: BilingualText;
  subtitle: BilingualText;
  detail: BilingualText;
  image: string;
}

export const TRADITIONS_MARQUEE: TraditionCard[] = [
  {
    title: { en: "Sri Kenchambadevi", kn: "ಶ್ರೀ ಕೆಂಚಾಂಬದೇವಿ" },
    subtitle: { en: "Presiding Kuladevata", kn: "ಪ್ರಧಾನ ಕುಲದೇವತೆ" },
    detail: {
      en: "Consecrated at the heart of the Koojugodu Kattemane shrine with Vedic Brahmakalashabhisheka and Nitya Pooja.",
      kn: "ಕೂಜುಗೋಡು ಕಟ್ಟೆಮನೆ ಸನ್ನಿಧಿಯಲ್ಲಿ ಪ್ರತಿಷ್ಠಾಪಿತಗೊಂಡಿರುವ ಕುಲದೇವತೆ ಶ್ರೀ ಕೆಂಚಾಂಬದೇವಿ.",
    },
    image: "",
  },
  {
    title: { en: "Sanctum Darshan & Pooja", kn: "ಗರ್ಭಗುಡಿ ದರ್ಶನ" },
    subtitle: { en: "Sri Kenchamba Sannidhi", kn: "ಶ್ರೀ ಕೆಂಚಾಂಬ ಸನ್ನಿಧಿ" },
    detail: {
      en: "Illuminated sanctum doorway adorned with marigold garlands, hanging brass bells, and deepa lamps.",
      kn: "ತೋರಣ, ಗಂಟೆಗಳು ಮತ್ತು ದೀಪಗಳಿಂದ ಶೋಭಿಸುವ ಶ್ರೀ ಕೆಂಚಾಂಬದೇವಿ ಗರ್ಭಗುಡಿ.",
    },
    image: "",
  },
  {
    title: { en: "Floral Alankara Seva", kn: "ಪುಷ್ಪಾಲಂಕಾರ ಸೇವೆ" },
    subtitle: { en: "Hibiscus & Chrysanthemum", kn: "ವಿಶೇಷ ಅಲಂಕಾರ" },
    detail: {
      en: "Sacred floral adornment of Sri Kenchambadevi Murti with hibiscus, jasmine, and Niluvudi lamp.",
      kn: "ದಾಸವಾಳ, ಮಲ್ಲಿಗೆ ಹಾಗೂ ಶ್ಯಾಮಂತಿಗೆ ಹೂವುಗಳಿಂದ ಅಲಂಕೃತಗೊಂಡ ಶ್ರೀ ಕೆಂಚಾಂಬದೇವಿ.",
    },
    image: "",
  },
  {
    title: { en: "Tulsi & Naivedya Seva", kn: "ತುಳಸಿ ಮತ್ತು ನೈವೇದ್ಯ ಸೇವೆ" },
    subtitle: { en: "Tambila & Offerings", kn: "ತಂಬಿಲ ಮತ್ತು ಪ್ರಸಾದ" },
    detail: {
      en: "Traditional offerings of tender coconuts, bananas, and puffed rice on banana leaves before Sri Devi.",
      kn: "ಬಾಳೆ ಎಲೆಯಲ್ಲಿ ಅರಳು, ತೆಂಗಿನಕಾಯಿ, ಬಾಳೆಹಣ್ಣು ಹಾಗೂ ತುಳಸಿ ಮಾಲಾರ್ಪಣೆ.",
    },
    image: "",
  },
  {
    title: { en: "Sri Rudra Chamundi & Daivas", kn: "ಶ್ರೀ ರುದ್ರ ಚಾಮುಂಡಿ ಮತ್ತು ದೈವಗಳು" },
    subtitle: { en: "Dharma Nadavali", kn: "ಧರ್ಮನಡಾವಳಿ" },
    detail: {
      en: "Honoring Rudra Chamundi, Purusha Bhoota, Varnara Panjurli, Kallurti, Kuppe Panjurli, Angara Bakuda, Pilibhoota, Kulabhoota, Jyawatha & Guliga.",
      kn: "ಶ್ರೀ ರುದ್ರಚಾಮುಂಡಿ ಧರ್ಮದೈವ ಹಾಗೂ ಸಪರಿವಾರ ದೈವಗಳ ನೇಮೋತ್ಸವ.",
    },
    image: "",
  },
  {
    title: { en: "Ancestral Tharavadu House", kn: "ಮೂಲ ತರವಾಡು ಮನೆ" },
    subtitle: { en: "600+ Year Heritage", kn: "600+ ವರ್ಷಗಳ ಪರಂಪರೆ" },
    detail: {
      en: "The historic tiled Koojugodu Kattemane Tharavadu house in Ainekidu uniting our constituent house families.",
      kn: "ಐನೆಕಿದುವಿನಲ್ಲಿರುವ ಕೂಜುಗೋಡು ಕಟ್ಟೆಮನೆಯ ಐತಿಹಾಸಿಕ ಹಂಚಿನ ತರವಾಡು ಮನೆ.",
    },
    image: "",
  },
  {
    title: { en: "Sringeri Matha Lineage", kn: "ಶೃಂಗೇರಿ ಮಠದ ಪರಂಪರೆ" },
    subtitle: { en: "Kattemane Mandate", kn: "ಕಟ್ಟೆಮನೆ ಗೌರವ" },
    detail: {
      en: "Centuries-old Shishya Kartavya and blessing from Dakshinamnaya Sri Sringeri Sharada Peetham.",
      kn: "ದಕ್ಷಿಣಾಮ್ನಾಯ ಶ್ರೀ ಶೃಂಗೇರಿ ಶಾರದಾಪೀಠದಿಂದ ಪಡೆದ ಶಿಷ್ಯ ಕರ್ತವ್ಯ ಹಾಗೂ ಕಟ್ಟೆಮನೆ ಅಧಿಕಾರ.",
    },
    image: "",
  },
];

export interface LeaderMember {
  name: BilingualText;
  designation: BilingualText;
  subDetail?: BilingualText;
  image?: string;
  initials: string;
}

export const HOME_TOP_LEADERS: LeaderMember[] = [
  {
    name: {
      en: "Sriman Nagappa Gowda",
      kn: "ಶ್ರೀಮಾನ್ ನಾಗಪ್ಪ ಗೌಡ",
    },
    designation: {
      en: "Kutumbada Hiriyaru (Family Elder)",
      kn: "ಕುಟುಂಬದ ಹಿರಿಯರು, ಕೂಜುಗೋಡು ಕಟ್ಟೆಮನೆ",
    },
    image: "",
    initials: "NG",
  },
  {
    name: {
      en: "Sri Harish K. M.",
      kn: "ಶ್ರೀ ಹರೀಶ್ ಕೆ. ಎಂ.",
    },
    designation: {
      en: "Tharavadu Maneya Yajamana",
      kn: "ತರವಾಡು ಮನೆಯ ಯಜಮಾನ",
    },
    image: "",
    initials: "HM",
  },
];

export const HOME_COMMITTEE_CARDS: LeaderMember[] = [
  {
    name: { en: "Sri Damodar K. S.", kn: "ಶ್ರೀ ದಾಮೋದರ್ ಕೆ. ಎಸ್." },
    designation: {
      en: "Trust Coordinator & Contact",
      kn: "ಟ್ರಸ್ಟ್ ಸಂಯೋಜಕರು",
    },
    subDetail: { en: "+91 94488 88929", kn: "9448 8889 29" },
    initials: "DK",
  },
  {
    name: { en: "Dr. Somashekar K. L.", kn: "ಡಾ. ಸೋಮಶೇಖರ್ ಕೆ. ಎಲ್." },
    designation: {
      en: "Trust Coordinator & Contact",
      kn: "ಟ್ರಸ್ಟ್ ಸಂಯೋಜಕರು",
    },
    subDetail: { en: "+91 87625 61484", kn: "8762 5614 84" },
    initials: "SK",
  },
  {
    name: { en: "Dr. Purushothama K. G.", kn: "ಡಾ. ಪುರುಷೋತ್ತಮ ಕೆ. ಜಿ." },
    designation: {
      en: "Trust Coordinator & Contact",
      kn: "ಟ್ರಸ್ಟ್ ಸಂಯೋಜಕರು",
    },
    subDetail: { en: "+91 72048 32002", kn: "7204 8320 02" },
    initials: "PK",
  },
  {
    name: {
      en: "Brahmashri Nileshwara U. Padmanabha Tantri",
      kn: "ಬ್ರಹ್ಮಶ್ರೀ ನೀಲೇಶ್ವರ ಉಚ್ಚಿಲತ್ತಾಯ ಪದ್ಮನಾಭ ತಂತ್ರಿ",
    },
    designation: {
      en: "Vedic Tantric Guidance",
      kn: "ತಂತ್ರಿ ವರ್ಯರು",
    },
    initials: "PT",
  },
  {
    name: {
      en: "House Families Council",
      kn: "ಮನೆ ಕುಟುಂಬಗಳ ಸಮಿತಿ",
    },
    designation: {
      en: "Trust & Jeernoddhara Samiti",
      kn: "ಟ್ರಸ್ಟ್ (ರಿ.) & ಜೀರ್ಣೋದ್ಧಾರ ಸಮಿತಿ",
    },
    initials: "KK",
  },
];

export interface CommitteeRow {
  name: BilingualText;
  houseOrBranch: BilingualText;
  designation: BilingualText;
  contact?: string;
}

export interface CommitteeGroup {
  id: string;
  tabLabel: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  rows: CommitteeRow[];
}

export const ORGANIZER_COMMITTEES: CommitteeGroup[] = [
  {
    id: "trust",
    tabLabel: {
      en: "Tharavadu Trust (Regd.)",
      kn: "ತರವಾಡು ಟ್ರಸ್ಟ್ (ರಿ.)",
    },
    title: {
      en: "Koojugodu Kattemane Tharavadu Trust (Regd.)",
      kn: "ಕೂಜುಗೋಡು ಕಟ್ಟೆಮನೆ ತರವಾಡು ಟ್ರಸ್ಟ್ (ರಿ.)",
    },
    subtitle: {
      en: "President, Office Bearers, Directors & Trust Coordinators managing shrine administration and family governance.",
      kn: "ಅಧ್ಯಕ್ಷರು, ಪದಾಧಿಕಾರಿಗಳು ಮತ್ತು ನಿರ್ದೇಶಕರು — ಕೂಜುಗೋಡು ಕಟ್ಟೆಮನೆ ತರವಾಡು ಟ್ರಸ್ಟ್ (ರಿ.).",
    },
    rows: [
      {
        name: { en: "Sri Harish K. M.", kn: "ಶ್ರೀ ಹರೀಶ್ ಕೆ. ಎಂ." },
        houseOrBranch: { en: "Koojugodu Kattemane", kn: "ಕೂಜುಗೋಡು ಕಟ್ಟೆಮನೆ" },
        designation: {
          en: "Tharavadu Maneya Yajamana",
          kn: "ತರವಾಡು ಮನೆಯ ಯಜಮಾನ",
        },
      },
      {
        name: { en: "Sri Damodar K. S.", kn: "ಶ್ರೀ ದಾಮೋದರ್ ಕೆ. ಎಸ್." },
        houseOrBranch: { en: "Ainekidu / Kattemane", kn: "ಐನೆಕಿದು / ಕಟ್ಟೆಮನೆ" },
        designation: {
          en: "Trust Office Bearer & Contact",
          kn: "ಟ್ರಸ್ಟ್ ಪದಾಧಿಕಾರಿ ಹಾಗೂ ಸಂಪರ್ಕ",
        },
        contact: "+91 94488 88929",
      },
      {
        name: { en: "Dr. Somashekar K. L.", kn: "ಡಾ. ಸೋಮಶೇಖರ್ ಕೆ. ಎಲ್." },
        houseOrBranch: { en: "Koojugodu Kattemane", kn: "ಕೂಜುಗೋಡು ಕಟ್ಟೆಮನೆ" },
        designation: {
          en: "Trust Office Bearer & Contact",
          kn: "ಟ್ರಸ್ಟ್ ಪದಾಧಿಕಾರಿ ಹಾಗೂ ಸಂಪರ್ಕ",
        },
        contact: "+91 87625 61484",
      },
      {
        name: { en: "Dr. Purushothama K. G.", kn: "ಡಾ. ಪುರುಷೋತ್ತಮ ಕೆ. ಜಿ." },
        houseOrBranch: { en: "Koojugodu Kattemane", kn: "ಕೂಜುಗೋಡು ಕಟ್ಟೆಮನೆ" },
        designation: {
          en: "Trust Office Bearer & Contact",
          kn: "ಟ್ರಸ್ಟ್ ಪದಾಧಿಕಾರಿ ಹಾಗೂ ಸಂಪರ್ಕ",
        },
        contact: "+91 72048 32002",
      },
      {
        name: {
          en: "[Trust President / Adhyaksharu]",
          kn: "[ಟ್ರಸ್ಟ್ ಅಧ್ಯಕ್ಷರ ಹೆಸರು]",
        },
        houseOrBranch: { en: "Constituent House Family", kn: "ತರವಾಡು ಕುಟುಂಬ ಶಾಖೆ" },
        designation: { en: "President (Adhyaksharu)", kn: "ಅಧ್ಯಕ್ಷರು" },
      },
      {
        name: {
          en: "[Trust Secretary / Treasurer]",
          kn: "[ಕಾರ್ಯದರ್ಶಿ / ಖಜಾಂಚಿ ಹೆಸರು]",
        },
        houseOrBranch: { en: "Constituent House Family", kn: "ತರವಾಡು ಕುಟುಂಬ ಶಾಖೆ" },
        designation: {
          en: "Secretary & Directors",
          kn: "ಕಾರ್ಯದರ್ಶಿ ಮತ್ತು ನಿರ್ದೇಶಕರು",
        },
      },
    ],
  },
  {
    id: "jeernoddhara",
    tabLabel: {
      en: "Jeernoddhara Samiti",
      kn: "ಜೀರ್ಣೋದ್ಧಾರ ಸಮಿತಿ",
    },
    title: {
      en: "Jeernoddhara Samiti — Koojugodu Kattemane Tharavadu",
      kn: "ಜೀರ್ಣೋದ್ಧಾರ ಸಮಿತಿ — ಕೂಜುಗೋಡು ಕಟ್ಟೆಮನೆ ತರವಾಡು",
    },
    subtitle: {
      en: "Renovation Committee that spearheaded the 2023 reconstruction of the Sri Kenchambadevi shrine and Daiva Sannidhi.",
      kn: "2023ರ ಶ್ರೀ ಕೆಂಚಾಂಬದೇವಿ ಹಾಗೂ ದೈವಸ್ಥಾನ ಜೀರ್ಣೋದ್ಧಾರ ಮತ್ತು ಬ್ರಹ್ಮಕಲಶೋತ್ಸವ ಸಮಿತಿ.",
    },
    rows: [
      {
        name: { en: "Sriman Nagappa Gowda", kn: "ಶ್ರೀಮಾನ್ ನಾಗಪ್ಪ ಗೌಡ" },
        houseOrBranch: { en: "Koojugodu Kattemane", kn: "ಕೂಜುಗೋಡು ಕಟ್ಟೆಮನೆ" },
        designation: {
          en: "Kutumbada Hiriyaru (Patron Elder)",
          kn: "ಕುಟುಂಬದ ಹಿರಿಯರು",
        },
      },
      {
        name: { en: "Sri Harish K. M.", kn: "ಶ್ರೀ ಹರೀಶ್ ಕೆ. ಎಂ." },
        houseOrBranch: { en: "Koojugodu Kattemane", kn: "ಕೂಜುಗೋಡು ಕಟ್ಟೆಮನೆ" },
        designation: {
          en: "Tharavadu Maneya Yajamana",
          kn: "ತರವಾಡು ಮನೆಯ ಯಜಮಾನ",
        },
      },
      {
        name: {
          en: "President, Office Bearers & All Members",
          kn: "ಅಧ್ಯಕ್ಷರು, ಪದಾಧಿಕಾರಿಗಳು ಮತ್ತು ಸರ್ವಸದಸ್ಯರು",
        },
        houseOrBranch: {
          en: "Jeernoddhara Samiti",
          kn: "ಜೀರ್ಣೋದ್ಧಾರ ಸಮಿತಿ",
        },
        designation: {
          en: "Shrine Reconstruction & Brahmakalashotsava",
          kn: "ಜೀರ್ಣೋದ್ಧಾರ ಮತ್ತು ಪ್ರತಿಷ್ಠಾ ಕಾರ್ಯನಿರ್ವಹಣೆ",
        },
      },
    ],
  },
  {
    id: "families",
    tabLabel: {
      en: "House Families (Kutumbagalu)",
      kn: "ಮನೆ ಕುಟುಂಬಗಳು",
    },
    title: {
      en: "Constituent House Families Committee",
      kn: "ಸಮಸ್ತ ಕೂಜುಗೋಡು ಕಟ್ಟೆಮನೆ ಕುಟುಂಬಸ್ಥರು",
    },
    subtitle: {
      en: "Koojugodu Kattemane Tharavadu Trust operates as a unified committee of constituent ancestral house families (Mane Kutumbagalu). Update exact family branch names in trustData.ts.",
      kn: "ಕೂಜುಗೋಡು ಕಟ್ಟೆಮನೆ ತರವಾಡು ಟ್ರಸ್ಟ್ ವಿವಿಧ ಮನೆ ಕುಟುಂಬಗಳ ಪ್ರತಿನಿಧಿಗಳ ಸಮಿತಿಯಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ.",
    },
    rows: [
      {
        name: {
          en: "Tharavadu Moolamane (Koojugodu)",
          kn: "ತರವಾಡು ಮೂಲಮನೆ (ಕೂಜುಗೋಡು)",
        },
        houseOrBranch: { en: "Ainekidu, Kadaba", kn: "ಐನೆಕಿದು, ಕಡಬ" },
        designation: {
          en: "Ancestral Seat • Sri Harish K. M. (Yajamana)",
          kn: "ಮೂಲ ತರವಾಡು ಮನೆ • ಶ್ರೀ ಹರೀಶ್ ಕೆ. ಎಂ.",
        },
      },
      {
        name: {
          en: "[House Family Branch 2 — Update Name]",
          kn: "[ಕುಟುಂಬ ಶಾಖೆ 2 — ಹೆಸರು ಸೇರಿಸಿ]",
        },
        houseOrBranch: { en: "Ainekidu / Panja Seeme", kn: "ಐನೆಕಿದು / ಪಂಜ ಸೀಮೆ" },
        designation: {
          en: "Committee Family Representative",
          kn: "ಸಮಿತಿ ಕುಟುಂಬ ಪ್ರತಿನಿಧಿ",
        },
      },
      {
        name: {
          en: "[House Family Branch 3 — Update Name]",
          kn: "[ಕುಟುಂಬ ಶಾಖೆ 3 — ಹೆಸರು ಸೇರಿಸಿ]",
        },
        houseOrBranch: { en: "9 Maganes Lineage", kn: "9 ಮಾಗಣೆ ಪರಂಪರೆ" },
        designation: {
          en: "Committee Family Representative",
          kn: "ಸಮಿತಿ ಕುಟುಂಬ ಪ್ರತಿನಿಧಿ",
        },
      },
      {
        name: {
          en: "[House Family Branch 4 — Update Name]",
          kn: "[ಕುಟುಂಬ ಶಾಖೆ 4 — ಹೆಸರು ಸೇರಿಸಿ]",
        },
        houseOrBranch: { en: "Sullia / Subrahmanya Region", kn: "ಸುಳ್ಯ / ಸುಬ್ರಹ್ಮಣ್ಯ ವಲಯ" },
        designation: {
          en: "Committee Family Representative",
          kn: "ಸಮಿತಿ ಕುಟುಂಬ ಪ್ರತಿನಿಧಿ",
        },
      },
    ],
  },
  {
    id: "elders",
    tabLabel: {
      en: "Elders & Spiritual Lineage",
      kn: "ಹಿರಿಯರು ಮತ್ತು ಗುರುಪರಂಪರೆ",
    },
    title: {
      en: "Spiritual Guidance, Tantris & Family Elders",
      kn: "ಶ್ರೀ ಗುರುಪರಂಪರೆ, ತಂತ್ರಿಗಳು ಮತ್ತು ಕುಟುಂಬದ ಹಿರಿಯರು",
    },
    subtitle: {
      en: "Blessings and Vedic guidance anchoring all rituals of the Tharavadu.",
      kn: "ತರವಾಡಿನ ಸಮಸ್ತ ಧಾರ್ಮಿಕ ಕಾರ್ಯಗಳಿಗೆ ಆಶೀರ್ವಾದ ಹಾಗೂ ಮಾರ್ಗದರ್ಶನ.",
    },
    rows: [
      {
        name: {
          en: "Sri Sri Bharati Tirtha Mahasannidhanam & Sri Sri Vidhushekhara Bharati Sannidhanam",
          kn: "ಶ್ರೀ ಶ್ರೀ ಭಾರತೀ ತೀರ್ಥ ಮಹಾಸನ್ನಿಧಾನಂ & ಶ್ರೀ ಶ್ರೀ ವಿಧುಶೇಖರ ಭಾರತೀ ಸನ್ನಿಧಾನಂ",
        },
        houseOrBranch: {
          en: "Dakshinamnaya Sri Sringeri Sharada Peetham",
          kn: "ದಕ್ಷಿಣಾಮ್ನಾಯ ಶ್ರೀ ಶೃಂಗೇರಿ ಶಾರದಾಪೀಠ",
        },
        designation: {
          en: "Jagadguru Shankaracharya Blessings",
          kn: "ಪರಮಾನುಗ್ರಹ ಆಶೀರ್ವಾದ",
        },
      },
      {
        name: {
          en: "Brahmashri Nileshwara Uchhilattaya Padmanabha Tantri",
          kn: "ಬ್ರಹ್ಮಶ್ರೀ ನೀಲೇಶ್ವರ ಉಚ್ಚಿಲತ್ತಾಯ ಪದ್ಮನಾಭ ತಂತ್ರಿ",
        },
        houseOrBranch: { en: "Vedic Tantric Leadership", kn: "ತಂತ್ರಿ ವರ್ಯರು" },
        designation: {
          en: "Pratishtha & Ritual Leadership",
          kn: "ಪ್ರತಿಷ್ಠಾ ಹಾಗೂ ಪೂಜಾ ನೇತೃತ್ವ",
        },
      },
      {
        name: { en: "Sriman Nagappa Gowda", kn: "ಶ್ರೀಮಾನ್ ನಾಗಪ್ಪ ಗೌಡ" },
        houseOrBranch: { en: "Koojugodu Kattemane", kn: "ಕೂಜುಗೋಡು ಕಟ್ಟೆಮನೆ" },
        designation: {
          en: "Kutumbada Hiriyaru (Family Elder)",
          kn: "ಕುಟುಂಬದ ಹಿರಿಯರು",
        },
      },
      {
        name: { en: "Sri Harish K. M.", kn: "ಶ್ರೀ ಹರೀಶ್ ಕೆ. ಎಂ." },
        houseOrBranch: { en: "Koojugodu Kattemane", kn: "ಕೂಜುಗೋಡು ಕಟ್ಟೆಮನೆ" },
        designation: {
          en: "Tharavadu Maneya Yajamana",
          kn: "ತರವಾಡು ಮನೆಯ ಯಜಮಾನ",
        },
      },
    ],
  },
];

export interface SevaItem {
  id: string;
  title: BilingualText;
  category: "daily" | "grand";
  priceLabel: BilingualText;
  numericAmount?: number;
  description: BilingualText;
}

export const SEVAS_LIST: SevaItem[] = [
  {
    id: "aarati",
    title: { en: "Sri Kenchambadevi Aarati", kn: "ಶ್ರೀ ಕೆಂಚಾಂಬದೇವಿ ಆರತಿ" },
    category: "daily",
    priceLabel: { en: "Contact Trust", kn: "ಟ್ರಸ್ಟ್ ಸಂಪರ್ಕಿಸಿ" },
    description: {
      en: "Devotional Aarati offering at the Sri Kenchambadevi Gudi.",
      kn: "ಶ್ರೀ ಕೆಂಚಾಂಬದೇವಿ ಸನ್ನಿಧಿಯಲ್ಲಿ ಮಂಗಳಾರತಿ ಸೇವೆ.",
    },
  },
  {
    id: "hoovina-pooja",
    title: { en: "Hoovina Pooja", kn: "ಹೂವಿನ ಪೂಜೆ" },
    category: "daily",
    priceLabel: { en: "Contact Trust", kn: "ಟ್ರಸ್ಟ್ ಸಂಪರ್ಕಿಸಿ" },
    description: {
      en: "Sacred floral decoration and special Devi Archana.",
      kn: "ಶ್ರೀ ದೇವರಿಗೆ ವಿಶೇಷ ಪುಷ್ಪಾಲಂಕಾರ ಹಾಗೂ ಅರ್ಚನೆ.",
    },
  },
  {
    id: "sankranti-seva",
    title: { en: "Sankranti Vishesha Pooja", kn: "ಸಂಕ್ರಾಂತಿ ವಿಶೇಷ ಪೂಜೆ" },
    category: "daily",
    priceLabel: { en: "Contact Trust", kn: "ಟ್ರಸ್ಟ್ ಸಂಪರ್ಕಿಸಿ" },
    description: {
      en: "Monthly Sankranti ritual, lamp lighting & prasada distribution.",
      kn: "ಪ್ರತಿ ತಿಂಗಳ ಸಂಕ್ರಾಂತಿ ವಿಶೇಷ ಪೂಜೆ ಹಾಗೂ ಪ್ರಸಾದ ವಿತರಣೆ.",
    },
  },
  {
    id: "kumkumarchane",
    title: { en: "Kumkumarchane & Alankara", kn: "ಕುಂಕುಮಾರ್ಚನೆ ಮತ್ತು ಅಲಂಕಾರ" },
    category: "daily",
    priceLabel: { en: "Contact Trust", kn: "ಟ್ರಸ್ಟ್ ಸಂಪರ್ಕಿಸಿ" },
    description: {
      en: "Traditional Devi Kumkumarchane and sacred saree/garland alankara.",
      kn: "ಶ್ರೀ ಕೆಂಚಾಂಬದೇವಿಗೆ ಕುಂಕುಮಾರ್ಚನೆ ಹಾಗೂ ಅಲಂಕಾರ ಸೇವೆ.",
    },
  },
  {
    id: "ganapathi-homa",
    title: { en: "Ganapathi Homa", kn: "ಗಣಪತಿ ಹೋಮ" },
    category: "grand",
    priceLabel: { en: "Contact Trust", kn: "ಟ್ರಸ್ಟ್ ಸಂಪರ್ಕಿಸಿ" },
    description: {
      en: "Vedic auspicious beginning ritual removing obstacles for family welfare.",
      kn: "ಕುಟುಂಬದ ಶ್ರೇಯೋಭಿವೃದ್ಧಿಗಾಗಿ ವೈದಿಕ ಗಣಪತಿ ಹೋಮ.",
    },
  },
  {
    id: "rudra-chamundi-seva",
    title: {
      en: "Sri Rudra Chamundi & Saparivara Daiva Seva",
      kn: "ಶ್ರೀ ರುದ್ರ ಚಾಮುಂಡಿ ಮತ್ತು ಸಪರಿವಾರ ದೈವ ಸೇವೆ",
    },
    category: "grand",
    priceLabel: { en: "Contact Trust", kn: "ಟ್ರಸ್ಟ್ ಸಂಪರ್ಕಿಸಿ" },
    description: {
      en: "Annual Dharma Nadavali & Nemotsava offering for family protection.",
      kn: "ವಾರ್ಷಿಕ ಧರ್ಮನಡಾವಳಿ ಮತ್ತು ನೇಮೋತ್ಸವದ ವಿಶೇಷ ದೈವ ಸೇವೆ.",
    },
  },
  {
    id: "annasantarpane",
    title: { en: "Annasantarpane Seva", kn: "ಅನ್ನಸಂತರ್ಪಣೆ ಸೇವೆ" },
    category: "grand",
    priceLabel: { en: "Contact Trust", kn: "ಟ್ರಸ್ಟ್ ಸಂಪರ್ಕಿಸಿ" },
    description: {
      en: "Sponsoring sacred community meals for devotees and family gatherings.",
      kn: "ಭಕ್ತಾದಿಗಳು ಹಾಗೂ ಕುಟುಂಬಸ್ಥರಿಗೆ ಅನ್ನಸಂತರ್ಪಣೆ ಸೇವೆ.",
    },
  },
  {
    id: "shashwatha-pooja",
    title: {
      en: "Shashwatha Pooja Nidhi",
      kn: "ಶಾಶ್ವತ ಪೂಜಾ ನಿಧಿ",
    },
    category: "grand",
    priceLabel: { en: "Contact Trust", kn: "ಟ್ರಸ್ಟ್ ಸಂಪರ್ಕಿಸಿ" },
    description: {
      en: "Permanent annual endowment seva on your chosen nakshatra or auspicious date.",
      kn: "ನಿಮ್ಮ ಕುಟುಂಬದ ಶುಭದಿನ ಅಥವಾ ನಕ್ಷತ್ರದಂದು ಶಾಶ್ವತ ವಾರ್ಷಿಕ ಪೂಜಾ ಸೇವೆ.",
    },
  },
];

export interface BrahmakalashaDay {
  date: BilingualText;
  time: BilingualText;
  sectionTitle?: BilingualText;
  details: BilingualText;
}

export const BRAHMAKALASHA_TIMETABLE: BrahmakalashaDay[] = [
  {
    date: {
      en: "29-03-2023 • Wednesday",
      kn: "ದಿನಾಂಕ 29-03-2023ನೇ ಬುಧವಾರ",
    },
    time: { en: "From 9:00 AM", kn: "ಬೆಳಿಗ್ಗೆ ಗಂಟೆ 9.00 ರಿಂದ" },
    sectionTitle: {
      en: "Pratishtha Preliminaries",
      kn: "ಪ್ರತಿಷ್ಠಾ ಕಾರ್ಯಕ್ರಮಗಳು",
    },
    details: {
      en: "Tantrigala Agamana, Poornakumbha Swagata, Devata Prarthane, Ganapathi Homa, Anujna Kalasha Pooje, Jeeva Udghoshane, Jeeva Kalasha, Prasada Parigraha, Punyahashuddhi, Prasada Shuddhi, Vastu Homa, and Vastu Bali.",
      kn: "ತಂತ್ರಿಗಳ ಆಗಮನ, ಪೂರ್ಣಕುಂಭ ಸ್ವಾಗತ, ದೇವತಾ ಪ್ರಾರ್ಥನೆ, ಗಣಪತಿ ಹೋಮ, ಅನುಜ್ಞಾ ಕಲಶಪೂಜೆ, ಜೀವ ಉದ್ಘೋಷಣೆ, ಜೀವ ಕಲಶ, ಪ್ರಸಾದ ಪರಿಗ್ರಹ, ಪುಣ್ಯಾಃಶುದ್ಧಿ, ಪ್ರಸಾದ ಶುದ್ಧಿ, ವಾಸ್ತು ಹೋಮ ಮತ್ತು ವಾಸ್ತುಬಲಿ.",
    },
  },
  {
    date: {
      en: "30-03-2023 • Thursday",
      kn: "ದಿನಾಂಕ 30-03-2023ನೇ ಗುರುವಾರ",
    },
    time: { en: "From 6:00 AM", kn: "ಪೂರ್ವಾಹ್ನ ಗಂಟೆ 6.00 ರಿಂದ" },
    sectionTitle: {
      en: "Sri Kenchambadevi Pratishtha Brahmakalashabhisheka",
      kn: "ಶ್ರೀ ಕೆಂಚಾಂಬದೇವಿ ಪ್ರತಿಷ್ಠಾ ಬ್ರಹ್ಮಕಲಶಾಭಿಷೇಕ",
    },
    details: {
      en: "Thrikala Pooje, Rakshoghna Homa, Sthala Shuddhi, Bimba Shuddhi, Jeeva Kalashabhisheka; at 6:30 AM Meena Lagna Shubha Muhurta — Sri Kenchambadevi Pratishtha Brahmakalashabhisheka & Saparivara Daivas Pratishtha Kalashabhisheka, Mahapooje, Prasada Vitarane, Mantrakshate, and Annasantarpane.",
      kn: "ತ್ರಿಕಾಲ ಪೂಜೆ, ರಕ್ಷೋಘ್ನ ಹೋಮ, ಸ್ಥಳ ಶುದ್ಧಿ, ಬಿಂಬ ಶುದ್ಧಿ, ಜೀವ ಕಲಶಾಭಿಷೇಕ, ದಿವಾ ಗಂಟೆ 6.30ರ ಮೀನ ಲಗ್ನದ ಶುಭಮುಹೂರ್ತದಲ್ಲಿ ಶ್ರೀ ಕೆಂಚಾಂಬ ದೇವಿ ಪ್ರತಿಷ್ಠಾ ಬ್ರಹ್ಮಕಲಶಾಭಿಷೇಕ ಹಾಗೂ ಸಪರಿವಾರ ದೈವಗಳ ಪ್ರತಿಷ್ಠಾ ಕಲಶಾಭಿಷೇಕ, ಮಹಾಪೂಜೆ, ಪ್ರಸಾದ ವಿತರಣೆ, ಮಂತ್ರಾಕ್ಷತೆ ಮತ್ತು ಅನ್ನಸಂತರ್ಪಣೆ.",
    },
  },
  {
    date: {
      en: "01-04-2023 • Saturday",
      kn: "ದಿನಾಂಕ 01-04-2023ನೇ ಶನಿವಾರ",
    },
    time: { en: "From 8:30 PM", kn: "ರಾತ್ರಿ ಗಂಟೆ 8.30 ರಿಂದ" },
    sectionTitle: {
      en: "Sri Rudra Chamundi & Saparivara Daiva Nadavali (Day 1)",
      kn: "ಶ್ರೀ ರುದ್ರಚಾಮುಂಡಿ ಮತ್ತು ಸಪರಿವಾರ ದೈವಗಳ ನಡಾವಳಿ",
    },
    details: {
      en: "Sri Bhandara procession followed by Kulabhoota, Jyawatha, Kallurti, and Kuppe Panjurli Daiva Nemotsava.",
      kn: "ಶ್ರೀ ಭಂಡಾರ ಹಿಡಿದು, ಕುಲಭೂತ, ಜ್ಯಾವತ, ಕಲ್ಲುರ್ಟಿ, ಕುಪ್ಪೆ ಪಂಜುರ್ಲಿ ದೈವಗಳ ನೇಮೋತ್ಸವ.",
    },
  },
  {
    date: {
      en: "02-04-2023 • Sunday",
      kn: "ದಿನಾಂಕ 02-04-2023ನೇ ರವಿವಾರ",
    },
    time: {
      en: "6:00 AM to 9:00 PM",
      kn: "ಬೆಳಿಗ್ಗೆ ಗಂಟೆ 06.00 ರಿಂದ ರಾತ್ರಿ ಗಂಟೆ 9.00 ರವರೆಗೆ",
    },
    sectionTitle: {
      en: "Sri Rudra Chamundi Dharmadaiva & Saparivara Nemotsava (Day 2)",
      kn: "ಶ್ರೀ ರುದ್ರಚಾಮುಂಡಿ ಧರ್ಮದೈವ ಮತ್ತು ಸಪರಿವಾರ ನೇಮೋತ್ಸವ",
    },
    details: {
      en: "Sri Rudra Chamundi Dharmadaiva, Purusha Bhoota, Varnara Panjurli, Angara Bakuda, Pilibhoota, and Guliga Daiva Nemotsava, followed by Prasada distribution and Annasantarpane.",
      kn: "ಶ್ರೀ ರುದ್ರಚಾಮುಂಡಿ ಧರ್ಮದೈವ, ಪುರುಷಭೂತ, ವರ್ಣಾರ ಪಂಜುರ್ಲಿ, ಅಂಗರ ಬಾಕುಡ, ಪಿಲಿಭೂತ, ಗುಳಿಗ ದೈವಗಳ ನೇಮೋತ್ಸವ, ಪ್ರಸಾದ ವಿತರಣೆ ಮತ್ತು ಅನ್ನಸಂತರ್ಪಣೆ.",
    },
  },
];

export interface AttractionItem {
  id: string;
  title: BilingualText;
  distance: BilingualText;
  summary: BilingualText;
  detail: BilingualText;
  image: string;
}

export const DISCOVER_ATTRACTIONS: AttractionItem[] = [
  {
    id: "kukke-subrahmanya",
    title: {
      en: "Kukke Sri Subrahmanya Temple",
      kn: "ಶ್ರೀ ಕುಕ್ಕೆ ಸುಬ್ರಹ್ಮಣ್ಯ ದೇವಸ್ಥಾನ",
    },
    distance: { en: "Approx. 8 km via Malekala", kn: "ಮಲೆಕಾಲ ಮಾರ್ಗವಾಗಿ ಸುಮಾರು 8 ಕಿ.ಮೀ." },
    summary: {
      en: "One of Karnataka's foremost pilgrimage centers, historically tied to Koojugodu Kattemane — whose elders served as Trustees steering the temple's administration for over 15 years.",
      kn: "ಕೂಜುಗೋಡು ಕಟ್ಟೆಮನೆ ಕುಟುಂಬಸ್ಥರು ಪೂರ್ವಕಾಲದಲ್ಲಿ 15 ವರ್ಷಗಳಿಗಿಂತ ಹೆಚ್ಚು ಕಾಲ ಟ್ರಸ್ಟಿಗಳಾಗಿ ಆಡಳಿತ ಚುಕ್ಕಾಣಿ ಹಿಡಿದು ಮುನ್ನಡೆಸಿದ ಇತಿಹಾಸ ಪ್ರಸಿದ್ಧ ಪುಣ್ಯ ಕ್ಷೇತ್ರ.",
    },
    detail: {
      en: "Located just 2 km west of Malekala along the main route, Kukke Subrahmanya sits beside the Kumaradhara River at the foot of Kumara Parvata. Koojugodu Kattemane's ancestral settlement originated in the vicinity of Kukke Subrahmanya 600–700 years ago.",
      kn: "ಸುಮಾರು 600–700 ವರ್ಷಗಳ ಹಿಂದೆ ಕೆಳದಿ ತಿಮ್ಮನಾಯಕರು ಮತ್ತು ಅವರ ವಂಶಸ್ಥರು ಕುಕ್ಕೆ ಸುಬ್ರಹ್ಮಣ್ಯದ ಆಸುಪಾಸಿನಲ್ಲಿಯೇ ನೆಲೆ ನಿಂತು ಪ್ರಬಲವಾಗಿ ಬೆಳೆದು ದೇವಾಲಯ ಹಾಗೂ ಭೂಮಿಯ ಆಡಳಿತದ ಒಡೆತನ ಪಡೆದಿದ್ದರು.",
    },
    image: "",
  },
  {
    id: "harihara-pallathadka",
    title: {
      en: "Sri Harihareshwara Temple, Harihara–Pallathadka",
      kn: "ಶ್ರೀ ಹರಿಹರೇಶ್ವರ ದೇವಸ್ಥಾನ, ಹರಿಹರ-ಪಳ್ಳತ್ತಡ್ಕ",
    },
    distance: { en: "Approx. 5 km East of Ainekidu", kn: "ಐನೆಕಿದುವಿನಿಂದ ಪೂರ್ವಕ್ಕೆ 5 ಕಿ.ಮೀ." },
    summary: {
      en: "Sacred regional shrine revered alongside Sri Kenchambadevi ('|| Sri Harihareshwara Prasanna ||') and an important landmark on the Margasoochi route.",
      kn: "ತರವಾಡಿನ ಆಮಂತ್ರಣ ಪತ್ರದಲ್ಲಿ ಸ್ಮರಿಸಲ್ಪಡುವ ('|| ಶ್ರೀ ಹರಿಹರೇಶ್ವರ ಪ್ರಸನ್ನ ||') ಪ್ರಮುಖ ದೇವಸ್ಥಾನ ಹಾಗೂ ಐನೆಕಿದು ಮಾರ್ಗದ ಪ್ರಮುಖ ಕೇಂದ್ರ.",
    },
    detail: {
      en: "Connected directly to Ainekidu (5 km) and Sarugallu (6.5 km), Harihara–Pallathadka links pilgrims traveling from Kollamogra, Balugodu, and Bottumakki toward Koojugodu Kattemane.",
      kn: "ಸರುಗಲ್ಲು (6.5 ಕಿ.ಮೀ.), ಐನೆಕಿದು (5 ಕಿ.ಮೀ.), ಕೊಲ್ಲಮೊಗ್ರ, ಬಾಳುಗೋಡು ಹಾಗೂ ಬೊಟ್ಟುಮಕ್ಕಿ ಭಾಗಗಳಿಂದ ಬರುವ ಭಕ್ತರಿಗೆ ಪ್ರಮುಖ ಸಂಪರ್ಕ ಕ್ಷೇತ್ರವಾಗಿದೆ.",
    },
    image: "",
  },
  {
    id: "malekala-sarugallu",
    title: {
      en: "Malekala, Sarugallu & Western Ghats Foothills",
      kn: "ಮಲೆಕಾಲ, ಸರುಗಲ್ಲು ಹಾಗೂ ಪಶ್ಚಿಮ ಘಟ್ಟದ ತಪ್ಪಲು",
    },
    distance: { en: "5–11 km Surrounding Corridor", kn: "5–11 ಕಿ.ಮೀ. ಸುತ್ತಮುತ್ತಲಿನ ಪರಿಸರ" },
    summary: {
      en: "Lush arecanut and coconut plantations framing the rural roads between Subrahmanya, Malekala, Ainekidu, and Sarugallu.",
      kn: "ಸುಬ್ರಹ್ಮಣ್ಯ, ಮಲೆಕಾಲ, ಐನೆಕಿದು ಮತ್ತು ಸರುಗಲ್ಲು ನಡುವಿನ ಹಸಿರುಮಯ ಅಡಿಕೆ-ತೆಂಗಿನ ತೋಟಗಳ ಸುಂದರ ಮಾರ್ಗ.",
    },
    detail: {
      en: "Visitors approaching from Subrahmanya turn north at Malekala (5 km to Ainekidu), while travelers from Sullia pass Sarugallu before reaching Ainekidu and the Tharavadu grounds.",
      kn: "ಸುಬ್ರಹ್ಮಣ್ಯ ಕಡೆಯಿಂದ ಮಲೆಕಾಲದ ಮೂಲಕ ಐನೆಕಿದುವಿಗೆ (5 ಕಿ.ಮೀ.) ಮತ್ತು ಸುಳ್ಯ ಕಡೆಯಿಂದ ಸರುಗಲ್ಲು ಮೂಲಕ ತರವಾಡಿಗೆ ತಲುಪಬಹುದು.",
    },
    image: "",
  },
  {
    id: "amara-sullia-heritage",
    title: {
      en: "Amara Sullia Freedom Heritage Trail",
      kn: "ಅಮರ ಸುಳ್ಯ ಸ್ವಾತಂತ್ರ್ಯ ಹೋರಾಟದ ಪರಂಪರೆ",
    },
    distance: { en: "Approx. 41.5 km via Sarugallu", kn: "ಸರುಗಲ್ಲು ಮಾರ್ಗವಾಗಿ ಸುಮಾರು 41.5 ಕಿ.ಮೀ." },
    summary: {
      en: "Historic town honoring the 1837 Amara Sullia Rebellion, where three Koojugodu Kattemane heroes — Mallappa Gowda, Kumbappa Gowda, and Appayya Gowda — fought valiantly.",
      kn: "1837ರ ಅಮರ ಸುಳ್ಯ ದಂಗೆಗೆ ಕೂಜುಗೋಡು ಕಟ್ಟೆಮನೆಯ ಅಮರ ಸೇನಾನಿಗಳಾದ ಶ್ರೀ ಮಲ್ಲಪ್ಪ ಗೌಡ, ಶ್ರೀ ಕುಂಬಪ್ಪ ಗೌಡ ಹಾಗೂ ಶ್ರೀ ಅಪ್ಪಯ್ಯ ಗೌಡರ ಕೊಡುಗೆಯನ್ನು ಸ್ಮರಿಸುವ ಐತಿಹಾಸಿಕ ನಾಡು.",
    },
    detail: {
      en: "Post-independence, the undivided Puttur, Sullia, and Belthangady constituency also elected Koojugodu Kattemane's Sri K. V. Gowda (Late Venkatramana Gowda) as Member of Legislative Assembly three times.",
      kn: "ಸ್ವಾತಂತ್ರ್ಯೋತ್ತರ ಭಾರತದಲ್ಲಿ ಅವಿಭಜಿತ ಪುತ್ತೂರು, ಸುಳ್ಯ ಹಾಗೂ ಬೆಳ್ತಂಗಡಿ ಕ್ಷೇತ್ರಕ್ಕೆ ಕೆ. ವಿ. ಗೌಡರೆಂದು ಖ್ಯಾತರಾಗಿದ್ದ ದಿ. ವೆಂಕಟ್ರಮಣ ಗೌಡರನ್ನು ಮೂರು ಬಾರಿ ಶಾಸಕರನ್ನಾಗಿ ನೀಡಿದ ಹೆಮ್ಮೆಯ ಪರಂಪರೆ.",
    },
    image: "",
  },
];

export const ROUTE_DIRECTIONS = [
  {
    id: "subrahmanya",
    title: {
      en: "From Kukke Subrahmanya",
      kn: "ಕುಕ್ಕೆ ಸುಬ್ರಹ್ಮಣ್ಯದಿಂದ",
    },
    totalDistance: { en: "~8 km • ~15–20 mins", kn: "ಸುಮಾರು 8 ಕಿ.ಮೀ." },
    steps: [
      { en: "Kukke Subrahmanya", kn: "ಸುಬ್ರಹ್ಮಣ್ಯ" },
      { en: "2 km → Malekala", kn: "2 ಕಿ.ಮೀ. → ಮಲೆಕಾಲ" },
      { en: "5 km → Ainekidu", kn: "5 ಕಿ.ಮೀ. → ಐನೆಕಿದು" },
      {
        en: "1 km → Koojugodu Kattemane Tharavadu",
        kn: "1 ಕಿ.ಮೀ. → ಕೂಜುಗೋಡು ಕಟ್ಟೆಮನೆ ತರವಾಡು",
      },
    ],
  },
  {
    id: "sullia",
    title: { en: "From Sullia", kn: "ಸುಳ್ಯದಿಂದ" },
    totalDistance: { en: "~41.5 km • ~1 hr", kn: "ಸುಮಾರು 41.5 ಕಿ.ಮೀ." },
    steps: [
      { en: "Sullia", kn: "ಸುಳ್ಯ" },
      { en: "30 km → Sarugallu", kn: "30 ಕಿ.ಮೀ. → ಸರುಗಲ್ಲು" },
      { en: "5.5 km → Malekala", kn: "5.5 ಕಿ.ಮೀ. → ಮಲೆಕಾಲ" },
      { en: "5 km → Ainekidu → 1 km → Tharavadu", kn: "5 ಕಿ.ಮೀ. → ಐನೆಕಿದು → 1 ಕಿ.ಮೀ. → ತರವಾಡು" },
    ],
  },
  {
    id: "harihara",
    title: {
      en: "From Harihara–Pallathadka / Kollamogra / Balugodu",
      kn: "ಹರಿಹರ-ಪಳ್ಳತ್ತಡ್ಕ / ಕೊಲ್ಲಮೊಗ್ರ / ಬಾಳುಗೋಡು ಕಡೆಯಿಂದ",
    },
    totalDistance: { en: "~6.5–11 km", kn: "ಸುಮಾರು 6.5–11 ಕಿ.ಮೀ." },
    steps: [
      {
        en: "Sarugallu → 6.5 km → Harihara–Pallathadka (or Kollamogra)",
        kn: "ಸರುಗಲ್ಲು → 6.5 ಕಿ.ಮೀ. → ಹರಿಹರ-ಪಳ್ಳತ್ತಡ್ಕ / ಕೊಲ್ಲಮೊಗ್ರ",
      },
      {
        en: "Balugodu (5 km) / Bottumakki (1.5–2.5 km) junction",
        kn: "ಬಾಳುಗೋಡು (5 ಕಿ.ಮೀ.) / ಬೊಟ್ಟುಮಕ್ಕಿ (1.5–2.5 ಕಿ.ಮೀ.) ಮಾರ್ಗ",
      },
      {
        en: "1 km + 1 km → Koojugodu Kattemane Tharavadu (5 km east to Ainekidu)",
        kn: "1 ಕಿ.ಮೀ. + 1 ಕಿ.ಮೀ. → ಕೂಜುಗೋಡು ಕಟ್ಟೆಮನೆ ತರವಾಡು (ಐನೆಕಿದು 5 ಕಿ.ಮೀ.)",
      },
    ],
  },
];

export const GALLERY_PHOTOS = [
  {
    id: "real-tharavadu",
    src: "",
    title: {
      en: "Koojugodu Kattemane Ancestral Tharavadu House",
      kn: "ಕೂಜುಗೋಡು ಕಟ್ಟೆಮನೆ ಮೂಲ ತರವಾಡು ಮನೆ",
    },
    category: { en: "Heritage", kn: "ಪರಂಪರೆ" },
  },
  {
    id: "real-sanctum-door",
    src: "",
    title: {
      en: "Sri Kenchambadevi Sanctum Doorway & Brass Bells",
      kn: "ಶ್ರೀ ಕೆಂಚಾಂಬದೇವಿ ಗರ್ಭಗುಡಿ ದ್ವಾರ",
    },
    category: { en: "Shrine", kn: "ಸನ್ನಿಧಿ" },
  },
  {
    id: "real-idol-darshan",
    src: "",
    title: {
      en: "Sri Kenchambadevi Murti & Tambila Offerings",
      kn: "ಶ್ರೀ ಕೆಂಚಾಂಬದೇವಿ ದರ್ಶನ ಹಾಗೂ ತಂಬಿಲ ಸೇವೆ",
    },
    category: { en: "Darshan", kn: "ದರ್ಶನ" },
  },
  {
    id: "real-idol-hibiscus",
    src: "",
    title: {
      en: "Hibiscus & Chrysanthemum Floral Alankara",
      kn: "ದಾಸವಾಳ ಹಾಗೂ ಶ್ಯಾಮಂತಿಗೆ ಹೂವಿನ ಅಲಂಕಾರ",
    },
    category: { en: "Alankara", kn: "ಅಲಂಕಾರ" },
  },
  {
    id: "real-idol-tulsi",
    src: "",
    title: {
      en: "Tulsi Garland & Festive Offerings Darshan",
      kn: "ತುಳಸಿ ಮಾಲೆ ಹಾಗೂ ವಿಶೇಷ ಪೂಜಾ ದರ್ಶನ",
    },
    category: { en: "Darshan", kn: "ದರ್ಶನ" },
  },
  {
    id: "shrine-view",
    src: "",
    title: {
      en: "Sri Kenchambadevi Shrine & Ancestral Compound",
      kn: "ಶ್ರೀ ಕೆಂಚಾಂಬದೇವಿ ದೈವಸ್ಥಾನ ಹಾಗೂ ತರವಾಡು ಆವರಣ",
    },
    category: { en: "Architecture", kn: "ಸನ್ನಿಧಿ" },
  },
  {
    id: "sringeri-blessings",
    src: "",
    title: {
      en: "Sri Sringeri Jagadguru Blessings & Tharavadu Banner",
      kn: "ಶ್ರೀ ಶೃಂಗೇರಿ ಜಗದ್ಗುರುಗಳ ಆಶೀರ್ವಾದ ಹಾಗೂ ತರವಾಡು ಚಿತ್ರ",
    },
    category: { en: "Lineage", kn: "ಗುರುಪರಂಪರೆ" },
  },
  {
    id: "history-record",
    src: "",
    title: {
      en: "Kutumbada Itihasa — Printed Heritage Record",
      kn: "ಕುಟುಂಬದ ಇತಿಹಾಸ — ಅಧಿಕೃತ ದಾಖಲೆ",
    },
    category: { en: "Archive", kn: "ದಾಖಲೆ" },
  },
  {
    id: "brahmakalasha-invite",
    src: "",
    title: {
      en: "2023 Pratishtha Brahmakalashotsava & Nadavali Programme",
      kn: "2023ರ ಪ್ರತಿಷ್ಠಾ ಬ್ರಹ್ಮಕಲಶೋತ್ಸವ ಹಾಗೂ ಧರ್ಮನಡಾವಳಿ ಪತ್ರಿಕೆ",
    },
    category: { en: "Archive", kn: "ಆಮಂತ್ರಣ" },
  },
];

export const BANK_UPI_PLACEHOLDER = {
  accountName: "Koojugodu Kattemane Tharavadu Trust (Regd.)",
  upiId: "[Update Official Trust UPI ID in trustData.ts]",
  bankName: "[Update Official Bank Name & Branch]",
  accountNumber: "[Update Trust Account Number]",
  ifsc: "[Update IFSC Code]",
};
