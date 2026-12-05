import {
  applyCommunityPresetToBiodata,
  type CommunityPresetId,
} from "@/lib/presets";
import type { BiodataData } from "@/lib/schema";
import { createSampleBiodata } from "@/lib/schema";

/**
 * Generates an original, warm editorial SVG portrait data-URI so sample cards
 * and template previews display a dignified illustrated portrait with zero external requests.
 */
export function createPortraitSvgDataUri(options: {
  skin: string;
  attire: string;
  accent: string;
  bg?: string;
  female?: boolean;
}): string {
  const { skin, attire, accent, bg = "#FAF4EA", female = false } = options;

  const hairBack = female
    ? `<path d="M58 96C58 56 80 38 110 38C140 38 162 56 162 96V158H58V96Z" fill="#2A2022"/>`
    : `<path d="M66 88C66 56 84 42 110 42C136 42 154 56 154 88C154 96 66 96 66 88Z" fill="#2A2022"/>`;

  const hairFront = female
    ? `<path d="M73 94C77 66 93 55 110 55C127 55 143 66 147 94C135 78 121 71 110 71C99 71 85 78 73 94Z" fill="${attire}" fill-opacity="0"/><path d="M73 94C77 66 93 55 110 55C127 55 143 66 147 94C135 78 121 71 110 71C99 71 85 78 73 94Z" fill="#2A2022"/><circle cx="110" cy="88" r="3" fill="${attire}"/>`
    : `<path d="M73 90C76 62 94 50 110 50C126 50 144 62 147 90C134 72 88 70 73 90Z" fill="#2A2022"/>`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 286" fill="none">
    <rect width="220" height="286" fill="${bg}"/>
    <circle cx="110" cy="96" r="68" fill="${accent}" fill-opacity="0.08"/>
    ${hairBack}
    <path d="M30 286C36 212 68 184 110 184C152 184 184 212 190 286H30Z" fill="${attire}"/>
    <path d="M84 187L110 226L136 187" stroke="#D8A748" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="96" y="142" width="28" height="44" rx="11" fill="${skin}"/>
    <ellipse cx="110" cy="106" rx="37" ry="44" fill="${skin}"/>
    ${hairFront}
    <circle cx="96" cy="106" r="3.4" fill="#2A2022"/>
    <circle cx="124" cy="106" r="3.4" fill="#2A2022"/>
    <path d="M100 126C105.5 131 114.5 131 120 126" stroke="#8C4A49" stroke-width="3.6" stroke-linecap="round"/>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export type ShowcaseVariant = "rajwadi" | "editorial" | "emerald";

export function getCommunitySampleBiodata(
  presetId?: CommunityPresetId | null,
  accentColor = "#7A1C28",
  secondaryColor = "#B88422"
): BiodataData {
  const base = createSampleBiodata();
  base.header.photo.dataUrl = createPortraitSvgDataUri({
    skin: "#ECC8AE",
    attire: accentColor,
    accent: secondaryColor,
  });

  if (!presetId || presetId === "hindu") {
    return presetId ? applyCommunityPresetToBiodata(base, "hindu") : base;
  }

  const presetApplied = applyCommunityPresetToBiodata(base, presetId);

  if (presetId === "muslim") {
    presetApplied.header.photo.shape = "arch";
    presetApplied.personal.fullName.value = "Dr. Zayd Farooq Siddiqui";
    presetApplied.personal.dob.value = "06 March 1997";
    presetApplied.personal.birthPlace.value = "Hyderabad, Telangana";
    presetApplied.personal.height.value = "5' 11\" (180 cm)";
    presetApplied.personal.bloodGroup.value = "A+";
    presetApplied.personal.motherTongue.value = "Urdu / English";
    presetApplied.personal.religion.value = "Islam";
    presetApplied.personal.caste.visible = false;
    presetApplied.personal.customFields = presetApplied.personal.customFields.filter(
      (cf) => !cf.label.toLowerCase().includes("smoker")
    );
    presetApplied.career.education.value =
      "MD (Internal Medicine), Osmania Medical College";
    presetApplied.career.occupation.value = "Consultant Physician";
    presetApplied.career.company.value = "Care Multi-Speciality Hospital";
    presetApplied.career.workLocation.value = "Hyderabad, Telangana";
    presetApplied.family.fatherName.value = "Janab Farooq Siddiqui";
    presetApplied.family.fatherOccupation.value = "Chartered Accountant";
    presetApplied.family.motherName.value = "Mrs. Shabana Siddiqui";
    presetApplied.family.motherOccupation.value = "School Principal";
    presetApplied.family.brothers.value = "1 Younger Brother (Software Engineer)";
    presetApplied.family.brothers.visible = true;
    presetApplied.family.sisters.value = "1 Elder Sister (Married, Doctor)";
    presetApplied.family.nativePlace.value = "Hyderabad, Telangana";
    presetApplied.preferences.summary.value =
      "Seeking an educated, compassionate, and family-oriented partner who values Deen, mutual respect, and warm companionship.";
    presetApplied.contact.guardianMobile.value = "+91 99490 12345 (Wali / Father)";
    presetApplied.contact.email.value = "siddiqui.family@example.com";
    presetApplied.contact.address.value = "Banjara Hills, Hyderabad — 500034";
    return presetApplied;
  }

  if (presetId === "christian") {
    presetApplied.personal.fullName.value = "Daniel Thomas Varghese";
    presetApplied.personal.dob.value = "22 September 1997";
    presetApplied.personal.birthPlace.value = "Kochi, Kerala";
    presetApplied.personal.height.value = "5' 10\" (178 cm)";
    presetApplied.personal.motherTongue.value = "Malayalam / English";
    presetApplied.personal.religion.value = "Christian";
    presetApplied.personal.caste.visible = false;
    presetApplied.career.education.value = "M.S. (Data Science), IISc Bengaluru";
    presetApplied.career.occupation.value = "Lead Machine Learning Engineer";
    presetApplied.career.company.value = " Meridian Cloud Labs";
    presetApplied.career.workLocation.value = "Bengaluru, Karnataka";
    presetApplied.family.fatherName.value = "Mr. Thomas Varghese";
    presetApplied.family.fatherOccupation.value = "Senior Marine Engineer";
    presetApplied.family.motherName.value = "Mrs. Annie Varghese";
    presetApplied.family.motherOccupation.value = "High School Vice Principal";
    presetApplied.family.sisters.value = "1 Younger Sister (Architect)";
    presetApplied.family.nativePlace.value = "Kottayam, Kerala";
    presetApplied.preferences.summary.value =
      "Looking for a God-fearing, kind-hearted, and educated partner who values faith, family warmth, and shared growth.";
    presetApplied.contact.guardianMobile.value = "+91 94471 12345 (Parents)";
    presetApplied.contact.email.value = "varghese.family@example.com";
    presetApplied.contact.address.value = "Panampilly Nagar, Kochi, Kerala";
    return presetApplied;
  }

  if (presetId === "jain") {
    presetApplied.personal.fullName.value = "Rohan Mahavir Shah";
    presetApplied.personal.dob.value = "11 November 1998";
    presetApplied.personal.birthPlace.value = "Ahmedabad, Gujarat";
    presetApplied.personal.motherTongue.value = "Gujarati";
    presetApplied.personal.religion.value = "Jain";
    presetApplied.personal.caste.value = "Shwetambar Jain";
    presetApplied.personal.gotra.value = "Kashyap";
    presetApplied.career.education.value = "Chartered Accountant (ICAI) & B.Com";
    presetApplied.career.occupation.value = "Associate Director — Corporate Finance";
    presetApplied.career.company.value = "Deloitte India";
    presetApplied.career.workLocation.value = "Mumbai, Maharashtra";
    presetApplied.family.fatherName.value = "Shri Mahavirbhai Shah";
    presetApplied.family.fatherOccupation.value = "Textile Export Business";
    presetApplied.family.motherName.value = "Smt. Kavita Shah";
    presetApplied.family.motherOccupation.value = "Homemaker";
    presetApplied.family.nativePlace.value = "Palanpur / Ahmedabad, Gujarat";
    presetApplied.contact.guardianMobile.value = "+91 98250 12345 (Father)";
    presetApplied.contact.email.value = "shah.family@example.com";
    presetApplied.contact.address.value = "Navrangpura, Ahmedabad, Gujarat";
    return presetApplied;
  }

  if (presetId === "sikh") {
    presetApplied.personal.fullName.value = "Gurpreet Singh Gill";
    presetApplied.personal.dob.value = "18 October 1997";
    presetApplied.personal.birthPlace.value = "Chandigarh";
    presetApplied.personal.height.value = "6' 0\" (183 cm)";
    presetApplied.personal.motherTongue.value = "Punjabi";
    presetApplied.personal.religion.value = "Sikh";
    presetApplied.personal.caste.value = "Jat Sikh (Gill)";
    presetApplied.career.education.value = "B.E. (Computer Engineering), Thapar Institute";
    presetApplied.career.occupation.value = "Engineering Manager";
    presetApplied.career.company.value = "Atlassian India";
    presetApplied.career.workLocation.value = "Bengaluru / Hybrid";
    presetApplied.family.fatherName.value = "Sardar Harjinder Singh Gill";
    presetApplied.family.fatherOccupation.value = "Retd. Chief Engineer, PWD";
    presetApplied.family.motherName.value = "Sardarni Kuldeep Kaur Gill";
    presetApplied.family.motherOccupation.value = "College Lecturer";
    presetApplied.family.nativePlace.value = "Ludhiana / Chandigarh, Punjab";
    presetApplied.contact.guardianMobile.value = "+91 98140 12345 (Father)";
    presetApplied.contact.email.value = "gill.family@example.com";
    presetApplied.contact.address.value = "Sector 35, Chandigarh";
    return presetApplied;
  }

  // buddhist
  presetApplied.personal.fullName.value = "Siddharth Prakash Jadhav";
  presetApplied.personal.dob.value = "04 May 1998";
  presetApplied.personal.birthPlace.value = "Pune, Maharashtra";
  presetApplied.personal.motherTongue.value = "Marathi";
  presetApplied.personal.religion.value = "Buddhist";
  presetApplied.personal.caste.visible = false;
  presetApplied.career.education.value = "MBA (Operations), Symbiosis (SIOM) & B.E.";
  presetApplied.career.occupation.value = "Supply Chain Program Manager";
  presetApplied.career.company.value = "Cummins India Ltd.";
  presetApplied.career.workLocation.value = "Pune, Maharashtra";
  presetApplied.family.fatherName.value = "Shri Prakash Jadhav";
  presetApplied.family.fatherOccupation.value = "Retd. Divisional Railway Officer";
  presetApplied.family.motherName.value = "Smt. Vandana Jadhav";
  presetApplied.family.motherOccupation.value = "Senior Nursing Officer";
  presetApplied.family.nativePlace.value = "Nagpur / Pune, Maharashtra";
  presetApplied.contact.guardianMobile.value = "+91 98220 12345 (Father)";
  presetApplied.contact.email.value = "jadhav.family@example.com";
  presetApplied.contact.address.value = "Kothrud, Pune, Maharashtra";
  return presetApplied;
}

export function getShowcaseBiodata(variant: ShowcaseVariant): {
  templateId: string;
  data: BiodataData;
} {
  if (variant === "rajwadi") {
    return {
      templateId: "rajwadi-zari",
      data: getCommunitySampleBiodata("hindu", "#7A1C28", "#B88422"),
    };
  }

  if (variant === "emerald") {
    return {
      templateId: "noor-emerald",
      data: getCommunitySampleBiodata("muslim", "#14523D", "#B5892E"),
    };
  }

  // editorial
  const base = createSampleBiodata();
  base.header.symbol = "kalash";
  base.header.mantra.value = "Shubham Bhavatu";
  base.header.heading.value = "MARRIAGE BIODATA";
  base.header.photo.dataUrl = createPortraitSvgDataUri({
    skin: "#E6BE9F",
    attire: "#3D4F43",
    accent: "#4C6454",
    bg: "#F6F7F4",
    female: true,
  });
  base.header.photo.shape = "rounded";

  base.personal.fullName.value = "Ananya Suresh Nair";
  base.personal.dob.value = "19 November 1999";
  base.personal.birthTime.visible = false;
  base.personal.birthPlace.value = "Kochi, Kerala";
  base.personal.height.value = "5' 5\" (165 cm)";
  base.personal.bloodGroup.value = "O+";
  base.personal.motherTongue.value = "Malayalam";
  base.personal.religion.value = "Hindu";
  base.personal.caste.visible = false;
  base.personal.gotra.visible = false;
  base.personal.rashi.visible = false;
  base.personal.nakshatra.value = "Rohini";
  base.personal.manglik.visible = false;

  base.career.education.value =
    "B.Arch, School of Planning & Architecture, New Delhi";
  base.career.occupation.value = "Lead Conservation Architect";
  base.career.company.value = "Studio Verve Architects";
  base.career.workLocation.value = "Mumbai, Maharashtra";
  base.career.income.value = "As per discussion";

  base.family.fatherName.value = "Mr. Suresh Nair";
  base.family.fatherOccupation.value = "Consulting Civil Engineer";
  base.family.motherName.value = "Dr. Meera Nair";
  base.family.motherOccupation.value = "Professor of Literature";
  base.family.brothers.value = "1 Elder Brother (Married, Dublin)";
  base.family.brothers.visible = true;
  base.family.sisters.visible = false;
  base.family.nativePlace.value = "Thrissur, Kerala";

  base.contact.guardianMobile.value = "+91 94470 12345 (Parents)";
  base.contact.email.value = "nair.family@example.com";
  base.contact.address.value = "Bandra West, Mumbai / Thrissur";

  return { templateId: "ivory-editorial", data: base };
}

const SAMPLE_HEADER_BY_LANGUAGE: Record<
  string,
  { mantra: string; heading: string; nikahMantra: string; nikahHeading: string }
> = {
  hi: {
    mantra: "|| श्री गणेशाय नमः ||",
    heading: "विवाह बायोडाटा",
    nikahMantra: "बिस्मिल्लाहिर रहमानिर रहीम",
    nikahHeading: "निकाह बायोडाटा",
  },
  mr: {
    mantra: "|| श्री गणेशाय नमः ||",
    heading: "विवाह परिचय पत्र",
    nikahMantra: "बिस्मिल्लाहिर रहमानिर रहीम",
    nikahHeading: "निकाह बायोडाटा",
  },
  ta: {
    mantra: "|| ஸ்ரீ கணேசாய நமஹ ||",
    heading: "திருமண பயோடேட்டா",
    nikahMantra: "பிஸ்மில்லாஹிர் ரஹ்மானிர் ரஹீம்",
    nikahHeading: "நிக்காஹ் பயோடேட்டா",
  },
  te: {
    mantra: "|| శ్రీ గణేశాయ నమః ||",
    heading: "వివాహ బయోడేటా",
    nikahMantra: "బిస్మిల్లాహిర్ రహ్మానిర్ రహీమ్",
    nikahHeading: "నికాహ్ బయోడేటా",
  },
  kn: {
    mantra: "|| ಶ್ರೀ ಗಣೇಶಾಯ ನಮಃ ||",
    heading: "ವಿವಾಹ ಬಯೋಡೇಟಾ",
    nikahMantra: "ಬಿಸ್ಮಿಲ್ಲಾಹಿರ್ ರಹ್ಮಾನಿರ್ ರಹೀಮ್",
    nikahHeading: "ನಿಕಾಹ್ ಬಯೋಡೇಟಾ",
  },
  bn: {
    mantra: "|| শ্রী গণেশায় নমঃ ||",
    heading: "বিবাহ বায়োডাটা",
    nikahMantra: "বিসমিল্লাহির রাহমানির রাহিম",
    nikahHeading: "নিকাহ বায়োডাটা",
  },
  gu: {
    mantra: "|| શ્રી ગણેશાય નમઃ ||",
    heading: "લગ્ન બાયોડેટા",
    nikahMantra: "બિસ્મિલ્લાહિર રહમાનિર રહીમ",
    nikahHeading: "નિકાહ બાયોડેટા",
  },
  pa: {
    mantra: "ੴ ਸਤਿਗੁਰ ਪ੍ਰਸਾਦਿ",
    heading: "ਵਿਆਹ ਬਾਇਓਡਾਟਾ",
    nikahMantra: "ਬਿਸਮਿੱਲਾਹ ਹਿਰ ਰਹਿਮਾਨ ਨਿਰ ਰਹੀਮ",
    nikahHeading: "ਨਿਕਾਹ ਬਾਇਓਡਾਟਾ",
  },
  ur: {
    mantra: "بسم اللہ الرحمٰن الرحیم",
    heading: "شادی بائیو ڈیٹا",
    nikahMantra: "بسم اللہ الرحمٰن الرحیم",
    nikahHeading: "نکاح بائیو ڈیٹا",
  },
};

export function localizeSampleBiodataHeader(
  data: BiodataData,
  language: string
): BiodataData {
  const localized = SAMPLE_HEADER_BY_LANGUAGE[language];
  if (!localized) return data;
  const isNikah = data.header.symbol === "crescent";
  return {
    ...data,
    header: {
      ...data.header,
      mantra: {
        ...data.header.mantra,
        value: isNikah ? localized.nikahMantra : localized.mantra,
      },
      heading: {
        ...data.header.heading,
        value: isNikah ? localized.nikahHeading : localized.heading,
      },
    },
  };
}

