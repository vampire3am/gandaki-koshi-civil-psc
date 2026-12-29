export interface SubjectSeed {
  slug: string;
  nameEn: string;
  nameNe: string;
  category: "technical" | "drawing_geology" | "gk_current" | "public_management";
  levels: string[];
  provinces: string[];
  paperCoverage: string[];
  weightage5th: number;
  weightage4th: number;
  summaryEn: string;
  summaryNe: string;
  sortOrder: number;
}

export const SUBJECTS_SEED: SubjectSeed[] = [
  {
    slug: "survey",
    nameEn: "Survey",
    nameNe: "सर्वेक्षण (Survey)",
    category: "technical",
    levels: ["5th", "4th"],
    provinces: ["gandaki", "koshi"],
    paperCoverage: ["paper1", "paper2", "tick"],
    weightage5th: 10,
    weightage4th: 12,
    summaryEn:
      "Chain & compass surveying, leveling, plane table, theodolite traversing, tacheometry, curves, contouring, and Total Station/GPS.",
    summaryNe:
      "चेन र कम्पास सर्वे, लेभलिङ, प्लेन टेबल, थियोडोलाइट ट्राभर्सिङ, ट्याकियोमेट्री, कर्भ, कन्टूरिङ र टोटल स्टेशन।",
    sortOrder: 1,
  },
  {
    slug: "c-material",
    nameEn: "C. Material",
    nameNe: "निर्माण सामग्री (C. Material)",
    category: "technical",
    levels: ["5th", "4th"],
    provinces: ["gandaki", "koshi"],
    paperCoverage: ["paper1", "paper2", "tick"],
    weightage5th: 8,
    weightage4th: 10,
    summaryEn:
      "Bricks, stones, lime, OPC/PPC cement, aggregates, concrete, timber, reinforcing steel, bitumen, and Nepal Standard (NS) quality tests.",
    summaryNe:
      "इँटा, ढुङ्गा, चुन, सिमेन्ट (OPC/PPC), एग्रिगेट, कंक्रिट, काठ, डन्डी, बिटुमेन र गुणस्तर परीक्षण।",
    sortOrder: 2,
  },
  {
    slug: "c-management",
    nameEn: "C. Management",
    nameNe: "निर्माण व्यवस्थापन (C. Management)",
    category: "technical",
    levels: ["5th", "4th"],
    provinces: ["gandaki", "koshi"],
    paperCoverage: ["paper1", "paper2", "tick"],
    weightage5th: 8,
    weightage4th: 6,
    summaryEn:
      "Project planning, Bar charts, CPM & PERT network scheduling, site layout, equipment, safety, quality assurance, and contract administration.",
    summaryNe:
      "आयोजना योजना, बार चार्ट, CPM/PERT नेटवर्क, साइट व्यवस्थापन, निर्माण उपकरण, सुरक्षा र ठेक्का प्रशासन।",
    sortOrder: 3,
  },
  {
    slug: "building",
    nameEn: "Building",
    nameNe: "भवन निर्माण प्रविधि (Building)",
    category: "technical",
    levels: ["5th", "4th"],
    provinces: ["gandaki", "koshi"],
    paperCoverage: ["paper1", "paper2", "tick"],
    weightage5th: 9,
    weightage4th: 12,
    summaryEn:
      "Shallow & deep foundations, stone/brick masonry, DPC, lintels, arches, staircases, roofing, plastering, and NBC 105/205 seismic detailing.",
    summaryNe:
      "जग, गारो, डीपीसी, लिन्टेल, आर्च, भर्‍याङ, छत, प्लास्टर र राष्ट्रिय भवन संहिता (NBC 105/205) भूकम्प प्रतिरोधी निर्माण।",
    sortOrder: 4,
  },
  {
    slug: "soil",
    nameEn: "Soil",
    nameNe: "माटो यान्त्रिकी (Soil Mechanics)",
    category: "technical",
    levels: ["5th", "4th"],
    provinces: ["gandaki", "koshi"],
    paperCoverage: ["paper1", "paper2", "tick"],
    weightage5th: 8,
    weightage4th: 6,
    summaryEn:
      "Phase relationships, Atterberg limits, permeability, compaction (Proctor), consolidation, shear strength, Terzaghi bearing capacity, and earth pressure.",
    summaryNe:
      "माटोको सूचकांक गुण, एटरबर्ग लिमिट, पारगम्यता, कम्प्याक्सन, कन्सोलिडेसन, सियर स्ट्रेन्थ र बियरिङ क्यापासिटी।",
    sortOrder: 5,
  },
  {
    slug: "hydraulic",
    nameEn: "Hydraulic",
    nameNe: "हाइड्रोलिक्स (Hydraulics)",
    category: "technical",
    levels: ["5th", "4th"],
    provinces: ["gandaki", "koshi"],
    paperCoverage: ["paper1", "paper2", "tick"],
    weightage5th: 8,
    weightage4th: 6,
    summaryEn:
      "Fluid properties, hydrostatics, buoyancy, Bernoulli's equation, venturimeter, notches/weirs, pipe losses, open-channel Manning/Chezy flow, and hydraulic jump.",
    summaryNe:
      "तरल पदार्थका गुण, हाइड्रोस्ट्याटिक्स, बर्नोली प्रमेय, भेन्चुरिमिटर, नच/वेयर, पाइप लस र खुला नहर प्रवाह।",
    sortOrder: 6,
  },
  {
    slug: "rcc",
    nameEn: "RCC",
    nameNe: "आर.सी.सी. संरचना (RCC)",
    category: "technical",
    levels: ["5th", "4th"],
    provinces: ["gandaki", "koshi"],
    paperCoverage: ["paper1", "paper2", "tick"],
    weightage5th: 9,
    weightage4th: 7,
    summaryEn:
      "IS 456 Limit State & Working Stress design, singly/doubly reinforced beams, shear, development length, one-way/two-way slabs, columns, and isolated footings.",
    summaryNe:
      "IS 456 अनुसार लिमिट स्टेट र वर्किङ स्ट्रेस डिजाइन, बिम, सियर, डेभलपमेन्ट लेन्थ, स्ल्याब, कोलम र फुटिङ।",
    sortOrder: 7,
  },
  {
    slug: "mos",
    nameEn: "MOS",
    nameNe: "संरचना यान्त्रिकी (MOS)",
    category: "technical",
    levels: ["5th", "4th"],
    provinces: ["gandaki", "koshi"],
    paperCoverage: ["paper1", "paper2", "tick"],
    weightage5th: 8,
    weightage4th: 6,
    summaryEn:
      "Stress-strain, elastic constants, SFD & BMD, bending & shear stress distribution, torsion in shafts, beam deflection, Euler buckling, and pin-jointed trusses.",
    summaryNe:
      "स्ट्रेस-स्ट्रेन, इलास्टिक कन्स्ट्यान्ट, SFD र BMD, बेन्डिङ/सियर स्ट्रेस, टोर्सन, डिफ्लेक्सन र ट्रस विश्लेषण।",
    sortOrder: 8,
  },
  {
    slug: "estimate",
    nameEn: "Estimate",
    nameNe: "लागत अनुमान तथा मूल्याङ्कन (Estimate)",
    category: "technical",
    levels: ["5th", "4th"],
    provinces: ["gandaki", "koshi"],
    paperCoverage: ["paper1", "paper2", "tick"],
    weightage5th: 10,
    weightage4th: 12,
    summaryEn:
      "Units of measurement, long/short wall & centerline methods, earthwork quantities, Nepal DoR/DUDBC rate analysis norms, BBS, valuation, MB & running bills.",
    summaryNe:
      "नापका एकाइ, लामो-छोटो पर्खाल र सेन्टरलाइन विधि, दर विश्लेषण (Norms), BBS, मूल्याङ्कन र नापी किताब (MB)।",
    sortOrder: 9,
  },
  {
    slug: "highway",
    nameEn: "Highway",
    nameNe: "सडक तथा यातायात (Highway)",
    category: "technical",
    levels: ["5th", "4th"],
    provinces: ["gandaki", "koshi"],
    paperCoverage: ["paper1", "paper2", "tick"],
    weightage5th: 9,
    weightage4th: 10,
    summaryEn:
      "Nepal Road Standard 2070 classification, SSD/OSD, camber, super-elevation, extra widening, flexible/rigid pavements, hill road retaining walls, and drainage.",
    summaryNe:
      "नेपाल सडक मापदण्ड २०७०, साइट डिस्ट्यान्स, क्याम्बर, सुपर-इलिभेसन, पेभमेन्ट डिजाइन, पहाडी सडक र ढल निकास।",
    sortOrder: 10,
  },
  {
    slug: "irrigation",
    nameEn: "Irrigation",
    nameNe: "सिँचाइ इन्जिनियरिङ (Irrigation)",
    category: "technical",
    levels: ["5th", "4th"],
    provinces: ["gandaki", "koshi"],
    paperCoverage: ["paper1", "paper2", "tick"],
    weightage5th: 7,
    weightage4th: 7,
    summaryEn:
      "Duty, delta, base period, crop water requirements, Kennedy/Lacey canal design, canal lining, diversion headworks, cross-drainage works, and Nepal FMIS.",
    summaryNe:
      "ड्युटी, डेल्टा, बेस पिरियड, केनेडी/लेसी नहर डिजाइन, हेडवर्क्स, क्रस-ड्रेनेज र नेपालको सिँचाइ प्रणाली।",
    sortOrder: 11,
  },
  {
    slug: "water-supply",
    nameEn: "Water Supply",
    nameNe: "खानेपानी तथा सरसफाइ (Water Supply)",
    category: "technical",
    levels: ["5th", "4th"],
    provinces: ["gandaki", "koshi"],
    paperCoverage: ["paper1", "paper2", "tick"],
    weightage5th: 8,
    weightage4th: 9,
    summaryEn:
      "Water demand & population forecasting, gravity hill schemes, NDWQS 2079 standards, treatment units (sedimentation, filtration, chlorination), sewers & septic tanks.",
    summaryNe:
      "खानेपानी माग, जनसंख्या प्रक्षेपण, पहाडी ग्राभिटी प्रणाली, NDWQS २०७९ मापदण्ड, शुद्धीकरण, ढल र सेप्टिक ट्याङ्क।",
    sortOrder: 12,
  },
  {
    slug: "drawing",
    nameEn: "Drawing",
    nameNe: "इन्जिनियरिङ ड्रइङ (Drawing)",
    category: "drawing_geology",
    levels: ["4th", "5th"],
    provinces: ["gandaki", "koshi"],
    paperCoverage: ["paper1", "paper2", "tick"],
    weightage5th: 5,
    weightage4th: 15,
    summaryEn:
      "First/third angle orthographic projection, isometric views, building plan-elevation-section, lintel/chajja/stair detailing, road/canal cross-sections, and scales.",
    summaryNe:
      "अर्थोग्राफिक र आइसोमेट्रिक प्रोजेक्सन, भवनको प्लान-इलिभेसन-सेक्सन, सडक/नहर क्रस-सेक्सन र स्केल नियम (चौथो तहका लागि विशेष)।",
    sortOrder: 13,
  },
  {
    slug: "geology",
    nameEn: "Geology",
    nameNe: "इन्जिनियरिङ भूगर्भशास्त्र (Geology)",
    category: "drawing_geology",
    levels: ["5th", "4th"],
    provinces: ["gandaki", "koshi"],
    paperCoverage: ["paper1", "paper2", "tick"],
    weightage5th: 5,
    weightage4th: 4,
    summaryEn:
      "Igneous, sedimentary & metamorphic rocks, folds/faults/joints, Nepal Himalayan thrust zones (MBT/MCT/MFT), landslide mitigation, and dam/tunnel geology.",
    summaryNe:
      "चट्टानका प्रकार, फोल्ड/फल्ट/जोइन्ट, नेपालको हिमाली भू-बनोट (MFT/MBT/MCT), पहिरो रोकथाम र सुरुङ भूगर्भ।",
    sortOrder: 14,
  },
  {
    slug: "gk",
    nameEn: "GK",
    nameNe: "सामान्य ज्ञान (General Knowledge)",
    category: "gk_current",
    levels: ["5th", "4th"],
    provinces: ["gandaki", "koshi"],
    paperCoverage: ["paper1", "tick"],
    weightage5th: 10,
    weightage4th: 10,
    summaryEn:
      "Nepal & Gandaki/Koshi provincial geography, major rivers, mountains, districts, history, culture, and Constitution of Nepal 2072.",
    summaryNe:
      "नेपाल तथा गण्डकी र कोशी प्रदेशको भूगोल, नदी, हिमाल, जिल्ला, इतिहास, संस्कृति र नेपालको संविधान २०७२।",
    sortOrder: 15,
  },
  {
    slug: "past-yojana",
    nameEn: "Past Yojana",
    nameNe: "आवधिक योजना (Past & 16th Yojana)",
    category: "gk_current",
    levels: ["5th", "4th"],
    provinces: ["gandaki", "koshi"],
    paperCoverage: ["paper1", "tick"],
    weightage5th: 4,
    weightage4th: 4,
    summaryEn:
      "Nepal's 1st to 15th Periodic Plans, 16th Plan (2081/82–2085/86 BS) macro targets, and Gandaki & Koshi Province periodic development plans.",
    summaryNe:
      "नेपालको प्रथमदेखि १५औँ र १६औँ आवधिक योजना (२०८१/८२–२०८५/८६), आर्थिक लक्ष्य र गण्डकी/कोशी प्रादेशिक योजना।",
    sortOrder: 16,
  },
  {
    slug: "bigyan",
    nameEn: "Bigyan",
    nameNe: "विज्ञान र प्रविधि (Bigyan)",
    category: "gk_current",
    levels: ["5th", "4th"],
    provinces: ["gandaki", "koshi"],
    paperCoverage: ["paper1", "tick"],
    weightage5th: 4,
    weightage4th: 4,
    summaryEn:
      "Applied physics, chemistry, biology in everyday life, renewable energy, climate resilience, and e-governance / GIS technologies.",
    summaryNe:
      "दैनिक जीवनमा विज्ञान (भौतिक, रसायन, जीव विज्ञान), नवीकरणीय ऊर्जा, जलवायु परिवर्तन र डिजिटल प्रविधि।",
    sortOrder: 17,
  },
  {
    slug: "swasthya",
    nameEn: "Swasthya",
    nameNe: "स्वास्थ्य तथा सरसफाइ (Swasthya)",
    category: "gk_current",
    levels: ["5th", "4th"],
    provinces: ["gandaki", "koshi"],
    paperCoverage: ["paper1", "tick"],
    weightage5th: 3,
    weightage4th: 3,
    summaryEn:
      "Public health fundamentals, water-borne diseases, WASH & sanitation indicators, nutrition, and national/provincial health policies in Nepal.",
    summaryNe:
      "जनस्वास्थ्य, पानीजन्य रोग, खानेपानी तथा सरसफाइ (WASH), पोषण र नेपालका स्वास्थ्य कार्यक्रमहरू।",
    sortOrder: 18,
  },
  {
    slug: "sangh-sanstha",
    nameEn: "Sangh Sanstha",
    nameNe: "राष्ट्रिय तथा अन्तर्राष्ट्रिय संघसंस्था",
    category: "gk_current",
    levels: ["5th", "4th"],
    provinces: ["gandaki", "koshi"],
    paperCoverage: ["paper1", "tick"],
    weightage5th: 4,
    weightage4th: 4,
    summaryEn:
      "UN agencies, SAARC, BIMSTEC, World Bank, ADB, AIIB, plus Nepal Engineering Council (NEC), DoR, DUDBC, DWSSM, and Provincial Infrastructure Offices.",
    summaryNe:
      "संयुक्त राष्ट्रसंघ, सार्क, बिम्सटेक, विश्व बैंक, ADB, नेपाल इन्जिनियरिङ परिषद् र प्रादेशिक पूर्वाधार निकायहरू।",
    sortOrder: 19,
  },
  {
    slug: "current-affairs",
    nameEn: "Current Affairs",
    nameNe: "समसामयिक घटनाक्रम (Current Affairs)",
    category: "gk_current",
    levels: ["5th", "4th"],
    provinces: ["gandaki", "koshi"],
    paperCoverage: ["paper1", "tick"],
    weightage5th: 5,
    weightage4th: 5,
    summaryEn:
      "Current national & provincial budgets, National Pride Projects in Gandaki & Koshi, strategic highways, hydropower, awards, and international summits.",
    summaryNe:
      "संघीय र प्रादेशिक बजेट, गण्डकी र कोशीका गौरवका आयोजना, रणनीतिक सडक, जलविद्युत र समसामयिक घटना।",
    sortOrder: 20,
  },
  {
    slug: "public-procurement",
    nameEn: "Public Procurement",
    nameNe: "सार्वजनिक खरिद व्यवस्थापन (PM)",
    category: "public_management",
    levels: ["5th", "4th"],
    provinces: ["gandaki", "koshi"],
    paperCoverage: ["paper1", "paper2", "tick"],
    weightage5th: 5,
    weightage4th: 5,
    summaryEn:
      "Public Procurement Act 2063 & Rules 2064: Sealed Quotation, NCB/ICB notice periods, bid validity, performance bond, variation order, and blacklisting.",
    summaryNe:
      "सार्वजनिक खरिद ऐन २०६३ र नियमावली २०६४: सिलबन्दी दरभाउपत्र, बोलपत्र म्याद, कार्यसम्पादन जमानत, भेरिएसन र कालोसूची।",
    sortOrder: 21,
  },
  {
    slug: "bhrastachar",
    nameEn: "Bhrastachar",
    nameNe: "भ्रष्टाचार निवारण र सुशासन (PM)",
    category: "public_management",
    levels: ["5th", "4th"],
    provinces: ["gandaki", "koshi"],
    paperCoverage: ["paper1", "paper2", "tick"],
    weightage5th: 3,
    weightage4th: 3,
    summaryEn:
      "Prevention of Corruption Act 2059, CIAA (अख्तियार) constitutional powers, National Vigilance Centre (NVC), engineering ethics, and technical audits.",
    summaryNe:
      "भ्रष्टाचार निवारण ऐन २०५९, अख्तियार दुरुपयोग अनुसन्धान आयोग, राष्ट्रिय सतर्कता केन्द्र र प्राविधिक परीक्षण।",
    sortOrder: 22,
  },
  {
    slug: "sthaniya-budget",
    nameEn: "Sthaniya Budget",
    nameNe: "स्थानीय योजना र बजेट (PM)",
    category: "public_management",
    levels: ["5th", "4th"],
    provinces: ["gandaki", "koshi"],
    paperCoverage: ["paper1", "paper2", "tick"],
    weightage5th: 3,
    weightage4th: 3,
    summaryEn:
      "Local Government Operation Act 2074, 7-step participatory planning, Ashar 10 budget tabling, user committee (उपभोक्ता समिति) rules, and fiscal grants.",
    summaryNe:
      "स्थानीय सरकार सञ्चालन ऐन २०७४, ७ चरणको योजना प्रक्रिया, असार १० बजेट पेश, उपभोक्ता समिति र वित्तीय हस्तान्तरण।",
    sortOrder: 23,
  },
  {
    slug: "woda-pat",
    nameEn: "Woda Pat",
    nameNe: "नागरिक वडापत्र र सूचनाको हक (PM)",
    category: "public_management",
    levels: ["5th", "4th"],
    provinces: ["gandaki", "koshi"],
    paperCoverage: ["paper1", "paper2", "tick"],
    weightage5th: 2,
    weightage4th: 2,
    summaryEn:
      "Citizen Charter (नागरिक वडापत्र) under Good Governance Act 2064, Right to Information Act 2064, public hearing, social audit, and compensation.",
    summaryNe:
      "सुशासन ऐन २०६४ अन्तर्गत नागरिक वडापत्र, सूचनाको हक ऐन २०६४, सार्वजनिक सुनुवाइ, सामाजिक परीक्षण र क्षतिपूर्ति।",
    sortOrder: 24,
  },
  {
    slug: "byabasthapan",
    nameEn: "Byabasthapan",
    nameNe: "कार्यालय र सार्वजनिक व्यवस्थापन (PM)",
    category: "public_management",
    levels: ["5th", "4th"],
    provinces: ["gandaki", "koshi"],
    paperCoverage: ["paper1", "paper2", "tick"],
    weightage5th: 3,
    weightage4th: 3,
    summaryEn:
      "Office layout, Darta-Chalani, Tippani & Aadesh writing, filing & record retention, leadership, delegation, and Provincial Civil Service discipline.",
    summaryNe:
      "कार्यालय व्यवस्थापन, दर्ता-चलानी, टिप्पणी र आदेश, अभिलेख व्यवस्थापन, नेतृत्व र प्रदेश निजामती सेवा आचरण।",
    sortOrder: 25,
  },
];
