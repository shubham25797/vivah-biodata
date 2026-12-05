import type { BiodataData, SacredSymbolType } from "@/lib/schema";

export type CommunityPresetId =
  | "hindu"
  | "muslim"
  | "christian"
  | "jain"
  | "sikh"
  | "buddhist";

export interface CommunityPresetConfig {
  id: CommunityPresetId;
  label: string;
  religionValue: string;
  symbol: SacredSymbolType;
  mantra: string;
  heading: string;
  recommendedTemplateId: string;
  showHoroscopeFields: {
    gotra: boolean;
    rashi: boolean;
    nakshatra: boolean;
    manglik: boolean;
  };
  starterCustomFields: {
    id: string;
    label: string;
    placeholderValue: string;
  }[];
  description: string;
}

export const COMMUNITY_PRESETS: Record<
  CommunityPresetId,
  CommunityPresetConfig
> = {
  hindu: {
    id: "hindu",
    label: "Hindu",
    religionValue: "Hindu",
    symbol: "ganesh",
    mantra: "|| Shree Ganeshay Namah ||",
    heading: "MARRIAGE BIODATA",
    recommendedTemplateId: "rajwadi-zari",
    showHoroscopeFields: {
      gotra: true,
      rashi: true,
      nakshatra: true,
      manglik: true,
    },
    starterCustomFields: [
      { id: "preset-hindu-kuldevta", label: "Kuldevta / Kuldevi", placeholderValue: "" },
    ],
    description:
      "Preloads Shree Ganesh symbol, Mantra, Gotra, Rashi, Nakshatra & Manglik fields with traditional Zari framing.",
  },
  muslim: {
    id: "muslim",
    label: "Muslim",
    religionValue: "Islam",
    symbol: "crescent",
    mantra: "Bismillahir Rahmanir Rahim",
    heading: "NIKAH BIODATA",
    recommendedTemplateId: "noor-emerald",
    showHoroscopeFields: {
      gotra: false,
      rashi: false,
      nakshatra: false,
      manglik: false,
    },
    starterCustomFields: [
      { id: "preset-muslim-sect", label: "Sect / Maslak", placeholderValue: "Sunni" },
      { id: "preset-muslim-deen", label: "Religious Practice", placeholderValue: "Observant, Regular in Salah" },
    ],
    description:
      "Preloads Crescent motif, Bismillah heading, Nikah Biodata title, Sect/Maslak rows, and hides astrological fields.",
  },
  christian: {
    id: "christian",
    label: "Christian",
    religionValue: "Christian",
    symbol: "cross",
    mantra: "Praise Be to God",
    heading: "MARRIAGE BIODATA",
    recommendedTemplateId: "ivory-cross-botanical",
    showHoroscopeFields: {
      gotra: false,
      rashi: false,
      nakshatra: false,
      manglik: false,
    },
    starterCustomFields: [
      { id: "preset-chr-denomination", label: "Denomination", placeholderValue: "Roman Catholic / CSI / Mar Thoma" },
      { id: "preset-chr-parish", label: "Home Parish / Church", placeholderValue: "" },
    ],
    description:
      "Preloads Cross motif, Denomination & Home Parish fields on serene botanical stationery, hiding Vedic astrology fields.",
  },
  jain: {
    id: "jain",
    label: "Jain",
    religionValue: "Jain",
    symbol: "jain",
    mantra: "|| Jai Jinendra ||",
    heading: "MARRIAGE BIODATA",
    recommendedTemplateId: "jain-swasti-minimal",
    showHoroscopeFields: {
      gotra: true,
      rashi: true,
      nakshatra: false,
      manglik: false,
    },
    starterCustomFields: [
      { id: "preset-jain-sect", label: "Sect (Sampradaya)", placeholderValue: "Shwetambar / Digambar" },
      { id: "preset-jain-diet", label: "Dietary Lifestyle", placeholderValue: "Pure Vegetarian / Jain Diet" },
    ],
    description:
      "Preloads Jai Jinendra blessing, Jain lotus emblem, Sampradaya (Digambar/Shwetambar) & dietary lifestyle fields.",
  },
  sikh: {
    id: "sikh",
    label: "Sikh",
    religionValue: "Sikh",
    symbol: "khanda",
    mantra: "Ik Onkar Satnam Waheguru",
    heading: "MARRIAGE BIODATA",
    recommendedTemplateId: "anand-saffron",
    showHoroscopeFields: {
      gotra: false,
      rashi: false,
      nakshatra: false,
      manglik: false,
    },
    starterCustomFields: [
      { id: "preset-sikh-turban", label: "Gursikh / Appearance", placeholderValue: "Turbaned / Keshdhari" },
      { id: "preset-sikh-biradari", label: "Sub-Community / Got", placeholderValue: "" },
    ],
    description:
      "Preloads Ik Onkar emblem, Anand Karaj heritage palette, Gursikh/Appearance field, and hides horoscope fields.",
  },
  buddhist: {
    id: "buddhist",
    label: "Buddhist",
    religionValue: "Buddhist",
    symbol: "dharma",
    mantra: "|| Namo Buddhaya ||",
    heading: "MARRIAGE BIODATA",
    recommendedTemplateId: "lotus-mandala",
    showHoroscopeFields: {
      gotra: false,
      rashi: false,
      nakshatra: false,
      manglik: false,
    },
    starterCustomFields: [
      { id: "preset-buddhist-tradition", label: "Tradition", placeholderValue: "Navayana / Theravada" },
    ],
    description:
      "Preloads Dharma Wheel motif, Namo Buddhaya blessing, lotus mandala design, and clean non-astrological fields.",
  },
};

/**
 * Applies a community preset non-destructively: updates sacred symbol, mantra,
 * heading, religion, horoscope visibility, and adds community-specific custom
 * fields without erasing any personal/career/family text the user already typed.
 */
export function applyCommunityPresetToBiodata(
  current: BiodataData,
  presetId: CommunityPresetId
): BiodataData {
  const preset = COMMUNITY_PRESETS[presetId];

  // Keep user's non-preset custom fields, replace prior preset-* fields cleanly
  const userCustomFields = current.personal.customFields.filter(
    (cf) => !cf.id.startsWith("preset-") || cf.value.trim().length > 0
  );

  const existingIds = new Set(userCustomFields.map((cf) => cf.id));
  const mergedCustoms = [...userCustomFields];

  for (const starter of preset.starterCustomFields) {
    if (!existingIds.has(starter.id)) {
      mergedCustoms.push({
        id: starter.id,
        label: starter.label,
        value: starter.placeholderValue,
        visible: true,
      });
    }
  }

  return {
    ...current,
    header: {
      ...current.header,
      symbol: preset.symbol,
      mantra: {
        value: preset.mantra,
        visible: true,
      },
      heading: {
        value: preset.heading,
        visible: true,
      },
    },
    personal: {
      ...current.personal,
      religion: {
        value: preset.religionValue,
        visible: true,
      },
      gotra: {
        ...current.personal.gotra,
        visible: preset.showHoroscopeFields.gotra,
      },
      rashi: {
        ...current.personal.rashi,
        visible: preset.showHoroscopeFields.rashi,
      },
      nakshatra: {
        ...current.personal.nakshatra,
        visible: preset.showHoroscopeFields.nakshatra,
      },
      manglik: {
        ...current.personal.manglik,
        visible: preset.showHoroscopeFields.manglik,
      },
      customFields: mergedCustoms,
    },
  };
}

export interface SeoLandingRouteConfig {
  slug: string;
  title: string;
  h1: string;
  subtitle: string;
  presetId?: CommunityPresetId;
  langCode?: string;
  templateId: string;
  highlights: string[];
  faqs: { q: string; a: string }[];
}

export const SEO_LANDING_ROUTES: SeoLandingRouteConfig[] = [
  {
    slug: "hindu-biodata-maker",
    title: "Hindu Marriage Biodata Maker Online Free (PDF & Word Alternative)",
    h1: "Free Hindu Marriage Biodata Maker",
    subtitle:
      "Create a traditional or modern one-page Hindu marriage biodata with Shree Ganesh / Om motifs, Gotra, Rashi, Nakshatra, and Manglik fields — ready to print on A4 or share on WhatsApp.",
    presetId: "hindu",
    langCode: "en",
    templateId: "rajwadi-zari",
    highlights: [
      "Original Shree Ganesh, Om & Kalash vector motifs",
      "Toggleable Gotra, Rashi, Nakshatra & Manglik rows",
      "Switch labels instantly to Hindi, Marathi, Gujarati, Tamil, Telugu & more",
    ],
    faqs: [
      {
        q: "Can I hide Gotra, Caste, or Manglik in my Hindu marriage biodata?",
        a: "Yes. Every astrological and community field has a one-click Show/Hide button so your family includes only what feels right.",
      },
      {
        q: "Can I download the Hindu biodata in Hindi or Marathi?",
        a: "Yes — switch the language selector to Hindi (हिन्दी) or Marathi (मराठी) inside the editor and export a crisp 300-DPI A4 PDF.",
      },
    ],
  },
  {
    slug: "muslim-biodata-maker",
    title: "Muslim Marriage / Nikah Biodata Maker Online Free (English & Urdu)",
    h1: "Free Muslim Nikah Biodata Maker",
    subtitle:
      "Craft a dignified, one-page Nikah biodata with Crescent & Bismillah headers, Sect/Maslak & religious practice fields, and full right-to-left Urdu support.",
    presetId: "muslim",
    langCode: "en",
    templateId: "noor-emerald",
    highlights: [
      "Regal Emerald & Antique Gold Mughal arch stationery",
      "Preloaded Bismillah heading, Sect/Maslak & Wali contact fields",
      "Supports both English and authentic RTL Urdu (اردو) labels",
    ],
    faqs: [
      {
        q: "Can I make a Nikah biodata without a photo?",
        a: "Yes. You can hide the portrait photo with a single toggle or choose our dedicated Shubhlekha No-Photo layout.",
      },
      {
        q: "Does it support Urdu script?",
        a: "Yes — selecting Urdu flips the biodata layout cleanly to right-to-left (RTL) with Nastaliq typography.",
      },
    ],
  },
  {
    slug: "christian-biodata-maker",
    title: "Christian Marriage Biodata Format Online Free — PDF & WhatsApp",
    h1: "Free Christian Marriage Biodata Maker",
    subtitle:
      "Design a graceful Christian matrimonial biodata featuring Cross & olive botanical motifs, Denomination, and Home Parish fields — 100% private with zero watermark.",
    presetId: "christian",
    langCode: "en",
    templateId: "ivory-cross-botanical",
    highlights: [
      "Serene Ivory & Slate-Navy botanical frames with Cross emblem",
      "Includes Denomination & Home Parish / Church fields out of the box",
      "Cleanly omits irrelevant astrological fields",
    ],
    faqs: [
      {
        q: "Which Christian denominations are supported?",
        a: "All denominations — Roman Catholic, Syro-Malabar, Jacobite, Mar Thoma, CSI, CNI, Protestant, and Born Again — can be typed freely or customized.",
      },
    ],
  },
  {
    slug: "jain-biodata-maker",
    title: "Jain Marriage Biodata Maker Online Free — Shwetambar & Digambar",
    h1: "Free Jain Marriage Biodata Maker",
    subtitle:
      "Create an elegant Jain marriage biodata with Jai Jinendra header, Sampradaya (Digambar / Shwetambar), Gotra, and Dietary Lifestyle fields.",
    presetId: "jain",
    langCode: "en",
    templateId: "jain-swasti-minimal",
    highlights: [
      "Auspicious Jain emblem & Jai Jinendra header",
      "Preloaded Sampradaya & Jain dietary lifestyle fields",
      "Available in English, Hindi, Gujarati, and Marathi",
    ],
    faqs: [
      {
        q: "Can I customize fields for Shwetambar or Digambar family traditions?",
        a: "Yes — the Jain preset includes a Sampradaya row and lets you add unlimited custom fields in every section.",
      },
    ],
  },
  {
    slug: "sikh-biodata-maker",
    title: "Sikh Marriage Biodata Maker Online Free (English & Punjabi Gurmukhi)",
    h1: "Free Sikh Marriage Biodata Maker",
    subtitle:
      "Create a warm, respectful Sikh matrimonial biodata with Ik Onkar Satnam blessing, Gursikh/Turbaned details, and instant English or Punjabi (ਪੰਜਾਬੀ) labels.",
    presetId: "sikh",
    langCode: "en",
    templateId: "anand-saffron",
    highlights: [
      "Ik Onkar emblem & festive Anand Heritage palette",
      "Supports Punjabi (Gurmukhi) & English labels seamlessly",
      "Includes Gursikh / Keshdhari & family roots fields",
    ],
    faqs: [
      {
        q: "Can I switch the biodata headings into Punjabi?",
        a: "Yes — select Punjabi (ਪੰਜਾਬੀ) in the editor to translate all section and field labels into Gurmukhi instantly.",
      },
    ],
  },
  {
    slug: "buddhist-biodata-maker",
    title: "Buddhist Marriage Biodata Maker Online Free — Namo Buddhaya Format",
    h1: "Free Buddhist Marriage Biodata Maker",
    subtitle:
      "Create a clean, dignified Buddhist marriage biodata with Dharma Wheel emblem, Namo Buddhaya header, and English, Marathi, or Hindi support.",
    presetId: "buddhist",
    langCode: "en",
    templateId: "lotus-mandala",
    highlights: [
      "Original 8-spoke Dharma Wheel SVG motif & Namo Buddhaya header",
      "Instant Marathi (मराठी), Hindi (हिन्दी) & English labels",
      "Zero watermarks, zero login, 100% private in your browser",
    ],
    faqs: [
      {
        q: "Does this support Marathi Buddhist (Jai Bhim / Namo Buddhaya) headers?",
        a: "Yes — you can customize the header blessing freely and switch all labels to Marathi in one click.",
      },
    ],
  },
  {
    slug: "hindi-biodata-maker",
    title: "Hindi Marriage Biodata Maker Online Free — शादी का बायोडाटा बनाएं",
    h1: "Free Hindi Marriage Biodata Maker (हिन्दी बायोडाटा)",
    subtitle:
      "Create a print-ready marriage biodata with crisp Devanagari Hindi headings (व्यक्तिगत विवरण, पारिवारिक विवरण) in minutes — no login, no watermark.",
    presetId: "hindu",
    langCode: "hi",
    templateId: "rajwadi-zari",
    highlights: [
      "Native Noto Sans Devanagari typography for razor-sharp matras",
      "12 traditional & modern A4 frames",
      "Instant 300-DPI PDF & WhatsApp image download",
    ],
    faqs: [
      {
        q: "क्या बायोडाटा डाउनलोड करने पर कोई वॉटरमार्क आता है?",
        a: "नहीं, VivahBiodata पर सभी PDF, PNG और JPG डाउनलोड पूरी तरह निःशुल्क और बिना किसी वॉटरमार्क के हैं।",
      },
    ],
  },
  {
    slug: "marathi-biodata-maker",
    title: "Marathi Marriage Biodata Maker Free — लग्नासाठी मराठी बायोडाटा (परिचय पत्र)",
    h1: "Free Marathi Marriage Biodata Maker (मराठी परिचय पत्र)",
    subtitle:
      "Create an authentic Marathi Parichay Patra with गोत्र/देवक, रास, नक्षत्र, कुलदैवत and clean Devanagari labels — ready for A4 print & WhatsApp.",
    presetId: "hindu",
    langCode: "mr",
    templateId: "rajwadi-zari",
    highlights: [
      "Idiomatic Marathi labels (वैयक्तिक माहिती, कौटुंबिक माहिती, मूळ गाव)",
      "Add custom fields like कुलदैवत, देवक, or मामाचे नाव",
      "100% private on your phone or laptop",
    ],
    faqs: [
      {
        q: "मी मराठीत नाव आणि माहिती टाईप करू शकतो का?",
        a: "होय, तुम्ही तुमच्या फोनच्या मराठी कीबोर्डने सर्व माहिती मराठीत किंवा इंग्रजीत सहज भरू शकता.",
      },
    ],
  },
  {
    slug: "tamil-biodata-maker",
    title: "Tamil Marriage Biodata Maker Online Free — திருமண பயோடேட்டா",
    h1: "Free Tamil Marriage Biodata Maker (தமிழ் பயோடேட்டா)",
    subtitle:
      "Craft a traditional South Indian Kanchipuram-border or modern marriage biodata in Tamil or English with இராசி, நட்சத்திரம், and கோத்திரம் fields.",
    presetId: "hindu",
    langCode: "ta",
    templateId: "temple-gopuram",
    highlights: [
      "Dakshin Silk Kanchipuram zari temple-rekku border template",
      "Crisp Noto Sans Tamil script rendering",
      "Works across Hindu, Christian & Muslim Tamil families",
    ],
    faqs: [
      {
        q: "Can I use the Kanchipuram temple border in English or Tamil?",
        a: "Yes! Switch freely between Tamil (தமிழ்) and English labels at any time without losing your typed details.",
      },
    ],
  },
  {
    slug: "telugu-biodata-maker",
    title: "Telugu Marriage Biodata Maker Online Free — పెళ్లి బయోడేటా",
    h1: "Free Telugu Marriage Biodata Maker (తెలుగు బయోడేటా)",
    subtitle:
      "Design a clean one-page Telugu marriage biodata with రాశి, నక్షత్రం, గోత్రం, and family details — instant A4 PDF & WhatsApp export.",
    presetId: "hindu",
    langCode: "te",
    templateId: "temple-gopuram",
    highlights: [
      "Accurate Noto Sans Telugu font shaping",
      "12 heirloom & modern vector templates",
      "Hide or customize any field in one tap",
    ],
    faqs: [
      {
        q: "Is login required to download my Telugu marriage biodata?",
        a: "No login or phone verification is ever required. Create and download immediately for free.",
      },
    ],
  },
  {
    slug: "kannada-biodata-maker",
    title: "Kannada Marriage Biodata Maker Online Free — ಮದುವೆ ಬಯೋಡೇಟಾ",
    h1: "Free Kannada Marriage Biodata Maker (ಕನ್ನಡ ಬಯೋಡೇಟಾ)",
    subtitle:
      "Create a graceful Kannada marriage biodata online with ರಾಶಿ, ನಕ್ಷತ್ರ, ಗೋತ್ರ, and crisp A4 PDF export — zero watermark.",
    presetId: "hindu",
    langCode: "kn",
    templateId: "temple-gopuram",
    highlights: [
      "Native Kannada script labels & traditional silk borders",
      "Mobile-first editor with portrait photo cropper",
      "Private local browser autosave",
    ],
    faqs: [
      {
        q: "Can I share the downloaded biodata directly on WhatsApp?",
        a: "Yes — tap 'Share via WhatsApp' on your phone to send a sharp, high-resolution image directly to family.",
      },
    ],
  },
  {
    slug: "bengali-biodata-maker",
    title: "Bengali Marriage Biodata Maker Online Free — বিয়ের বায়োডাটা",
    h1: "Free Bengali Marriage Biodata Maker (বাংলা বায়োডাটা)",
    subtitle:
      "Craft an elegant Bengali matrimonial biodata with রাশি, গোত্র, আদি নিবাস, and crisp Bengali or English typography.",
    presetId: "hindu",
    langCode: "bn",
    templateId: "lotus-mandala",
    highlights: [
      "Clean Noto Sans Bengali script support",
      "Festive Sindoor Maroon, Lotus & Modern Editorial layouts",
      "Print-ready A4 PDF in under 5 minutes",
    ],
    faqs: [
      {
        q: "Can I add custom Bengali family fields like Gana or Pravara?",
        a: "Yes — click 'Add Custom Field' in any section to include Gana, Pravara, or ancestral roots.",
      },
    ],
  },
  {
    slug: "gujarati-biodata-maker",
    title: "Gujarati Marriage Biodata Maker Online Free — લગ્ન બાયોડેટા",
    h1: "Free Gujarati Marriage Biodata Maker (ગુજરાતી બાયોડેટા)",
    subtitle:
      "Create a polished Gujarati marriage biodata with જ્ઞાતિ, ગોત્ર, મૂળ વતન, and मोसाळ (Mosal) custom fields — free A4 PDF & PNG download.",
    presetId: "hindu",
    langCode: "gu",
    templateId: "rajwadi-zari",
    highlights: [
      "Crisp Gujarati script labels (વ્યક્તિગત વિગતો, કૌટુંબિક વિગતો)",
      "Works wonderfully for both Hindu and Jain Gujarati families",
      "Add custom Mosal (મોસાળ) details in one click",
    ],
    faqs: [
      {
        q: "Can I add Mosal (maternal family) details in a Gujarati biodata?",
        a: "Yes! Use 'Add Custom Field' inside Family Details to add Mosal / Mama's name and native town.",
      },
    ],
  },
  {
    slug: "punjabi-biodata-maker",
    title: "Punjabi Marriage Biodata Maker Online Free — ਵਿਆਹ ਲਈ ਬਾਇਓਡਾਟਾ",
    h1: "Free Punjabi Marriage Biodata Maker (ਪੰਜਾਬੀ ਬਾਇਓਡਾਟਾ)",
    subtitle:
      "Design a warm Punjabi matrimonial biodata in Gurmukhi or English for Sikh and Punjabi Hindu families — 300-DPI A4 PDF & WhatsApp ready.",
    presetId: "sikh",
    langCode: "pa",
    templateId: "anand-saffron",
    highlights: [
      "Authentic Gurmukhi script labels & Ik Onkar / Ganesh motifs",
      "Custom Got / Pind / NRI residence rows",
      "No login, no watermark, 100% private",
    ],
    faqs: [
      {
        q: "Can NRI Punjabi families list international phone numbers and cities?",
        a: "Yes — international country codes (+1, +44, +61) and overseas cities are supported cleanly.",
      },
    ],
  },
  {
    slug: "urdu-biodata-maker",
    title: "Urdu Nikah Biodata Maker Online Free — شادی / نکاح بائیو ڈیٹا",
    h1: "Free Urdu Marriage & Nikah Biodata Maker (اردو بائیو ڈیٹا)",
    subtitle:
      "Create a graceful right-to-left (RTL) Urdu Nikah biodata with Noto Nastaliq Urdu typography, Crescent motif, and Emerald & Gold arch framing.",
    presetId: "muslim",
    langCode: "ur",
    templateId: "noor-emerald",
    highlights: [
      "True Right-to-Left (RTL) layout & Noto Nastaliq Urdu font",
      "Bismillah header & customizable Maslak / Wali fields",
      "Crisp vector PDF & PNG export without broken ligatures",
    ],
    faqs: [
      {
        q: "Does Urdu text render properly when exported to PDF?",
        a: "Yes — because VivahBiodata renders using your browser's native HarfBuzz shaping engine at 300 DPI, Urdu Nastaliq ligatures stay crisp and connected.",
      },
    ],
  },
];

export function getSeoRouteBySlug(slug: string): SeoLandingRouteConfig | undefined {
  return SEO_LANDING_ROUTES.find((r) => r.slug === slug);
}
