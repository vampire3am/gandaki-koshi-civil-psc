import type {
  ChapterCodeRef,
  ChapterComparisonTable,
  ChapterConcept,
  ChapterFormula,
  WorkedExample,
} from "@/db/schema";

export interface StudyChapterSeed {
  subjectSlug: string;
  slug: string;
  titleEn: string;
  titleNe: string;
  levelTag: "both" | "5th" | "4th";
  overviewEn: string;
  overviewNe: string;
  keyConcepts: ChapterConcept[];
  formulas: ChapterFormula[];
  codesAndStandards: ChapterCodeRef[];
  comparisonTable: ChapterComparisonTable | null;
  workedExamples: WorkedExample[];
  examTips: string[];
  sortOrder: number;
}

export const CHAPTERS_TECH_PART1: StudyChapterSeed[] = [
  {
    subjectSlug: "survey",
    slug: "survey-complete-field-manual",
    titleEn: "Complete Surveying: Chain, Compass, Leveling, Theodolite & Curves",
    titleNe: "पूर्ण सर्वेक्षण: चेन, कम्पास, लेभलिङ, थियोडोलाइट र कर्भ",
    levelTag: "both",
    overviewEn:
      "Surveying determines relative positions of points on, above, or beneath the Earth's surface. Essential for Gandaki and Koshi hill roads, suspension bridges, irrigation canals, and cadastral layouts.",
    overviewNe:
      "पृथ्वीको सतह वा तलमाथि रहेका बिन्दुहरूको सापेक्षिक स्थान पत्ता लगाउने विज्ञान सर्वेक्षण हो। गण्डकी र कोशीका पहाडी सडक, पुल र नहर सर्वेमा यसको मुख्य भूमिका हुन्छ।",
    keyConcepts: [
      {
        headingEn: "Fundamental Principles & Scales",
        headingNe: "आधारभूत सिद्धान्त र स्केल",
        bodyEn:
          "1) Always work from whole to part to prevent error accumulation. 2) Locate a new station by at least two independent measurements (linear or angular). Representative Fraction (RF) = Map distance / Ground distance.",
        bodyNe:
          "१) सधैँ 'पूर्णबाट अंश' (Whole to part) तर्फ काम गर्ने, जसले त्रुटि थुप्रिन दिँदैन। २) नयाँ बिन्दु कम्तीमा दुई स्वतन्त्र मापनबाट निर्धारण गर्ने।",
      },
      {
        headingEn: "Chain, Compass & Local Attraction",
        headingNe: "चेन, कम्पास र स्थानीय आकर्षण",
        bodyEn:
          "Metric chains are 20 m (100 links) and 30 m (150 links), 1 link = 20 cm. True Bearing = Magnetic Bearing ± Declination (+ East, − West). Sum of interior angles of an n-sided closed traverse = (2n − 4) × 90°. If Fore Bearing (FB) and Back Bearing (BB) differ by 180°, stations are free from local attraction.",
        bodyNe:
          "२० मिटर चेनमा १०० लिङ्क र ३० मिटर चेनमा १५० लिङ्क हुन्छन् (१ लिङ्क = २० से.मी.)। यदि Fore Bearing र Back Bearing को फरक ठीक १८०° छ भने त्यहाँ स्थानीय आकर्षण छैन।",
      },
      {
        headingEn: "Leveling, Curvature & Contouring",
        headingNe: "लेभलिङ, वक्रता र कन्टूरिङ",
        bodyEn:
          "Rise & Fall method gives an arithmetic check on every intermediate sight (ΣBS − ΣFS = ΣRise − ΣFall = Last RL − First RL). Curvature correction is always negative (−0.0785 D²), refraction correction is positive (+0.0112 D²), combined correction = −0.0673 D² m (D in km).",
        bodyNe:
          "Rise & Fall विधिले प्रत्येक मध्यस्थ रीडिङ (IS) को जाँच गर्छ। वक्रता सुधार सधैँ ऋणात्मक र अपवर्तन सुधार धनात्मक हुन्छ (संयुक्त सुधार = −0.0673 D² मिटर)।",
      },
      {
        headingEn: "Theodolite, Tacheometry & Simple Curves",
        headingNe: "थियोडोलाइट, ट्याकियोमेट्री र सरल कर्भ",
        bodyEn:
          "In transit theodolite, spire test adjusts horizontal axis perpendicularity; Bowditch's rule balances closed traverse when angular and linear precisions are equal. For anallactic tacheometer, additive constant C = 0 and multiplying constant K = 100, giving D = 100·s·cos²θ.",
        bodyNe:
          "एनाल्याक्टिक लेन्स भएको ट्याकियोमिटरमा K = १०० र C = ० हुन्छ। सामान्य कर्भमा डिग्री अफ कर्भ D = 1718.9 / R (२० मिटर चेनको लागि) वा 1145.9 / R हुन्छ।",
      },
    ],
    formulas: [
      {
        name: "Combined Curvature & Refraction Correction",
        expression: "C = −0.0673 × D² (meters)",
        variables: "D = distance in km",
        notes: "Curvature = −0.0785 D²; Refraction = +0.0112 D²",
      },
      {
        name: "Slope Correction in Chaining",
        expression: "Cs = L(1 − cosθ) ≈ h² / (2L)",
        variables: "L = sloped length, h = elevation difference",
        notes: "Always subtractive from measured sloped length",
      },
      {
        name: "Tacheometric Horizontal Distance",
        expression: "D = K·s·cos²θ + C·cosθ",
        variables: "K = f/i (100), C = f+d (0), s = staff intercept",
        notes: "Vertical elevation V = K·s·sin(2θ)/2 + C·sinθ",
      },
      {
        name: "Simple Circular Curve Elements",
        expression: "T = R·tan(Δ/2);  L = πRΔ/180;  D = 1718.9/R (30m arc)",
        variables: "R = radius, Δ = deflection angle",
        notes: "For 20m chain arc: D = 1145.9 / R",
      },
    ],
    codesAndStandards: [
      {
        code: "Survey Dept Nepal Standards",
        clause: "Cadastral & Topographic Scale",
        summaryEn:
          "Topographic maps use 1:25,000 / 1:50,000; engineering site plans 1:500 to 1:2,000; stepping method used when ground slope exceeds 1:5.",
        summaryNe:
          "भिरालो जमिन १:५ भन्दा बढी भएमा स्टेपिङ विधि प्रयोग गरिन्छ। स्थलगत नक्सा १:५०० देखि १:२००० सम्म बनाइन्छ।",
      },
      {
        code: "Closing Error Limit (Compass/Theodolite)",
        clause: "Bowditch & Transit Rules",
        summaryEn:
          "Bowditch rule distributes closing error proportional to side lengths; Transit rule proportional to latitude/departure of each side.",
        summaryNe:
          "बौडिच नियममा त्रुटि भुजाको लम्बाइको अनुपातमा बाँडिन्छ भने ट्रान्जिट नियममा अक्षांश/देशान्तरको अनुपातमा बाँडिन्छ।",
      },
    ],
    comparisonTable: {
      title: "Comparison of Leveling Computation Methods",
      headers: ["Parameter", "Height of Instrument (HI)", "Rise & Fall Method"],
      rows: [
        ["Speed for many IS readings", "Faster (fewer additions)", "Slower (more steps)"],
        ["Arithmetic check on IS", "No direct check on IS", "Complete check on BS, IS, FS"],
        ["Recommended use", "Profile & cross-sectioning", "Fly leveling & precision benchmarks"],
      ],
    },
    workedExamples: [
      {
        question:
          "Find the combined correction for curvature and refraction for a sight distance of 4 km, and compute true staff reading if observed reading is 2.450 m.",
        solutionSteps: [
          "Combined correction C = −0.0673 × D² = −0.0673 × 4² = −1.0768 m",
          "Since curvature makes the object appear lower, observed staff reading is too large.",
          "True reading = 2.450 − 1.0768 = 1.373 m",
        ],
        answer: "1.373 m",
      },
    ],
    examTips: [
      "Sum of exterior angles of n-sided closed traverse = (2n + 4) × 90°; interior = (2n − 4) × 90°.",
      "Zero circle of planimeter is used when anchor point is placed INSIDE the area.",
      "Contour lines cross ridge and valley lines at 90°; closely spaced contours indicate steep slope.",
    ],
    sortOrder: 1,
  },
  {
    subjectSlug: "c-material",
    slug: "c-material-complete-handbook",
    titleEn: "Construction Materials: Bricks, Stones, Cement, Aggregate, Timber & Steel",
    titleNe: "निर्माण सामग्री: इँटा, ढुङ्गा, सिमेन्ट, एग्रिगेट, काठ र फलाम",
    levelTag: "both",
    overviewEn:
      "Covers physical/chemical properties, Nepal Standard (NS) & IS testing limits for bricks, stones, OPC/PPC cement, mortar, concrete, timber, steel, and bitumen.",
    overviewNe:
      "इँटा, ढुङ्गा, सिमेन्ट, बालुवा, गिट्टी, काठ, फलाम र बिटुमेनको गुणधर्म तथा गुणस्तर परीक्षण मापदण्डहरूको पूर्ण अध्ययन।",
    keyConcepts: [
      {
        headingEn: "Bricks & Building Stones",
        headingNe: "इँटा र निर्माण ढुङ्गा",
        bodyEn:
          "Good brick earth contains 20–30% alumina (plasticity), 50–60% silica (prevents cracking/shrinkage), <5% lime, <5% iron oxide (red color). Standard Nepal brick size: 240×115×57 mm (or modular 190×90×90 mm). 1st class brick water absorption ≤ 20% (15% in NS), crushing strength ≥ 10.5 MPa.",
        bodyNe:
          "राम्रो इँटाको माटोमा ५०–६०% सिलिका र २०–३०% एलुमिना हुन्छ। प्रथम श्रेणीको इँटाको पानी सोस्ने क्षमता २०% भन्दा कम र क्रसिङ स्ट्रेन्थ कम्तीमा १०.५ MPa हुनुपर्छ।",
      },
      {
        headingEn: "Cement Chemistry (Bogue's Compounds) & Tests",
        headingNe: "सिमेन्टको रासायनिक संरचना र परीक्षण",
        bodyEn:
          "C3S (Alite, 45%) gives early 7-day strength; C2S (Belite, 25%) gives ultimate 28-day+ strength with low heat of hydration; C3A (10%) causes flash set; C4AF (10%) acts as flux. Gypsum (2–3%) retards flash set. OPC Initial Setting Time ≥ 30 min, Final Setting Time ≤ 600 min (10 hrs). Soundness (Le-Chatelier) expansion ≤ 10 mm.",
        bodyNe:
          "C3S ले सुरुवाती बल (७ दिन) दिन्छ भने C2S ले दीर्घकालीन बल दिन्छ। जिप्सम (२–३%) ले छिटो जम्नबाट रोक्छ। OPC को सुरुवाती सेटिङ समय कम्तीमा ३० मिनेट र अन्तिम ६०० मिनेट हुन्छ।",
      },
      {
        headingEn: "Aggregates, Timber & Reinforcing Steel",
        headingNe: "एग्रिगेट, काठ र डन्डी (Steel)",
        bodyEn:
          "Fine aggregate passes 4.75 mm IS sieve; bulking of sand peaks around 4–5% moisture content (up to 20–40% volume increase). Timber seasoning reduces moisture to 10–12%; Sal (Shorea robusta) is Nepal's premier structural hardwood. Fe-415 / Fe-500 TMT bars have high ductility and ribbed bond.",
        bodyNe:
          "४–५% चिस्यान हुँदा बालुवाको आयतन सबैभन्दा बढी (Bulking) बढ्छ। काठ सिजनिङपछि चिस्यान १०–१२% मा झारिन्छ। नेपालमा सालको काठ संरचनात्मक काममा श्रेष्ठ मानिन्छ।",
      },
    ],
    formulas: [
      {
        name: "Water-Cement Ratio (Abram's Law)",
        expression: "f_c = K₁ / (K₂)^(w/c)",
        variables: "w/c = water-cement ratio by weight",
        notes: "Lower w/c increases strength provided full compaction is achieved",
      },
      {
        name: "Fineness Modulus (FM)",
        expression: "FM = (Σ Cumulative % Retained on standard sieves) / 100",
        variables: "Standard sieves: 80, 40, 20, 10, 4.75, 2.36, 1.18, 0.6, 0.3, 0.15 mm",
        notes: "Fine sand FM: 2.2–2.6; Medium: 2.6–2.9; Coarse: 2.9–3.2",
      },
    ],
    codesAndStandards: [
      {
        code: "NS 49 / IS 269 / IS 8112",
        clause: "OPC 33, 43, 53 Grade",
        summaryEn:
          "Minimum 28-day compressive strengths: 33 MPa, 43 MPa, 53 MPa; Specific gravity of OPC = 3.15; 1 bag = 50 kg ≈ 0.0347 m³ (35 liters).",
        summaryNe:
          "१ बोरा सिमेन्ट = ५० केजी = ०.०३४७ घन मिटर (३५ लिटर) र स्पेसिफिक ग्राभिटी ३.१५ हुन्छ।",
      },
      {
        code: "DoR Bitumen Specs",
        clause: "Penetration & Softening Point",
        summaryEn:
          "80/100 and VG-10/VG-30 bitumen commonly used in Nepal roads; penetration test measures consistency at 25°C (100g load, 5s).",
        summaryNe:
          "नेपालको सडकमा ८०/१०० र VG-30 बिटुमेन प्रयोग हुन्छ; पेनिट्रेसन परीक्षण २५°C तापक्रममा गरिन्छ।",
      },
    ],
    comparisonTable: {
      title: "Comparison of Brick Classes (Nepal / IS Standards)",
      headers: ["Property", "1st Class", "2nd Class", "3rd Class"],
      rows: [
        ["Water Absorption (24h)", "≤ 20% (NS ≤ 15%)", "≤ 22%", "≤ 25%"],
        ["Compressive Strength", "≥ 10.5 MPa", "≥ 7.0 MPa", "≥ 3.5 MPa"],
        ["Shape & Ringing Sound", "Sharp edges, metallic ring", "Slightly irregular, clear ring", "Distorted, dull sound"],
      ],
    },
    workedExamples: [
      {
        question:
          "Calculate the volume of cement in cubic meters for 12 bags of 50 kg OPC cement.",
        solutionSteps: [
          "Density of OPC cement = 1440 kg/m³",
          "Volume of 1 bag (50 kg) = 50 / 1440 = 0.0347 m³",
          "Volume of 12 bags = 12 × 0.0347 = 0.4167 m³",
        ],
        answer: "0.417 m³",
      },
    ],
    examTips: [
      "Vicat needle 1 mm square is used for Initial Setting Time; annular collar needle for Final Setting Time; 10 mm plunger for Standard Consistency.",
      "Aggregate crushing value for wearing surfaces ≤ 30%; for other concrete ≤ 45%.",
      "Heartwood is darker, dead, and stronger than sapwood.",
    ],
    sortOrder: 2,
  },
  {
    subjectSlug: "c-management",
    slug: "c-management-cpm-pert-contracts",
    titleEn: "Construction Management: CPM, PERT, Scheduling, Safety & Contracts",
    titleNe: "निर्माण व्यवस्थापन: CPM, PERT, सुरक्षा, गुणस्तर र ठेक्का प्रशासन",
    levelTag: "both",
    overviewEn:
      "Covers project lifecycle, Gantt bar charts, deterministic CPM vs probabilistic PERT, float calculations, resource leveling, construction equipment, safety, and FIDIC/Nepal contract clauses.",
    overviewNe:
      "निर्माण आयोजनाको योजना, बार चार्ट, CPM/PERT नेटवर्क विश्लेषण, क्रिटिकल पाथ, उपकरण व्यवस्थापन र निर्माण सुरक्षा।",
    keyConcepts: [
      {
        headingEn: "Bar Charts vs Network Analysis (CPM / PERT)",
        headingNe: "बार चार्ट र नेटवर्क विश्लेषण (CPM / PERT)",
        bodyEn:
          "Henry Gantt developed Bar Charts (fail to show interdependencies and floats). CPM (Critical Path Method) is activity-oriented and deterministic for repetitive construction works. PERT (Program Evaluation Review Technique) is event-oriented and probabilistic using three time estimates (to, tm, tp).",
        bodyNe:
          "बार चार्टले कार्यहरू बीचको अन्तरसम्बन्ध देखाउँदैन। CPM कार्य-केन्द्रित र निश्चित (deterministic) हुन्छ भने PERT घटना-केन्द्रित र सम्भाव्य (probabilistic) हुन्छ।",
      },
      {
        headingEn: "Critical Path, Floats & Crashing",
        headingNe: "क्रिटिकल पाथ, फ्लोट र क्र्यासिङ",
        bodyEn:
          "Critical path is the longest duration path through the network with ZERO Total Float. Total Float = LFT − EFT = LST − EST. Free Float = EST(next) − EFT(current). Independent Float = EST(next) − LFT(current) − Duration. Crashing compresses activities on the critical path with minimum cost slope.",
        bodyNe:
          "क्रिटिकल पाथमा टोटल फ्लोट शून्य हुन्छ र यो नेटवर्कको सबैभन्दा लामो समय लाग्ने बाटो हो। लागत बढाएर समय घटाउने प्रक्रियालाई Crashing भनिन्छ।",
      },
      {
        headingEn: "Site Organization, Safety & Quality Assurance",
        headingNe: "साइट संगठन, सुरक्षा र गुणस्तर नियन्त्रण",
        bodyEn:
          "Site layout minimizes double-handling of aggregates and steel. PPE (helmets, harnesses >2m height, boots), trench shoring >1.5m depth, and Quality Control (cube tests, slump tests, material registers) prevent defects and accidents.",
        bodyNe:
          "१.५ मिटरभन्दा गहिरो खाल्डोमा सोरिङ (shoring) अनिवार्य हुन्छ। २ मिटरभन्दा माथि काम गर्दा सुरक्षा बेल्ट प्रयोग गर्नुपर्छ।",
      },
    ],
    formulas: [
      {
        name: "PERT Expected Time (te)",
        expression: "te = (to + 4·tm + tp) / 6",
        variables: "to = optimistic, tm = most likely, tp = pessimistic",
        notes: "Standard deviation σ = (tp − to) / 6; Variance = σ²",
      },
      {
        name: "Cost Slope for Crashing",
        expression: "Cost Slope = (Crash Cost − Normal Cost) / (Normal Time − Crash Time)",
        variables: "Used to select cheapest critical activity to crash",
        notes: "Always crash the critical activity with lowest cost slope first",
      },
    ],
    codesAndStandards: [
      {
        code: "Labour Act 2074 & OSHA Guidelines",
        clause: "Construction Site Safety",
        summaryEn:
          "Mandatory PPE, scaffolding toe-boards/guardrails, first-aid station, and accident reporting on public worksites.",
        summaryNe:
          "सार्वजनिक निर्माण स्थलमा PPE, स्काफोल्डिङ रेलिङ र प्राथमिक उपचार अनिवार्य गरिएको छ।",
      },
    ],
    comparisonTable: {
      title: "CPM vs PERT Comparison",
      headers: ["Aspect", "CPM", "PERT"],
      rows: [
        ["Orientation", "Activity-oriented", "Event-oriented"],
        ["Time Estimate", "Single deterministic estimate", "Three probabilistic estimates (to, tm, tp)"],
        ["Primary Use", "Civil buildings, roads, bridges", "R&D and first-of-a-kind projects"],
      ],
    },
    workedExamples: [
      {
        question:
          "For an excavation activity, to = 4 days, tm = 7 days, tp = 16 days. Find expected time te and variance.",
        solutionSteps: [
          "te = (4 + 4×7 + 16) / 6 = 48 / 6 = 8 days",
          "σ = (16 − 4) / 6 = 2 days",
          "Variance = σ² = 4 days²",
        ],
        answer: "te = 8 days, Variance = 4",
      },
    ],
    examTips: [
      "Dummy activity consumes ZERO time and ZERO resources (shown by dashed arrow).",
      "Total Float ≥ Free Float ≥ Independent Float.",
      "Cost slope minimum activity on critical path is crashed first.",
    ],
    sortOrder: 3,
  },
  {
    subjectSlug: "building",
    slug: "building-construction-nbc-seismic",
    titleEn: "Building Technology: Foundations, Masonry, Stairs, Roofs & NBC Seismic Rules",
    titleNe: "भवन निर्माण प्रविधि: जग, गारो, भर्‍याङ, छत र NBC भूकम्प संहिता",
    levelTag: "both",
    overviewEn:
      "Covers foundations, stone & brick masonry bonds, damp-proof course, lintels, staircases, flooring, plastering, and Nepal National Building Code (NBC 105 & NBC 205) earthquake-resistant detailing.",
    overviewNe:
      "भवनको जग, गारो जोडाई (Bond), डीपीसी, लिन्टेल, भर्‍याङ, प्लास्टर र राष्ट्रिय भवन संहिता (NBC 105/205) का प्रावधानहरू।",
    keyConcepts: [
      {
        headingEn: "Foundations & Damp Proof Course (DPC)",
        headingNe: "जग (Foundation) र डीपीसी (DPC)",
        bodyEn:
          "Shallow foundation has Df ≤ B (spread, combined, strap, mat/raft); deep foundation has Df > B (pile, pier, well). Minimum foundation depth generally ≥ 0.9 m (or below frost/shrinkage zone). DPC (40 mm thick 1:1.5:3 PCC or bitumen felt) is laid at plinth level (150–450 mm above GL) to stop capillary moisture.",
        bodyNe:
          "उथले जग (Shallow) मा गहिराइ चौडाइभन्दा कम वा बराबर हुन्छ। भुइँको ओसिलोपन रोक्न प्लिन्थ तहमा ४० मि.मी. बाक्लो १:१.५:३ अनुपातको DPC राखिन्छ।",
      },
      {
        headingEn: "Brick & Stone Masonry Bonds",
        headingNe: "इँटा र ढुङ्गाको गारो (Masonry)",
        bodyEn:
          "English bond alternates header and stretcher courses and is the strongest for 1-brick+ thick walls (uses queen closer next to quoin header). Flemish bond alternates header and stretcher in the SAME course (better appearance). In random rubble stone masonry, through stones (bond stones) must be provided at 1.5–1.8 m horizontal and 0.6 m vertical spacing.",
        bodyNe:
          "English Bond सबैभन्दा बलियो मानिन्छ जसमा हेड र स्ट्रेचर तह पालैपालो आउँछ र कुनामा Queen Closer राखिन्छ। ढुङ्गाको गारोमा हरेक १.५ मिटरमा Through Stone राखिन्छ।",
      },
      {
        headingEn: "Earthquake-Resistant Buildings (NBC 205 & NBC 105)",
        headingNe: "भूकम्प प्रतिरोधी भवन निर्माण (NBC 205 / 105)",
        bodyEn:
          "NBC 205 Mandatory Rules of Thumb for RCC buildings (up to 3 storeys): minimum column size 300×300 mm (12\"×12\"), minimum concrete grade M20 (1:1.5:3), minimum 4 bars of 12 mm + 4 bars of 12/16 mm depending on span, 135° hooks on stirrups with 10d hook extension, closely spaced stirrups (100 mm c/c) near beam-column joints. Horizontal bands (plinth, sill, lintel, roof) are mandatory in load-bearing masonry.",
        bodyNe:
          "NBC 205 अनुसार ३ तले RCC घरमा कोलम कम्तीमा ३००×३०० मि.मी. र कंक्रिट ग्रेड M20 हुनुपर्छ। जोर्नी नजिक रिंग (stirrup) १०० मि.मी. दूरीमा १३५° हुकसहित राखिन्छ। गारो घरमा लिन्टेल र सिल ब्यान्ड अनिवार्य हुन्छ।",
      },
    ],
    formulas: [
      {
        name: "Staircase Tread & Riser Comfort Rule",
        expression: "2R + T = 600 to 640 mm  (or R + T ≈ 400–450 mm)",
        variables: "R = riser (150–175 mm), T = tread (250–300 mm)",
        notes: "Max steps in one flight = 12–15; Pitch = 25° to 40°",
      },
      {
        name: "Minimum Plinth Area / Wall Thickness",
        expression: "1-Brick Wall = 230 mm (9\"); Half-Brick = 115 mm (4.5\")",
        variables: "Standard brick + 10 mm mortar joint",
        notes: "Half-brick partition walls require hoop iron / wire reinforcement every 3rd–4th course",
      },
    ],
    codesAndStandards: [
      {
        code: "NBC 105:2020 & NBC 205:2024",
        clause: "Seismic Design & MRT",
        summaryEn:
          "Mandates ductile detailing (135° stirrup hooks, lap splices in mid-height zone, seismic bands in masonry, soft-storey avoidance).",
        summaryNe:
          "भूकम्पीय डक्टाइल डिटेलिङ (१३५° हुक, मध्य भागमा ल्यापिङ, गारोमा ब्यान्ड) अनिवार्य गर्दछ।",
      },
    ],
    comparisonTable: {
      title: "Plastering & Mortar Mixes (Standard Practice)",
      headers: ["Work Type", "Recommended Cement:Sand Ratio", "Typical Thickness"],
      rows: [
        ["Ceiling / Internal Smooth Plaster", "1:3 or 1:4", "12 mm"],
        ["External Wall Plaster", "1:4 or 1:5", "15–20 mm"],
        ["Brickwork in 1-Brick Wall", "1:5 or 1:6", "10 mm joint"],
        ["Half-Brick Partition Wall", "1:4", "10 mm joint"],
      ],
    },
    workedExamples: [
      {
        question:
          "Design a dog-legged staircase for a floor-to-floor height of 3.0 m with riser R = 150 mm and tread T = 270 mm.",
        solutionSteps: [
          "Total risers required = 3000 / 150 = 20 risers",
          "For 2 equal flights: 10 risers per flight",
          "Treads per flight = 10 − 1 = 9 treads",
          "Check 2R + T = 2(150) + 270 = 570 mm (or adjust T = 300 mm -> 600 mm optimal)",
        ],
        answer: "2 flights × 10 risers (150 mm) and 9 treads (300 mm)",
      },
    ],
    examTips: [
      "Frog in a brick (depth 10–20 mm) is kept on TOP face while laying to hold mortar key.",
      "Minimum clear cover: Footing 50 mm, Column 40 mm, Beam 25 mm, Slab 15–20 mm.",
      "Efflorescence is white crystalline salt deposit caused by soluble alkalis in bricks/water.",
    ],
    sortOrder: 4,
  },
  {
    subjectSlug: "soil",
    slug: "soil-mechanics-foundation-engineering",
    titleEn: "Soil Mechanics: Phase Relations, Atterberg Limits, Compaction, Shear & Bearing Capacity",
    titleNe: "माटो यान्त्रिकी: सूचकांक गुण, कम्प्याक्सन, सियर स्ट्रेन्थ र बियरिङ क्षमता",
    levelTag: "both",
    overviewEn:
      "Covers 3-phase soil systems, particle size & Atterberg limits, Darcy's permeability, Proctor compaction, Terzaghi consolidation, Mohr-Coulomb shear strength, earth pressure, and bearing capacity.",
    overviewNe:
      "माटोको तीन-चरण सम्बन्ध, एटरबर्ग लिमिट, डार्सी पारगम्यता, प्रोक्टर कम्प्याक्सन, सियर स्ट्रेन्थ र टेर्जागी बियरिङ क्षमता।",
    keyConcepts: [
      {
        headingEn: "Phase Relationships & Index Properties",
        headingNe: "माटोको चरण सम्बन्ध र सूचकांक गुण",
        bodyEn:
          "Void ratio e = Vv/Vs; Porosity n = Vv/V = e/(1+e); Degree of saturation S = Vw/Vv; Fundamental relation: e·S = w·G. Plasticity Index Ip = WL − WP. Toughness index It = Ip/If. Sensitivity = UCS(undisturbed)/UCS(remolded).",
        bodyNe:
          "मुख्य सूत्र: e·S = w·G। पोरोसिटी n = e/(1+e)। प्लास्टिसिटी इन्डेक्स Ip = WL − WP हुन्छ।",
      },
      {
        headingEn: "Permeability, Compaction & Consolidation",
        headingNe: "पारगम्यता, कम्प्याक्सन र कन्सोलिडेसन",
        bodyEn:
          "Darcy's Law: v = k·i (valid for laminar flow, Re ≤ 1). Constant head permeameter is for coarse soils (sand/gravel); falling head for fine soils (clay/silt). Standard Proctor uses 2.6 kg hammer, 310 mm drop, 3 layers, 25 blows; Modified Proctor uses 4.89 kg, 450 mm drop, 5 layers.",
        bodyNe:
          "खस्रो माटो (बालुवा) को पारगम्यता Constant Head र मसिना माटो (चिम्टाइलो) को Falling Head विधिबाट जाँचिन्छ। प्रोक्टर टेस्टले अधिकतम सुक्खा घनत्व (MDD) र OMC दिन्छ।",
      },
      {
        headingEn: "Shear Strength, Earth Pressure & Terzaghi Bearing Capacity",
        headingNe: "सियर स्ट्रेन्थ, अर्थ प्रेसर र बियरिङ क्षमता",
        bodyEn:
          "Mohr-Coulomb equation: τ = c + σ'·tanφ'. Rankine active earth pressure coefficient Ka = (1 − sinφ)/(1 + sinφ) = tan²(45° − φ/2); passive Kp = 1/Ka. Terzaghi ultimate bearing capacity for strip footing: qu = c·Nc + γ·Df·Nq + 0.5·γ·B·Nγ (for pure clay φ=0: Nc=5.7, Nq=1, Nγ=0).",
        bodyNe:
          "रैङ्काइन सक्रिय माटो चाप गुणांक Ka = tan²(45° − φ/2)। टेर्जागी सूत्र अनुसार शुद्ध चिम्टाइलो माटो (φ=0) मा Nc = 5.7 र Nq = 1 हुन्छ।",
      },
    ],
    formulas: [
      {
        name: "Fundamental Void Ratio Relation",
        expression: "e · S = w · G",
        variables: "e = void ratio, S = saturation, w = water content, G = specific gravity",
        notes: "Dry unit weight γd = G·γw / (1 + e) = γ / (1 + w)",
      },
      {
        name: "Terzaghi Ultimate Bearing Capacity (Strip)",
        expression: "qu = c·Nc + γ·Df·Nq + 0.5·γ·B·Nγ",
        variables: "c = cohesion, Df = depth, B = width",
        notes: "Square footing: 1.3·c·Nc + γ·Df·Nq + 0.4·γ·B·Nγ",
      },
      {
        name: "Rankine Earth Pressure Coefficients",
        expression: "Ka = (1 − sinφ)/(1 + sinφ);  Kp = (1 + sinφ)/(1 − sinφ);  Ko = 1 − sinφ",
        variables: "φ = angle of internal friction",
        notes: "Kp > Ko > Ka always",
      },
    ],
    codesAndStandards: [
      {
        code: "IS 2720 / IS 6403",
        clause: "Soil Testing & Bearing Capacity",
        summaryEn:
          "Standard safety factor (FOS) against shear failure in foundations = 2.5 to 3.0; permissible total settlement in sand ≤ 25–40 mm, clay ≤ 65 mm.",
        summaryNe:
          "जगको सेफ बियरिङ क्षमता (SBC) निकाल्न FOS सामान्यतया २.५ देखि ३.० लिइन्छ।",
      },
    ],
    comparisonTable: {
      title: "Uniformity & Curvature Coefficients (Well-Graded Soils)",
      headers: ["Soil Type", "Uniformity Coefficient (Cu)", "Coefficient of Curvature (Cc)"],
      rows: [
        ["Well-graded Gravel (GW)", "Cu > 4", "1 ≤ Cc ≤ 3"],
        ["Well-graded Sand (SW)", "Cu > 6", "1 ≤ Cc ≤ 3"],
      ],
    },
    workedExamples: [
      {
        question:
          "A saturated soil has water content w = 25% and specific gravity G = 2.68. Find void ratio e and porosity n.",
        solutionSteps: [
          "For saturated soil, S = 1.0",
          "e = (w × G) / S = (0.25 × 2.68) / 1.0 = 0.67",
          "n = e / (1 + e) = 0.67 / 1.67 = 0.401 (40.1%)",
        ],
        answer: "e = 0.67, n = 40.1%",
      },
    ],
    examTips: [
      "Zero-air-void line represents 100% saturation (theoretical upper bound; actual compaction never reaches it).",
      "Quick sand condition occurs when upward hydraulic gradient equals critical gradient ic = (G − 1)/(1 + e) ≈ 1.0.",
      "Standard Penetration Test (SPT) uses 63.5 kg hammer falling 750 mm for 300 mm penetration after 150 mm seating.",
    ],
    sortOrder: 5,
  },
  {
    subjectSlug: "hydraulic",
    slug: "hydraulics-fluid-mechanics-open-channel",
    titleEn: "Hydraulics: Hydrostatics, Bernoulli, Pipe Flow, Notches & Open Channels",
    titleNe: "हाइड्रोलिक्स: हाइड्रोस्ट्याटिक्स, बर्नोली, पाइप र खुला नहर प्रवाह",
    levelTag: "both",
    overviewEn:
      "Covers fluid properties, pressure & center of pressure, buoyancy, continuity & Bernoulli equations, flow measurement (Venturimeter, Orifice, V-notch), Darcy-Weisbach pipe losses, and Manning/Chezy open-channel flow.",
    overviewNe:
      "तरलको चाप, प्लवन (Buoyancy), बर्नोली समीकरण, भेन्चुरिमिटर, V-नच, पाइपमा घर्षण हानि र खुला नहर प्रवाह।",
    keyConcepts: [
      {
        headingEn: "Hydrostatics & Buoyancy",
        headingNe: "हाइड्रोस्ट्याटिक्स र प्लवन",
        bodyEn:
          "Total hydrostatic force on submerged plane = ρgA·x̄; Center of pressure h* = x̄ + (IG·sin²θ)/(A·x̄), always deeper than centroid. For stable equilibrium of a floating body, Metacentre (M) must lie ABOVE Centre of Gravity (G) (GM > 0).",
        bodyNe:
          "तरलमा डुबेको सतहमा चापको केन्द्र (Center of Pressure) सधैँ गुरुत्व केन्द्रभन्दा तल हुन्छ। तैरिरहेको वस्तु सन्तुलनमा रहन मेटासेन्टर (M) सधैँ G भन्दा माथि हुनुपर्छ।",
      },
      {
        headingEn: "Bernoulli's Equation & Flow Measurement",
        headingNe: "बर्नोली प्रमेय र प्रवाह मापन",
        bodyEn:
          "Total head H = P/γ + V²/(2g) + z = constant for ideal steady incompressible irrotational flow. Venturimeter Cd ≈ 0.96–0.98; Orificemeter Cd ≈ 0.62–0.65. Rectangular weir Q = (2/3)Cd·L·√(2g)·H^(3/2); Triangular (90° V-notch) Q = (8/15)Cd·√(2g)·tan(θ/2)·H^(5/2).",
        bodyNe:
          "भेन्चुरिमिटरको Cd (०.९६–०.९८) ओरिफिसमिटर (०.६२) भन्दा धेरै उच्च हुन्छ। ९०° V-नचमा प्रवाह हेडको ५/२ घात (H^2.5) सँग समानुपातिक हुन्छ।",
      },
      {
        headingEn: "Pipe Flow & Open Channel Flow",
        headingNe: "पाइप र खुला नहर प्रवाह",
        bodyEn:
          "Laminar pipe flow occurs when Reynolds Number Re < 2000 (friction factor f = 64/Re); turbulent when Re > 4000. Open channel Froude Number Fr = V/√(gD): Fr < 1 subcritical, Fr = 1 critical, Fr > 1 supercritical. Most economical rectangular channel: b = 2y, R = y/2; trapezoidal: half of top width = sloping side, R = y/2.",
        bodyNe:
          "पाइपमा Re < २००० भएमा ल्यामिनार प्रवाह हुन्छ। खुला नहरमा Fr < १ सबक्रिटिकल र Fr > १ सुपरक्रिटिकल प्रवाह हो। सबैभन्दा किफायती आयताकार नहरमा चौडाइ b = 2y र हाइड्रोलिक रेडियस R = y/2 हुन्छ।",
      },
    ],
    formulas: [
      {
        name: "Darcy-Weisbach Head Loss in Pipes",
        expression: "hf = (f · L · V²) / (2 · g · D)",
        variables: "f = Darcy friction factor, L = length, D = diameter",
        notes: "In terms of discharge Q: hf = (8·f·L·Q²) / (π²·g·D⁵)",
      },
      {
        name: "Manning's Open Channel Velocity",
        expression: "V = (1 / n) · R^(2/3) · S^(1/2)",
        variables: "n = Manning roughness, R = A/P hydraulic radius, S = bed slope",
        notes: "Discharge Q = A × V",
      },
      {
        name: "Hydraulic Jump Sequent Depths",
        expression: "y₂ / y₁ = 0.5 × (−1 + √(1 + 8·Fr₁²))",
        variables: "y₁, y₂ = pre- and post-jump depths, Fr₁ = initial Froude no.",
        notes: "Energy loss ΔE = (y₂ − y₁)³ / (4·y₁·y₂)",
      },
    ],
    codesAndStandards: [
      {
        code: "Open Channel Design Standards",
        clause: "Hydraulic Efficiency",
        summaryEn:
          "Best hydraulic circular pipe for maximum velocity: depth y = 0.81 D; for maximum discharge: y = 0.95 D.",
        summaryNe:
          "गोलाकार ढल पाइपमा अधिकतम वेग y = 0.81D मा र अधिकतम प्रवाह y = 0.95D मा प्राप्त हुन्छ।",
      },
    ],
    comparisonTable: {
      title: "Flow Regimes in Pipes vs Open Channels",
      headers: ["Flow Type", "Pipe (Reynolds No. Re)", "Open Channel (Froude No. Fr)"],
      rows: [
        ["Sub-regime / Laminar", "Re < 2000 (Laminar)", "Fr < 1 (Subcritical / Tranquil)"],
        ["Transition / Critical", "2000 ≤ Re ≤ 4000", "Fr = 1 (Critical, Specific Energy min)"],
        ["Turbulent / Supercritical", "Re > 4000 (Turbulent)", "Fr > 1 (Supercritical / Shooting)"],
      ],
    },
    workedExamples: [
      {
        question:
          "Find discharge in a most economical rectangular channel of depth y = 1.5 m, Manning n = 0.015, bed slope S = 1/1600.",
        solutionSteps: [
          "For most economical rectangular section: width b = 2y = 3.0 m",
          "Area A = b × y = 3.0 × 1.5 = 4.5 m²",
          "Hydraulic radius R = y / 2 = 0.75 m",
          "V = (1/0.015) × (0.75)^(2/3) × (1/1600)^(1/2) = 66.67 × 0.8255 × 0.025 = 1.376 m/s",
          "Q = A × V = 4.5 × 1.376 = 6.19 m³/s",
        ],
        answer: "Q = 6.19 m³/s",
      },
    ],
    examTips: [
      "Cavitation occurs when local pressure drops below vapor pressure of liquid.",
      "Water hammer pressure rise is minimized by slow valve closure or surge tanks.",
      "Pelton wheel is an impulse turbine (high head, low discharge); Kaplan is reaction axial-flow (low head, high discharge).",
    ],
    sortOrder: 6,
  },
  {
    subjectSlug: "rcc",
    slug: "rcc-is456-limit-state-design",
    titleEn: "RCC Design (IS 456): Beams, Shear, Development Length, Slabs, Columns & Footings",
    titleNe: "आर.सी.सी. डिजाइन (IS 456): बिम, सियर, डेभलपमेन्ट लेन्थ, स्ल्याब, कोलम र फुटिङ",
    levelTag: "both",
    overviewEn:
      "Covers IS 456:2000 Limit State Method fundamentals, partial safety factors, neutral axis limits, under-reinforced design, shear/torsion, bond/anchorage, slabs, columns, and isolated footings.",
    overviewNe:
      "IS 456:2000 अनुसार लिमिट स्टेट विधि, आंशिक सुरक्षा गुणांक, बिम, सियर, ल्यापिङ, स्ल्याब, कोलम र फुटिङ डिजाइन नियम।",
    keyConcepts: [
      {
        headingEn: "Limit State Fundamentals & Material Safety",
        headingNe: "लिमिट स्टेट र आंशिक सुरक्षा गुणांक",
        bodyEn:
          "Partial safety factors for loads: 1.5(DL+LL), 1.5(DL+WL/EQ), 1.2(DL+LL+EQ). Material safety factors: γm = 1.50 for concrete and γm = 1.15 for steel. Design stress of concrete = 0.446·fck (0.67 fck / 1.5); steel = 0.87·fy. Minimum concrete grade for RCC = M20.",
        bodyNe:
          "कंक्रिटको लागि γm = १.५ र स्टिलको लागि १.१५ लिइन्छ। भार गुणांक १.५(DL+LL) हुन्छ। सामान्य RCC का लागि न्यूनतम ग्रेड M20 हो।",
      },
      {
        headingEn: "Balanced, Under-Reinforced & Over-Reinforced Sections",
        headingNe: "ब्यालेन्स्ड, अन्डर-रिइन्फोर्स्ड र ओभर-रिइन्फोर्स्ड सेक्सन",
        bodyEn:
          "Maximum neutral axis depth xu,max/d: Fe250 = 0.53, Fe415 = 0.48, Fe500 = 0.46. Under-reinforced (xu < xu,max) fails ductilely by steel yielding first and is ALWAYS preferred. Over-reinforced fails suddenly by concrete crushing.",
        bodyNe:
          "xu,max/d मान Fe415 को लागि ०.४८ र Fe500 को लागि ०.४६ हुन्छ। अन्डर-रिइन्फोर्स्ड बिममा पहिला डन्डी तन्किन्छ (डक्टाइल फेलियर), त्यसैले यो सुरक्षित मानिन्छ।",
      },
      {
        headingEn: "Slabs, Columns & Footings (IS 456 Clauses)",
        headingNe: "स्ल्याब, कोलम र फुटिङका मुख्य नियम",
        bodyEn:
          "Two-way slab when Ly/Lx ≤ 2; one-way slab when Ly/Lx > 2. Span/effective depth basic ratios: Cantilever = 7, Simply Supported = 20, Continuous = 26. Column longitudinal steel: minimum 0.8% and maximum 6% (4% practical at laps) of gross cross-sectional area; min 4 bars in rectangular, 6 bars in circular columns, min bar dia 12 mm.",
        bodyNe:
          "Ly/Lx ≤ २ भए Two-way स्ल्याब हुन्छ। क्यान्टिलिभरको Span/d अनुपात ७, सिम्पली सपोर्टेड २० र कन्टिन्युअस २६ हुन्छ। कोलममा न्यूनतम डन्डी ०.८% र अधिकतम ६% हुन्छ।",
      },
    ],
    formulas: [
      {
        name: "Limiting Moment of Resistance (xu = xu,max)",
        expression: "Mu,lim = 0.148·fck·b·d² (Fe250); 0.138·fck·b·d² (Fe415); 0.133·fck·b·d² (Fe500)",
        variables: "fck = characteristic strength, b = width, d = effective depth",
        notes: "If Mu > Mu,lim, design as doubly reinforced beam or increase d",
      },
      {
        name: "Development Length (Ld)",
        expression: "Ld = (φ · σs) / (4 · τbd)",
        variables: "φ = bar dia, σs = 0.87·fy, τbd = design bond stress",
        notes: "For deformed bars (HYSD), increase τbd by 60%; in compression increase by 25%",
      },
      {
        name: "Minimum Tension Steel in Beams",
        expression: "Ast,min / (b·d) = 0.85 / fy",
        variables: "fy in MPa",
        notes: "Maximum tension steel in beam ≤ 0.04·b·D (4% of gross area)",
      },
    ],
    codesAndStandards: [
      {
        code: "IS 456:2000",
        clause: "Clause 23, 26, 34",
        summaryEn:
          "Max spacing of vertical shear stirrups ≤ 0.75d or 300 mm. Max spacing of main bars in slab ≤ 3d or 300 mm; distribution bars ≤ 5d or 450 mm.",
        summaryNe:
          "सियर रिंगको अधिकतम दूरी ०.७५d वा ३०० मि.मी.। स्ल्याबमा मुख्य डन्डीको अधिकतम दूरी ३d वा ३०० मि.मी. हुन्छ।",
      },
    ],
    comparisonTable: {
      title: "IS 456 Critical Reinforcement & Span/Depth Limits",
      headers: ["Element", "Minimum Steel", "Maximum Steel / Spacing"],
      rows: [
        ["Beam (Tension)", "0.85·b·d / fy", "4% of b·D"],
        ["Slab (HYSD Fe415/500)", "0.12% of b·D (0.15% mild)", "Main bar spacing ≤ 3d or 300 mm"],
        ["Column (Longitudinal)", "0.8% of Ag (min 12 mm bar)", "6% of Ag (4% practical at laps)"],
      ],
    },
    workedExamples: [
      {
        question:
          "Calculate limiting moment of resistance Mu,lim of a rectangular beam 250 mm × 450 mm effective depth using M20 concrete and Fe415 steel.",
        solutionSteps: [
          "For Fe415: Mu,lim = 0.138 × fck × b × d²",
          "Mu,lim = 0.138 × 20 × 250 × 450² N·mm",
          "Mu,lim = 690 × 202,500 = 139,725,000 N·mm = 139.73 kN·m",
        ],
        answer: "139.73 kN·m",
      },
    ],
    examTips: [
      "Modulus of elasticity of concrete Ec = 5000·√fck (MPa); Tensile strength fcr = 0.7·√fck.",
      "Effective width of flange for isolated T-beam vs monolithic T-beam: bf = lo/6 + bw + 6Df (monolithic).",
      "1-way shear in footing checked at d from column face; 2-way punching shear checked at d/2 from column face.",
    ],
    sortOrder: 7,
  },
];
