import type { ObjectiveQuestionSeed } from "./questions-tech-1";

/**
 * 65 Ultra-Brutal "No-Chance-41/50" Past-Year-Pattern & Multi-Step Trap Questions (Hard Tier)
 * Engineered so routine memorizers cannot hit 41/50 under <=60s per-question pressure:
 * linked numerical traps, sub-clause inversions, unit-conversion ambushes, and Nepal statutory cross-traps.
 */
export const QUESTIONS_BRUTAL_HARD: ObjectiveQuestionSeed[] = [
  // 1. SURVEY (5)
  {
    subjectSlug: "survey",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "A closed traverse of perimeter 1,200 m has algebraic sum of latitudes +0.36 m and departures −0.48 m. For a leg of length 300 m whose raw latitude is +150.00 m, the Bowditch corrected latitude and relative precision of the traverse are:",
    questionNe:
      "१,२०० मी परिधि भएको बन्द ट्राभर्समा ΣΔL = +०.३६ मी र ΣΔD = −०.४८ मी छ। ३०० मी लम्बाइ र +१५०.०० मी काँचो ल्याटिच्युड भएको भुजाको बडिच संशोधित ल्याटिच्युड र सापेक्षिक शुद्धता कति हुन्छ?",
    optionsEn: [
      "+149.91 m and 1 in 2,000",
      "+150.09 m and 1 in 2,000",
      "+149.91 m and 1 in 2,500",
      "+149.82 m and 1 in 1,428",
    ],
    optionsNe: [
      "+१४९.९१ मी र १ इन २,०००",
      "+१५०.०९ मी र १ इन २,०००",
      "+१४९.९१ मी र १ इन २,५००",
      "+१४९.८२ मी र १ इन १,४२८",
    ],
    correctIndex: 0,
    explanationEn:
      "Closing error e = √(0.36² + 0.48²) = 0.60 m → Precision = 0.60/1200 = 1/2000. Bowditch c_L = −(+0.36)×(300/1200) = −0.09 m → Corrected = 150.00 − 0.09 = +149.91 m.",
    explanationNe:
      "त्रुटि e = √(०.३६² + ०.४८²) = ०.६० मी र शुद्धता १/२०००। बडिच सुधार c_L = −०.३६×(३००/१२००) = −०.०९ मी हुँदा +१४९.९१ मी हुन्छ।",
    codeRef: "Compass & Theodolite Bowditch Rule",
  },
  {
    subjectSlug: "survey",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "In a two-peg test, mid-point readings on pegs A and B are 1.485 m and 1.985 m. When the level is set near B, readings on A and B become 1.620 m and 2.090 m. The line of collimation error is:",
    questionNe:
      "टु-पेग परीक्षणमा मध्यबिन्दुबाट A र B मा रिडिङ १.४८५ मी र १.९८५ मी आए। B नजिक यन्त्र राख्दा A र B मा १.६२० मी र २.०९० मी आएमा कोलिमेसन त्रुटि कस्तो छ?",
    optionsEn: [
      "Inclined upward by 0.030 m at A (correction −0.030 m)",
      "Inclined downward by 0.030 m at A (correction +0.030 m)",
      "Inclined upward by 0.015 m at A (correction −0.015 m)",
      "Horizontal (zero collimation error)",
    ],
    optionsNe: [
      "A तर्फ ०.०३० मी माथि ढल्किएको (सुधार −०.०३० मी)",
      "A तर्फ ०.०३० मी तल ढल्किएको (सुधार +०.०३० मी)",
      "A तर्फ ०.०१५ मी माथि ढल्किएको (सुधार −०.०१५ मी)",
      "पूर्ण तेर्सो (शून्य त्रुटि)",
    ],
    correctIndex: 0,
    explanationEn:
      "True diff (B lower than A) = 1.985 − 1.485 = 0.500 m. Near B, true reading at A = 2.090 − 0.500 = 1.590 m. Observed = 1.620 m (>1.590 m), so collimation line tilts UP by 0.030 m → correction = −0.030 m.",
    explanationNe:
      "साँचो अन्तर ०.५०० मी हो। B नजिकबाट A को साँचो रिडिङ २.०९० − ०.५०० = १.५९० मी हुनुपर्नेमा १.६२० मी आयो, अर्थात् दृष्टिरेखा ०.०३० मी माथि ढल्किएको छ।",
    codeRef: "Leveling Two-Peg Collimation Test",
  },
  {
    subjectSlug: "survey",
    province: "both",
    level: "5th",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "A steel tape standardized at 20°C under 100 N pull (A = 6 mm², E = 2×10⁵ N/mm², α = 1.2×10⁻⁵/°C) measures 100 m at 40°C under 220 N pull. Combined temperature + pull correction (with sign) is:",
    questionNe:
      "२०°C र १०० N तानमा प्रमाणित स्टिल टेप (A = ६ मिमी², E = २×१०⁵ N/मिमी², α = १.२×१०⁻⁵/°C) ले ४०°C र २२० N तानमा १०० मी नाप्दा संयुक्त तापक्रम + तान सुधार कति हुन्छ?",
    optionsEn: ["+0.034 m", "+0.014 m", "−0.034 m", "+0.024 m"],
    optionsNe: ["+०.०३४ मी", "+०.०१४ मी", "−०.०३४ मी", "+०.०२४ मी"],
    correctIndex: 0,
    explanationEn:
      "C_t = α·ΔT·L = 1.2×10⁻⁵ × 20 × 100 = +0.024 m. C_p = (ΔP·L)/(A·E) = (120×100)/(6×2×10⁵) = +0.010 m. Combined = +0.034 m (both lengthen the tape).",
    explanationNe:
      "C_t = +०.०२४ मी र C_p = (१२०×१००)/(६×२×१०⁵) = +०.०१० मी। कुल जोड = +०.०३४ मी।",
    codeRef: "Linear Measurement Tape Corrections",
  },
  {
    subjectSlug: "survey",
    province: "both",
    level: "4th",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "If magnetic fore bearing of line AB is S 38°15' E and magnetic declination at the station is 2°45' West, the true Whole Circle Bearing (WCB) of back line BA is:",
    questionNe:
      "रेखा AB को चुम्बकीय अग्र बेयरिङ S ३८°१५' E छ र चुम्बकीय डिक्लिनेसन २°४५' पश्चिम छ भने पछाडिको रेखा BA को साँचो WCB कति हुन्छ?",
    optionsEn: ["324°30'", "319°00'", "139°00'", "316°15'"],
    optionsNe: ["३२४°३०'", "३१९°००'", "१३९°००'", "३१६°१५'"],
    correctIndex: 1,
    explanationEn:
      "Magnetic WCB of AB = 180° − 38°15' = 141°45'. True Bearing = Magnetic Bearing − West Declination = 141°45' − 2°45' = 139°00'. Therefore true WCB of back line BA = 139°00' + 180° = 319°00'.",
    explanationNe:
      "AB को Mag WCB = १८०° − ३८°१५' = १४१°४५'। पश्चिम डिक्लिनेसन घटाउँदा True AB = १३९°००' र BA को True WCB = १३९°००' + १८०° = ३१९°००' हुन्छ।",
    codeRef: "Compass Surveying WCB & Declination",
  },
  {
    subjectSlug: "survey",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "In tangential tacheometry, two vertical angles to upper and lower staff vanes separated by 2.0 m are +6°00' and +2°00' (take tan 6° = 0.1051, tan 2° = 0.0349). Horizontal distance D is:",
    questionNe:
      "ट्यान्जेन्सियल टेकोमेट्रीमा २.० मी दूरीमा रहेका भ्यानका उचाइ कोण +६°००' र +२°००' (tan ६° = ०.१०५१, tan २° = ०.०३४९) छन् भने तेर्सो दूरी D कति हुन्छ?",
    optionsEn: ["28.49 m", "35.62 m", "14.25 m", "57.31 m"],
    optionsNe: ["२८.४९ मी", "३५.६२ मी", "१४.२५ मी", "५७.३१ मी"],
    correctIndex: 0,
    explanationEn:
      "When both angles have the same sign (+), D = S / (tan θ₁ − tan θ₂) = 2.0 / (0.1051 − 0.0349) = 2.0 / 0.0702 = 28.49 m.",
    explanationNe:
      "दुवै कोण एउटै चिन्ह (+) भए D = S / (tan θ₁ − tan θ₂) = २.० / (०.१०५१ − ०.०३४९) = २८.४९ मी हुन्छ।",
    codeRef: "Tacheometry Tangential Formula",
  },

  // 2. RCC (4)
  {
    subjectSlug: "rcc",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "A rectangular RCC beam (b = 300 mm, d = 450 mm) resists factored shear Vu = 120 kN and torsion Tu = 18 kN·m. Per IS 456:2000 Cl. 41.3.1, the equivalent nominal shear stress τve is:",
    questionNe:
      "३०० मिमी चौडाइ र ४५० मिमी प्रभावकारी गहिराइ भएको RCC बीममा Vu = १२० kN र Tu = १८ kN·m लागेमा IS 456 Cl. 41.3.1 अनुसार समतुल्य नोमिनल सियर स्ट्रेस τve कति हुन्छ?",
    optionsEn: ["1.60 N/mm²", "1.52 N/mm²", "0.89 N/mm²", "1.44 N/mm²"],
    optionsNe: [
      "१.६० N/मिमी²",
      "१.५२ N/मिमी²",
      "०.८९ N/मिमी²",
      "१.४४ N/मिमी²",
    ],
    correctIndex: 0,
    explanationEn:
      "IS 456 Cl. 41.3.1: Ve = Vu + 1.6·(Tu/b) = 120 + 1.6×(18/0.30) = 216 kN. τve = 216,000 / (300 × 450) = 1.60 N/mm². Using 1.7 falsely yields 1.52 N/mm².",
    explanationNe:
      "Ve = १२० + १.६×(१८/०.३०) = २१६ kN र τve = २१६००० / (३००×४५०) = १.६० N/मिमी²।",
    codeRef: "IS 456:2000 Cl. 41.3.1",
  },
  {
    subjectSlug: "rcc",
    province: "both",
    level: "5th",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Under IS 456:2000 Limit State of Collapse, maximum compressive concrete strain in (i) pure axial compression, (ii) axial compression + bending with neutral axis outside section, and (iii) pure flexure are:",
    questionNe:
      "IS 456:2000 अनुसार कङ्क्रिटको अधिकतम कम्प्रेसिभ स्ट्रेन (i) शुद्ध अक्षीय दबाब, (ii) न्युट्रल अक्ष खण्डबाहिर भएको अक्षीय+बेन्डिङ, र (iii) शुद्ध बेन्डिङमा क्रमशः कति हुन्छ?",
    optionsEn: [
      "0.002, 0.0035 − 0.75·ε_min, and 0.0035",
      "0.0035, 0.0025, and 0.002",
      "0.002, 0.002 + 0.75·ε_min, and 0.0035",
      "0.002, 0.0035 − 0.50·ε_min, and 0.0035",
    ],
    optionsNe: [
      "०.००२, ०.००३५ − ०.७५·ε_min, र ०.००३५",
      "०.००३५, ०.००२५, र ०.००२",
      "०.००२, ०.००२ + ०.७५·ε_min, र ०.००३५",
      "०.००२, ०.००३५ − ०.५०·ε_min, र ०.००३५",
    ],
    correctIndex: 0,
    explanationEn:
      "IS 456 Cl. 38.1 & 39.1(b): Pure axial = 0.002; pure flexure = 0.0035; when the entire section is compressed, max strain = 0.0035 − 0.75×(least-compressed fiber strain).",
    explanationNe:
      "IS 456 Cl. 39.1(b) अनुसार शुद्ध अक्षीय ०.००२, पूरा खण्ड दबाबमा हुँदा ०.००३५ − ०.७५·ε_min र शुद्ध बेन्डिङ ०.००३५ हुन्छ।",
    codeRef: "IS 456:2000 Cl. 38.1 & 39.1",
  },
  {
    subjectSlug: "rcc",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "For Fe 500 steel in an M25 rectangular beam under IS 456:2000 Limit State Design, limiting moment factor Mu,lim/(fck·b·d²) and minimum tension steel ratio As/(b·d) are:",
    questionNe:
      "M25 कङ्क्रिट र Fe 500 डन्डीका लागि IS 456:2000 अनुसार सीमाबद्ध मोमेन्ट गुणांक Mu,lim/(fck·b·d²) र न्यूनतम टेन्सन स्टिल प्रतिशत कति हुन्छ?",
    optionsEn: [
      "0.133 and 0.17%",
      "0.138 and 0.17%",
      "0.133 and 0.205%",
      "0.148 and 0.12%",
    ],
    optionsNe: [
      "०.१३३ र ०.१७%",
      "०.१३८ र ०.१७%",
      "०.१३३ र ०.२०५%",
      "०.१४८ र ०.१२%",
    ],
    correctIndex: 0,
    explanationEn:
      "For Fe 500, xu,max/d = 0.46 → 0.36×0.46×(1 − 0.42×0.46) = 0.1336 ≈ 0.133 (0.138 is Fe 415). Minimum tension steel = 0.85/fy = 0.85/500 = 0.17%.",
    explanationNe:
      "Fe 500 का लागि ०.१३३ र न्यूनतम स्टिल = ०.८५/५०० = ०.१७% (०.२०५% Fe 415 का लागि हो)।",
    codeRef: "IS 456:2000 Cl. 26.5.1.1 & Cl. 38.1",
  },
  {
    subjectSlug: "rcc",
    province: "both",
    level: "5th",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "A circular RCC column of gross dia 480 mm and core dia 400 mm (M25, Fe 500) needs 5% extra axial capacity per IS 456 Cl. 39.4. Minimum helical steel volume ratio (V_helical / V_core) required is:",
    questionNe:
      "४८० मिमी बाहिरी र ४०० मिमी कोर व्यास भएको स्पाइरल कोलम (M25, Fe 500) ले ५% अतिरिक्त लोड क्षमता पाउन स्पाइरल आयतन र कोर आयतनको न्यूनतम अनुपात कति हुनुपर्छ?",
    optionsEn: ["0.0079", "0.0096", "0.0036", "0.0158"],
    optionsNe: ["०.००७९", "०.००९६", "०.००३६", "०.०१५८"],
    correctIndex: 0,
    explanationEn:
      "IS 456 Cl. 39.4.1: ρ_s ≥ 0.36·(Ag/Ac − 1)·(fck/fy) = 0.36 × ((480/400)² − 1) × (25/500) = 0.36 × 0.44 × 0.05 = 0.00792.",
    explanationNe:
      "ρ_s ≥ ०.३६ × (१.४४ − १) × (२५/५००) = ०.००७९२।",
    codeRef: "IS 456:2000 Cl. 39.4.1",
  },

  // 3. MOS (4)
  {
    subjectSlug: "mos",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "A solid circular shaft carries bending moment M = 3 kN·m and torque T = 4 kN·m simultaneously. The ratio of maximum normal (principal) stress σ_max to maximum shear stress τ_max at the outer fiber is:",
    questionNe:
      "ठोस गोलाकार शाफ्टमा एकैसाथ बेन्डिङ मोमेन्ट M = ३ kN·m र टर्क T = ४ kN·m लाग्दा बाहिरी सतहमा अधिकतम नर्मल स्ट्रेस (σ_max) र अधिकतम सियर स्ट्रेस (τ_max) को अनुपात कति हुन्छ?",
    optionsEn: ["1.60", "0.80", "1.25", "2.00"],
    optionsNe: ["१.६०", "०.८०", "१.२५", "२.००"],
    correctIndex: 0,
    explanationEn:
      "Te = √(3²+4²) = 5 kN·m; Me = 0.5(M + Te) = 4 kN·m. Since σ_max = 32·Me/(πd³) and τ_max = 16·Te/(πd³), ratio σ_max/τ_max = 2·Me/Te = 8/5 = 1.60.",
    explanationNe:
      "Te = ५, Me = ४; तसर्थ σ_max/τ_max = २×४ / ५ = १.६०।",
    codeRef: "Combined Bending & Torsion",
  },
  {
    subjectSlug: "mos",
    province: "both",
    level: "5th",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "A 2D stress element carries σ_x = +120 MPa, σ_y = +40 MPa, and τ_xy = +30 MPa. Principal stresses (σ₁, σ₂) and maximum in-plane shear stress τ_max are:",
    questionNe:
      "२D स्ट्रेस एलिमेन्टमा σ_x = +१२० MPa, σ_y = +४० MPa, र τ_xy = +३० MPa छ भने प्रमुख स्ट्रेस (σ₁, σ₂) र अधिकतम इन-प्लेन सियर स्ट्रेस τ_max कति हुन्छ?",
    optionsEn: [
      "130 MPa, 30 MPa, and 50 MPa",
      "130 MPa, 30 MPa, and 100 MPa",
      "110 MPa, 50 MPa, and 30 MPa",
      "140 MPa, 20 MPa, and 60 MPa",
    ],
    optionsNe: [
      "१३० MPa, ३० MPa, र ५० MPa",
      "१३० MPa, ३० MPa, र १०० MPa",
      "११० MPa, ५० MPa, र ३० MPa",
      "१४० MPa, २० MPa, र ६० MPa",
    ],
    correctIndex: 0,
    explanationEn:
      "Center σ_avg = (120+40)/2 = 80 MPa. Mohr radius R = τ_max = √(40² + 30²) = 50 MPa. Thus σ₁ = 130 MPa, σ₂ = 30 MPa.",
    explanationNe:
      "औसत ८० MPa, त्रिज्या R = τ_max = ५० MPa, तसर्थ σ₁ = १३०, σ₂ = ३०, τ_max = ५० MPa।",
    codeRef: "Mohr Circle Principal Stress",
  },
  {
    subjectSlug: "mos",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "A propped cantilever beam of span L carries full-span UDL w. Ratio of fixed-end hogging moment to maximum span sagging moment is:",
    questionNe:
      "L स्प्यान भएको प्रप्ड क्यान्टिलिभर बिममा पूरा स्प्यानभरि w UDL लाग्दा फिक्स्ड एन्ड हगिङ मोमेन्ट र स्प्यानको अधिकतम स्यागिङ मोमेन्टको अनुपात कति हुन्छ?",
    optionsEn: ["16 : 9", "9 : 16", "2 : 1", "8 : 5"],
    optionsNe: ["१६ : ९", "९ : १६", "२ : १", "८ : ५"],
    correctIndex: 0,
    explanationEn:
      "M_fixed = wL²/8; prop reaction = 3wL/8 → max sagging at x = 3L/8 is M_max(+) = 9wL²/128. Ratio = (wL²/8)/(9wL²/128) = 16/9.",
    explanationNe:
      "M_fixed = wL²/8 र M_max(+) = 9wL²/128 हुँदा अनुपात १६:९ हुन्छ।",
    codeRef: "Indeterminate Beam Analysis",
  },
  {
    subjectSlug: "mos",
    province: "both",
    level: "5th",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "For a closed thin cylindrical pressure vessel with Poisson's ratio μ = 0.30, the ratio of volumetric strain (ε_v) to longitudinal strain (ε_L) is:",
    questionNe:
      "पोइसन अनुपात μ = ०.३० भएको बन्द पातलो बेलनाकार प्रेसर भेसलमा भोल्युमेट्रिक स्ट्रेन (ε_v) र लङ्गिच्युडिनल स्ट्रेन (ε_L) को अनुपात कति हुन्छ?",
    optionsEn: ["9.50", "4.25", "5.00", "3.80"],
    optionsNe: ["९.५०", "४.२५", "५.००", "३.८०"],
    correctIndex: 0,
    explanationEn:
      "ε_v = (pd/4tE)(5 − 4μ) and ε_L = (pd/4tE)(1 − 2μ). For μ = 0.30: (5 − 1.2) / (1 − 0.6) = 3.8 / 0.4 = 9.50. (4.25 is hoop/longitudinal strain ratio).",
    explanationNe:
      "ε_v / ε_L = (5 − 4μ)/(1 − 2μ) = (5 − 1.2)/(1 − 0.6) = ३.८ / ०.४ = ९.५०।",
    codeRef: "Thin Cylinder Strains",
  },

  // 4. SOIL MECHANICS (6)
  {
    subjectSlug: "soil",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "A 4.0 m thick saturated clay layer has SINGLE drainage and coefficient of consolidation c_v = 4×10⁻³ cm²/s. Time required for 50% consolidation (T_v50 = 0.197) is approximately:",
    questionNe:
      "४.० मी बाक्लो संतृप्त क्ले तहमा एकतर्फी निकास (Single drainage) र c_v = ४×१०⁻³ सेमी²/सेकेन्ड छ भने ५०% कन्सोलिडेसन (T_v50 = ०.१९७) हुन कति समय लाग्छ?",
    optionsEn: ["22.8 days", "91.2 days", "45.6 days", "182.4 days"],
    optionsNe: ["२२.८ दिन", "९१.२ दिन", "४५.६ दिन", "१८२.४ दिन"],
    correctIndex: 1,
    explanationEn:
      "Single drainage path H_d = 4.0 m = 400 cm → H_d² = 160,000 cm². t = (0.197 × 160,000) / (4×10⁻³) = 7.88×10⁶ s ≈ 91.2 days. (Double drainage falsely yields 22.8 days).",
    explanationNe:
      "सिंगल ड्रेनेजमा H_d = ४०० सेमी। t = (०.१९७ × ४००²)/(४×१०⁻³ × ८६४००) ≈ ९१.२ दिन। डबल ड्रेनेज झुक्किँदा २२.८ दिन आउँछ।",
    codeRef: "Terzaghi 1D Consolidation Theory",
  },
  {
    subjectSlug: "soil",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "A sand deposit has specific gravity G = 2.70 and porosity n = 40%. Under an upward seepage hydraulic gradient i = 0.68, the Factor of Safety against piping/quicksand boiling is:",
    questionNe:
      "बालुवा तहको विशिष्ट गुरुत्व G = २.७० र पोरोसिटी n = ४०% छ। यदि माथितिर बग्ने सिपेज ग्रेडिएन्ट i = ०.६८ भएमा पाइपिङ विरुद्ध सुरक्षा गुणांक (Factor of Safety) कति हुन्छ?",
    optionsEn: ["1.50", "1.78", "1.02", "2.50"],
    optionsNe: ["१.५०", "१.७८", "१.०२", "२.५०"],
    correctIndex: 0,
    explanationEn:
      "i_c = (G − 1)(1 − n) = (2.70 − 1)(1 − 0.40) = 1.70 × 0.60 = 1.02. Factor of Safety = i_c / i = 1.02 / 0.68 = 1.50.",
    explanationNe:
      "i_c = (२.७० − १)(१ − ०.४०) = १.०२। सुरक्षा गुणांक = १.०२ / ०.६८ = १.५०।",
    codeRef: "Seepage & Quicksand Piping",
  },
  {
    subjectSlug: "soil",
    province: "both",
    level: "5th",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "In a triaxial test on partially saturated soil (Skempton B = 0.95, A = 0.30), cell pressure increases by Δσ₃ = 100 kPa and subsequently axial stress rises so total σ₁ increases by Δσ₁ = 300 kPa. Total pore pressure rise Δu is:",
    questionNe:
      "आंशिक संतृप्त माटोमा (B = ०.९५, A = ०.३०) सेल चाप Δσ₃ = १०० kPa ले बढाइयो र त्यसपछि कुल σ₁ = ३०० kPa ले बढ्यो भने पोर वाटर प्रेसर वृद्धि Δu कति हुन्छ?",
    optionsEn: ["152 kPa", "180.5 kPa", "160 kPa", "123.5 kPa"],
    optionsNe: ["१५२ kPa", "१८०.५ kPa", "१६० kPa", "१२३.५ kPa"],
    correctIndex: 0,
    explanationEn:
      "Δσ_deviator = Δ(σ₁ − σ₃) = 300 − 100 = 200 kPa. Skempton Δu = B·[Δσ₃ + A·Δ(σ₁−σ₃)] = 0.95 × [100 + 0.30×200] = 0.95 × 160 = 152 kPa.",
    explanationNe:
      "Δ(σ₁ − σ₃) = ३०० − १०० = २०० kPa। Δu = ०.९५ × [१०० + ०.३०×२००] = १५२ kPa।",
    codeRef: "Skempton Pore Pressure Equation",
  },
  {
    subjectSlug: "soil",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Water table is at ground surface in sand with γ_sat = 20 kN/m³ (γ_w = 10 kN/m³). If upward seepage occurs at hydraulic gradient i = 0.50, effective vertical stress σ' at depth 4.0 m is:",
    questionNe:
      "जमिनको सतहमै पानीको तह भएको बालुवा (γ_sat = २० kN/m³, γ_w = १० kN/m³) मा माथितिर सिपेज ग्रेडिएन्ट i = ०.५० छ भने ४.० मी गहिराइमा प्रभावकारी भर्टिकल स्ट्रेस σ' कति हुन्छ?",
    optionsEn: ["20 kPa", "40 kPa", "60 kPa", "80 kPa"],
    optionsNe: ["२० kPa", "४० kPa", "६० kPa", "८० kPa"],
    correctIndex: 0,
    explanationEn:
      "With upward seepage, σ' = z·(γ' − i·γ_w) = 4 × (10 − 0.5×10) = 4 × 5 = 20 kPa. Without seepage = 40 kPa; downward seepage = 60 kPa.",
    explanationNe:
      "माथितिर सिपेज हुँदा σ' = ४ × (१० − ०.५×१०) = २० kPa हुन्छ।",
    codeRef: "Effective Stress Under Seepage",
  },
  {
    subjectSlug: "soil",
    province: "both",
    level: "5th",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "A 2.0 m wide square footing rests at depth 1.5 m in saturated clay (c = 40 kPa, φ = 0°, γ = 18 kN/m³, Terzaghi Nc = 5.7, Nq = 1). Using FS = 3.0, the NET safe vs GROSS safe bearing capacities (using 1.3cNc for square footing) are:",
    questionNe:
      "२.० मी वर्ग फुटिङ १.५ मी गहिराइमा संतृप्त क्ले (c = ४० kPa, φ = ०°, γ = १८ kN/m³, Nc = ५.७) मा छ। FS = ३.० मा नेट सेफ र ग्रस सेफ बियरिङ क्षमता (१.३cNc सहित) कति हुन्छ?",
    optionsEn: [
      "98.8 kPa and 125.8 kPa",
      "98.8 kPa and 107.8 kPa",
      "107.8 kPa and 125.8 kPa",
      "76.0 kPa and 103.0 kPa",
    ],
    optionsNe: [
      "९८.८ kPa र १२५.८ kPa",
      "९८.८ kPa र १०७.८ kPa",
      "१०७.८ kPa र १२५.८ kPa",
      "७६.० kPa र १०३.० kPa",
    ],
    correctIndex: 0,
    explanationEn:
      "For square φ=0: q_nu = 1.3·c·Nc + γ·Df·(Nq−1) = 1.3×40×5.7 + 0 = 296.4 kPa. Net safe q_ns = 296.4/3 = 98.8 kPa. Gross safe q_s = q_ns + γ·Df = 98.8 + 18×1.5 = 125.8 kPa.",
    explanationNe:
      "q_nu = १.३×४०×५.७ = २९६.४ kPa → q_ns = २९६.४/३ = ९८.८ kPa, र q_s = ९८.८ + १८×१.५ = १२५.८ kPa।",
    codeRef: "Terzaghi Bearing Capacity IS 6403",
  },
  {
    subjectSlug: "soil",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "According to IS 1498 soil classification, a fine-grained soil has Liquid Limit LL = 48% and Plastic Limit PL = 26%. Compared to the A-line (Ip = 0.73(LL − 20)), this soil classifies as:",
    questionNe:
      "IS 1498 वर्गीकरण अनुसार मिहीन माटोको LL = ४८% र PL = २६% छ। A-रेखा (Ip = ०.७३(LL − २०)) सँग तुलना गर्दा यो माटो कुन वर्गमा पर्छ?",
    optionsEn: [
      "CI (Intermediate compressible inorganic clay)",
      "MI (Intermediate compressible silt)",
      "CL (Low compressible inorganic clay)",
      "CH (High compressible inorganic clay)",
    ],
    optionsNe: [
      "CI (मध्यम कम्प्रेसिबल इनर्गानिक क्ले)",
      "MI (मध्यम कम्प्रेसिबल सिल्ट)",
      "CL (कम कम्प्रेसिबल इनर्गानिक क्ले)",
      "CH (उच्च कम्प्रेसिबल इनर्गानिक क्ले)",
    ],
    correctIndex: 0,
    explanationEn:
      "Soil Ip = 48 − 26 = 22%. A-line Ip = 0.73×(48 − 20) = 0.73×28 = 20.44%. Since Ip(22) > A-line(20.44) → Clay (C), and 35% < LL=48% < 50% → Intermediate (I) → CI.",
    explanationNe:
      "माटोको Ip = २२% > A-लाइन २०.४४% (तसर्थ Clay) र ३५ < LL(४८) < ५० भएकाले CI वर्ग हुन्छ।",
    codeRef: "IS 1498 Plasticity Chart",
  },

  // 5. HYDRAULICS (6)
  {
    subjectSlug: "hydraulic",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "For the most economical TRIANGULAR open channel carrying maximum discharge for given area, the vertex angle and hydraulic radius R in terms of flow depth y are:",
    questionNe:
      "सबैभन्दा मितव्ययी त्रिभुजाकार खुला नहर (सबैभन्दा बढी डिस्चार्जका लागि) मा शीर्ष कोण र प्रवाह गहिराइ y को सन्दर्भमा हाइड्रोलिक त्रिज्या R कति हुन्छ?",
    optionsEn: [
      "90° and y / (2√2)",
      "90° and y / 2",
      "60° and y / (2√3)",
      "120° and y / √2",
    ],
    optionsNe: [
      "९०° र y / (२√२)",
      "९०° र y / २",
      "६०° र y / (२√३)",
      "१२०° र y / √२",
    ],
    correctIndex: 0,
    explanationEn:
      "Side slope z = 1 (45° sides → 90° vertex). Area A = y², wetted perimeter P = 2√2·y → R = A/P = y/(2√2) ≈ 0.3536y (NOT y/2, which holds only for rectangular/trapezoidal).",
    explanationNe:
      "त्रिभुजाकारमा ९०° कोणमा z=1 हुँदा A=y², P=2√2·y → R = y/(२√२) हुन्छ (y/२ आयताकारमा मात्र हो)।",
    codeRef: "Open Channel Best Hydraulic Section",
  },
  {
    subjectSlug: "hydraulic",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "A hydraulic jump occurs in a horizontal rectangular channel with pre-jump depth y₁ = 0.40 m and Froude number Fr₁ = 6.0. Sequent depth y₂ and power/head loss ΔE across the jump are:",
    questionNe:
      "तेर्सो आयताकार नहरमा जम्पअघिको गहिराइ y₁ = ०.४० मी र फ्रुड नम्बर Fr₁ = ६.० हुँदा जम्पपछिको गहिराइ y₂ र हेड लस ΔE कति हुन्छ?",
    optionsEn: [
      "y₂ = 3.20 m and ΔE = 4.29 m",
      "y₂ = 3.40 m and ΔE = 4.29 m",
      "y₂ = 3.20 m and ΔE = 2.14 m",
      "y₂ = 2.40 m and ΔE = 1.92 m",
    ],
    optionsNe: [
      "y₂ = ३.२० मी र ΔE = ४.२९ मी",
      "y₂ = ३.४० मी र ΔE = ४.२९ मी",
      "y₂ = ३.२० मी र ΔE = २.१४ मी",
      "y₂ = २.४० मी र ΔE = १.९२ मी",
    ],
    correctIndex: 0,
    explanationEn:
      "y₂ = (0.40/2)(√(1 + 8×36) − 1) = 0.20×(17 − 1) = 3.20 m. Energy loss ΔE = (y₂ − y₁)³/(4·y₁·y₂) = (2.80)³/(4×0.40×3.20) = 21.952 / 5.12 = 4.2875 m.",
    explanationNe:
      "y₂ = ०.२०×(√२८९ − १) = ३.२० मी। ΔE = (२.८०)³ / (४×०.४०×३.२०) = ४.२९ मी।",
    codeRef: "Belanger Momentum Equation",
  },
  {
    subjectSlug: "hydraulic",
    province: "both",
    level: "5th",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Two pipes of equal length and equal Darcy friction factor f are connected in parallel between two junctions. If diameter D₂ = 2·D₁, the percentage of total flow carried by the larger pipe D₂ is approximately:",
    questionNe:
      "समान लम्बाइ र समान घर्षण गुणांक f भएका दुई पाइप समानान्तर जोडिएका छन्। यदि व्यास D₂ = २·D₁ छ भने ठूलो पाइप D₂ ले कुल प्रवाहको कति प्रतिशत पानी बोक्छ?",
    optionsEn: ["85.0%", "80.0%", "88.9%", "75.0%"],
    optionsNe: ["८५.०%", "८०.०%", "८८.९%", "७५.०%"],
    correctIndex: 0,
    explanationEn:
      "Equal head loss h_f ∝ L·Q²/D⁵ → Q ∝ D^(5/2). Ratio Q₂/Q₁ = 2^(2.5) = 4√2 ≈ 5.657. Share = 5.657/(1 + 5.657) = 85.0%. (Taking D² gives wrong 80%).",
    explanationNe:
      "समान हेड लस हुँदा Q ∝ D^(5/2), अर्थात Q₂/Q₁ = २^(२.५) ≈ ५.६५७ → ५.६५७/६.६५७ = ८५.०%।",
    codeRef: "Darcy-Weisbach Parallel Pipes",
  },
  {
    subjectSlug: "hydraulic",
    province: "both",
    level: "5th",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "A turbine develops P = 256 kW under net head H = 16 m while running at N = 600 rpm. Its specific speed N_s (SI units using kW) is:",
    questionNe:
      "१६ मी नेट हेडमा ६०० rpm मा घुम्दै २५६ kW शक्ति उत्पादन गर्ने टर्बाइनको स्पेसिफिक स्पीड N_s (kW एकाइमा) कति हुन्छ?",
    optionsEn: ["300 rpm", "150 rpm", "600 rpm", "75 rpm"],
    optionsNe: ["३०० rpm", "१५० rpm", "६०० rpm", "७५ rpm"],
    correctIndex: 0,
    explanationEn:
      "N_s = N·√P / H^(5/4) = 600 × √256 / 16^(5/4) = 600 × 16 / 32 = 300 rpm (Francis/Mixed-flow range).",
    explanationNe:
      "N_s = ६०० × √२५६ / १६^(५/४) = ६०० × १६ / ३२ = ३०० rpm।",
    codeRef: "Hydraulic Turbine Specific Speed",
  },
  {
    subjectSlug: "hydraulic",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Ratio of minimum specific energy E_min to critical depth y_c for (i) Rectangular, (ii) Parabolic, and (iii) Triangular open channels are respectively:",
    questionNe:
      "(i) आयताकार, (ii) पाराबोलिक, र (iii) त्रिभुजाकार खुला नहरमा न्यूनतम विशिष्ट ऊर्जा E_min र क्रिटिकल गहिराइ y_c को अनुपात क्रमशः कति हुन्छ?",
    optionsEn: [
      "1.50, 1.33, and 1.25",
      "1.50, 1.25, and 1.33",
      "1.25, 1.33, and 1.50",
      "1.67, 1.50, and 1.25",
    ],
    optionsNe: [
      "१.५०, १.३३, र १.२५",
      "१.५०, १.२५, र १.३३",
      "१.२५, १.३३, र १.५०",
      "१.६७, १.५०, र १.२५",
    ],
    correctIndex: 0,
    explanationEn:
      "At critical flow V²/2g = D_h/2. Rect: D_h=y_c → E_min = 1.50·y_c. Parabolic: D_h=(2/3)y_c → E_min = (4/3)y_c = 1.33·y_c. Triangular: D_h=y_c/2 → E_min = 1.25·y_c.",
    explanationNe:
      "आयताकारमा ३/२ (१.५०), पाराबोलिकमा ४/३ (१.३३) र त्रिभुजाकारमा ५/४ (१.२५) y_c हुन्छ।",
    codeRef: "Specific Energy Critical Flow",
  },
  {
    subjectSlug: "hydraulic",
    province: "both",
    level: "5th",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "If bulk modulus of water to Young's modulus of steel ratio is K/E = 0.01 and pipe diameter-to-thickness ratio is D/t = 50, elastic pipe water-hammer wave celerity c compared to rigid pipe celerity c₀ = √(K/ρ) is:",
    questionNe:
      "पानी र स्टिलको अनुपात K/E = ०.०१ र पाइपको D/t = ५० छ भने लचिलो पाइपमा वाटर ह्यामर तरङ्ग गति c कठोर पाइपको गति c₀ को तुलनामा कति हुन्छ?",
    optionsEn: ["0.816 c₀", "0.667 c₀", "0.500 c₀", "0.909 c₀"],
    optionsNe: ["०.८१६ c₀", "०.६६७ c₀", "०.५०० c₀", "०.९०९ c₀"],
    correctIndex: 0,
    explanationEn:
      "c = c₀ / √(1 + (K·D)/(E·t)) = c₀ / √(1 + 0.01×50) = c₀ / √1.5 = 0.8165 c₀ (forgetting the square root falsely gives 0.667 c₀).",
    explanationNe:
      "c = c₀ / √(१ + ०.०१×५०) = c₀ / √१.५ = ०.८१६ c₀। वर्गमूल नलिँदा ०.६६७ गल्ती आउँछ।",
    codeRef: "Unsteady Pipe Flow Water Hammer",
  },

  // 6. HIGHWAY (6)
  {
    subjectSlug: "highway",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "On a Nepal hill road (Nepal Road Standard NRS 2070, max e = 10%), a horizontal curve of radius R = 100 m has design speed V = 50 km/h. The designed superelevation e and resulting lateral friction coefficient f mobilized are:",
    questionNe:
      "नेपाल सडक मापदण्ड NRS 2070 अनुसार पहाडी सडक (अधिकतम e = १०%) मा R = १०० मी र डिजाइन गति V = ५० किमि/घन्टा भएमा अपनाइने सुपर-एलिभेसन e र आवश्यक पार्श्व घर्षण f कति हुन्छ?",
    optionsEn: [
      "e = 0.100 and f = 0.097",
      "e = 0.111 and f = 0.086",
      "e = 0.070 and f = 0.127",
      "e = 0.100 and f = 0.150",
    ],
    optionsNe: [
      "e = ०.१०० र f = ०.०९७",
      "e = ०.१११ र f = ०.०८६",
      "e = ०.०७० र f = ०.१२७",
      "e = ०.१०० र f = ०.१५०",
    ],
    correctIndex: 0,
    explanationEn:
      "Step 1: Mixed traffic e = V²/(225R) = 2500/22500 = 0.111 > 0.10 (hill max) → Cap e = 0.100. Step 2: Check f = V²/(127R) − e = 2500/12700 − 0.100 = 0.1969 − 0.100 = 0.097 (<0.15 safe).",
    explanationNe:
      "V²/(२२५R)=०.१११ > ०.१० भएकाले पहाडी अधिकतम e = ०.१०० तोकिन्छ। अनि f = २५००/१२७०० − ०.१०० = ०.०९७ (<०.१५ सुरक्षित)।",
    codeRef: "NRS 2070 Super-elevation Step Check",
  },
  {
    subjectSlug: "highway",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Calculate Stopping Sight Distance (SSD) on a 3% DOWNGRADE for design speed V = 72 km/h (20 m/s), reaction time t = 2.5 s, f = 0.35, and take g = 10 m/s²:",
    questionNe:
      "३% ओरालो (Downgrade) मा डिजाइन गति V = ७२ किमि/घन्टा (२० मी/से), प्रतिक्रिया समय २.५ से, घर्षण ०.३५, र g = १० मी/से² हुँदा स्टपिङ साइट डिस्ट्यान्स (SSD) कति हुन्छ?",
    optionsEn: ["112.5 m", "102.6 m", "90.0 m", "124.2 m"],
    optionsNe: ["११२.५ मी", "१०२.६ मी", "९०.० मी", "१२४.२ मी"],
    correctIndex: 0,
    explanationEn:
      "SSD = v·t + v²/[2·g·(f − s)] = 20×2.5 + 400/[2×10×(0.35 − 0.03)] = 50 + 400/6.4 = 50 + 62.5 = 112.5 m. Using +0.03 (upgrade) yields 102.6 m.",
    explanationNe:
      "ओरालोमा (f − ०.०३) = ०.३२ प्रयोग हुन्छ: SSD = ५० + ४००/(२०×०.३२) = ५० + ६२.५ = ११२.५ मी।",
    codeRef: "Geometric Design SSD on Gradient",
  },
  {
    subjectSlug: "highway",
    province: "both",
    level: "5th",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Total extra widening needed on a 2-lane curve of radius R = 80 m (wheelbase l = 6.0 m, speed V = 50 km/h; take √80 = 8.944) per NRS 2070 / IRC is closest to:",
    questionNe:
      "२-लेन घुम्तीमा त्रिज्या R = ८० मी, ह्विलबेस ६.० मी, र गति ५० किमि/घन्टा हुँदा कुल अतिरिक्त चौडाइ (Extra Widening) कति चाहिन्छ?",
    optionsEn: ["1.04 m", "0.45 m", "0.81 m", "1.49 m"],
    optionsNe: ["१.०४ मी", "०.४५ मी", "०.८१ मी", "१.४९ मी"],
    correctIndex: 0,
    explanationEn:
      "Mechanical widening W_m = n·l²/(2R) = 2×36/(2×80) = 0.450 m. Psychological widening W_ps = V/(9.5·√R) = 50/(9.5×8.944) = 0.588 m. Total = 0.450 + 0.588 = 1.038 ≈ 1.04 m.",
    explanationNe:
      "W_m = २×३६/(२×८०) = ०.४५ मी र W_ps = ५०/(९.५×८.९४४) = ०.५८८ मी → कुल = १.०४ मी।",
    codeRef: "NRS 2070 Extra Curve Widening",
  },
  {
    subjectSlug: "highway",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "In a CBR test, penetration loads are 685 kg at 2.5 mm and 1,130.25 kg at 5.0 mm (standard crushed aggregate loads: 1,370 kg at 2.5 mm; 2,055 kg at 5.0 mm). If a repeat test confirms the same trend, the design CBR value is:",
    questionNe:
      "CBR परीक्षणमा २.५ मिमीमा ६८५ केजी र ५.० मिमीमा १,१३०.२५ केजी लोड आयो र पुनः परीक्षणमा पनि यही क्रम दोहोरियो भने डिजाइन CBR कति लिइन्छ?",
    optionsEn: ["55%", "50%", "52.5%", "65%"],
    optionsNe: ["५५%", "५०%", "५२.५%", "६५%"],
    correctIndex: 0,
    explanationEn:
      "CBR at 2.5 mm = 685/1370 = 50%; at 5.0 mm = 1130.25/2055 = 55%. When 5.0 mm CBR exceeds 2.5 mm CBR and persists on retest, standard rule takes the 5.0 mm value (55%).",
    explanationNe:
      "२.५ मिमीमा ५०% र ५.० मिमीमा ५५% आयो। दोहोर्‍याएर परीक्षण गर्दा पनि ५.० मिमीको मान बढी भए ५.० मिमीकै मान (५५%) डिजाइनमा लिइन्छ।",
    codeRef: "IS 2720 Part 16 CBR Specification",
  },
  {
    subjectSlug: "highway",
    province: "both",
    level: "4th",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "If standard 8.2-tonne single axle load is replaced by a 12.3-tonne single axle load, by the AASHTO Fourth-Power Damage Law the relative pavement damage factor increases by:",
    questionNe:
      "मानक ८.२ टन एकल एक्सल लोडको सट्टा १२.३ टन एक्सल लोड चल्दा AASHTO को चौथो-घात नियम अनुसार सडक क्षति कारक कति गुणाले बढ्छ?",
    optionsEn: ["5.06 times", "3.375 times", "2.25 times", "1.50 times"],
    optionsNe: ["५.०६ गुणा", "३.३७५ गुणा", "२.२५ गुणा", "१.५० गुणा"],
    correctIndex: 0,
    explanationEn:
      "Vehicle Damage Factor (Equivalency Factor) = (W / W_std)⁴ = (12.3 / 8.2)⁴ = (1.5)⁴ = 5.0625.",
    explanationNe:
      "क्षति कारक = (१२.३ / ८.२)⁴ = (१.५)⁴ = ५.०६२५ गुणा हुन्छ।",
    codeRef: "IRC 37 / AASHTO Axle Load Equivalency",
  },
  {
    subjectSlug: "highway",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Under Nepal Road Standard (NRS 2070), the Limiting vs Exceptional gradients permitted ONLY in short stretches of mountain/steep terrain (Class II / III) are respectively:",
    questionNe:
      "नेपाल सडक मापदण्ड (NRS 2070) अनुसार अति भिरालो (Steep) भूभागमा छोटो खण्डका लागि अनुमति दिइने लिमिटिङ (Limiting) र एक्सेप्सनल (Exceptional) ग्रेडिएन्ट क्रमशः कति हुन्?",
    optionsEn: [
      "6% (Limiting) and 7%–12% depending on length",
      "5% and 6%",
      "8% and 10%",
      "10% and 12%",
    ],
    optionsNe: [
      "६%–७% (लिमिटिङ) र १०%–१२% (एक्सेप्सनल दूरी अनुसार)",
      "५% र ६%",
      "८% र १०%",
      "१०% र १२%",
    ],
    correctIndex: 0,
    explanationEn:
      "NRS 2070 specifies Ruling gradient 5%–6% (mountainous/steep), Limiting gradient 6%–7%, and Exceptional gradient (7%–12% depending on road class) allowed only over short discontinuous stretches <= 100 m per km.",
    explanationNe:
      "NRS अनुसार रुलिङ ५-६%, लिमिटिङ ६-७%, र एक्सेप्सनल छोटो खण्डमा मात्र ७%-१२% (सडक श्रेणी अनुसार) तोकिएको हुन्छ।",
    codeRef: "Nepal Road Standard NRS 2070 Gradients",
  },

  // 7. C. MANAGEMENT & ESTIMATE & IRRIGATION & WATER SUPPLY (10)
  {
    subjectSlug: "c-management",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "A PERT critical path has two serial activities: A(to=2, tm=5, tp=8 days) and B(to=4, tm=7, tp=16 days). Expected project duration and standard deviation σ_project are:",
    questionNe:
      "PERT क्रिटिकल पाथमा क्रमशः दुई क्रियाकलाप A(२, ५, ८ दिन) र B(४, ७, १६ दिन) छन् भने अपेक्षित अवधि र प्रोजेक्ट स्ट्यान्डर्ड डेभिएसन σ_project कति हुन्छ?",
    optionsEn: [
      "13 days and √5 (≈ 2.24) days",
      "13 days and 3.00 days",
      "12 days and √5 (≈ 2.24) days",
      "13 days and 5.00 days",
    ],
    optionsNe: [
      "१३ दिन र √५ (≈ २.२४) दिन",
      "१३ दिन र ३.०० दिन",
      "१२ दिन र √५ (≈ २.२४) दिन",
      "१३ दिन र ५.०० दिन",
    ],
    correctIndex: 0,
    explanationEn:
      "t_eA = (2+20+8)/6 = 5 d, σ_A = (8−2)/6 = 1 d. t_eB = (4+28+16)/6 = 8 d, σ_B = (16−4)/6 = 2 d. Mean = 5+8 = 13 d. Variances add (NOT SD!): σ² = 1² + 2² = 5 → σ = √5 ≈ 2.24 d.",
    explanationNe:
      "औसत ५+८ = १३ दिन। भेरियन्स जोडिन्छन् (SD सिधै जोडिन्न!): σ² = १² + २² = ५ → σ = √५ ≈ २.२४ दिन।",
    codeRef: "PERT Variance Additive Theorem",
  },
  {
    subjectSlug: "c-management",
    province: "both",
    level: "5th",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Activity X takes 8 days (cost Rs 40,000) normally and can crash to 5 days (cost Rs 52,000); parallel Activity Y on another critical path takes 8 days (Rs 30,000) and crashes to 6 days (Rs 36,000). Minimum extra direct cost to reduce total project duration by 2 days is:",
    questionNe:
      "समानान्तर क्रिटिकल पाथमा X (८ दिन/रु ४०,००० → ५ दिन/रु ५२,०००) र Y (८ दिन/रु ३०,००० → ६ दिन/रु ३६,०००) छन्। प्रोजेक्ट २ दिन घटाउन न्यूनतम अतिरिक्त प्रत्यक्ष खर्च कति लाग्छ?",
    optionsEn: ["Rs 14,000", "Rs 8,000", "Rs 6,000", "Rs 18,000"],
    optionsNe: ["रु १४,०००", "रु ८,०००", "रु ६,०००", "रु १८,०००"],
    correctIndex: 0,
    explanationEn:
      "Cost slopes: X = (52,000−40,000)/(8−5) = Rs 4,000/day; Y = (36,000−30,000)/(8−6) = Rs 3,000/day. Both parallel critical paths must be crashed by 2 days: 2×(4,000 + 3,000) = Rs 14,000.",
    explanationNe:
      "X स्लोप रु ४,०००/दिन र Y स्लोप रु ३,०००/दिन। दुवै समानान्तर क्रिटिकल पाथ २ दिन घटाउन २×(४०००+३०००) = रु १४,००० लाग्छ।",
    codeRef: "CPM Network Crashing",
  },
  {
    subjectSlug: "estimate",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Over 60 m road length (two 30 m intervals), cross-sectional embankment areas are A₀ = 10 m², A₁ = 18 m², A₂ = 30 m². Comparing Trapezoidal rule against Prismoidal formula:",
    questionNe:
      "६० मी सडकमा (दुई ३० मी खण्ड) काटिएको क्षेत्रफल A₀ = १० मी², A₁ = १८ मी², A₂ = ३० मी² छ। ट्र्यापेजोइडल सूत्रलाई प्रिज्मोइडल सूत्रसँग तुलना गर्दा:",
    optionsEn: [
      "Trapezoidal overestimates by 20 m³ (1,140 vs 1,120 m³)",
      "Prismoidal overestimates by 20 m³ (1,140 vs 1,120 m³)",
      "Both give identical volume 1,140 m³",
      "Trapezoidal overestimates by 40 m³",
    ],
    optionsNe: [
      "ट्र्यापेजोइडलले २० मी³ बढी देखाउँछ (१,१४० बनाम १,१२० मी³)",
      "प्रिज्मोइडलले २० मी³ बढी देखाउँछ",
      "दुवैले बराबर १,१४० मी³ दिन्छन्",
      "ट्र्यापेजोइडलले ४० मी³ बढी देखाउँछ",
    ],
    correctIndex: 0,
    explanationEn:
      "V_trap = 30×[(10+18)/2 + (18+30)/2] = 30×(14+24) = 1,140 m³. V_prism = (30/3)×(10 + 4×18 + 30) = 10×112 = 1,120 m³. Trapezoidal ALWAYS overestimates slightly (+20 m³ here).",
    explanationNe:
      "V_trap = १,१४० मी³ र V_prism = १०×११२ = १,१२० मी³; तसर्थ ट्र्यापेजोइडलले २० मी³ बढी मापन गर्छ।",
    codeRef: "Earthwork Volume Prismoidal Correction",
  },
  {
    subjectSlug: "estimate",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "A single-story room perimeter centerline is 36.0 m and has ONE internal partition wall of center-to-center length 8.0 m (two T-junctions). If wall thickness is 0.30 m, the net centerline length for brickwork quantity is:",
    questionNe:
      "३६.० मी बाहिरी सेन्टरलाइन र भित्री ८.० मी (C/C) विभाजन पर्खाल (दुई T-जंक्सन) भएको कोठामा पर्खालको मोटाइ ०.३० मी भए खुद सेन्टरलाइन लम्बाइ कति हुन्छ?",
    optionsEn: ["43.70 m", "44.00 m", "43.40 m", "43.85 m"],
    optionsNe: ["४३.७० मी", "४४.०० मी", "४३.४० मी", "४३.८५ मी"],
    correctIndex: 0,
    explanationEn:
      "Total raw centerline = 36.0 + 8.0 = 44.00 m. Deduct half wall width per T-junction: 2 × (0.30 / 2) = 0.30 m. Net centerline = 44.00 − 0.30 = 43.70 m.",
    explanationNe:
      "कुल कच्चा सेन्टरलाइन = ४४.०० मी। प्रत्येक T-जंक्सनमा आधा मोटाइ घट्छ → २ × ०.१५ = ०.३० मी घटाउँदा ४३.७० मी हुन्छ।",
    codeRef: "Center-Line Method Junction Rule",
  },
  {
    subjectSlug: "estimate",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Under IS 1200 Part 3 for brickwork measurement, which item is NOT deducted from gross wall volume?",
    questionNe:
      "IS 1200 भाग ३ अनुसार इँटाको गारो नाप्दा तलका मध्ये कुनचाहिँ कुल आयतनबाट घटाउन (Deduct गर्न) पर्दैन?",
    optionsEn: [
      "Openings up to 0.10 m², ends of beams/joists/rafters, and wall plates up to 10 cm thick",
      "Window openings of size 0.60 m × 0.90 m",
      "RCC lintels spanning full wall thickness with height 150 mm",
      "Semi-circular arch openings of span 1.20 m",
    ],
    optionsNe: [
      "०.१० मी² सम्मका प्वाल, बिम/राफ्टरका छेउ र १० सेमी सम्मका वाल प्लेट",
      "०.६० मी × ०.९० मी झ्यालका प्वाल",
      "पर्खालभरि फैलिएका १५० मिमी उचाइका RCC लिन्टेल",
      "१.२० मी स्प्यानका अर्ध-गोलाकार आर्च प्वाल",
    ],
    correctIndex: 0,
    explanationEn:
      "IS 1200 Part 3 exempts deductions for openings <= 0.10 m², ends of joists/beams/posts <= 0.05 m² bearing area, and bed/wall plates up to 100 mm thick.",
    explanationNe:
      "IS 1200 अनुसार ०.१० मी² सम्मका स-साना प्वाल, बिमका छेउ र १०० मिमी सम्मका वाल प्लेट घटाइँदैन।",
    codeRef: "IS 1200 Part 3 Brickwork Deductions",
  },
  {
    subjectSlug: "irrigation",
    province: "both",
    level: "5th",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "In Lacey's regime equations, if design discharge Q remains constant while median bed silt diameter increases such that silt factor f becomes 8 times larger, the regime bed slope S becomes:",
    questionNe:
      "लेसीको रेजिम समीकरणमा डिस्चार्ज Q स्थिर राखेर सिल्ट फ्याक्टर f ८ गुणा बढाइयो भने नहरको बेड स्लोप S कति गुणा बढ्छ?",
    optionsEn: ["32 times", "8 times", "16 times", "4 times"],
    optionsNe: ["३२ गुणा", "८ गुणा", "१६ गुणा", "४ गुणा"],
    correctIndex: 0,
    explanationEn:
      "Lacey regime bed slope S = f^(5/3) / (3340 · Q^(1/6)). With Q constant, S ∝ f^(5/3) = 8^(5/3) = (2³)^(5/3) = 2⁵ = 32 times steeper.",
    explanationNe:
      "S ∝ f^(५/३) / Q^(१/६) हुन्छ। Q स्थिर हुँदा ८^(५/३) = २⁵ = ३२ गुणा ठाडो ढलान चाहिन्छ।",
    codeRef: "Lacey Regime Theory Scaling",
  },
  {
    subjectSlug: "irrigation",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Soil root zone depth is 0.80 m, apparent specific gravity = 1.50, Field Capacity = 27%, Permanent Wilting Point = 11%. If irrigation starts at 75% depletion of available moisture, net depth of irrigation water required is:",
    questionNe:
      "जरा क्षेत्र गहिराइ ०.८० मी, सापेक्षिक घनत्व १.५०, फिल्ड क्यापासिटी २७%, विल्तिङ बिन्दु ११% छ। उपलब्ध चिस्यानको ७५% घटेपछि सिँचाइ गर्दा चाहिने पानीको खुद गहिराइ कति हुन्छ?",
    optionsEn: ["144 mm", "192 mm", "128 mm", "96 mm"],
    optionsNe: ["१४४ मिमी", "१९२ मिमी", "१२८ मिमी", "९६ मिमी"],
    correctIndex: 0,
    explanationEn:
      "Available Moisture Depth = γ_d/γ_w × d × (FC − PWP) = 1.50 × 0.80 × (0.27 − 0.11) = 0.192 m = 192 mm. Readily available at 75% = 0.75 × 192 = 144 mm.",
    explanationNe:
      "कुल उपलब्ध चिस्यान = १.५० × ०.८० × (०.२७−०.११) = १९२ मिमी। ७५% उपयोगमा खुद सिँचाइ = ०.७५ × १९२ = १४४ मिमी।",
    codeRef: "Soil-Water-Plant Irrigation Relationship",
  },
  {
    subjectSlug: "water-supply",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "In a Hardy-Cross pipe network analysis using Hazen-Williams head loss h_L = K·Q^(1.85), the loop flow correction ΔQ formula uses denominator factor n equal to:",
    questionNe:
      "हेजन-विलियम्स सूत्र h_L = K·Q^(१.८५) प्रयोग गरेर हार्डी-क्रस पाइप नेटवर्क विश्लेषण गर्दा ΔQ सुधार सूत्रको हर (Denominator) मा कुन गुणांक n राखिन्छ?",
    optionsEn: ["1.85", "2.00", "0.54", "1.30"],
    optionsNe: ["१.८५", "२.००", "०.५४", "१.३०"],
    correctIndex: 0,
    explanationEn:
      "Hardy-Cross ΔQ = −Σh_L / [n·Σ(|h_L/Q|)], where n is the flow exponent in h_L = K·Q^n. For Hazen-Williams, n = 1.85 (Darcy-Weisbach uses n = 2.00).",
    explanationNe:
      "हार्डी-क्रस ΔQ = −Σh_L / [n·Σ(h_L/Q)] मा हेजन-विलियम्सका लागि n = १.८५ र डार्सी-वेस्ब्याखका लागि २.०० हुन्छ।",
    codeRef: "Hardy-Cross Pipe Network Method",
  },
  {
    subjectSlug: "water-supply",
    province: "both",
    level: "5th",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Comparing discrete (Type I) vs flocculent (Type II) sedimentation in an ideal rectangular horizontal-flow settling basin:",
    questionNe:
      "आदर्श आयताकार सेडिमेन्टेसन ट्याङ्कमा डिस्क्रीट (Type I) र फ्लोकुलेन्ट (Type II) कण थिग्य्राउने प्रक्रियाबारे सही कथन कुन हो?",
    optionsEn: [
      "Type I removal depends ONLY on Surface Overflow Rate (Q/A_s), whereas Type II removal depends on BOTH Overflow Rate AND basin depth / detention time",
      "Both Type I and Type II depend strictly on detention time and are independent of depth",
      "Increasing depth improves Type I discrete particle settling efficiency at fixed Q and A_s",
      "Type I removal depends solely on horizontal flow velocity",
    ],
    optionsNe: [
      "Type I केवल सतह ओभरफ्लो दर (Q/A_s) मा भर पर्छ भने Type II ओभरफ्लो दर र गहिराइ/डिटेन्सन समय दुवैमा भर पर्छ",
      "Type I र II दुवै गहिराइबाट स्वतन्त्र हुन्छन्",
      "स्थिर Q र A_s मा गहिराइ बढाउँदा Type I कण थिग्रिने दक्षता बढ्छ",
      "Type I केवल तेर्सो प्रवाह वेगमा भर पर्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "For Type I discrete settling, efficiency η = v_s / (Q/A_s) is independent of depth H. For Type II flocculent particles, deeper tanks provide more collision time, so efficiency rises with BOTH lower SOR and longer detention time.",
    explanationNe:
      "Type I गहिराइमा निर्भर हुँदैन (केवल Q/A_s मा), तर Type II फ्लोकुलेन्टमा कण ठोक्किने समय चाहिने हुँदा गहिराइ र डिटेन्सन समय दुवै महत्त्वपूर्ण हुन्छ।",
    codeRef: "Water Treatment Sedimentation Kinetics",
  },
  {
    subjectSlug: "water-supply",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "In breakpoint chlorination of raw water containing ammonia/organics, Stage 2 → Stage 3 (hump to dip) corresponds to:",
    questionNe:
      "पानी शुद्धीकरणमा ब्रेक-पोइन्ट क्लोरिनेसन वक्रको चरण २ बाट चरण ३ (शिखरबाट तल खाल्डोसम्म झर्ने भाग) ले के जनाउँछ?",
    optionsEn: [
      "Oxidation/destruction of chloramines and chloro-organics before free available chlorine emerges",
      "Instantaneous formation of mono- and dichloramines",
      "Consumption of chlorine strictly by Fe²⁺ and Mn²⁺ ions",
      "Pure build-up of free HOCl residual proportional to dose",
    ],
    optionsNe: [
      "मुक्त क्लोरिन निस्कनुअघि क्लोरामाइन र क्लोरो-अर्ग्यानिक यौगिकहरू अक्सिडाइज भई नष्ट हुनु",
      "तत्काल मोनो र डाइक्लोरामाइन बन्नु",
      "केवल फलाम र म्याङ्गनिजले क्लोरिन खपत गर्नु",
      "सिधै फ्री HOCl अवशेष बढ्दै जानु",
    ],
    correctIndex: 0,
    explanationEn:
      "Stage 1: reducing agents (Fe/Mn/H2S); Stage 2: chloramines form (residual rises); Stage 3: further chlorine oxidizes chloramines to N₂/N₂O until breakpoint dip; Stage 4: free residual HOCl/OCl⁻ rises 1:1.",
    explanationNe:
      "चरण २ मा बनेका क्लोरामाइन चरण ३ मा थप क्लोरिनले अक्सिडाइज भई नष्ट हुन्छन् र ब्रेकपोइन्टपछि मात्र फ्री क्लोरिन बढ्छ।",
    codeRef: "Breakpoint Chlorination Chemistry",
  },

  // 8. BUILDING, C. MATERIAL, GEOLOGY (11)
  {
    subjectSlug: "building",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Under NBC 105:2020 (Seismic Design of Buildings in Nepal), the seismic force reduction is factored via Ductility Factor (R_μ) and Overstrength Factor (Ω_u). For a Reinforced Concrete Moment Resisting Frame (MRF) at Ultimate Limit State (ULS), the combined R_μ × Ω_u is:",
    questionNe:
      "NBC 105:2020 अनुसार अल्टिमेट लिमिट स्टेट (ULS) मा प्रबलित कङ्क्रिट मोमेन्ट रेजिस्टिङ फ्रेम (RC MRF) का लागि डक्टिलिटी (R_μ) र ओभरस्ट्रेन्थ (Ω_u) को गुणनफल कति हुन्छ?",
    optionsEn: [
      "4.0 × 1.5 = 6.0",
      "5.0 × 1.0 = 5.0",
      "3.0 × 1.5 = 4.5",
      "4.0 × 1.2 = 4.8",
    ],
    optionsNe: [
      "४.० × १.५ = ६.०",
      "५.० × १.० = ५.०",
      "३.० × १.५ = ४.५",
      "४.० × १.२ = ४.८",
    ],
    correctIndex: 0,
    explanationEn:
      "NBC 105:2020 Table 5.2 specifies for RC Moment Resisting Frame: R_μ = 4.0 and ULS Ω_u = 1.5 (combined 6.0). Note that 5.0 was the old IS 1893 / NBC 105:1994 single K/R value.",
    explanationNe:
      "NBC 105:2020 तालिका ५.२ अनुसार RC MRF का लागि R_μ = ४.० र Ω_u = १.५ हुन्छ (पुरानो कोडमा ५.० मात्र थियो)।",
    codeRef: "NBC 105:2020 Table 5.2",
  },
  {
    subjectSlug: "building",
    province: "both",
    level: "5th",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Under IS 13920:2016 ductile detailing for beams (special confining reinforcement near ends over length 2d), maximum stirrup spacing in the confining zone shall NOT exceed:",
    questionNe:
      "IS 13920:2016 अनुसार बिमको छेउबाट २d कन्फाइनिङ जोनमा स्टिरप्सको अधिकतम दूरी कतिभन्दा बढी हुनु हुँदैन?",
    optionsEn: [
      "Least of d/4, 8·db of smallest longitudinal bar, and 100 mm",
      "Least of d/4, 12·db, and 150 mm",
      "Least of d/2, 8·db, and 100 mm",
      "Least of d/4, 6·db, and 75 mm",
    ],
    optionsNe: [
      "d/४, सानो मुख्य डन्डीको ८·db र १०० मिमी मध्ये सानो मान",
      "d/४, १२·db र १५० मिमी मध्ये सानो",
      "d/२, ८·db र १०० मिमी मध्ये सानो",
      "d/४, ६·db र ७५ मिमी मध्ये सानो",
    ],
    correctIndex: 0,
    explanationEn:
      "IS 13920:2016 Cl. 6.3.5.2 specifies beam special confining hoop spacing <= min(d/4, 8 × diameter of smallest longitudinal bar, 100 mm). Elsewhere <= d/2.",
    explanationNe:
      "IS 13920 Cl. 6.3.5.2 अनुसार बिमको कन्फाइनिङ जोनमा d/४, ८·db (सानो मुख्य डन्डी), र १०० मिमी मध्ये न्यूनतम राखिन्छ।",
    codeRef: "IS 13920:2016 Cl. 6.3.5",
  },
  {
    subjectSlug: "building",
    province: "both",
    level: "4th",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "In brick efflorescence testing as per IS 3495 Part 3, deposits covering between 10% and 50% of the exposed brick surface WITHOUT flaking or powdering the surface are classified as:",
    questionNe:
      "IS 3495 भाग ३ अनुसार इँटाको सतहको १०% देखि ५०% भाग नुनिलो दागले ढाकिएको तर सतह नफुट्ने वा नझर्ने अवस्थालाई के भनिन्छ?",
    optionsEn: ["Moderate", "Slight", "Heavy", "Serious"],
    optionsNe: ["मध्यम (Moderate)", "हल्का (Slight)", "गहिरो (Heavy)", "गम्भीर (Serious)"],
    correctIndex: 0,
    explanationEn:
      "IS 3495 Part 3: Nil (0%), Slight (<=10%, thin), Moderate (10%–50%, no powdering/flaking), Heavy (>50% or flaking), Serious (heavy deposits + flaking).",
    explanationNe:
      "IS 3495 अनुसार <=१०% हल्का (Slight), १०–५०% बिना फुटे मध्यम (Moderate), र >५०% हेभी/सिरियस हुन्छ।",
    codeRef: "IS 3495 Part 3 Brick Testing",
  },
  {
    subjectSlug: "c-material",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Match Bogue compounds in Portland cement strictly with their peak contribution order: Earliest strength (24h–7d) vs Slowest strength (28d–1yr) vs Highest heat of hydration (cal/g):",
    questionNe:
      "पोर्टल्यान्ड सिमेन्टमा बोग यौगिकहरू (Bogue compounds) को क्रम मिलाउनुहोस्: सुरुवाती शक्ति (२४ घण्टा–७ दिन), ढिलो शक्ति (२८ दिन–१ वर्ष), र उच्चतम हाइड्रेसन तापक्रम:",
    optionsEn: [
      "C₃S, C₂S, and C₃A respectively",
      "C₃A, C₂S, and C₃S respectively",
      "C₃S, C₄AF, and C₃A respectively",
      "C₂S, C₃S, and C₄AF respectively",
    ],
    optionsNe: [
      "क्रमशः C₃S, C₂S, र C₃A",
      "क्रमशः C₃A, C₂S, र C₃S",
      "क्रमशः C₃S, C₄AF, र C₃A",
      "क्रमशः C₂S, C₃S, र C₄AF",
    ],
    correctIndex: 0,
    explanationEn:
      "C₃S provides early 7-day strength (500 J/g); C₂S provides ultimate/late strength beyond 28 days (260 J/g); C₃A generates the highest heat of hydration (~865 J/g) and causes flash set.",
    explanationNe:
      "सुरुवाती शक्ति C₃S, पछिल्लो शक्ति C₂S, र सबैभन्दा बढी हाइड्रेसन ताप (८६५ J/g) C₃A ले दिन्छ।",
    codeRef: "Cement Chemistry Bogue Compounds",
  },
  {
    subjectSlug: "c-material",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Under IS 73:2013 paving bitumen viscosity grading, VG-30 grade bitumen specifies absolute viscosity at 60°C (in Poise) and minimum kinematic viscosity at 135°C (in cSt) as:",
    questionNe:
      "IS 73:2013 अनुसार VG-30 ग्रेड बिटुमिनको ६०°C मा एब्सोल्युट भिस्कोसिटी (Poise) र १३५°C मा न्यूनतम काइनेम्याटिक भिस्कोसिटी (cSt) कति हुन्छ?",
    optionsEn: [
      "2,400–3,600 Poise and 350 cSt",
      "800–1,200 Poise and 250 cSt",
      "3,200–4,800 Poise and 400 cSt",
      "1,600–2,400 Poise and 300 cSt",
    ],
    optionsNe: [
      "२,४००–३,६०० Poise र ३५० cSt",
      "८००–१,२०० Poise र २५० cSt",
      "३,२००–४,८०० Poise र ४०० cSt",
      "१,६००–२,४०० Poise र ३०० cSt",
    ],
    correctIndex: 0,
    explanationEn:
      "IS 73:2013: VG-30 = 2400–3600 Poise at 60°C (nominal 3000±600) and min 350 cSt at 135°C. (800-1200 is VG-10; 1600-2400 is VG-20; 3200-4800 is VG-40).",
    explanationNe:
      "IS 73:2013 अनुसार VG-30 का लागि २,४००–३,६०० Poise (६०°C मा) र कम्तीमा ३५० cSt (१३५°C मा) हुन्छ।",
    codeRef: "IS 73:2013 Paving Bitumen",
  },
  {
    subjectSlug: "c-material",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "As per IS 269 / IS 4031, minimum specific surface area (Blaine air permeability fineness) for OPC vs Portland Pozzolana Cement (PPC, IS 1489) and maximum Le-Chatelier soundness expansion for both are:",
    questionNe:
      "IS मापदण्ड अनुसार OPC बनाम पोर्टल्यान्ड पोज्जोलाना सिमेन्ट (PPC) को न्यूनतम फिनेस (m²/kg) र दुवैको अधिकतम ले-च्याटेलियर साउन्डनेस विस्तार कति हुन्छ?",
    optionsEn: [
      "OPC ≥ 225 m²/kg, PPC ≥ 300 m²/kg, Soundness ≤ 10 mm",
      "OPC ≥ 300 m²/kg, PPC ≥ 225 m²/kg, Soundness ≤ 10 mm",
      "Both ≥ 225 m²/kg, Soundness ≤ 5 mm",
      "OPC ≥ 225 m²/kg, PPC ≥ 325 m²/kg, Soundness ≤ 0.8 mm",
    ],
    optionsNe: [
      "OPC ≥ २२५ m²/kg, PPC ≥ ३०० m²/kg, साउन्डनेस ≤ १० मिमी",
      "OPC ≥ ३०० m²/kg, PPC ≥ २२५ m²/kg, साउन्डनेस ≤ १० मिमी",
      "दुवै ≥ २२५ m²/kg, साउन्डनेस ≤ ५ मिमी",
      "OPC ≥ २२५ m²/kg, PPC ≥ ३२५ m²/kg, साउन्डनेस ≤ ०.८ मिमी",
    ],
    correctIndex: 0,
    explanationEn:
      "OPC (IS 269) requires min 225 m²/kg; PPC (IS 1489) & Rapid Hardening Cement require min 300 m²/kg and 325 m²/kg respectively. Le-Chatelier max = 10 mm (0.8% is Autoclave).",
    explanationNe:
      "OPC ≥ २२५ र PPC ≥ ३०० m²/kg फिनेस हुनुपर्छ भने Le-Chatelier अधिकतम १० मिमी (अटोक्लेभ ०.८%) हुन्छ।",
    codeRef: "IS 269, IS 1489 & IS 4031",
  },
  {
    subjectSlug: "c-material",
    province: "both",
    level: "4th",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "During DoR Nepal road wearing-course bituminous concrete testing, maximum permissible Aggregate Impact Value (AIV) and Los Angeles Abrasion Value (LAAV) are respectively:",
    questionNe:
      "नेपाल सडक विभाग (DoR) को कालोपत्रे वेयरिङ कोर्स (Wearing course) का लागि गिट्टीको अधिकतम एग्रिगेट इम्प्याक्ट भ्यालु (AIV) र लस एन्जलस एब्रेसन (LAAV) क्रमशः कति हुन्?",
    optionsEn: ["24%–30% AIV and 30% LAAV", "45% AIV and 50% LAAV", "35% AIV and 45% LAAV", "15% AIV and 20% LAAV"],
    optionsNe: ["२४%–३०% AIV र ३०% LAAV", "४५% AIV र ५०% LAAV", "३५% AIV र ४५% LAAV", "१५% AIV र २०% LAAV"],
    correctIndex: 0,
    explanationEn:
      "For bituminous wearing surfaces (DoR Standard Spec Section 1300 / IS 2386), AIV ≤ 24–30% and LAAV ≤ 30% (base course relaxes up to 40–45%).",
    explanationNe:
      "वेयरिङ कोर्सको लागि कडापन चाहिने हुँदा AIV ≤ २४–३०% र LAAV ≤ ३०% तोकिन्छ (बेस कोर्समा ४५% सम्म पाइन्छ)।",
    codeRef: "DoR Nepal Standard Spec / IS 2386",
  },
  {
    subjectSlug: "geology",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Moving strictly from SOUTH (Terai) to NORTH (Tethys) across Nepal Himalaya, the exact sequence of major regional thrusts/faults encountered is:",
    questionNe:
      "नेपालको दक्षिण (तराई) बाट उत्तर (हिमाल/टेथिस) तर्फ जाँदा क्रमशः भेटिने प्रमुख भूगर्भीय थ्रस्ट/फल्टहरूको सही क्रम कुन हो?",
    optionsEn: [
      "MFT (HFT) → MBT → MCT → STDS",
      "MBT → MFT → MCT → STDS",
      "MCT → MBT → MFT → STDS",
      "MFT → MCT → MBT → STDS",
    ],
    optionsNe: [
      "MFT (HFT) → MBT → MCT → STDS",
      "MBT → MFT → MCT → STDS",
      "MCT → MBT → MFT → STDS",
      "MFT → MCT → MBT → STDS",
    ],
    correctIndex: 0,
    explanationEn:
      "South-to-North: Terai → Main Frontal Thrust (MFT/HFT) → Siwalik → Main Boundary Thrust (MBT) → Lesser Himalaya → Main Central Thrust (MCT) → Higher Himalaya → South Tibetan Detachment System (STDS).",
    explanationNe:
      "दक्षिण-उत्तर क्रम: तराई → MFT → चुरे → MBT → महाभारत → MCT → उच्च हिमाल → STDS।",
    codeRef: "Engineering Geology of Nepal Himalaya",
  },
  {
    subjectSlug: "geology",
    province: "both",
    level: "5th",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "A sedimentary rock bed has true dip δ = 45°. Along a road cut oriented at azimuth β = 60° away from the true dip direction, the apparent dip δ_app observed on the cut face is:",
    questionNe:
      "एउटा चट्टान तहको साँचो डिप δ = ४५° छ। साँचो डिप दिशाबाट β = ६०° कोण बनाएर काटिएको सडक भित्तामा देखिने आभासी डिप (Apparent dip) कति हुन्छ?",
    optionsEn: [
      "26.57° (arctan 0.50)",
      "35.26° (arctan 1/√2)",
      "45.00°",
      "30.00°",
    ],
    optionsNe: [
      "२६.५७° (arctan ०.५०)",
      "३५.२६° (arctan १/√२)",
      "४५.००°",
      "३०.००°",
    ],
    correctIndex: 0,
    explanationEn:
      "tan(δ_app) = tan(δ_true) · cos(β) = tan(45°) · cos(60°) = 1 × 0.50 = 0.50 → δ_app = arctan(0.50) = 26.57°.",
    explanationNe:
      "tan(δ_app) = tan(४५°) · cos(६०°) = ०.५० → arctan(०.५०) = २६.५७°।",
    codeRef: "Structural Geology Apparent Dip",
  },
  {
    subjectSlug: "geology",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "In Deere's Rock Quality Designation (RQD) logging of a 2.0 m core run, intact core pieces recovered are: 35 cm, 18 cm, 9 cm, 8 cm, 25 cm, and 4 cm (remainder crushed). The RQD% and rock quality class are:",
    questionNe:
      "२.० मी रक कोर ड्रिलिङमा प्राप्त अखंड टुक्राहरू ३५ सेमी, १८ सेमी, ९ सेमी, ८ सेमी, २५ सेमी र ४ सेमी (बाँकी चूर्ण) छन्। RQD% र चट्टानको गुणस्तर वर्ग के हुन्छ?",
    optionsEn: [
      "39% (Poor)",
      "49.5% (Poor)",
      "39% (Fair)",
      "25% (Very Poor)",
    ],
    optionsNe: [
      "३९% (Poor)",
      "४९.५% (Poor)",
      "३९% (Fair)",
      "२५% (Very Poor)",
    ],
    correctIndex: 0,
    explanationEn:
      "RQD counts ONLY hard, sound pieces >= 10 cm (100 mm): (35 + 18 + 25) / 200 = 78 / 200 = 39% (9, 8, 4 cm are EXCLUDED!). 25–50% classifies as Poor rock.",
    explanationNe:
      "RQD मा १० सेमी (१०० मिमी) वा सोभन्दा ठूला टुक्रा मात्र गनिन्छ: (३५+१८+२५)/२०० = ३९% (२५–५०% = Poor)।",
    codeRef: "Deere RQD Logging Standard",
  },
  {
    subjectSlug: "geology",
    province: "gandaki",
    level: "5th",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Why are Gandaki Province hydropower & road slopes around Seti-Marsyangdi and Kali Gandaki gorges particularly susceptible to deep-seated phyllite/slate wedge & debris flows during monsoon?",
    questionNe:
      "गण्डकी प्रदेशका सेती-मर्स्याङ्दी र कालीगण्डकी खोंचका पहाडी सडक तथा जलविद्युत क्षेत्रहरू मनसुनमा गहिरो वेज र डेब्रिस पहिरोका लागि विशेष जोखिममा हुनुको मुख्य भूगर्भीय कारण के हो?",
    optionsEn: [
      "Steeply dipping foliated Lesser Himalayan phyllites/schists with high mica content + concentrated orographic rainfall (>3,500 mm/yr near Pokhara–Lumle)",
      "Pure massive Siwalik conglomerate beds with zero groundwater",
      "Horizontal unfractured Tethyan granite plutons",
      "Glacial permafrost melting below 800 m elevation",
    ],
    optionsNe: [
      "अभ्रकयुक्त फोलिएटेड लेसर हिमालयन फाइलाइट/सिस्टको कमजोर सियर सतह र पोखरा–लुम्ले क्षेत्रको अत्यधिक ओरोग्राफिक वर्षा (>३,५०० मिमी)",
      "भूमिगत पानी नभएको चुरे कङ्लोमेरेट",
      "तेर्सो नफुटेको ग्रेनाइट",
      "८०० मी मुनिको पर्माफ्रोस्ट पग्लिनु",
    ],
    correctIndex: 0,
    explanationEn:
      "Lesser Himalayan Kuncha/Nourpul phyllites have anisotropic low-friction foliation planes saturated rapidly by intense orographic monsoon rainfall around Lumle/Pokhara–Kali Gandaki.",
    explanationNe:
      "कमजोर फोलिएटेड फाइलाइट चट्टानमा लुम्ले-पोखराको अत्यधिक मनसुनी वर्षाले पोर प्रेसर बढाउँदा पहिरो जान्छ।",
    codeRef: "Gandaki Himalayan Slope Geology",
  },

  // 9. ENGINEERING DRAWING (5)
  {
    subjectSlug: "drawing",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "drawing",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "An isometric projection of a 10 cm × 10 cm × 10 cm cube is constructed using true ISOMETRIC SCALE (factor √(2/3)). Ratio of apparent projected volume cube-edge³ to true cube volume is closest to:",
    questionNe:
      "१० सेमी घनको आइसोमेट्रिक स्केल (√(२/३)) प्रयोग गरी बनाइएको आइसोमेट्रिक प्रक्षेपणको आभासी आयतन र वास्तविक आयतनको अनुपात कति हुन्छ?",
    optionsEn: ["0.544", "0.816", "0.667", "0.707"],
    optionsNe: ["०.५४४", "०.८१६", "०.६६७", "०.७०७"],
    correctIndex: 0,
    explanationEn:
      "Isometric foreshortening factor along axes = √(2/3) ≈ 0.8165. Projected edge ratio³ = (2/3)^(3/2) = 0.8165³ ≈ 0.5443.",
    explanationNe:
      "लम्बाइ अनुपात √(२/३) ≈ ०.८१६५ हुँदा आयतन अनुपात (२/३)^(३/२) ≈ ०.५४४ हुन्छ।",
    codeRef: "Engineering Drawing Isometric Scale",
  },
  {
    subjectSlug: "drawing",
    province: "both",
    level: "4th",
    paper: "paper1",
    sectionBucket: "drawing",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "A survey map drawn originally at 1:1,000 has shrunk such that a 10.0 cm calibration line now measures 9.6 cm. If planimeter area on the shrunk map is 23.04 cm², actual ground area is:",
    questionNe:
      "१:१,००० स्केलको नक्सा खुम्चिएर १०.० सेमी रेखा ९.६ सेमी मापन भयो। खुम्चिएको नक्सामा क्षेत्रफल २३.०४ सेमी² आए जमिनको वास्तविक क्षेत्रफल कति हुन्छ?",
    optionsEn: ["2,500 m²", "2,304 m²", "2,400 m²", "2,123 m²"],
    optionsNe: ["२,५०० मी²", "२,३०४ मी²", "२,४०० मी²", "२,१२३ मी²"],
    correctIndex: 0,
    explanationEn:
      "Shrinkage Factor SF = 9.6/10.0 = 0.96. True map area = 23.04 / (0.96)² = 23.04 / 0.9216 = 25.00 cm². At 1:1000 (1 cm = 10 m → 1 cm² = 100 m²), Ground Area = 25 × 100 = 2,500 m².",
    explanationNe:
      "SF = ०.९६। वास्तविक नक्सा क्षेत्रफल = २३.०४ / (०.९६)² = २५ सेमी² → १:१००० मा २५ × १०० = २,५०० मी²।",
    codeRef: "Shrunk Scale Area Correction",
  },
  {
    subjectSlug: "drawing",
    province: "both",
    level: "4th",
    paper: "paper1",
    sectionBucket: "drawing",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "In First-Angle orthographic projection (BIS/ISO standard), the Left-Side View and Bottom View of an engineering component are placed relative to the Front Elevation at:",
    questionNe:
      "प्रथम-कोण (First-Angle) अर्थोग्राफिक प्रक्षेपणमा वस्तुको बायाँ साइड भ्यू र तल्लो भ्यू फ्रन्ट एलिभेसनको तुलनामा कहाँ राखिन्छन्?",
    optionsEn: [
      "Left-Side View on the RIGHT, and Bottom View ABOVE Front Elevation",
      "Left-Side View on the LEFT, and Bottom View BELOW Front Elevation",
      "Left-Side View on the RIGHT, and Bottom View BELOW Front Elevation",
      "Left-Side View on the LEFT, and Bottom View ABOVE Front Elevation",
    ],
    optionsNe: [
      "बायाँ साइड भ्यू दायाँतर्फ र तल्लो भ्यू फ्रन्ट एलिभेसनको माथि",
      "बायाँ साइड भ्यू बायाँतर्फ र तल्लो भ्यू तल",
      "बायाँ साइड भ्यू दायाँतर्फ र तल्लो भ्यू तल",
      "बायाँ साइड भ्यू बायाँतर्फ र तल्लो भ्यू माथि",
    ],
    correctIndex: 0,
    explanationEn:
      "In First-Angle projection, object lies between observer and plane: everything projects to the opposite side (Top below, Bottom above, Left view on Right, Right view on Left).",
    explanationNe:
      "प्रथम-कोण प्रक्षेपणमा वस्तु दर्शक र प्लेनबीच हुने हुँदा सबै दृश्य उल्टो छेउमा (बायाँको दायाँ, तलको माथि) राखिन्छ।",
    codeRef: "IS 15021 / ISO Orthographic Projection",
  },
  {
    subjectSlug: "drawing",
    province: "both",
    level: "4th",
    paper: "paper1",
    sectionBucket: "drawing",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "An ISO A0 untrimmed/trimmed drawing sheet satisfies width-to-length ratio 1:√2 and area 1 m² (841 mm × 1189 mm). Consequently, an A3 trimmed sheet dimensions and diagonal-to-short-side ratio are:",
    questionNe:
      "ISO A0 सिटको क्षेत्रफल १ मी² र अनुपात १:√२ छ। यसअनुसार A3 सिटको नाप र विकर्ण तथा छोटो भुजाको अनुपात कति हुन्छ?",
    optionsEn: [
      "297 mm × 420 mm and √3 (≈ 1.732)",
      "210 mm × 297 mm and √2",
      "420 mm × 594 mm and √3",
      "297 mm × 420 mm and √2",
    ],
    optionsNe: [
      "२९७ मिमी × ४२० मिमी र √३ (≈ १.७३२)",
      "२१० मिमी × २९७ मिमी र √२",
      "४२० मिमी × ५९४ मिमी र √३",
      "२९७ मिमी × ४२० मिमी र √२",
    ],
    correctIndex: 0,
    explanationEn:
      "A0=841×1189 → A1=594×841 → A2=420×594 → A3=297×420 mm. Since L = √2·W, diagonal D = √(W² + (√2·W)²) = √3·W!",
    explanationNe:
      "A3 = २९७×४२० मिमी र L = √२·W भएकाले विकर्ण = √(१²+(√२)²) = √३ गुणा छोटो भुजा हुन्छ।",
    codeRef: "IS 10711 / ISO 5457 Sheet Geometry",
  },
  {
    subjectSlug: "drawing",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "drawing",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "On a structural steel/RCC drawing per IS 962, a 'Chain-thin double-dashed' line vs 'Chain-thick' line at corners respectively represent:",
    questionNe:
      "IS 962 ड्रइङ कोड अनुसार 'चेन-थिन डबल-ड्यास्ड' रेखा र कुनामा हुने 'चेन-थिक' रेखाले क्रमशः के जनाउँछन्?",
    optionsEn: [
      "Adjacent parts / extreme movable positions, and Cutting planes at bends/ends",
      "Hidden edges and Center lines",
      "Dimension extension lines and Visible outlines",
      "Section hatching and Water table lines",
    ],
    optionsNe: [
      "छेउछाउका भाग/चरम अवस्था र कटिङ प्लेनका मोड्ने बिन्दु/छेउ",
      "लुकेका किनारा र सेन्टर लाइन",
      "डाइमेन्सन लाइन र देखिने किनारा",
      "सेक्सन ह्याचिङ र पानीको सतह",
    ],
    correctIndex: 0,
    explanationEn:
      "IS 10714 / IS 962: Chain-thin double-dashed (Type K) = outlines of adjacent parts, alternative/extreme positions; Chain-thin thick at ends & changes of direction (Type H) = cutting planes.",
    explanationNe:
      "IS 10714 अनुसार चेन-थिन डबल-ड्यास (Type K) छेउको भाग/चरम अवस्था र टाइप H कटिङ प्लेनको लागि प्रयोग हुन्छ।",
    codeRef: "IS 10714 / IS 962 Line Types",
  },

  // 10. GK, YOJANA, BIGYAN, SWASTHYA, SANGH SANSTHA, CURRENT AFFAIRS (10)
  {
    subjectSlug: "gk",
    province: "koshi",
    level: "both",
    paper: "paper1",
    sectionBucket: "gk",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Which TWO districts of Nepal share international land borders with BOTH China (Tibet) and India simultaneously — one in Koshi Province and one in Sudurpashchim Province?",
    questionNe:
      "नेपालका कुन दुई जिल्लाले चीन र भारत दुवै देशसँग एकैसाथ अन्तर्राष्ट्रिय सिमाना जोडेका छन् (एक कोशी प्रदेश र अर्को सुदूरपश्चिम प्रदेशमा)?",
    optionsEn: [
      "Taplejung (Koshi) and Darchula (Sudurpashchim)",
      "Sankhuwasabha (Koshi) and Baitadi (Sudurpashchim)",
      "Taplejung (Koshi) and Humla (Karnali)",
      "Ilam (Koshi) and Darchula (Sudurpashchim)",
    ],
    optionsNe: [
      "ताप्लेजुङ (कोशी) र दार्चुला (सुदूरपश्चिम)",
      "संखुवासभा (कोशी) र बैतडी (सुदूरपश्चिम)",
      "ताप्लेजुङ (कोशी) र हुम्ला (कर्णाली)",
      "इलाम (कोशी) र दार्चुला (सुदूरपश्चिम)",
    ],
    correctIndex: 0,
    explanationEn:
      "Taplejung (Koshi Province) touches Tibet (China) and Sikkim/West Bengal (India); Darchula (Sudurpashchim) touches Tibet (China) and Uttarakhand (India). Sankhuwasabha borders China only.",
    explanationNe:
      "कोशी प्रदेशको ताप्लेजुङ र सुदूरपश्चिमको दार्चुलाले मात्र चीन र भारत दुवैलाई छुन्छन्। संखुवासभाले चीन मात्र छुन्छ।",
    codeRef: "Nepal & Koshi Political Geography",
  },
  {
    subjectSlug: "gk",
    province: "gandaki",
    level: "both",
    paper: "paper1",
    sectionBucket: "gk",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Comparing the exact local-level administrative breakdown of Gandaki Province vs Koshi Province, what is the exact difference in total local levels (Koshi minus Gandaki) and Rural Municipalities?",
    questionNe:
      "गण्डकी प्रदेश र कोशी प्रदेशका स्थानीय तहको संख्या तुलना गर्दा कोशीमा गण्डकीभन्दा जम्मा कति स्थानीय तह र गाउँपालिका बढी छन्?",
    optionsEn: [
      "52 more local levels (137 vs 85) and 30 more Rural Municipalities (88 vs 58)",
      "50 more local levels (135 vs 85) and 28 more Rural Municipalities",
      "52 more local levels (137 vs 85) and 22 more Rural Municipalities",
      "48 more local levels (133 vs 85) and 30 more Rural Municipalities",
    ],
    optionsNe: [
      "५२ बढी स्थानीय तह (१३७ बनाम ८५) र ३० बढी गाउँपालिका (८८ बनाम ५८)",
      "५० बढी स्थानीय तह र २८ बढी गाउँपालिका",
      "५२ बढी स्थानीय तह र २२ बढी गाउँपालिका",
      "४८ बढी स्थानीय तह र ३० बढी गाउँपालिका",
    ],
    correctIndex: 0,
    explanationEn:
      "Koshi (14 districts): 1 Metro + 2 Sub-Metro + 46 Mun + 88 Rural = 137. Gandaki (11 districts): 1 Metro + 0 Sub-Metro + 26 Mun + 58 Rural = 85. Difference: 137−85 = 52 total, and 88−58 = 30 Rural Municipalities.",
    explanationNe:
      "कोशी: १३७ (८८ गा.पा.) र गण्डकी: ८५ (५८ गा.पा.)। अन्तर: ५२ स्थानीय तह र ३० गाउँपालिका।",
    codeRef: "MOFAGA Local Level Statistics",
  },
  {
    subjectSlug: "gk",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "gk",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Under the Constitution of Nepal (2072), which set of jurisdictions belongs STRICTLY to Schedule 9 (Concurrent Federal–Provincial–Local) rather than ONLY Schedule 7 (Federal–Provincial)?",
    questionNe:
      "नेपालको संविधान २०७२ अनुसार तलका मध्ये कुन विषयवस्तु अनुसूची ७ (संघ र प्रदेश मात्र) मा नभई अनुसूची ९ (संघ, प्रदेश र स्थानीय तहको साझा अधिकार) मा पर्छ?",
    optionsEn: [
      "Disaster management, Cooperative sector, Mines/Minerals royalty, and Forest/Wildlife/Water utilization",
      "Criminal & Civil procedure codes and Banking/Insurance",
      "Province police administration and Central Highway construction",
      "Land management (exclusively) and Foreign trade",
    ],
    optionsNe: [
      "विपद् व्यवस्थापन, सहकारी, वन/जंगल/जल उपयोग, र खानी/खनिज रोयल्टी",
      "फौजदारी र देवानी कार्यविधि तथा बैंकिङ/बीमा",
      "प्रदेश प्रहरी प्रशासन र राष्ट्रिय राजमार्ग",
      "विदेश व्यापार र रक्षा",
    ],
    correctIndex: 0,
    explanationEn:
      "Constitution Schedule 9 (15 items) explicitly includes Cooperatives, Education/Health/Sports, Forest/Wildlife/Water use/Environment, Disaster Management, and Natural Resource Royalties.",
    explanationNe:
      "संविधानको अनुसूची ९ मा सहकारी, शिक्षा, स्वास्थ्य, वन/जल/वातावरण, विपद् व्यवस्थापन र प्राकृतिक स्रोतको रोयल्टी तीनै तहको साझा सूचीमा छन्।",
    codeRef: "Constitution of Nepal 2072 Schedule 9",
  },
  {
    subjectSlug: "past-yojana",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "gk",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Which exact group of periodic plans in Nepal's planning history were THREE-YEAR plans instead of Five-Year plans?",
    questionNe:
      "नेपालको आवधिक योजनाको इतिहासमा पञ्चवर्षीय नभई तीन-वर्षीय योजना मात्र रहेका सही समूह कुन हो?",
    optionsEn: [
      "2nd, 11th, 12th, 13th, and 14th Plans",
      "2nd, 10th, 11th, and 12th Plans",
      "1st, 2nd, 11th, and 13th Plans",
      "3rd, 11th, 12th, and 14th Plans",
    ],
    optionsNe: [
      "दोस्रो, एघारौँ, बाह्रौँ, तेह्रौँ, र चौधौँ योजना",
      "दोस्रो, दशौँ, एघारौँ, र बाह्रौँ योजना",
      "पहिलो, दोस्रो, एघारौँ, र तेह्रौँ योजना",
      "तेस्रो, एघारौँ, बाह्रौँ, र चौधौँ योजना",
    ],
    correctIndex: 0,
    explanationEn:
      "1st was 5-yr (2013–18 BS); 2018/19 BS was Plan Holiday; 2nd (2019–22) was 3-yr; 3rd–10th were 5-yr; then 11th, 12th, 13th, 14th were 3-yr interim plans before reverting to 5-yr in 15th & 16th.",
    explanationNe:
      "दोस्रो (२०१९–२२) र गणतन्त्र/संक्रमणकालका ११औँ, १२औँ, १३औँ र १४औँ योजना तीन-वर्षीय थिए।",
    codeRef: "NPC Nepal Periodic Plans Chronology",
  },
  {
    subjectSlug: "bigyan",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "gk",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "If acid rain shifts a stream's pH from 6.5 down to 4.5, the hydrogen ion [H⁺] concentration and acidity increase by a factor of:",
    questionNe:
      "अम्लीय वर्षाको कारण खोलाको pH ६.५ बाट घटेर ४.५ मा झर्दा पानीमा हाइड्रोजन आयन [H⁺] को सघनता कति गुणाले बढ्छ?",
    optionsEn: ["100 times", "20 times", "2 times", "1,000 times"],
    optionsNe: ["१०० गुणा", "२० गुणा", "२ गुणा", "१,००० गुणा"],
    correctIndex: 0,
    explanationEn:
      "pH = −log₁₀[H⁺] is base-10 logarithmic. A drop of ΔpH = 2.0 multiplies [H⁺] by 10² = 100 times.",
    explanationNe:
      "pH १० आधारको लगरिदमिक स्केल हो; २ एकाइ घट्दा १०² = १०० गुणाले अम्लीयता बढ्छ।",
    codeRef: "Environmental Chemistry pH Scale",
  },
  {
    subjectSlug: "swasthya",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "gk",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Comparing Nepal National Drinking Water Quality Standard (NDWQS 2079) vs WHO Guidelines for Arsenic (As) and Free Residual Chlorine at consumer points:",
    questionNe:
      "नेपाल राष्ट्रिय खानेपानी गुणस्तर मापदण्ड (NDWQS २०७९) र विश्व स्वास्थ्य संगठन (WHO) बीच आर्सेनिक (As) र वितरण बिन्दुमा फ्री अवशिष्ट क्लोरिनको मापदण्ड के हो?",
    optionsEn: [
      "NDWQS As ≤ 0.05 mg/L (WHO 0.01 mg/L); Free Chlorine 0.10–0.20 mg/L (NDWQS; max 0.5 in special cases)",
      "Both NDWQS and WHO mandate As ≤ 0.01 mg/L and Chlorine 1.0 mg/L",
      "NDWQS As ≤ 0.10 mg/L and Chlorine 0.0 mg/L",
      "WHO allows 0.05 mg/L Arsenic whereas NDWQS limits to 0.01 mg/L",
    ],
    optionsNe: [
      "NDWQS मा आर्सेनिक ≤ ०.०५ mg/L (WHO ०.०१ mg/L) र फ्री क्लोरिन ०.१०–०.२० mg/L (अधिकतम ०.५)",
      "दुवैमा आर्सेनिक ०.०१ र क्लोरिन १.० mg/L",
      "NDWQS आर्सेनिक ०.१० र क्लोरिन शून्य",
      "WHO मा ०.०५ र NDWQS मा ०.०१ mg/L",
    ],
    correctIndex: 0,
    explanationEn:
      "NDWQS 2079 retained Nepal's pragmatic Arsenic threshold at 0.05 mg/L (WHO guideline is 0.01 mg/L) and Free Residual Chlorine range 0.1–0.2 mg/L (WHO 0.2–0.5 mg/L).",
    explanationNe:
      "नेपाल मापदण्ड २०७९ अनुसार आर्सेनिक ०.०५ mg/L (WHO ०.०१) र उपभोक्ता बिन्दुमा फ्री क्लोरिन ०.१–०.२ mg/L हुनुपर्छ।",
    codeRef: "Nepal NDWQS 2079 / WHO Guidelines",
  },
  {
    subjectSlug: "sangh-sanstha",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "gk",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Under the Nepal Engineering Council (1st Amendment) Act 2079, which statement is TRUE regarding engineering practice and registration?",
    questionNe:
      "नेपाल इन्जिनियरिङ परिषद् (पहिलो संशोधन) ऐन २०७९ अनुसार इन्जिनियरिङ दर्ता तथा अभ्यासबारे कुन कथन सत्य हो?",
    optionsEn: [
      "Graduates must pass the NEC Licensing Examination to earn general registered engineer certificate; Category 'A' needs Bachelor in Engineering + license",
      "4th/5th level diploma overseers automatically become Category 'A' chartered engineers",
      "NEC Secretariat acts under Ministry of Urban Development rather than Physical Infrastructure",
      "NEC was originally established in 2046 BS under Engineering Act",
    ],
    optionsNe: [
      "सामान्य दर्तावाल इन्जिनियर प्रमाणपत्र पाउन NEC को लाइसेन्स परीक्षा उत्तीर्ण गर्नुपर्छ र 'क' श्रेणीका लागि स्नातक + परीक्षा अनिवार्य छ",
      "डिप्लोमा तह स्वत: श्रेणी 'क' इन्जिनियर हुन्छन्",
      "NEC सहरी विकास मन्त्रालय अन्तर्गत रहन्छ",
      "NEC को स्थापना २०४६ सालमा भएको हो",
    ],
    correctIndex: 0,
    explanationEn:
      "NEC Act 2055 (amended 2079) requires passing the NEC Licensing Exam for Bachelor-level engineer registration (Category A), under the Ministry of Physical Infrastructure & Transport.",
    explanationNe:
      "नेपाल इन्जिनियरिङ परिषद् ऐन २०५५ (संशोधन २०७९) अनुसार स्नातक तहपछि लाइसेन्स परीक्षा उत्तीर्ण गरे मात्र 'क' श्रेणी दर्ता पाइन्छ।",
    codeRef: "Nepal Engineering Council Act 2055/2079",
  },
  {
    subjectSlug: "sangh-sanstha",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "gk",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Which UN / Regional specialized agency headquarters pair is INCORRECTLY matched?",
    questionNe:
      "संयुक्त राष्ट्रसंघ तथा क्षेत्रीय निकायहरूको मुख्यालय जोडा मध्ये कुन गलत छ?",
    optionsEn: [
      "BIMSTEC Secretariat — Bangkok, Thailand",
      "WHO — Geneva, Switzerland",
      "FAO — Rome, Italy",
      "SAARC Secretariat — Kathmandu, Nepal",
    ],
    optionsNe: [
      "BIMSTEC सचिवालय — बैंकक, थाइल्यान्ड",
      "WHO — जेनेभा, स्विट्जरल्यान्ड",
      "FAO — रोम, इटाली",
      "SAARC सचिवालय — काठमाडौँ, नेपाल",
    ],
    correctIndex: 0,
    explanationEn:
      "BIMSTEC was founded via the 1997 Bangkok Declaration, which traps examinees: its permanent Secretariat is in DHAKA, Bangladesh (est. 2014), NOT Bangkok!",
    explanationNe:
      "BIMSTEC सन् १९९७ मा बैंकक घोषणापत्रबाट स्थापना भए पनि यसको स्थायी सचिवालय ढाका (बंगलादेश) मा छ, बैंककमा होइन।",
    codeRef: "International & Regional Organizations",
  },
  {
    subjectSlug: "current-affairs",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "gk",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "In Nepal's National Pride Infrastructure Projects serving Koshi and Gandaki regions, which project–province–technical link is INCORRECT?",
    questionNe:
      "कोशी र गण्डकी क्षेत्रसँग सम्बन्धित नेपालका राष्ट्रिय गौरवका आयोजनाहरूबारे तलको कुन तथ्य गलत छ?",
    optionsEn: [
      "Sunkoshi Marin Diversion — exclusively serves Gandaki Province irrigation",
      "Pokhara Regional International Airport — located in Kaski, Gandaki Province",
      "Budhigandaki Hydroelectric Project (1,200 MW) — reservoir storage on Gandaki/Gorkha-Dhading border",
      "Koshi Corridor & Mid-Hill (Pushpalal) Highway traverse eastern hill districts of Koshi Province",
    ],
    optionsNe: [
      "सुनकोशी मरिन डाइभर्सन — केवल गण्डकी प्रदेशको सिँचाइका लागि हो",
      "पोखरा क्षेत्रीय अन्तर्राष्ट्रिय विमानस्थल — कास्की, गण्डकी प्रदेश",
      "बुढीगण्डकी जलविद्युत (१,२०० मेगावाट) — गोरखा र धादिङ सिमाना",
      "कोशी करिडोर र मध्यपहाडी लोकमार्ग कोशी प्रदेशका पहाडी जिल्लाबाट जान्छन्",
    ],
    correctIndex: 0,
    explanationEn:
      "Sunkoshi Marin Diversion diverts Sunkoshi water into the Marin/Bagmati River (Sindhuli/Ramechhap/Madhesh Terai districts), NOT Gandaki Province.",
    explanationNe:
      "सुनकोशी मरिन डाइभर्सन बागमती/मधेस प्रदेशको १,२२,००० हेक्टर सिँचाइका लागि हो, गण्डकी प्रदेशमा होइन।",
    codeRef: "Nepal National Pride Projects",
  },
  {
    subjectSlug: "current-affairs",
    province: "gandaki",
    level: "both",
    paper: "paper1",
    sectionBucket: "gk",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "In Nepal's Local Government & Urban Infrastructure indicators, which highway corridor acts as the PRIMARY north-south trans-Himalayan connectivity artery strictly inside Gandaki Province (Korala–Jomsom–Beni–Pokhara–Triveni)?",
    questionNe:
      "गण्डकी प्रदेशभित्र मात्र रहेर उत्तर-दक्षिण अन्तरदेशीय व्यापार (कोरला–जोमसोम–बेनी–पोखरा–त्रिवेणी) जोड्ने प्रमुख राष्ट्रिय गौरवको करिडोर कुन हो?",
    optionsEn: [
      "Kaligandaki Corridor",
      "Karnali Corridor",
      "Koshi Corridor",
      "Mahakali Corridor",
    ],
    optionsNe: [
      "कालीगण्डकी करिडोर",
      "कर्णाली करिडोर",
      "कोशी करिडोर",
      "महाकाली करिडोर",
    ],
    correctIndex: 0,
    explanationEn:
      "Kaligandaki Corridor connects Korala (Mustang-China border) through Myagdi/Baglung/Parbat/Syangja/Palpa/Nawalpur down to Triveni/Sunauli.",
    explanationNe:
      "कालीगण्डकी करिडोरले मुस्ताङको कोरला नाकादेखि म्याग्दी, बाग्लुङ, पर्वत हुँदै नवलपुरको त्रिवेणीसम्म जोड्छ।",
    codeRef: "Gandaki Strategic Road Corridors",
  },

  // 11. PUBLIC MANAGEMENT (7)
  {
    subjectSlug: "public-procurement",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "pm",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Under Public Procurement Act 2063 & PPR 2064 (with amendments), cost estimate is Rs 100 lakh and the lowest evaluated responsive bid is Rs 75 lakh (25% below estimate). Total Performance Security (standard 5% + additional low-bid security) payable is:",
    questionNe:
      "सार्वजनिक खरिद ऐन २०६३ र नियमावली २०६४ अनुसार लागत अनुमान रु १ करोड भएको ठेक्कामा न्यूनतम बोलपत्र रु ७५ लाख (२५% घटी) परेमा बुझाउनुपर्ने जम्मा कार्यसम्पादन जमानत (नियमित ५% + थप) कति हुन्छ?",
    optionsEn: ["Rs 8.75 lakh", "Rs 10.00 lakh", "Rs 7.50 lakh", "Rs 16.25 lakh"],
    optionsNe: ["रु ८.७५ लाख", "रु १०.०० लाख", "रु ७.५० लाख", "रु १६.२५ लाख"],
    correctIndex: 0,
    explanationEn:
      "Standard 5% is on CONTRACT (bid) price = 5% of Rs 75 lakh = Rs 3.75 lakh. Since bid is >15% below estimate, extra security = 50% of amount exceeding 15% below estimate = 0.50 × (25% − 15%) × 100 = Rs 5.00 lakh. Total = 3.75 + 5.00 = Rs 8.75 lakh.",
    explanationNe:
      "नियमित ५% कबोल अंकको (०.०५×७५=३.७५ लाख) र १५% भन्दा बढी घटी रकमको ५०% (०.५×१०=५.०० लाख) थप्दा कुल रु ८.७५ लाख हुन्छ।",
    codeRef: "PPA 2063 Sec 27 / PPR Rule 110",
  },
  {
    subjectSlug: "public-procurement",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "pm",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Under PPA 2063, minimum contract duration required to apply Price Adjustment (Sec 55) and maximum time limit for an aggrieved bidder to file a complaint before the Procurement Review Committee after chief decision (Sec 49) are:",
    questionNe:
      "सार्वजनिक खरिद ऐन २०६३ अनुसार मूल्य समायोजन (दफा ५५) पाउन ठेक्का अवधि कतिभन्दा बढी हुनुपर्छ र कार्यालय प्रमुखको निर्णयविरुद्ध पुनरावलोकन समितिमा उजुरी गर्ने म्याद कति दिन हो?",
    optionsEn: [
      "Exceeding 12 months, and within 7 days",
      "Exceeding 6 months, and within 15 days",
      "Exceeding 24 months, and within 7 days",
      "Exceeding 12 months, and within 30 days",
    ],
    optionsNe: [
      "१२ महिनाभन्दा बढी, र ७ दिनभित्र",
      "६ महिनाभन्दा बढी, र १५ दिनभित्र",
      "२४ महिनाभन्दा बढी, र ७ दिनभित्र",
      "१२ महिनाभन्दा बढी, र ३० दिनभित्र",
    ],
    correctIndex: 0,
    explanationEn:
      "PPA Sec 55 / PPR Rule 119: Price adjustment applies only to works contracts exceeding 12 months (where allowed in bid doc). Under Sec 49, review petition must be filed within 7 days of notice of chief's decision.",
    explanationNe:
      "दफा ५५ अनुसार १२ महिनाभन्दा बढी अवधिको निर्माण कार्यमा मूल्य समायोजन लागू हुन्छ र दफा ४९ अनुसार ७ दिनभित्र पुनरावलोकन उजुरी दिनुपर्छ।",
    codeRef: "PPA 2063 Sec 49 & Sec 55",
  },
  {
    subjectSlug: "public-procurement",
    province: "both",
    level: "5th",
    paper: "paper1",
    sectionBucket: "pm",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Under PPA 2063 Sec 54 & Sec 63, which statutory pairing is INCORRECT?",
    questionNe:
      "सार्वजनिक खरिद ऐन २०६३ को दफा ५४ र ६३ अनुसार कुन वैधानिक जोडा गलत छ?",
    optionsEn: [
      "Departmental Head can approve Variation Orders up to 25% of initial contract price",
      "Letter of Intent (LOI) waiting notice is 7 days before contract signing",
      "PPMO blacklisting duration is 1 to 3 years",
      "National Competitive Bidding (NCB) minimum bid notice period is 30 days (45 days for ICB)",
    ],
    optionsNe: [
      "विभागीय प्रमुखले सुरु ठेक्का रकमको २५% सम्मको भेरिएसन आदेश स्वीकृत गर्न सक्छन्",
      "आशय पत्र (LOI) सूचना ठेक्का सम्झौताभन्दा ७ दिनअघि दिनुपर्छ",
      "PPMO ले १ देखि ३ वर्षसम्म कालोसूचीमा राख्न सक्छ",
      "राष्ट्रिय बोलपत्र (NCB) को न्यूनतम म्याद ३० दिन (र ICB ४५ दिन) हो",
    ],
    correctIndex: 0,
    explanationEn:
      "Under PPA Sec 54, Departmental Head approves variation ONLY up to 15% (15%–25% goes to Ministry/Department Secretary; >25% goes to Council of Ministers).",
    explanationNe:
      "दफा ५४ अनुसार विभागीय प्रमुखले १५% सम्म मात्र स्वीकृत गर्न पाउँछन् (१५-२५% सचिव र >२५% मन्त्रिपरिषद्ले)।",
    codeRef: "PPA 2063 Sec 14, 27, 54 & 63",
  },
  {
    subjectSlug: "bhrastachar",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "pm",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Under Prevention of Corruption Act 2059 Sec 3(1)(j), if a public servant accepts bribe exceeding Rs 1 crore (10 million), what imprisonment term applies in addition to confiscation and equivalent fine?",
    questionNe:
      "भ्रष्टाचार निवारण ऐन २०५९ को दफा ३(१)(ञ) अनुसार १ करोड रुपैयाँभन्दा बढी बिगो कायम भएमा बिगो जफत र सोही बराबर जरिवानाका अतिरिक्त कति वर्ष कैद सजाय हुन्छ?",
    optionsEn: [
      "8 to 10 years imprisonment",
      "6 to 8 years imprisonment",
      "10 to 15 years imprisonment",
      "4 to 6 years imprisonment",
    ],
    optionsNe: [
      "८ देखि १० वर्ष कैद",
      "६ देखि ८ वर्ष कैद",
      "१० देखि १५ वर्ष कैद",
      "४ देखि ६ वर्ष कैद",
    ],
    correctIndex: 0,
    explanationEn:
      "Sec 3(1): >50 lakh to 1 crore = 6–8 years; >1 crore = 8 to 10 years imprisonment (+ fine equal to amount + forfeiture).",
    explanationNe:
      "दफा ३(१) अनुसार ५० लाख–१ करोडमा ६–८ वर्ष र १ करोडभन्दा बढीमा ८ देखि १० वर्ष कैद हुन्छ।",
    codeRef: "Prevention of Corruption Act 2059 Sec 3",
  },
  {
    subjectSlug: "sthaniya-budget",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "pm",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Comparing revenue-sharing ratios under the Intergovernmental Fiscal Management Act 2074: (A) VAT + Domestic Excise Duty vs (B) Natural Resource Royalty are divided (Federal : Province : Local) as:",
    questionNe:
      "अन्तर-सरकारी वित्त व्यवस्थापन ऐन २०७४ अनुसार (A) मूल्य अभिवृद्धि कर (VAT) र आन्तरिक अन्तःशुल्क तथा (B) प्राकृतिक स्रोत रोयल्टी (संघ : प्रदेश : स्थानीय) कुन अनुपातमा बाँडफाँड हुन्छन्?",
    optionsEn: [
      "(A) 70 : 15 : 15 and (B) 50 : 25 : 25",
      "(A) 50 : 25 : 25 and (B) 70 : 15 : 15",
      "(A) 60 : 20 : 20 and (B) 50 : 25 : 25",
      "(A) 70 : 15 : 15 and (B) 60 : 20 : 20",
    ],
    optionsNe: [
      "(A) ७० : १५ : १५ र (B) ५० : २५ : २५",
      "(A) ५० : २५ : २५ र (B) ७० : १५ : १५",
      "(A) ६० : २० : २० र (B) ५० : २५ : २५",
      "(A) ७० : १५ : १५ र (B) ६० : २० : २०",
    ],
    correctIndex: 0,
    explanationEn:
      "IGFM Act 2074 Sec 6 (VAT & Domestic Excise) splits 70% Federal, 15% Province, 15% Local. Sec 7 (Natural Resource Royalties: hydro/forest/mines/mountaineering) splits 50% Federal, 25% Province, 25% Local.",
    explanationNe:
      "ऐनको दफा ६ अनुसार VAT र अन्तःशुल्क ७०:१५:१५ तथा दफा ७ अनुसार प्राकृतिक स्रोत रोयल्टी ५०:२५:२५ मा बाँडफाँड हुन्छ।",
    codeRef: "Intergovernmental Fiscal Management Act 2074",
  },
  {
    subjectSlug: "sthaniya-budget",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "pm",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Under LGOA 2074 & IGFM Act 2074, local-level annual budget must be presented to the Village/Municipal Assembly on or before Asar 10 and passed by Asar-end, while ceiling allocation is sent to Wards by:",
    questionNe:
      "स्थानीय सरकार सञ्चालन ऐन २०७४ अनुसार स्थानीय तहले असार १० भित्र बजेट पेस गरी असार मसान्तभित्र पारित गर्नुपर्छ भने वडालाई बजेट सिलिङ कहिलेसम्म पठाउनुपर्छ?",
    optionsEn: [
      "Chaitra end (and Ward plan selection by Baisakh end)",
      "Jestha 15",
      "Asar 1",
      "Magh 15",
    ],
    optionsNe: [
      "चैत मसान्तभित्र (र वडास्तरीय योजना छनोट वैशाख मसान्तभित्र)",
      "जेठ १५ भित्र",
      "असार १ भित्र",
      "माघ १५ भित्र",
    ],
    correctIndex: 0,
    explanationEn:
      "LGOA 2074 7-step local budget calendar: Federal/Province ceiling comes by Falgun end; Local Executive sends Ward ceilings by Chaitra end; Ward selects projects by Baisakh end; Budget tabled Asar 10.",
    explanationNe:
      "७-चरण स्थानीय योजना तर्जुमा तालिका: चैत मसान्तमा वडा सिलिङ, वैशाख मसान्तमा वडा छनोट, जेठ मसान्त एकीकृत, असार १० बजेट पेस।",
    codeRef: "LGOA 2074 Budget Calendar",
  },
  {
    subjectSlug: "byabasthapan",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "pm",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "In Nepal civil service office management (Tippani & Delegation rules), which principle holds STRICTLY true during delegation of engineering sanction authority?",
    questionNe:
      "नेपालको निजामती कार्यालय व्यवस्थापन (टिप्पणी र अधिकार प्रत्यायोजन नियम) अनुसार अधिकार प्रत्यायोजन गर्दा कुन सिद्धान्त सधैँ लागू हुन्छ?",
    optionsEn: [
      "Authority can be delegated downward, whereas ultimate accountability/responsibility of the delegating authority CANNOT be escaped or delegated",
      "Both authority and ultimate accountability transfer completely to the subordinate",
      "Tippani always originates from the Departmental Secretary downward to the Overseer",
      "Citizen Charter applies only to federal ministries and excludes Municipal Wards",
    ],
    optionsNe: [
      "अधिकार (Authority) तल्लो तहमा प्रत्यायोजन गर्न सकिन्छ, तर अन्तिम उत्तरदायित्व (Accountability) प्रत्यायोजनकर्तामा नै रहन्छ",
      "अधिकार र अन्तिम उत्तरदायित्व दुवै पूर्ण रूपमा तल्लो तहमा सर्छ",
      "टिप्पणी सधैँ सचिवबाट सुरु भएर तल ओभरसियरसम्म आउँछ",
      "नागरिक वडापत्र वडा कार्यालयमा लागू हुँदैन",
    ],
    correctIndex: 0,
    explanationEn:
      "Management & Good Governance Act 2064 rule: Authority delegates downward, Accountability remains upward. Tippani initiates from the lowest operational desk/section upward; Citizen Charter is mandatory across all public & Ward offices.",
    explanationNe:
      "प्रशासनिक सिद्धान्त अनुसार अधिकार प्रत्यायोजन भए पनि अन्तिम उत्तरदायित्व (Accountability) सरुवा हुँदैन। टिप्पणी तल्लो फाँटबाट माथि उठ्छ।",
    codeRef: "Office Management & Good Governance Act 2064",
  },
];
