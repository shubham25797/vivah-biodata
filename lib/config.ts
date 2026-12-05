export const SITE_CONFIG = {
  brandName: "VivahBiodata",
  tagline: "Thoughtfully crafted marriage biodata for Indian families",
  description:
    "Create a dignified, print-ready one-page marriage biodata online for free. Choose from 12 heirloom templates, preview live in 10 Indian languages, and download A4 PDF, JPG, or PNG — no login, no watermark.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://vivahbiodata.com",
  /**
   * Monetization toggle:
   * When false, all templates and high-DPI PDF/JPG/PNG downloads are 100% free.
   * Structured so a Razorpay/Stripe checkout gate can plug in without refactoring the editor.
   */
  PAID_DOWNLOADS: false,
  supportEmail: "hello@vivahbiodata.com",
} as const;

export const NAV_LINKS = [
  { href: "/templates", label: "Templates" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/faqs", label: "FAQs" },
  { href: "/blog", label: "Guides" },
] as const;

export const SUPPORTED_LANGUAGES = [
  { code: "en", name: "English", nativeName: "English", dir: "ltr" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी", dir: "ltr" },
  { code: "mr", name: "Marathi", nativeName: "मराठी", dir: "ltr" },
  { code: "ta", name: "Tamil", nativeName: "தமிழ்", dir: "ltr" },
  { code: "te", name: "Telugu", nativeName: "తెలుగు", dir: "ltr" },
  { code: "kn", name: "Kannada", nativeName: "ಕನ್ನಡ", dir: "ltr" },
  { code: "bn", name: "Bengali", nativeName: "বাংলা", dir: "ltr" },
  { code: "gu", name: "Gujarati", nativeName: "ગુજરાતી", dir: "ltr" },
  { code: "pa", name: "Punjabi", nativeName: "ਪੰਜਾਬੀ", dir: "ltr" },
  { code: "ur", name: "Urdu", nativeName: "اردو", dir: "rtl" },
] as const;

export const COMMUNITIES = [
  { id: "hindu", label: "Hindu", slug: "hindu-biodata-maker" },
  { id: "muslim", label: "Muslim", slug: "muslim-biodata-maker" },
  { id: "christian", label: "Christian", slug: "christian-biodata-maker" },
  { id: "jain", label: "Jain", slug: "jain-biodata-maker" },
  { id: "sikh", label: "Sikh", slug: "sikh-biodata-maker" },
  { id: "buddhist", label: "Buddhist", slug: "buddhist-biodata-maker" },
] as const;

export const HOME_FAQS: { q: string; a: string }[] = [
  {
    q: "Is VivahBiodata completely free? Will there be a watermark on my PDF?",
    a: "Yes — all 12 templates and high-resolution A4 PDF, PNG, and JPG downloads are 100% free with zero watermarks and no mandatory login or phone number verification.",
  },
  {
    q: "Is my family's personal data and photo private?",
    a: "Completely private. VivahBiodata runs 100% inside your browser. Your personal details, family information, contact numbers, and uploaded portrait never leave your device or touch any external server.",
  },
  {
    q: "Can I hide caste, income, horoscope, or photo fields?",
    a: "Yes. Every optional field — including photo, caste/gotra, horoscope/rashi, annual income, and phone numbers — has a one-click eye toggle to hide it cleanly, and you can rename any label or add custom fields.",
  },
  {
    q: "Which Indian languages are supported?",
    a: "You can switch your biodata labels and website interface between English, Hindi (हिन्दी), Marathi (मराठी), Tamil (தமிழ்), Telugu (తెలుగు), Kannada (ಕನ್ನಡ), Bengali (বাংলা), Gujarati (ગુજરાતી), Punjabi (ਪੰਜਾਬੀ), and Urdu (اردو — full right-to-left layout).",
  },
  {
    q: "Will my biodata print cleanly on standard A4 paper and look sharp on WhatsApp?",
    a: "Yes. Every template is engineered on an exact 210 × 297 mm A4 canvas and exported at 300 DPI print resolution, so both home/shop prints and WhatsApp forwards stay razor-sharp.",
  },
];

