import type { ObjectiveQuestionSeed } from "./questions-tech-1";
import { shuffleQuestionBatch } from "@/lib/shuffle-options";

/**
 * 90 Purely Theoretical, Zero-Numerical, Maximum-Difficulty ("Dam Niskine") Past-Year & High-Yield Questions (Hard Tier)
 * Options A/B/C/D are deterministically shuffled & balanced across 0..3 so answers are evenly spread.
 */
const RAW_BRUTAL_HARD: ObjectiveQuestionSeed[] = [
  // 1. SURVEY (6)
  {
    subjectSlug: "survey",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "During Plane Table surveying using the Three-Point Problem (Resection), why does Lehmann's trial-and-error solution become geometrically INDETERMINATE when the instrument station lies near or on the 'Great Circle'?",
    questionNe:
      "प्लेन टेबल सर्भेमा Three-Point Problem (Resection) गर्दा यन्त्र राखिएको बिन्दु 'Great Circle' माथि वा नजिक परेमा किन समाधान अनिर्धारित (Indeterminate) हुन्छ?",
    optionsEn: [
      "Every possible orientation of the table forces the three resecting rays to intersect cleanly at a single point even when the table is misoriented",
      "Magnetic local attraction deflects the trough compass needle perpendicular to the meridian",
      "The triangle of error becomes infinitely large and diverges outside the drawing sheet boundary",
      "Vertical collimation of the telescopic alidade fails when subtended angles are obtuse",
    ],
    optionsNe: [
      "टेबल गलत दिशामा घुमेको अवस्थामा पनि तीनै रेहरू एउटै बिन्दुमा काटिने भएकाले सही स्थान छुट्याउन सकिँदैन",
      "स्थानीय चुम्बकीय आकर्षणले कम्पास सुईलाई मेरिडियनसँग लम्ब बनाउँछ",
      "त्रुटिको त्रिभुज अनन्त रूपमा ठूलो भई सिट बाहिर जान्छ",
      "कोण अधिक (Obtuse) हुँदा टेलिस्कोपिक एलिडेडको कोलिमेसन असफल हुन्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "By inscribed angle theorem, any point on the circumcircle passing through the three control stations A, B, C subtends identical angles to chords AB and BC regardless of table rotation, collapsing the triangle of error to a false single point.",
    explanationNe:
      "तीन ज्ञात बिन्दु A, B, C बाट जाने वृत्त (Great Circle) मा जुनसुकै कोणमा पनि वृत्तभित्रको कोण समान हुने हुँदा गलत ओरिएन्टेसनमा समेत तीन रे एउटै बिन्दुमा भेटिन्छन्।",
    codeRef: "Plane Table Three-Point Problem Geometry",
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
      "Which error pair is COMPLETELY eliminated by Reciprocal Leveling simultaneously, yet still leaves one residual atmospheric vulnerability unless sights are truly simultaneous?",
    questionNe:
      "रेसिप्रोकल लेभलिङ (Reciprocal Leveling) ले तलका कुन त्रुटिहरू एकैसाथ पूर्ण हटाउँछ तर दुवैतर्फ एकै समयमा अवलोकन नगरे कुन वातावरणीय जोखिम बाँकी रहन्छ?",
    optionsEn: [
      "Eliminates collimation, Earth curvature, and constant refraction — remains vulnerable ONLY to rapid temporal variation in atmospheric refraction",
      "Eliminates staff graduation error and bubble tube sensitivity — remains vulnerable to Earth curvature",
      "Eliminates Earth curvature only — collimation error must still be corrected mathematically after averaging",
      "Eliminates parallax and vertical axis tilt — remains vulnerable to collimation error",
    ],
    optionsNe: [
      "कोलिमेसन, पृथ्वीको वक्रता र स्थिर अपवर्तन हटाउँछ — तर दुवैतर्फ समय फरक पर्दा वायुमण्डलीय अपवर्तन परिवर्तन हुने जोखिम रहन्छ",
      "स्टाफ त्रुटि हटाउँछ तर पृथ्वीको वक्रता बाँकी रहन्छ",
      "पृथ्वीको वक्रता मात्र हटाउँछ; कोलिमेसन पछि घटाउनुपर्छ",
      "प्याराल्याक्स हटाउँछ तर कोलिमेसन त्रुटि बाँकी रहन्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "Averaging two opposing cross-river level setups cancels collimation error (equal horizontal shift) and curvature+refraction (symmetrical over distance D), assuming refraction coefficient k does not shift between setups.",
    explanationNe:
      "दुवै किनाराबाट औसत लिँदा कोलिमेसन, कर्भेचर र अपवर्तन कटिन्छन्; तर अपवर्तन समयसँगै छिटो बदलिने हुँदा एकैसाथ रिडिङ लिनुपर्छ।",
    codeRef: "Reciprocal Leveling Principle",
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
      "A closed theodolite traverse shows ZERO angular misclosure (Σ interior angles equals theoretical value exactly), yet fails linear closure (ΣΔL ≠ 0 or ΣΔD ≠ 0). Which source explains this paradox?",
    questionNe:
      "बन्द थेओडोलाइट ट्राभर्समा आन्तरिक कोणहरूको योगमा शून्य त्रुटि छ तर ल्याटिच्युड/डिपार्चर बन्द भएन (ΣΔL ≠ ०) भने यसको मुख्य सैद्धान्तिक कारण के हुन सक्छ?",
    optionsEn: [
      "A gross linear blundering error or non-uniform tape error (e.g., dropping a tape length or slope misreduction) along selected traverse legs",
      "Constant uniform tape standardization error applied identically to every single leg of the closed polygon",
      "Vertical axis tilt of the theodolite maintained identically on face-left observations",
      "Constant index error in the vertical circle of the transit theodolite",
    ],
    optionsNe: [
      "केही भुजामा दूरी नाप्दा भएको गम्भीर त्रुटि वा असमान ढलान सुधार त्रुटि (जुन कोणमा प्रतिबिम्बित हुँदैन)",
      "सबै भुजामा एकसमान टेप लम्बाइ त्रुटि (यसले त बन्द बहुभुजलाई स्केल मात्र गर्छ तर बन्द नै हुन्छ)",
      "फेस-लेफ्टमा मात्र राखिएको भर्टिकल अक्षको ढल्काइ",
      "भर्टिकल सर्कलको इन्डेक्स त्रुटि",
    ],
    correctIndex: 0,
    explanationEn:
      "A uniform scale/tape error on ALL legs merely scales the polygon proportionally so it STILL closes linearly (ΣΔL=0, ΣΔD=0)! Only uneven distance errors or single-leg mistakes keep angles intact while breaking linear closure.",
    explanationNe:
      "सबै भुजामा समान टेप त्रुटि भए बहुभुज स्केल मात्र हुन्छ तर बन्द नै रहन्छ; तर असमान वा एकल भुजाको दूरी त्रुटिले कोण ठिक हुँदाहुँदै पनि लिनियर मिसक्लोजर ल्याउँछ।",
    codeRef: "Traverse Closure & Error Propagation",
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
      "Why does Transit Rule differ theoretically from Bowditch (Compass) Rule when adjusting a closed traverse?",
    questionNe:
      "बन्द ट्राभर्स समायोजनमा ट्रान्जिट नियम (Transit Rule) बडिच नियमभन्दा कुन सैद्धान्तिक मान्यतामा फरक छ?",
    optionsEn: [
      "Transit Rule assumes angles are measured far more precisely than lengths and avoids changing the shape/directions of lines proportionally to length",
      "Transit Rule assumes linear precision and angular precision are strictly equal (√L law)",
      "Transit Rule adjusts closing error strictly according to sine of the azimuth regardless of leg departure",
      "Transit Rule corrects only departure errors while leaving latitude errors completely unadjusted",
    ],
    optionsNe: [
      "ट्रान्जिट नियमले दूरीभन्दा कोण धेरै शुद्धताले नापिएको मान्दै भुजाको दिशामा कम परिवर्तन गरी ल्याटिच्युड/डिपार्चर अनुपातमा सुधार गर्छ",
      "ट्रान्जिट नियमले कोण र दूरी दुवैको शुद्धता बराबर ठान्छ",
      "यसमा केवल एजिमथको साइन अनुसार मात्र सुधार गरिन्छ",
      "यसमा डिपार्चर मात्र सुधार गरी ल्याटिच्युड छोडिन्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "Bowditch suits compass traverses where angular & linear errors share equal weight (c ∝ l). Transit Rule suits high-precision theodolite + chain traverses where angles are tighter than lengths (c_L ∝ |ΔL|, c_D ∝ |ΔD|).",
    explanationNe:
      "बडिचले कोण र दूरीको शुद्धता बराबर मान्छ भने ट्रान्जिट नियमले थेओडोलाइट कोण अत्यन्त शुद्ध र दूरी अपेक्षाकृत कम शुद्ध मानेर ΔL/ΔD को अनुपातमा सुधार गर्छ।",
    codeRef: "Bowditch vs Transit Adjustment Theory",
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
      "Which topographic contour behavior represents a VALID physical terrain feature rather than a drafting error?",
    questionNe:
      "कन्टुर नक्साको तलका मध्ये कुन विशेषता ड्राफ्टिङ गल्ती नभई वास्तविक प्राकृतिक भू-धरातलको सही चित्रण हो?",
    optionsEn: [
      "Two or more contour lines merging into one line at a vertical cliff, or crossing over in an overhanging cliff",
      "A single closed contour ending abruptly inside the boundary of a smooth alluvial valley",
      "U-shaped contours crossing a ridge line with convex bends pointing toward HIGHER elevations",
      "Adjacent contours crossing one another on a uniform graded road embankment",
    ],
    optionsNe: [
      "ठाडो भीर (Vertical cliff) मा कन्टुर रेखाहरू एउटैमा मिसिनु वा ओभरह्याङिङ भीरमा कन्टुर रेखा काटिनु",
      "एउटा कन्टुर रेखा नक्साको बीचैमा अकस्मात टुङ्गिनु",
      "डाँडा (Ridge) मा U-आकारका कन्टुरहरू उच्च उचाइतर्फ फर्कनु",
      "समान भिरालो सडकमा कन्टुर काटिनु",
    ],
    correctIndex: 0,
    explanationEn:
      "Contours NEVER end inside a sheet; ridge contours bend toward LOWER elevation (valley bends toward HIGHER elevation); vertical cliffs merge contours; overhanging cliffs genuinely cross contours (upper ledge above lower cave).",
    explanationNe:
      "डाँडाको कन्टुर होचोतर्फ र खोल्साको कन्टुर अग्लोतर्फ झुक्छ। ठाडो भीरमा कन्टुर जोडिन्छन् र ओभरह्याङिङ भीरमा मात्र कन्टुर काटिन सक्छन्।",
    codeRef: "Contour Characteristics Theory",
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
      "In theodolite permanent adjustment, why must the 'Horizontal Axis (Trunnion Axis) perpendicular to Vertical Axis' test (Spire Test) be checked AFTER adjusting the Horizontal Plate Bubble and Collimation-in-Azimuth?",
    questionNe:
      "थेओडोलाइटको स्थायी समायोजन (Permanent adjustment) मा ट्रनियन अक्ष (Horizontal axis) र भर्टिकल अक्षबीचको लम्बता परीक्षण (Spire test) किन प्लेट बबल र कोलिमेसन मिलाएपछि मात्र गरिन्छ?",
    optionsEn: [
      "Because trunnion tilt causes azimuthal pointing shift ONLY when sighting elevated/depressed objects, so azimuth collimation on level targets must already be true first",
      "Because trunnion axis adjustment shifts the vertical circle vernier index error automatically",
      "Because spire test measures Earth curvature along steep vertical angles",
      "Because horizontal plate level cannot be centered unless the telescope trunnion axis is clamped",
    ],
    optionsNe: [
      "ट्रनियन ढल्काइले उचाइ/गहिराइका बिन्दु हेर्दा मात्र असर गर्ने हुँदा पहिले समतल बिन्दुमा कोलिमेसन र प्लेट बबल ठिक हुनैपर्छ",
      "ट्रनियन मिलाउँदा भर्टिकल सर्कलको इन्डेक्स त्रुटि स्वत: परिवर्तन हुन्छ",
      "स्पायर टेस्टले पृथ्वीको वक्रता मापन गर्छ",
      "ट्रनियन लक नगरी प्लेट लेभल मिलाउन सकिँदैन",
    ],
    correctIndex: 0,
    explanationEn:
      "Permanent adjustments follow strict dependency order: (1) Plate level ⊥ Vertical axis, (2) Collimation ⊥ Horizontal axis (level sight), (3) Horizontal axis ⊥ Vertical axis (Spire test on high point), (4) Altitude bubble.",
    explanationNe:
      "स्थायी समायोजनको अनिवार्य क्रममा पहिले प्लेट लेभल र समतल कोलिमेसन मिलाएपछि मात्र अग्लो बिन्दु हेर्ने स्पायर टेस्ट गरिन्छ।",
    codeRef: "Theodolite Permanent Adjustment Sequence",
  },

  // 2. RCC (6)
  {
    subjectSlug: "rcc",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Under IS 456:2000 Limit State Method, why is an OVER-REINFORCED beam strictly prohibited/not permitted directly without redesign or doubly-reinforced compression steel?",
    questionNe:
      "IS 456:2000 को लिमिट स्टेट विधि अनुसार ओभर-रिइन्फोर्स्ड (Over-reinforced) बिमलाई किन सिधै अनुमति दिइँदैन?",
    optionsEn: [
      "Concrete reaches ultimate crushing strain (0.0035) BEFORE tension steel yields, causing sudden brittle explosive failure without wide cracking warning",
      "Tension steel yields excessively early, causing unacceptably wide flexural cracks before concrete crushes",
      "Over-reinforced sections reduce the neutral axis depth well below balanced depth, lowering lever arm",
      "Bond stress between concrete and steel drops abruptly to zero as soon as stirrups are provided",
    ],
    optionsNe: [
      "टेन्सन स्टिल यिल्ड हुनुअघि नै कङ्क्रिटको स्ट्रेन ०.००३५ पुगी पूर्वसूचना बिना अकस्मात भङ्गुर (Brittle) विफलता हुने भएकाले",
      "डन्डी छिटै तन्किएर ठूला चिरा देखा पर्नाले",
      "न्युट्रल अक्ष धेरै माथि सरी लिभर आर्म घट्ने भएकाले",
      "बन्ड स्ट्रेस शून्यमा झर्ने भएकाले",
    ],
    correctIndex: 0,
    explanationEn:
      "In an over-reinforced beam, excessive steel pulls neutral axis deep downward; concrete hits 0.0035 crushing strain while steel remains elastic (< f_y/E_s), yielding catastrophic brittle collapse without ductile warning deflection.",
    explanationNe:
      "ओभर-रिइन्फोर्स्ड खण्डमा डन्डी तन्किनुअघि नै कङ्क्रिट फुट्ने हुँदा कुनै पूर्वचेतावनी (डक्टिलिटी) बिना एक्कासि संरचना भत्किन्छ।",
    codeRef: "IS 456:2000 Cl. 38.1 Flexural Failure Modes",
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
      "Under IS 456:2000, why is MAXIMUM tension reinforcement in beams restricted to 4% of gross cross-sectional area EVEN if structural demand rises?",
    questionNe:
      "IS 456:2000 अनुसार बिममा अधिकतम टेन्सन डन्डी कुल क्रस-सेक्सन क्षेत्रफलको ४% मा किन सीमित गरिन्छ?",
    optionsEn: [
      "Beyond 4%, rebar congestion prevents proper concrete placing/vibration around bars, destroying steel-concrete composite bond & creating honeycombing",
      "Above 4% steel, Young's modulus of concrete decreases below half of its characteristic strength",
      "IS 456 forbids using Fe 500 steel beyond 4% because its thermal expansion doubles",
      "Shear capacity τ_c becomes mathematically negative once reinforcement ratio p_t reaches 4%",
    ],
    optionsNe: [
      "४% भन्दा बढी डन्डी राख्दा कङ्क्रिट राम्ररी भर्न र भाइब्रेट गर्न नसकिने (Congestion & Honeycombing) भई बन्ड नष्ट हुने भएकाले",
      "४% भन्दा माथि कङ्क्रिटको इ-मोड्युलस आधा घट्ने भएकाले",
      "४% भन्दा माथि Fe 500 को तापीय प्रसार दोब्बर हुने भएकाले",
      "सियर क्षमता τ_c ऋणात्मक हुने भएकाले",
    ],
    correctIndex: 0,
    explanationEn:
      "Cl. 26.5.1.1(b) caps max tension (and compression) steel at 0.04·b·D primarily as a constructability and composite-action safeguard against severe rebar congestion and honeycombing.",
    explanationNe:
      "Cl. 26.5.1.1 अनुसार ४% सीमा मुख्यत: डन्डीको भीडभाड रोकेर कङ्क्रिट कम्प्याक्सन र बन्ड सुनिश्चित गर्न राखिएको हो।",
    codeRef: "IS 456:2000 Cl. 26.5.1.1(b)",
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
      "Under IS 456:2000, why does permissible flexural bond stress for deformed HYSD bars increase by 60% over plain mild steel bars, AND an additional 25% when bars are in COMPRESSION?",
    questionNe:
      "IS 456:2000 अनुसार डिफर्म्ड (HYSD) डन्डीका लागि बन्ड स्ट्रेस ६०% बढाइनु र कम्प्रेसन जोनमा थप २५% बढाइनुको पछाडिको कारण के हो?",
    optionsEn: [
      "Mechanical lug interlocking boosts deformed bar grip (+60%), while lateral Poisson expansion + absence of transverse flexural cracks raise compression anchorage (+25%)",
      "Deformed bars have higher tensile strength, and concrete under compression turns completely impermeable",
      "HYSD bars shrink during curing (+60%), and compression steel requires zero cover (+25%)",
      "Plain bars rust 60% faster than ribbed bars inside moist aggregates",
    ],
    optionsNe: [
      "डिफर्म्ड डन्डीको रिब्स/लग्सले मेकानिकल इन्टरलक (+६०%) दिन्छ भने कम्प्रेसनमा क्र्याक नहुने र पोइसन फैलावटले ग्रिप (+२५%) बढाउँछ",
      "डिफर्म्ड डन्डीको टेन्साइल क्षमता बढी भएकाले र कम्प्रेसन कङ्क्रिट पूर्ण अभेद्य हुने भएकाले",
      "कम्प्रेसन डन्डीमा कभर नचाहिने भएकाले",
      "सादा डन्डीमा ६०% छिटो खिया लाग्ने भएकाले",
    ],
    correctIndex: 0,
    explanationEn:
      "Cl. 26.2.1.1: HYSD surface ribs create mechanical bearing against concrete (+60%). In compression, micro-tension flexural cracks are absent and bar radial Poisson swelling increases clamping (+25% cumulative).",
    explanationNe:
      "HYSD डन्डीको खाँचाले मेकानिकल ग्रिप (+६०%) दिन्छ र कम्प्रेसन क्षेत्रमा टेन्सन क्र्याक नहुँदा तथा पार्श्व फैलावटले बन्ड (+२५%) बढ्छ।",
    codeRef: "IS 456:2000 Cl. 26.2.1.1",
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
      "In IS 456:2000 shear design, why does increasing tension steel percentage (p_t) increase concrete design shear strength τ_c UP TO a cap, while NEVER being allowed to push nominal shear stress τ_v above τ_c,max?",
    questionNe:
      "IS 456 सियर डिजाइनमा टेन्सन डन्डी (p_t) बढाउँदा कङ्क्रिटको सियर क्षमता τ_c एक सीमासम्म किन बढ्छ, तर τ_v लाई कहिल्यै τ_c,max भन्दा माथि जान किन दिइँदैन?",
    optionsEn: [
      "Longitudinal bars increase dowel action, aggregate interlock & uncracked compression depth (raising τ_c); τ_c,max prevents diagonal web-compression crushing of concrete struts regardless of stirrups",
      "Tension bars carry vertical diagonal tension directly; τ_c,max prevents steel stirrups from buckling outward",
      "Higher p_t converts diagonal tension into pure torsion; τ_c,max limits beam deflection only",
      "p_t reduces shrinkage cracks; τ_c,max depends solely on aggregate size rather than concrete grade",
    ],
    optionsNe: [
      "मुख्य डन्डीले डावेल एक्सन, एग्रिगेट इन्टरलक र क्र्याक नभएको क्षेत्र बढाएर τ_c बढाउँछ; तर τ_c,max ले रकाब जति थपे पनि वेब कङ्क्रिट कुच्चिएर भत्किनबाट जोगाउँछ",
      "टेन्सन डन्डीले सिधै भर्टिकल सियर बोक्छ र τ_c,max ले रकाब बङ्किनबाट रोक्छ",
      "उच्च p_t ले सियरलाई टोर्सनमा बदल्छ",
      "τ_c,max केवल गिट्टीको साइजमा मात्र निर्भर हुन्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "Dowel action + crack-width control + deeper uncracked compression zone boost τ_c with p_t. However, above τ_c,max (based strictly on √fck), inclined compression struts in the web crush before stirrups yield — requiring bigger beam cross-section!",
    explanationNe:
      "डावेल एक्सन र सानो क्र्याकले τ_c बढाउँछ, तर τ_c,max भन्दा माथि वेबको कङ्क्रिट स्ट्रट रकाब यिल्ड हुनुअघि नै कुच्चिने हुँदा बिमको साइज नै बढाउनुपर्छ।",
    codeRef: "IS 456:2000 Cl. 40.2 Shear Mechanics",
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
      "Why does IS 456:2000 require BOTH minimum eccentricity e_min checks for ALL columns AND limit maximum unsupported length-to-least-lateral-dimension ratio to 60?",
    questionNe:
      "IS 456:2000 ले सबै कोलममा न्यूनतम इसेन्ट्रिसिटी (e_min) जाँच गर्नुका साथै असमर्थित लम्बाइ र सानो चौडाइको अनुपात ६० मा किन सीमित गर्छ?",
    optionsEn: [
      "e_min accounts for unavoidable construction misalignment and non-homogeneous concrete; slenderness >60 triggers uncontrollable second-order P-Δ elastic buckling instability",
      "e_min replaces torsion stirrups in beams; the 60 limit prevents concrete creep in footings",
      "e_min converts slender columns into short columns; the 60 limit applies only to circular columns",
      "e_min ensures concrete strain exceeds 0.0035 at center; 60 prevents longitudinal bar corrosion",
    ],
    optionsNe: [
      "निर्माणमा हुने सानो विचलन र असमान कङ्क्रिटको प्रभाव समेट्न e_min र अनियन्त्रित P-Δ इलास्टिक बकलिङ रोक्न ६० अनुपात सीमा राखिन्छ",
      "फुटिङको क्रिप रोक्न ६० सीमा राखिन्छ",
      "६० सीमा गोलाकार कोलममा मात्र लागू हुन्छ",
      "डन्डीमा खिया लाग्न नदिन ६० सीमा तोकिन्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "No real column is perfectly concentrically loaded, hence e_min >= max(l/500 + D/30, 20 mm). Beyond L_u/b = 60, catastrophic elastic buckling / runaway P-Δ instability governs before material strength develops.",
    explanationNe:
      "व्यावहारिक रूपमा शुद्ध अक्षीय लोड असम्भव हुने हुँदा e_min जाँचिन्छ, र ६० भन्दा माथि भयावह बकलिङ (P-Δ) अस्थिरता आउँछ।",
    codeRef: "IS 456:2000 Cl. 25.3 & 25.4",
  },
  {
    subjectSlug: "rcc",
    province: "both",
    level: "4th",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "In a one-way slab vs two-way slab supported on all four edges, why MUST torsion reinforcement mats be placed at discontinuous exterior corners of a two-way slab?",
    questionNe:
      "चारैतिर सपोर्ट भएको Two-way स्ल्याबको असन्तुलित बाहिरी कुनाहरूमा किन अनिवार्य रूपमा टोर्सन डन्डी (Torsion mesh) राखिन्छ?",
    optionsEn: [
      "Uniform load causes unrestrained slab corners to curl/lift UPWARD; holding them down induces twisting (torsional) moments creating top tension diagonal to corner and bottom tension parallel to diagonal",
      "Shear force peaks infinitely right at the corner columns and must be carried strictly by longitudinal temperature steel",
      "To convert a two-way slab mechanically into a cantilevered one-way slab",
      "Because shrinkage cracks always radiate strictly horizontally from mid-span to edge beams",
    ],
    optionsNe: [
      "लोड पर्दा नबँधिएका कुनाहरू माथि उठ्न (Curl/Lift) खोज्छन्; तिनलाई थाम्दा कुनामा डायगोनल टर्सनल मोमेन्ट भई माथि र तल तनाव आउँछ",
      "कुनामा सियर बल अनन्त हुन्छ",
      "Two-way स्ल्याबलाई एकतर्फी क्यान्टिलिभरमा बदल्न",
      "मध्य-स्प्यानबाट सुक्ने चिरा रोक्न",
    ],
    correctIndex: 0,
    explanationEn:
      "IS 456 Cl. D-1.8: Corners prevented from lifting develop twisting moments M_xy — generating top diagonal tension perpendicular to corner bisector and bottom tension along the bisector, hence top & bottom 2D mesh over L_x/5.",
    explanationNe:
      "IS 456 अनुसार कुनाहरू माथि उचालिन रोकिँदा टोर्सन मोमेन्टले डायगोनल क्र्याक बनाउने हुँदा L_x/5 क्षेत्रमा माथि र तल डबल जाली राखिन्छ।",
    codeRef: "IS 456:2000 Annex D Two-Way Slab Torsion",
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
      "Identify the ONE proposition about Principal Planes, Mohr's Circle, and Pure Shear that is STRICTLY FALSE:",
    questionNe:
      "प्रमुख तल (Principal Planes), मोहर सर्कल (Mohr's Circle), र शुद्ध सियरबारे तलका मध्ये कुन एउटा कथन पूर्णतः गलत छ?",
    optionsEn: [
      "Planes carrying Maximum In-Plane Shear Stress ALWAYS carry zero normal stress regardless of loading",
      "Principal planes are mutually perpendicular and experience strictly zero shear stress",
      "In pure shear state, planes at 45° to shear planes carry equal-magnitude opposite principal stresses (+τ and −τ)",
      "Trace of stress tensor (σ_x + σ_y) remains invariant across any arbitrary coordinate rotation",
    ],
    optionsNe: [
      "अधिकतम इन-प्लेन सियर स्ट्रेस लाग्ने तलमा सधैँ नर्मल स्ट्रेस शून्य हुन्छ",
      "प्रमुख तलहरू आपसमा लम्ब हुन्छन् र त्यहाँ सियर स्ट्रेस शून्य हुन्छ",
      "शुद्ध सियर अवस्थामा ४५° कोणका तलमा बराबर र विपरीत (+τ र −τ) प्रमुख स्ट्रेस लाग्छन्",
      "कुनै पनि कोण घुमाउँदा (σ_x + σ_y) को योग सधैँ स्थिर रहन्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "Planes of maximum shear stress carry mean normal stress σ_avg = (σ_x + σ_y)/2 — which is zero ONLY under pure shear or uniaxial equal-opposite tension/compression, NOT generally!",
    explanationNe:
      "अधिकतम सियर लाग्ने तलमा औसत नर्मल स्ट्रेस (σ_x + σ_y)/2 कायम रहन्छ; यो शुद्ध सियरमा बाहेक अन्य अवस्थामा शून्य हुँदैन।",
    codeRef: "2D Stress Transformation & Mohr Circle",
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
      "Why does a hollow circular steel shaft outperform a solid circular shaft of the EXACT SAME cross-sectional area and material under pure torsion?",
    questionNe:
      "समान क्रस-सेक्सन क्षेत्रफल र उही पदार्थ भए पनि किन खोक्रो गोलाकार शाफ्ट (Hollow shaft) ले ठोस शाफ्टभन्दा बढी टोर्सन (Torque) थाम्न सक्छ?",
    optionsEn: [
      "In solid shafts, core fibers near neutral axis carry almost zero shear stress; distributing the same material farther outward drastically boosts Polar Moment of Inertia J and section modulus Z_p",
      "Because hollow shafts allow compressed air inside the cavity to resist twisting shear",
      "Because solid shafts experience maximum shear stress right at the geometric center r = 0",
      "Because hollow shafts double the Shear Modulus G of structural steel",
    ],
    optionsNe: [
      "ठोस शाफ्टको भित्री केन्द्रभागले थोरै मात्र सियर बोक्ने हुँदा उही क्षेत्रफललाई बाहिरी परिधितर्फ फैलाउँदा पोलार मोमेन्ट अफ इनर्सिया J र Z_p धेरै बढ्छ",
      "भित्री प्वालको हावाले टर्क थाम्ने भएकाले",
      "ठोस शाफ्टको केन्द्रमा सियर स्ट्रेस अधिकतम हुने भएकाले",
      "खोक्रो शाफ्टमा सियर मोड्युलस G दोब्बर हुने भएकाले",
    ],
    correctIndex: 0,
    explanationEn:
      "Torsional shear stress τ ∝ r (zero at center, peak at outer radius). Hollowing removes under-stressed core material and pushes area to larger radius R, raising Z_p = J/R significantly for identical mass.",
    explanationNe:
      "टोर्सन सियर केन्द्रमा शून्य र बाहिरी सतहमा अधिकतम हुन्छ। भित्री भाग खाली गरी उही पदार्थ बाहिर राख्दा पोलार सेक्सन मोड्युलस उच्च हुन्छ।",
    codeRef: "Torsion Mechanics Hollow vs Solid Shaft",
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
      "In column stability, why does Euler's Critical Buckling formula predict an UNSAFE infinite load for short stocky columns, necessitating Rankine-Gordon / Perry-Robertson curves?",
    questionNe:
      "कोलम स्थिरतामा युलर (Euler) सूत्रले छोटो मोटो कोलमका लागि किन असुरक्षित रूपमा अत्यधिक उच्च लोड देखाउँछ र रैंकिन (Rankine) सूत्र आवश्यक पर्छ?",
    optionsEn: [
      "Euler considers ONLY elastic bending stiffness (π²EI/L_e²) assuming material never yields; for low slenderness ratios, direct compressive crushing/yielding happens long before Euler buckling stress",
      "Euler assumes column ends are always fixed whereas short columns always behave as pinned",
      "Euler applies strictly to non-homogeneous timber and stone masonry rather than steel",
      "Euler includes lateral shear deformation which exaggerates short-column buckling capacity",
    ],
    optionsNe: [
      "युलरले केवल इलास्टिक बकलिङ (π²EI/L_e²) मात्र हेर्छ; छोटो कोलममा बकलिङ हुनुअघि नै पदार्थ क्रसिङ/यिल्डिङबाट भत्किन्छ",
      "युलरले दुवै छेउ फिक्स्ड मात्र मान्छ",
      "युलर केवल काठ र ढुङ्गामा मात्र लागू हुन्छ",
      "युलरले सियर विकृति समावेश गर्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "As effective slenderness λ = L_e/r → 0, σ_Euler = π²E/λ² → ∞, exceeding material yield σ_y. Rankine harmonically combines crushing failure (σ_c·A) and elastic Euler buckling (P_E).",
    explanationNe:
      "L_e/r सानो हुँदा युलर स्ट्रेस अनन्ततिर जान्छ, तर वास्तविकतामा त्यसअघि नै पदार्थ क्रसिङ स्ट्रेसमा भाँचिन्छ; रैंकिनले दुवैलाई जोड्छ।",
    codeRef: "Euler vs Rankine Column Buckling",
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
      "According to Castigliano's First vs Second Theorem and Maxwell-Betti Reciprocal Theorem, which restriction applies STRICTLY to Betti's & Maxwell's deflection theorems but NOT to Castigliano's First Theorem?",
    questionNe:
      "क्यास्टिग्लियानोको प्रमेय र म्याक्सवेल-बेटी रेसिप्रोकल प्रमेय तुलना गर्दा म्याक्सवेल-बेटी प्रमेयमा अनिवार्य लागू हुने तर क्यास्टिग्लियानोको पहिलो प्रमेयमा अनिवार्य नहुने शर्त कुन हो?",
    optionsEn: [
      "Strict material linearity (Hookean linear elastic behavior & unyielding supports); Castigliano's First Theorem holds even for non-linear elastic structures",
      "Presence of zero axial deformation in truss members",
      "Structures must be strictly statically determinate before applying reciprocal deflections",
      "Zero temperature change across all structural joints only",
    ],
    optionsNe: [
      "पूर्ण रेखीय इलास्टिक व्यवहार (Linearity); जबकि क्यास्टिग्लियानोको पहिलो प्रमेय गैर-रेखीय इलास्टिक संरचनामा पनि लागू हुन्छ",
      "ट्रसमा अक्षीय विकृति शून्य हुनुपर्छ",
      "म्याक्सवेल-बेटी केवल स्ट्याटिकली डिटरमिनेट संरचनामा मात्र चल्छ",
      "तापक्रम परिवर्तन शून्य हुनैपर्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "Maxwell-Betti requires linear elasticity (proportionality/superposition) and zero support movement. Castigliano's 1st Theorem (∂U/∂δ_i = P_i using strain energy U) applies even to non-linear elastic material.",
    explanationNe:
      "म्याक्सवेल-बेटी सुपरपोजिसन/रेखीय इलास्टिसिटीमा निर्भर हुन्छ; तर क्यास्टिग्लियानोको पहिलो प्रमेय गैर-रेखीय इलास्टिक व्यवहारमा पनि मान्य हुन्छ।",
    codeRef: "Energy & Reciprocal Theorems",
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
      "Why does 'Quick Condition' (boiling / loss of shear strength) occur characteristically in fine SANDS/SILTS under upward seepage rather than stiff saturated CLAYS, even at the same hydraulic gradient?",
    questionNe:
      "समान माथितिरको सिपेज ग्रेडिएन्ट हुँदा पनि 'क्विक स्यान्ड' (Quick/Boiling) अवस्था कडा संतृप्त क्ले (Clay) मा भन्दा मिहीन बालुवा वा सिल्टमा मात्र किन देखिन्छ?",
    optionsEn: [
      "In cohesionless sand/silt, shear strength τ = σ'·tanφ drops to ZERO when σ' → 0; in clay, true cohesion 'c' still retains substantial shear resistance even at zero effective stress",
      "Clay grains have specific gravity G > 3.5 making their critical gradient infinitely large",
      "Water cannot seep upward through clay voids under any pressure differential",
      "Effective stress in clay increases rather than decreases under upward hydraulic flow",
    ],
    optionsNe: [
      "कोहेजनरहित बालुवामा प्रभावकारी स्ट्रेस σ' शून्य हुँदा सियर शक्ति शून्यमा झर्छ; तर क्लेमा कोहेजन 'c' ले σ'=0 मा पनि कणहरूलाई समातेर राख्छ",
      "क्लेको विशिष्ट गुरुत्व ३.५ भन्दा बढी हुन्छ",
      "क्लेबाट पानी सिपेज हुन सक्दैन",
      "माथितिर सिपेज हुँदा क्लेको प्रभावकारी स्ट्रेस बढ्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "Quick condition happens when upward seepage nullifies effective stress (σ' = 0). By Mohr-Coulomb τ = c + σ'·tanφ: sand (c = 0) loses 100% strength and liquefies/boils; clay retains τ = c.",
    explanationNe:
      "σ' = ० हुँदा बालुवामा (c=0) सियर शक्ति शून्य भई बग्छ; तर क्लेमा कोहेजन c बाँकी रहने हुँदा बल गुम्दैन।",
    codeRef: "Quicksand Mechanics & Effective Stress",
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
      "When a driven friction pile penetrates a soft consolidating clay layer down into dense sand, where does the 'Neutral Plane' occur for Negative Skin Friction, and how does drag act above vs below it?",
    questionNe:
      "कन्सोलिडेट भइरहेको नरम क्ले तह छिचोलेर मुनि बलियो बालुवामा गाडिएको पाइलमा नेगेटिभ स्किन फ्रिक्सनको 'न्युट्रल प्लेन' कहाँ पर्छ?",
    optionsEn: [
      "At the depth where downward soil settlement equals pile downward settlement: soil drags the pile DOWNWARD above the neutral plane and provides UPWARD positive resistance below it",
      "Strictly at the ground surface; negative skin friction acts upward along the entire pile shaft",
      "Strictly at the pile tip; negative skin friction reduces end-bearing pressure to zero",
      "Midway through the sand stratum; negative skin friction acts upward above it and downward below it",
    ],
    optionsNe: [
      "माटो र पाइलको तल झर्ने सेटलमेन्ट बराबर हुने गहिराइमा: त्यसभन्दा माथि माटोले पाइललाई तल तान्छ र तलतिर सकारात्मक उध्र्व बल दिन्छ",
      "सिधै जमिनको सतहमा",
      "सिधै पाइलको पिँध (Tip) मा",
      "बालुवा तहको बीचमा र माथिपट्टि उध्र्व बल दिन्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "Above the neutral plane, surrounding soft clay settles faster than the pile → relative downward drag (negative skin friction). Below it, pile settles slightly relative to dense layer → normal upward shaft friction.",
    explanationNe:
      "न्युट्रल प्लेनभन्दा माथि माटो पाइलभन्दा छिटो भासिने हुँदा तल तान्छ (नेगेटिभ फ्रिक्सन) र तलतिर पाइललाई अड्याउन मद्दत गर्छ।",
    codeRef: "Pile Foundation Negative Skin Friction",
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
      "Comparing Skempton's pore-pressure parameter A at failure (A_f) between Normally Consolidated (NC) clay vs Heavily Over-Consolidated (OC) clay in an undrained CU triaxial test:",
    questionNe:
      "अनड्रेन्ड ट्राई-एक्सियल (CU) परीक्षणमा सामान्य कन्सोलिडेटेड (NC) क्ले र अत्यधिक ओभर-कन्सोलिडेटेड (OC) क्लेबीच विफलता अवस्थाको स्केम्प्टन प्यारामिटर A_f कसरी फरक हुन्छ?",
    optionsEn: [
      "NC clay exhibits positive A_f (+0.5 to +1.0) due to contractive tendency, whereas heavily OC clay exhibits NEGATIVE A_f due to dilative expansion generating suction",
      "Heavily OC clay always exhibits A_f > +1.5 because pre-consolidation crushes double-layer water",
      "Both NC and OC clays share identical A_f = 1.0 whenever Skempton B = 1.0",
      "A_f depends solely on degree of saturation S and equals zero for any saturated clay",
    ],
    optionsNe: [
      "NC क्ले खुम्चिन खोज्ने हुँदा A_f धनात्मक (+०.५ देखि +१.०) हुन्छ भने भारी OC क्ले फुल्न (Dilate) खोज्दा सक्सन भई A_f ऋणात्मक हुन्छ",
      "भारी OC क्लेमा A_f सधैँ +१.५ भन्दा बढी हुन्छ",
      "संतृप्त भए दुवैमा A_f बराबर १.० हुन्छ",
      "कुनै पनि संतृप्त क्लेमा A_f शून्य हुन्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "Under shear, loose/NC clay contracts → raises positive pore pressure (A_f ~ +0.7 to +1.0, lowering effective strength). Dense/heavily OC clay dilates → negative Δu (suction, A_f ~ −0.5 to 0), giving higher short-term CU stability than long-term CD.",
    explanationNe:
      "NC क्ले सियरमा खुम्चिँदा पोर प्रेसर बढ्छ (+ve A_f); भारी OC क्ले डाइलेट भई फुल्दा ऋणात्मक पोर प्रेसर (सक्सन, -ve A_f) बन्छ।",
    codeRef: "Skempton Pore Pressure Behavior NC vs OC Clay",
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
      "For an earthfill embankment dam, why is RAPID DRAWDOWN critical strictly for the UPSTREAM slope, whereas STEADY SEEPAGE is critical for the DOWNSTREAM slope?",
    questionNe:
      "माटोको बाँध (Earth Dam) मा किन 'रैपिड ड्रडाउन' (Rapid Drawdown) अवस्था अपस्ट्रीम पाखोका लागि र 'स्टेडी सिपेज' (Steady Seepage) अवस्था डाउनस्ट्रीम पाखोका लागि घातक हुन्छ?",
    optionsEn: [
      "Rapid drawdown removes external stabilizing water pressure on the upstream face while high internal pore pressures remain trapped in low-permeability fill; steady seepage puts the phreatic surface near the downstream toe",
      "Rapid drawdown reverses seepage flow completely out of the downstream rock toe",
      "Steady seepage saturates only the upstream riprap shell, leaving the core completely dry",
      "Upstream slopes use stiffer shear parameters during steady seepage than during drawdown",
    ],
    optionsNe: [
      "रैपिड ड्रडाउनमा अपस्ट्रीमको बाहिरी पानीको टेवा हट्छ तर माटोभित्रको उच्च पोर प्रेसर अड्किरहन्छ; स्टेडी सिपेजमा फ्रेटिक रेखा डाउनस्ट्रीम टो नजिक निस्किन्छ",
      "रैपिड ड्रडाउनले डाउनस्ट्रीम तर्फबाट पानी उल्टो बगाउँछ",
      "स्टेडी सिपेजमा अपस्ट्रीम मात्र भिजेको हुन्छ",
      "रैपिड ड्रडाउनमा कोहेजन शून्य हुन्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "With fast reservoir drop, balancing hydrostatic water weight vanishes instantly while clay cannot drain fast enough → saturated soil weight + residual pore pressure + downward seepage destabilize the upstream face.",
    explanationNe:
      "जलाशय छिटो घट्दा अपस्ट्रीमतिरको बाहिरी पानीको सहारा हट्छ तर भित्र थुनिएको पानी प्रेसरले भित्री पाखो खस्काउँछ।",
    codeRef: "Earth Dam Slope Stability Cases",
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
      "Comparing Standard vs Modified Proctor compaction curves for the SAME clayey soil, how do Optimum Moisture Content (OMC) and Maximum Dry Density (MDD) shift, and how does 'compacting wet of OMC' change soil permeability & structure?",
    questionNe:
      "एउटै चिम्टाइलो माटोमा स्ट्यान्डर्ड प्रोक्टरको तुलनामा मोडिफाइड प्रोक्टर (उच्च ऊर्जा) गर्दा OMC र MDD कता सर्छ र OMC भन्दा बढी पानीमा खाँद्दा संरचना कस्तो हुन्छ?",
    optionsEn: [
      "Higher compaction energy shifts peak UP and LEFT (Higher MDD, Lower OMC); compacting WET of OMC forces a dispersed (oriented) clay structure with MUCH LOWER permeability",
      "Higher energy yields higher MDD and higher OMC; wet-side compaction gives flocculated structure with maximum permeability",
      "Modified Proctor lowers both MDD and OMC; dry-side compaction yields dispersed particle structure",
      "Energy level leaves OMC completely unchanged while only increasing dry density",
    ],
    optionsNe: [
      "उच्च ऊर्जाले MDD माथि र OMC बायाँ (कम) सार्छ; OMC भन्दा चिसो (Wet side) खाँद्दा कणहरू समानान्तर (Dispersed) भई पारगम्यता अत्यन्त कम हुन्छ",
      "उच्च ऊर्जाले OMC र MDD दुवै बढाउँछ र चिसो खाँदाइमा पारगम्यता उच्च हुन्छ",
      "उच्च ऊर्जाले MDD घटाउँछ",
      "ऊर्जा बढाउँदा OMC कत्ति पनि बदलिँदैन",
    ],
    correctIndex: 0,
    explanationEn:
      "Increased compactive effort breaks double-layer repulsion sooner → higher MDD at LOWER OMC. Compacting wet of OMC aligns clay platelets parallel (dispersed structure), creating tiny tortuous pores and minimum permeability (ideal for dam cores!).",
    explanationNe:
      "मोडिफाइड प्रोक्टरमा कम OMC मै उच्च MDD आउँछ। OMC भन्दा चिसोतिर खाँद्दा कणहरू डिस्पर्स्ड भई पानी छिर्न नदिने (Impervious core) बन्छ।",
    codeRef: "Soil Compaction Fabric & Permeability",
  },
  {
    subjectSlug: "soil",
    province: "both",
    level: "4th",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "On a Standard Penetration Test (SPT) in saturated very fine/silty sand BELOW water table, why does IS 2131 apply a 'Dilatancy Correction' ONLY when observed N' > 15?",
    questionNe:
      "पानी सतहमुनिको मिहीन/सिल्टयुक्त बालुवामा SPT परीक्षण गर्दा IS 2131 ले अवलोकित मान N' > १५ भए मात्र किन 'डाइलेटेन्सी सुधार' (Dilatancy Correction) लागू गर्छ?",
    optionsEn: [
      "Dense fine/silty sand (N' > 15) tries to dilate under rapid hammer impact but low permeability prevents immediate water inflow, creating negative pore suction that artificially inflates N",
      "Loose sand (N' < 15) dilates violently and absorbs spoon impact energy",
      "Below N' = 15, overburden pressure correction mathematically becomes zero",
      "Groundwater dissolves silt particles around the split-spoon sampler only above N' = 15",
    ],
    optionsNe: [
      "घना मिहीन बालुवा (N' > १५) हतौडाको झट्कामा फुल्न खोज्दा कम पारगम्यताले पानी तुरुन्त छिर्न पाउँदैन र ऋणात्मक सक्सनले कृत्रिम रूपमा N मान बढाइदिन्छ",
      "खुकुलो बालुवा (N' < १५) धेरै फुल्ने भएकाले",
      "१५ मुनि ओभरबर्डन सुधार शून्य हुने भएकाले",
      "पानीले १५ माथि मात्र सिल्ट पगाल्ने भएकाले",
    ],
    correctIndex: 0,
    explanationEn:
      "First apply overburden correction (to get N'). Dense fine sands/silts (N'>15) are dilative; fast SPT shock creates momentary negative Δu (transient suction resistance) that overstates density, so IS 2131 caps N'' = 15 + 0.5(N'−15).",
    explanationNe:
      "मिहीन घना बालुवामा छिटो ठोक्दा ऋणात्मक पोर प्रेसर उत्पन्न भई कृत्रिम कडापन देखिने भएकाले N' > १५ भए मात्र डाइलेटेन्सी सुधार घटाइन्छ।",
    codeRef: "IS 2131 SPT Corrections",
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
      "Why does an orifice meter exhibit a FAR LOWER pressure recovery (higher permanent head loss) than a Venturi meter of identical throat diameter and flow rate?",
    questionNe:
      "उही थ्रोट व्यास र प्रवाह दर भए पनि ओरिफिस मिटरमा भेन्चुरी मिटरभन्दा स्थायी हेड लस (Permanent head loss) किन धेरै बढी हुन्छ?",
    optionsEn: [
      "Sharp orifice edges trigger sudden jet contraction (vena contracta) followed by abrupt turbulent eddy expansion without any gradual diffuser cone",
      "Venturi throats violate Bernoulli continuity so friction disappears inside the diverging cone",
      "Orifice plates increase fluid dynamic viscosity across the upstream tap",
      "Venturi meters operate exclusively under laminar Reynolds numbers whereas orifice meters are always choked",
    ],
    optionsNe: [
      "ओरिफिसको धारिलो किनाराले जेट खुम्चिएपछि (Vena contracta) क्रमिक डिफ्युजर कोण बिना नै अकस्मात टर्बुलेन्ट विस्तार भई धेरै ऊर्जा खेर जाने भएकाले",
      "भेन्चुरी थ्रोटमा बर्नोली नियम लागू नहुने भएकाले",
      "ओरिफिस प्लेटले तरलको भिस्कोसिटी बढाउने भएकाले",
      "भेन्चुरी केवल ल्यामिनार प्रवाहमा मात्र चल्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "An orifice's sudden contraction + abrupt downstream expansion dissipates energy heavily in separation eddies (loss ~40–90% of Δh). A Venturi's gentle 5°–7° diverging cone guides smooth pressure recovery (loss ~10–15%).",
    explanationNe:
      "भेन्चुरीको सानो कोण (५°–७°) को डिफ्युजरले चाप पुनःप्राप्ति गर्छ भने ओरिफिसमा अकस्मात विस्तारबाट ठूला एडी र ऊर्जा ह्रास हुन्छ।",
    codeRef: "Flow Metering Venturi vs Orifice Losses",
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
      "Which ONE proposition regarding Open Channel Specific Energy (E) and Momentum (M) curves is STRICTLY FALSE?",
    questionNe:
      "खुला नहरको विशिष्ट ऊर्जा (E) र मोमेन्टम (M) वक्रसम्बन्धी तलका मध्ये कुन कथन पूर्णतः गलत छ?",
    optionsEn: [
      "Across a hydraulic jump in a horizontal rectangular channel, Specific Energy remains conserved while Specific Force (Momentum) undergoes steep loss",
      "At Critical Depth y_c, Specific Energy is minimum for given Q AND Discharge is maximum for given E",
      "Every subcritical alternate depth has a unique supercritical conjugate/sequent depth only if momentum is conserved across a jump",
      "For Froude number Fr < 1, surface disturbance waves can travel BOTH upstream and downstream",
    ],
    optionsNe: [
      "तेर्सो आयताकार नहरमा हाइड्रोलिक जम्प हुँदा विशिष्ट ऊर्जा (E) स्थिर रहन्छ तर मोमेन्टम (M) मा ठूलो ह्रास आउँछ",
      "क्रिटिकल गहिराइ y_c मा स्थिर Q का लागि ऊर्जा न्यूनतम र स्थिर E का लागि प्रवाह अधिकतम हुन्छ",
      "जम्पमा मोमेन्टम संरक्षणबाट सिक्वेन्ट गहिराइ जोडा निस्कन्छ",
      "Fr < १ (Subcritical) मा पानीको तरङ्ग अपस्ट्रीम र डाउनस्ट्रीम दुवैतर्फ जान सक्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "EXACT OPPOSITE! Across a hydraulic jump (external friction neglected), Specific Force / MOMENTUM is conserved (yielding Belanger's equation), while Specific ENERGY undergoes heavy irreversible turbulent dissipation (ΔE > 0)!",
    explanationNe:
      "बिल्कुल उल्टो! हाइड्रोलिक जम्पमा मोमेन्टम (Specific Force) संरक्षित हुन्छ, तर विशिष्ट ऊर्जा (E) मा टर्बुलेन्सका कारण ठूलो ह्रास हुन्छ।",
    codeRef: "Open Channel Energy vs Momentum",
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
      "Why is a Draft Tube an essential functional component of Reaction Turbines (Francis/Kaplan) yet NEVER required on a Pelton impulse turbine?",
    questionNe:
      "रियाक्सन टर्बाइन (फ्रान्सिस/काप्लान) मा ड्राफ्ट ट्युब अनिवार्य हुन्छ तर पेल्टन (Impulse) टर्बाइनमा किन कहिल्यै चाहिँदैन?",
    optionsEn: [
      "Reaction turbines run full of pressurized water, so a diverging draft tube converts leftover runner-exit kinetic energy into vacuum suction head; Pelton wheels discharge freely to atmospheric air",
      "Pelton wheels operate at submerged tailwater pressure below atmospheric vapor pressure",
      "Draft tubes reverse the swirl inside Pelton buckets so water hits the splitter horizontally",
      "Francis runners rotate solely in air above tailwater, needing a draft tube to siphon intake reservoir water",
    ],
    optionsNe: [
      "रियाक्सन टर्बाइन पानीले भरिएर चल्ने हुँदा डाइभर्जिङ ड्राफ्ट ट्युबले निस्कने काइनेटिक ऊर्जालाई सक्सन हेडमा बदल्छ; पेल्टन वायुमण्डलीय हावामा खुला निस्कन्छ",
      "पेल्टन टर्बाइन टेलवाटरमुनि डुबेर चल्ने भएकाले",
      "पेल्टनको बकेटभित्रको घुमाइ उल्ट्याउन",
      "फ्रान्सिस टर्बाइन हावामा चल्ने भएकाले",
    ],
    correctIndex: 0,
    explanationEn:
      "Reaction turbines exhaust full-pipe flow at high velocity; the diverging draft tube recovers exit velocity head (V²/2g) and permits safe runner placement above tailrace while guarding against cavitation via Thoma's σ.",
    explanationNe:
      "रियाक्सन टर्बाइनमा पानी पाइप भरी निस्कने हुँदा ड्राफ्ट ट्युबले निस्कासन वेग हेड पुनःप्राप्ति गरी टर्बाइन टेलरेसभन्दा माथि राख्न सम्भव बनाउँछ।",
    codeRef: "Reaction vs Impulse Turbine Hydraulics",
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
      "In gradually varied flow (GVF) backwater curves, what distinguishes an 'M1' profile from an 'M2' and 'M3' profile on a Mild slope (y_n > y_c)?",
    questionNe:
      "माइल्ड स्लोप (y_n > y_c) भएको नहरमा GVF का M1, M2 र M3 प्रोफाइलहरूलाई के कुराले छुट्याउँछ?",
    optionsEn: [
      "M1 lies above y_n (rising backwater behind a dam/weir); M2 lies between y_n and y_c (drawdown before free overfall); M3 lies below y_c (rising under a sluice gate toward jump)",
      "M1 is falling drawdown; M2 is supercritical rising; M3 occurs strictly on horizontal channels",
      "All three occur strictly when critical depth exceeds normal depth (y_c > y_n)",
      "M1 and M2 are supercritical profiles controlled exclusively from upstream",
    ],
    optionsNe: [
      "M1 y_n माथि (बाँधपछाडि ब्याकवाटर उठ्ने); M2 y_n र y_c बीच (ओभरफलअघि झर्ने); M3 y_c मुनि (स्लुइस गेटमुनिबाट जम्पतर्फ उठ्ने)",
      "M1 झर्ने प्रोफाइल हो र M2 सुपरक्रिटिकल हो",
      "तीनै प्रोफाइल y_c > y_n हुँदा मात्र बन्छन्",
      "M1 र M2 अपस्ट्रीमबाट मात्र नियन्त्रित सुपरक्रिटिकल हुन्",
    ],
    correctIndex: 0,
    explanationEn:
      "Mild slope has y_n > y_c. Zone 1 (y > y_n): M1 rising curve behind weirs. Zone 2 (y_n > y > y_c): M2 drawdown before drops. Zone 3 (y < y_c): M3 supercritical rising below sluice gates.",
    explanationNe:
      "माइल्ड ढलान (y_n > y_c) मा जोन १ (M1) बाँधपछिको ब्याकवाटर, जोन २ (M2) ड्रपअघिको ड्रडाउन र जोन ३ (M3) गेटपछिको उठ्ने प्रोफाइल हो।",
    codeRef: "Gradually Varied Flow Classification",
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
      "Why does Boundary Layer Separation occur strictly inside ADVERSE pressure gradient zones (dp/dx > 0) rather than favorable pressure gradient zones?",
    questionNe:
      "बाउन्ड्री लेयर सेपरेसन (Boundary Layer Separation) किन अनुकूल चाप (dp/dx < 0) मा नभई प्रतिकूल चाप ग्रेडिएन्ट (dp/dx > 0) मा मात्र हुन्छ?",
    optionsEn: [
      "Low-momentum wall fluid is pushed backward by rising downstream pressure alongside viscous retardation, bringing wall velocity gradient (du/dy)_y=0 to zero and reversing flow",
      "Rising downstream pressure accelerates boundary fluid beyond free-stream velocity",
      "Viscosity becomes zero at the inflection point wherever pressure falls downstream",
      "Favorable pressure gradient induces turbulent vortices that attach the flow away from the wall",
    ],
    optionsNe: [
      "पर्खाल नजिकको कम-मोमेन्टम तरललाई अगाडिको बढ्दो चाप र घर्षणले रोक्दै पछाडि धकेल्दा पर्खालमा वेग ग्रेडिएन्ट (du/dy)=0 भई प्रवाह उल्टिने हुँदा",
      "बढ्दो चापले भित्री तरलको गति मुक्त प्रवाहभन्दा तेज बनाउने भएकाले",
      "चाप घट्दा भिस्कोसिटी शून्य हुने भएकाले",
      "अनुकूल चापले प्रवाहलाई पर्खालबाट अलग पार्ने भएकाले",
    ],
    correctIndex: 0,
    explanationEn:
      "In diverging flows (diffusers, back of cylinders), dp/dx > 0 pushes against already-slowed near-wall particles until (∂u/∂y)_0 = 0 (separation point) and backflow eddies form downstream.",
    explanationNe:
      "प्रतिकूल चाप (dp/dx > 0) ले पर्खाल नजिकको सुस्त तरललाई रोक्दा भित्तामा (du/dy)=0 भई पछाडि फर्किने एडी/सेपरेसन बन्छ।",
    codeRef: "Fluid Mechanics Boundary Layer Separation",
  },
  {
    subjectSlug: "hydraulic",
    province: "both",
    level: "4th",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Why must the upstream crest of a Cipolletti (trapezoidal) weir have exact side slopes of 1 Horizontal : 4 Vertical?",
    questionNe:
      "सिपोलेटी (Cipolletti) वियरको दुवै छेउको ढलान ठीक १ तेर्सो : ४ ठाडो (1H : 4V) नै किन राखिन्छ?",
    optionsEn: [
      "To increase trapezoidal end area just enough to compensate automatically for two end contractions, keeping Francis rectangular discharge formula valid without end-contraction deduction",
      "To force critical depth to occur precisely at the downstream apron",
      "To eliminate velocity of approach completely for all heads above crest",
      "To prevent floating debris from striking the nappe underside",
    ],
    optionsNe: [
      "छेउतिरका दुई End Contractions को प्रवाह कमीलाई स्वतः क्षतिपूर्ति गरी फ्रान्सिसको आयताकार सूत्र कटौती बिना सिधै लागू गर्न",
      "तल एप्रोनमा क्रिटिकल गहिराइ बनाउन",
      "आगमन वेग पूर्ण शून्य बनाउन",
      "तैरने फोहोर रोक्न",
    ],
    correctIndex: 0,
    explanationEn:
      "A 1H:4V outward flare adds extra triangular side discharge equal to the empirical 0.1·H end-contraction reduction on two ends, simplifying Q proportional directly to L·H^(3/2).",
    explanationNe:
      "१:४ ढलानको छेउको अतिरिक्त क्षेत्रफलले दुई छेउको End Contraction घटाइलाई ठ्याक्कै पूर्ति गरी सरल आयताकार सूत्र प्रयोग गर्न दिन्छ।",
    codeRef: "Cipolletti Weir Hydraulics",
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
      "On a horizontal curved pavement, which mathematical inequality governs whether a fast vehicle SKIDS LATERALLY before it OVERTURNS outward (assuming track width b, CG height h, lateral friction f)?",
    questionNe:
      "सडकको घुम्तीमा गाडी पल्टिनु (Overturn) अघि नै पार्श्व चिप्लिन (Lateral Skid) कुन सैद्धान्तिक शर्त पूरा हुनुपर्छ (ट्र्याक चौडाइ b, CG उचाइ h, घर्षण f)?",
    optionsEn: [
      "Lateral friction coefficient f is strictly LESS than stability ratio b / (2h)",
      "Lateral friction coefficient f is strictly GREATER than b / (2h)",
      "Super-elevation e must exceed lateral friction f regardless of CG height",
      "Vehicle mass m exceeds centrifugal ratio",
    ],
    optionsNe: [
      "पार्श्व घर्षण गुणांक f को मान स्थिरता अनुपात b / (२h) भन्दा सानो हुनुपर्छ",
      "घर्षण f को मान b / (२h) भन्दा ठूलो हुनुपर्छ",
      "सुपर-एलिभेसन e सधैँ घर्षण f भन्दा बढी हुनुपर्छ",
      "गाडीको तौल m सेन्ट्रिफ्युगल अनुपातभन्दा बढी हुनुपर्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "Centrifugal ratio P/W triggers skidding at P/W >= f and overturning at P/W >= b/(2h). Because safety design keeps f (~0.15) < b/(2h) (~0.5+), passenger cars skid warningly before flipping!",
    explanationNe:
      "चिप्लने सीमा f हो र पल्टिने सीमा b/(2h) हो; f < b/(2h) भएकाले गाडी पल्टिनुअघि नै चिप्लने संकेत देखिन्छ।",
    codeRef: "Highway Curve Stability Mechanics",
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
      "Why is a Clothoid (Spiral) transition curve preferred over a simple circular tangent transition at high-speed highway curves, AND why are REVERSE curves prohibited without an intermediate tangent/transition?",
    questionNe:
      "उच्च गतिको राजमार्गमा क्लोथोइड/स्पाइरल ट्रान्जिसन किन अनिवार्य गरिन्छ, र बीचमा सिधा/ट्रान्जिसन भाग नराखी रिभर्स कर्भ (S-curve) किन निषेध गरिन्छ?",
    optionsEn: [
      "Clothoid radius varies inversely with arc length (R·L = const), imparting uniform linear rate of centrifugal acceleration & superelevation; reverse curves without transition force instantaneous jerk & opposite superelevation flip",
      "Clothoid keeps curve radius strictly constant so extra widening is eliminated; reverse curves double pavement thickness",
      "Clothoid maximizes peak centrifugal acceleration at curve entry to warn drivers",
      "Reverse curves without tangents violate vertical summit sight distance formulas",
    ],
    optionsNe: [
      "क्लोथोइडमा त्रिज्या दूरीसँग व्युत्क्रमानुपाती (R·L = स्थिर) हुने हुँदा सेन्ट्रिफ्युगल त्वरण र सुपर-एलिभेसन समान दरमा बदलिन्छ; ट्रान्जिसन बिनाको रिभर्स कर्भले एक्कासि झट्का र उल्टो ढलान बनाउँछ",
      "क्लोथोइडमा त्रिज्या सधैँ स्थिर रहने हुँदा एक्स्ट्रा वाइडनिङ चाहिँदैन",
      "प्रवेशमा झट्का बढाएर चालकलाई सचेत गराउँछ",
      "रिभर्स कर्भले समिट साइट डिस्ट्यान्स तोड्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "Clothoid spiral satisfies κ = 1/R ∝ l → smooth rate of change of centrifugal acceleration (C) and progressive superelevation runoff. Direct reverse curves lack transition length to reverse crossfall safely.",
    explanationNe:
      "क्लोथोइडमा कर्भेचर १/R दूरीसँगै समानुपातिक रूपमा बढ्छ; सिधा रिभर्स कर्भमा सुपर-एलिभेसन पल्टाउने ठाउँ नै हुँदैन।",
    codeRef: "NRS 2070 Transition & Reverse Curves",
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
      "Contrast Flexible vs Rigid pavements fundamentally in load distribution & thermal stress behavior:",
    questionNe:
      "फ्लेक्सिबल (कालोपत्रे) र रिजिड (कङ्क्रिट) सडक पेभमेन्टबीच लोड वितरण र तापीय स्ट्रेस व्यवहारमा मूलभूत सैद्धान्तिक भिन्नता के हो?",
    optionsEn: [
      "Flexible pavement transmits wheel loads grain-to-grain with negligible flexural strength (subgrade strength governs thickness), whereas Rigid slab bridges minor subgrade weaknesses via beam/plate flexure and experiences severe curling/warping thermal stresses",
      "Flexible pavements sustain higher warping tensile stresses than rigid pavements during daytime solar heating",
      "Rigid pavement design is unaffected by subgrade modulus of reaction (k) while flexible design depends solely on k",
      "Rigid concrete slabs require thicker sub-base layers than flexible pavements under equal axle loads",
    ],
    optionsNe: [
      "फ्लेक्सिबलले कण-कण (Grain-to-grain) बाट लोड सार्छ (सबग्रेड बल मुख्य), तर रिजिड स्ल्याबले फ्लेक्सुरल प्लेट एक्सनबाट लोड फैलाउँछ र दिन-रातको तापक्रम भिन्नताले गम्भीर वार्पिङ स्ट्रेस झेल्छ",
      "फ्लेक्सिबल पेभमेन्टमा दिउँसोको घामले रिजिडभन्दा बढी वार्पिङ स्ट्रेस आउँछ",
      "रिजिड डिजाइन सबग्रेड मोड्युलस k बाट पूर्ण स्वतन्त्र हुन्छ",
      "समान लोडमा रिजिड स्ल्याबमुनि फ्लेक्सिबलभन्दा बाक्लो सब-बेस चाहिन्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "Flexible = layered grain interlock, near-zero slab bending stiffness, temperature affects binder viscosity (rutting/cracking) not slab curling. Rigid = high flexural stiffness (E_c), spans weak pockets, critical daytime/nighttime top-bottom ΔT curling stress.",
    explanationNe:
      "फ्लेक्सिबलमा कण-देखि-कण लोड सर्छ र सबग्रेडले मोटाइ तोक्छ; रिजिडमा स्ल्याब बेन्डिङ एक्सन र दिन-रातको तापक्रम अन्तरले आउने वार्पिङ स्ट्रेस प्रमुख हुन्छ।",
    codeRef: "Flexible vs Rigid Pavement Mechanics",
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
      "Why is Grade Compensation MANDATORY on sharp horizontal hill curves ONLY when longitudinal gradient exceeds 4%?",
    questionNe:
      "पहाडी सडकको साँघुरो घुम्तीमा ग्रेडिएन्ट ४% भन्दा बढी हुँदा मात्र 'ग्रेड कम्पेन्सेसन' (Grade Compensation) किन अनिवार्य रूपमा घटाइन्छ?",
    optionsEn: [
      "Because vehicles turning sharply experience simultaneous lateral curve tractive resistance PLUS longitudinal gravity climb; keeping combined resistance manageable prevents wheel spin & engine stalling on steep hill bends",
      "Because bitumen softens strictly on curves steeper than 4% regardless of radius",
      "Because superelevation reduces stopping sight distance identically to a downgrade",
      "Because IRC/NRS prohibits applying curve widening on gradients flatter than 4%",
    ],
    optionsNe: [
      "घुम्तीमा सवारीले पार्श्व कर्भ घर्षण प्रतिरोध र ठाडो उकालो गुरुत्व बल एकैसाथ झेल्नुपर्ने हुँदा समग्र प्रतिरोध सीमाभित्र राख्न ४% भन्दा माथि ग्रेड घटाइन्छ",
      "४% भन्दा बढी भिरालोमा बिटुमिन पग्लिने भएकाले",
      "सुपर-एलिभेसनले SSD घटाउने भएकाले",
      "४% भन्दा कममा एक्स्ट्रा वाइडनिङ निषेध भएकाले",
    ],
    correctIndex: 0,
    explanationEn:
      "Both curve slip drag and steep uphill grade demand extra tractive pull. IRC/NRS compensates gradient down on sharp curves while stipulating compensated gradient need NOT drop below 4%.",
    explanationNe:
      "घुम्तीको अतिरिक्त तान प्रतिरोध र उकालो लोड एकसाथ नबढोस् भनी ४% भन्दा माथिका उकालो घुम्तीमा ग्रेड घटाएर कम्पेन्सेट गरिन्छ।",
    codeRef: "NRS 2070 Grade Compensation",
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
      "In Nepal road construction, what is the critical functional difference between a 'Prime Coat' over granular WBM/WMM base and a 'Tack Coat' over an existing bituminous layer?",
    questionNe:
      "सडक कालोपत्रे निर्माणमा ग्रान्युलर बेस (WBM/WMM) माथिको 'प्राइम कोट' र पुरानो कालोपत्रे माथिको 'ट्याक कोट' बीचको मुख्य कार्यात्मक भिन्नता के हो?",
    optionsEn: [
      "Prime coat (low-viscosity cutback/slow-setting emulsion) penetrates & plugs capillary voids to waterproof and bind loose granular base; Tack coat is a thin sticky adhesive film bonding two impermeable asphalt/concrete layers",
      "Prime coat uses stiffer VG-40 bitumen whereas Tack coat uses pure kerosene solvent",
      "Tack coat is sprayed on unbound gravel before rolling to harden stone voids",
      "Prime coat replaces wearing-course seal coat directly on rural earth roads",
    ],
    optionsNe: [
      "प्राइम कोट (पातलो बिटुमिन) ग्रान्युलर बेसको छिद्रभित्र पसेर धुलो बाँध्ने र पानी रोक्ने काम गर्छ; ट्याक कोट दुई कालोपत्रे/कङ्क्रिट तह टाँस्ने पातलो गम जस्तो तह हो",
      "प्राइम कोटमा कडा VG-40 र ट्याक कोटमा मट्टीतेल मात्र प्रयोग हुन्छ",
      "ट्याक कोट कच्ची गिट्टीभित्र पसाउन छर्किइन्छ",
      "प्राइम कोटले सिल कोटको काम गर्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "Prime coat penetrates absorbent granular WMM/WBM pores (low viscosity); Tack coat is applied lightly on smooth/impervious old bitumen or concrete to prevent delamination/slippage between asphalt lifts.",
    explanationNe:
      "प्राइम कोट बेसका छिद्रभित्र छिरेर बेस जोगाउँछ भने ट्याक कोट पुरानो र नयाँ कालोपत्रे तह नछुट्टिऊन् भनी टाँस्न लगाइन्छ।",
    codeRef: "DoR Spec Bituminous Interfaces",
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
      "In hill roads of Nepal, why does an 'S-curve' valley alignment WITHOUT a straight tangent segment cause dangerous water-ponding and vehicle headlight-glare/sight failure compared to crest curves?",
    questionNe:
      "पहाडी सडकमा भ्याली कर्भ (Sag curve) डिजाइन गर्दा सवारीको हेडलाइटको दूरी र समिट कर्भको दृष्टि दूरीबीच मुख्य प्राविधिक भिन्नता के हुन्छ?",
    optionsEn: [
      "Summit (Crest) curves restrict DAYTIME obstacle Sight Distance across the hill crest; Valley (Sag) curves restrict NIGHTTIME Headlight Sight Distance (beam hitting road ahead) & riding shock comfort",
      "Valley curves block daytime sight lines more severely than summit curves",
      "Summit curves cause centrifugal force to push riders upward INTO the seat while valley curves lift passengers",
      "Vertical parabolic summit curves have zero relation to driver eye height",
    ],
    optionsNe: [
      "समिट कर्भमा दिनकै अगाडिको दृष्टि छेकिन्छ भने भ्याली (Sag) कर्भमा रातिको हेडलाइटको प्रकाश सडकमा ठोकिएर हेडलाइट दृष्टि दूरी तथा गुरुत्व झट्का मुख्य चुनौती हुन्छ",
      "भ्याली कर्भले दिउँसै दृश्य छेक्छ",
      "समिट कर्भमा गाडी सिटमा थिचिन्छ र भ्यालीमा उचालिन्छ",
      "समिट कर्भमा चालकको आँखाको उचाइको सम्बन्ध हुँदैन",
    ],
    correctIndex: 0,
    explanationEn:
      "Summit curve length is governed by SSD/OSD (daytime crest obstruction; eye height 1.2 m to 0.15 m object). Valley curve length is governed by nighttime Headlight Sight Distance (0.75 m lamp beam at 1° upward angle) AND vertical centrifugal comfort!",
    explanationNe:
      "समिट कर्भमा दिनको दृष्टि दूरी मुख्य हुन्छ तर भ्याली कर्भमा हेडलाइटको १° उज्यालो र तल थिचिने सेन्ट्रिफ्युगल आरामले लम्बाइ तोक्छ।",
    codeRef: "Vertical Curve Sight & Comfort Design",
  },

  // 7. C. MATERIAL, BUILDING & GEOLOGY (13)
  {
    subjectSlug: "c-material",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Distinguish strictly between 'Flash Set' vs 'False Set' in Portland cement paste mechanics:",
    questionNe:
      "पोर्टल्यान्ड सिमेन्ट पेस्टमा हुने 'फ्ल्यास सेट' (Flash Set) र 'फल्स सेट' (False Set) बीचको यथार्थ रसायनिक भिन्नता के हो?",
    optionsEn: [
      "Flash set stems from unretarded C₃A hydration releasing heavy heat (irreversible, needs water + ruins strength); False set stems from dehydrated gypsum/plaster of Paris when milling exceeds ~110°C (zero extra heat, cured by vigorous remixing WITHOUT adding water)",
      "False set releases explosive hydration heat and turns irreversible unless additional mixing water is poured",
      "Flash set occurs solely due to C₂S crystallization and can be completely reversed by remixing dry",
      "Both flash set and false set vanish identically when gypsum is heated above 200°C",
    ],
    optionsNe: [
      "फ्ल्यास सेट C₃A को तेज र तातो अपरिवर्तनीय प्रतिक्रिया हो (जसमा रिमिक्सले सुध्रिँदैन); फल्स सेट उच्च मिल तापक्रममा जिप्सम सुकेर प्लास्टर अफ पेरिस बन्दा हुने तापरहित अवस्था हो जुन पानी नथपी रिमिक्स गर्दा ठिक हुन्छ",
      "फल्स सेटमा अत्यधिक ताप निस्कन्छ र पानी नथपी ठिक हुँदैन",
      "फ्ल्यास सेट C₂S ले गराउँछ र सिधै रिमिक्सले ठिक हुन्छ",
      "दुवै जिप्सम २००°C मा तताउँदा मात्र हुन्छन्",
    ],
    correctIndex: 0,
    explanationEn:
      "Lack of gypsum causes Flash Set (rapid C₃A reaction + intense heat; irreversible). Overheated mill (>100–120°C) dehydrates gypsum into hemihydrate → False Set (no heat evolution, plaster stiffening broken cleanly by further mixing without extra water).",
    explanationNe:
      "जिप्सम अभावमा C₃A बाट तातो फ्ल्यास सेट हुन्छ। मिल धेरै तातेर जिप्सम प्लास्टर बन्दा फल्स सेट हुन्छ जसलाई थप पानी नहाली घोलेरै ठिक पार्न सकिन्छ।",
    codeRef: "Cement Hydration Flash vs False Set",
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
      "How does Gypsum prevent Flash Set in cement, AND why does excessive gypsum (>3% SO₃) cause delayed structural cracking months after hardening?",
    questionNe:
      "जिप्समले सिमेन्टमा फ्ल्यास सेट कसरी रोक्छ र अत्यधिक जिप्सम (>३% SO₃) हाल्दा महिनौँपछि कङ्क्रिटमा किन चिरा/साउन्डनेस दोष आउँछ?",
    optionsEn: [
      "Gypsum forms protective calcium sulfoaluminate (ettringite) barrier on C₃A grains; excess unreacted sulfate triggers expansive delayed ettringite formation inside hardened concrete",
      "Gypsum chemically melts C₃S silicate crystals; excess sulfate neutralizes lime and shrinks aggregate",
      "Gypsum converts free MgO into volatile gas during mixing",
      "Excess gypsum lowers fineness below 100 m²/kg, stopping C₂S hydration permanently",
    ],
    optionsNe: [
      "जिप्समले C₃A कणवरिपरि सुरक्षात्मक इट्रिङ्गाइट तह बनाएर प्रतिक्रिया सुस्त पार्छ; बढी सल्फेटले कङ्क्रिट जमिसकेपछि ढिलो विस्तारित इट्रिङ्गाइट बनाई चिरा पार्छ",
      "जिप्समले C₃S पगालेर गिट्टी खुम्च्याउँछ",
      "जिप्समले MgO लाई ग्यासमा बदल्छ",
      "बढी जिप्समले फिनेस १०० मुनि झार्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "While early controlled ettringite coating regulates C₃A stiffening, surplus SO₃ reacts AFTER setting inside rigid pore walls, inducing internal tensile expansion (detected via sulfate expansion / autoclave/chemical limits).",
    explanationNe:
      "सीमित जिप्समले C₃A लाई ढाकेर सेटिङ समय नियन्त्रण गर्छ, तर बढी सल्फेटले जमेको कङ्क्रिटभित्रै फैलावट (Delayed ettringite) गरी फुटाउँछ।",
    codeRef: "Cement Chemistry Gypsum & Ettringite",
  },
  {
    subjectSlug: "c-material",
    province: "both",
    level: "5th",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Between Le-Chatelier Apparatus and Autoclave Expansion test for cement soundness, why can cement pass Le-Chatelier easily yet FAIL Autoclave testing catastrophically years later?",
    questionNe:
      "सिमेन्टको साउन्डनेस जाँचमा ले-च्याटेलियर (Le-Chatelier) पास भएको सिमेन्ट पनि अटोक्लेभ (Autoclave) परीक्षणमा किन फेल हुन सक्छ?",
    optionsEn: [
      "Le-Chatelier detects expansion ONLY from Free Lime (CaO) at 100°C, whereas Autoclave (high-pressure steam ~216°C) detects BOTH Free Lime AND slowly hydrating Free Magnesia (MgO)",
      "Autoclave detects excess gypsum only while Le-Chatelier measures solely alkali-silica gel",
      "Le-Chatelier ignores free lime completely and reacts exclusively with ferric oxide",
      "Autoclave heats specimen dry at 500°C, testing timber fiber content rather than cement",
    ],
    optionsNe: [
      "ले-च्याटेलियरले १००°C मा केवल फ्री लाइम (CaO) को फैलावट मात्र नाप्छ; अटोक्लेभ (उच्च चापको बाफ) ले CaO र ढिलो प्रतिक्रिया गर्ने फ्री म्याग्नेसिया (MgO) दुवै पत्ता लगाउँछ",
      "अटोक्लेभले जिप्सम मात्र र ले-च्याटेलियरले अल्काली मात्र नाप्छ",
      "ले-च्याटेलियरले CaO नाप्दैन",
      "अटोक्लेभ ५००°C मा सुक्खा तताइन्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "Crystalline dead-burnt MgO (periclase) hydrates extremely slowly at ambient/100°C boiling water, escaping Le-Chatelier. High-pressure 2 MPa / 216°C steam in Autoclave accelerates MgO hydration rapidly.",
    explanationNe:
      "फ्री MgO सामान्य वा १००°C पानीमा तुरुन्त नफुल्ने भएकाले ले-च्याटेलियरबाट उम्किन्छ; अटोक्लेभको उच्च चाप/बाफले MgO को जोखिम समेत देखाउँछ।",
    codeRef: "IS 4031 Soundness Test Theory",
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
      "Why does 'Bulking of Sand' peak around 4%–6% moisture content, drop back near zero when completely saturated, AND occur MUCH more severely in FINE sand than in coarse gravel/sand?",
    questionNe:
      "बालुवाको बल्किङ (Bulking) किन ४–६% चिस्यानमा अधिकतम भएर पूरै भिजेपछि फेरि शून्यमा झर्छ र खस्रोभन्दा मिहीन बालुवामा धेरै किन देखिन्छ?",
    optionsEn: [
      "Thin water meniscus films exert surface-tension capillary repulsion forcing fine grains apart; complete flooding destroys air-water menisci, and finer sand has vastly higher specific surface area per unit volume",
      "Moist water chemically swells quartz silica crystal lattices until excess water washes clay away",
      "Coarse sand dissolves surface tension instantly due to larger angular asperities",
      "Air bubbles freeze inside pore spaces of fine sand whenever water exceeds 4%",
    ],
    optionsNe: [
      "पातलो पानीको झिल्लीले सर्फेस टेन्सनबाट साना कणलाई टाढा धकेल्छ; पूरै डुब्दा हावा-पानी मेनिस्कस नष्ट हुन्छ र मिहीन बालुवाको सतह क्षेत्रफल धेरै बढी हुने हुँदा बल्किङ उच्च हुन्छ",
      "पानीले क्वार्ट्ज स्फटिक रासायनिक रूपमा फुलाउँछ",
      "खस्रो बालुवाले सर्फेस टेन्सन तत्काल तोड्छ",
      "४% माथि हावाका फोका जम्छन्",
    ],
    correctIndex: 0,
    explanationEn:
      "Surface tension across air-water films pushes tiny grains outward into looser volume (30–40% in fine sand vs ~15% in coarse). Full saturation removes air-water interfaces, collapsing bulk back down; weight batching avoids volume error completely.",
    explanationNe:
      "पानी-हावा बीचको सर्फेस टेन्सनले मिहीन बालुवाका कण फैलाउँछ; पूरै पानी भरिँदा मेनिस्कस हराई आयतन सामान्य बन्छ। तौल बाटचिङले यो त्रुटि हटाउँछ।",
    codeRef: "Concrete Technology Sand Bulking",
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
      "In brick kiln chemistry, distinguish 'Frog' purpose vs 'Over-burnt Jhama (Vitrified)' vs 'Kiln-scum Alkali Efflorescence':",
    questionNe:
      "इँटा बनाउँदा फ्रग (Frog) राख्नुको कारण, बढी पाकेको झामा (Jhama) इँटाको गुण, र इँटामा सेतो नुन आउने (Efflorescence) बीच सही प्राविधिक कथन कुन हो?",
    optionsEn: [
      "Frog forms mechanical mortar shear-key between courses; Jhama bricks vitrify into distorted shapes yet possess extreme compressive hardness useful in road soling/concrete aggregate; soluble Na/Mg sulfates crystallize out as white efflorescence",
      "Frog exists purely to drain rainwater off masonry faces; Jhama bricks turn powdery and crumble instantly",
      "Efflorescence is caused exclusively by excess pure silica quartz inside clay",
      "During brick laying, frogs must always face strictly DOWNWARD to resist horizontal seismic shear",
    ],
    optionsNe: [
      "फ्रगले मसलामा मेकानिकल सियर-की (Key) बनाउँछ; झामा इँटा सिसाझैँ पाकेर बाङ्गो भए पनि अत्यन्त कडा भई सडक सोलिङ/रोडामा उपयोगी हुन्छ; घुलनशील सल्फेट नुनले सेतो दाग बनाउँछ",
      "फ्रग केवल पानी बगाउन राखिन्छ र झामा इँटा चूर्ण हुन्छ",
      "सेतो दाग शुद्ध सिलिकाका कारण मात्र आउँछ",
      "इँटा जोड्दा फ्रग सधैँ तलपट्टि फर्काउनुपर्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "Frog holds mortar shear key (placed facing UP during laying unless lightweight hollow); Jhama bricks fuse/vitrify (hard & impermeable yet distorted); sulfates/alkalis migrating via drying moisture leave white surface crystals.",
    explanationNe:
      "फ्रग माथि फर्काएर गारो लगाइन्छ (सियर की); झामा इँटा कालो/बाङ्गो तर अत्यन्त बलियो हुन्छ र सोलिङमा प्रयोग गरिन्छ।",
    codeRef: "Masonry Brick Properties & Defects",
  },
  {
    subjectSlug: "building",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "During earthquakes in Nepal, why do RC frame buildings with open ground-floor commercial shutters and brick-infilled upper storeys suffer catastrophic 'Soft-Storey Collapse', AND how does 'Short-Column Effect' occur?",
    questionNe:
      "नेपालका भवनहरूमा भुइँतला खुला सटर र माथिल्लो तलामा इँटाको गारो हुँदा किन 'सफ्ट-स्टोरी कोल्याप्स' हुन्छ र अर्कोतर्फ 'सर्ट-कोलम प्रभाव' कसरी घातक बन्छ?",
    optionsEn: [
      "Stiff upper masonry forces 100% of lateral seismic drift demand into flexible open ground columns (Soft Storey); partial-height infills or landing beams stiffen part of a column, drastically slashing clear height so brittle diagonal shear demand spikes enormously (Short Column)",
      "Open ground floors reduce building weight so wind suction lifts columns upward; short columns buckle purely elastically",
      "Upper brick walls transfer zero gravity weight to ground columns unless lintel bands exist",
      "Short columns increase flexural ductility ratio R_μ above 6.0, preventing diagonal tension cracks",
    ],
    optionsNe: [
      "माथिको कडा गारोका कारण सम्पूर्ण भूकम्पीय लचिलोपन भुइँतलाका खुला कोलममा थुप्रिन्छ (सफ्ट स्टोरी); आधा गारो वा भर्‍याङ बिमले कोलमको खुल्ला उचाइ घटाउँदा सियर बल अत्यधिक बढेर भङ्गुर डायगोनल क्र्याक गराउँछ (सर्ट कोलम)",
      "भुइँतला खुला हुँदा हावाले भवन उचाल्छ र सर्ट कोलम इलास्टिक बकलिङबाट भाँचिन्छ",
      "लिन्टेल ब्यान्ड नभए माथिल्लो गारोको तौल तल सर्दैन",
      "सर्ट कोलमले डक्टिलिटी ६.० भन्दा माथि बढाउँछ",
    ],
    correctIndex: 0,
    explanationEn:
      "In Soft Storey, ground columns develop plastic hinges before upper storeys move. In Short Column, partial infills reduce effective flexible height h, raising shear V = (M_top+M_bot)/h inversely with h until explosive shear failure occurs.",
    explanationNe:
      "सफ्ट स्टोरीमा सारा विस्थापन भुइँतलामा केन्द्रित हुन्छ र सर्ट कोलममा आधा गारोले उचाइ h घटाउँदा V=2M/h बमोजिम सियर बल अचाक्ली बढेर कोलम चिर्छ।",
    codeRef: "NBC 105:2020 / Seismic Failure Mechanisms",
  },
  {
    subjectSlug: "building",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Under Strong-Column Weak-Beam seismic philosophy (IS 13920 / NBC 105), why MUST beam flexural capacity at a joint be intentionally kept weaker than intersecting column capacity?",
    questionNe:
      "भूकम्पीय डिजाइनको 'बलियो कोलम-कमजोर बिम' (Strong-Column Weak-Beam) सिद्धान्तमा जोइन्टमा बिमलाई कोलमभन्दा जानीजानी किन कमजोर राखिन्छ?",
    optionsEn: [
      "So plastic hinges form sequentially across many beam ends — dissipating massive hysteretic energy safely without forming a storey mechanism — whereas column hinges at one floor cause instant pancake collapse",
      "So concrete beams crack early to drain roof water out of beam-column joints",
      "Because steel yield strength of column longitudinal bars is half that of beam bars",
      "So columns need zero confining stirrup links inside the beam-column joint core",
    ],
    optionsNe: [
      "बिमका छेउहरूमा प्लास्टिक हिन्ज बनेर सुरक्षित ऊर्जा खपत गरोस् र एकै तलाका कोलम भाँचिएर पूरै तल्ला थिचिने (Pancake collapse) अवस्था नआओस् भनी",
      "पानी बगाउन बिममा छिटै चिरा पार्न",
      "कोलम डन्डीको क्षमता बिमको आधा हुने भएकाले",
      "जोइन्टभित्र रकाब नराख्न",
    ],
    correctIndex: 0,
    explanationEn:
      "Column hinging at top & bottom of one storey turns the whole storey into an unstable sway mechanism carrying full gravity weight above. Beam hinging spreads plastic energy dissipation globally across the frame.",
    explanationNe:
      "कोलममा हिन्ज बने तल्ला नै थिचिन्छ; बिममा हिन्ज बने भूकम्पीय ऊर्जा धेरै ठाउँमा सुरक्षित रूपमा खपत भई जीवन जोगिन्छ।",
    codeRef: "IS 13920 Strong-Column Weak-Beam",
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
      "Under NBC 202 / NBC 203 for Load-Bearing Stone/Brick Masonry in seismic Nepal, why are horizontal Plinth, Sill, Lintel, and Roof bands paired with Vertical Bars at corners & jambs essential?",
    questionNe:
      "नेपालको गारोवाला (Load-bearing masonry) भवनमा प्लिन्थ, सिल, लिन्टेल, र रुफ ब्यान्डसँगै कुना र झ्यालढोका छेउमा भर्टिकल डन्डी किन अनिवार्य गरिन्छ?",
    optionsEn: [
      "Horizontal bands tie perpendicular walls together for monolithic 'box action' against out-of-plane bending, while vertical steel resists uplift/overturning tension at wall edges during in-plane rocking",
      "Bands turn brick masonry mechanically into unbraced slender columns carrying point roof trusses",
      "Vertical bars inside brick piers absorb thermal expansion so mortar needs zero cement",
      "Horizontal bands increase wall bearing area strictly to satisfy Terzaghi punching shear",
    ],
    optionsNe: [
      "तेर्सो ब्यान्डले चारै पर्खाललाई 'बक्स एक्सन' मा बाँधेर बाहिर खस्नबाट रोक्छ र कुनाको भर्टिकल डन्डीले भित्ता हल्लिँदा आउने तनाव (Uplift tension) थाम्छ",
      "ब्यान्डले गारोलाई एक्लो पातलो कोलममा बदल्छ",
      "भर्टिकल डन्डीले सिमेन्ट नचाहिने बनाउँछ",
      "तेर्सो ब्यान्ड पन्चिङ सियरका लागि मात्र हो",
    ],
    correctIndex: 0,
    explanationEn:
      "Unreinforced walls peel apart at corners under out-of-plane inertia. Bands lock walls into box action, and vertical corner/jamb bars take the cyclic tensile overturning forces that brittle mortar cannot resist.",
    explanationNe:
      "भूकम्पमा गारो कुनाबाट फाटेर लड्छ; ब्यान्डले बक्स जस्तै कस्छ र कुनाको ठाडो डन्डीले टेन्सन थाम्छ।",
    codeRef: "NBC 202 / 203 Masonry Box Action",
  },
  {
    subjectSlug: "c-management",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "In CPM network scheduling, examine Activity floats: which statement accurately distinguishes 'Total Float', 'Free Float', and 'Independent Float'?",
    questionNe:
      "CPM नेटवर्क तालिकामा टोटल फ्लोट (Total Float), फ्री फ्लोट (Free Float), र इन्डिपेन्डेन्ट फ्लोट (Independent Float) बीचको सही सम्बन्ध कुन हो?",
    optionsEn: [
      "Free Float = 0 does NOT prove an activity is critical unless Total Float = 0 too; Total Float >= Free Float >= Independent Float ALWAYS holds, and delaying within Free Float leaves succeeding activities' Earliest Start untouched",
      "Total Float = 0 automatically proves Independent Float exceeds zero",
      "Consuming Total Float never delays any succeeding activity's Early Start time",
      "Independent Float can exceed Total Float whenever dummy activities enter a merge node",
    ],
    optionsNe: [
      "Free Float = 0 हुँदैमा काम क्रिटिकल हुँदैन (Total Float = 0 हुनुपर्छ); सधैँ Total >= Free >= Independent हुन्छ र Free Float भित्र ढिलाइ गर्दा अर्को कामको सुरुवाती समय (ES) सर्दैन",
      "Total Float = 0 भए Independent Float सधैँ शून्यभन्दा बढी हुन्छ",
      "Total Float उपयोग गर्दा पछिल्लो कामको ES कहिल्यै सर्दैन",
      "डमी काम भए Independent Float टोटलभन्दा बढी हुन सक्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "A non-critical branch may have ES_successor - EF = 0 (FF = 0) while sharing total float down the path (TF > 0). Using TF pushes subsequent ES; using FF affects no successor's ES; IF can even be negative (reported as 0).",
    explanationNe:
      "क्रिटिकल हुन TF=0 हुनैपर्छ। सधैँ TF >= FF >= IF रहन्छ र FF प्रयोग गर्दा पछिल्लो कामको Earliest Start असर पर्दैन।",
    codeRef: "CPM Network Float Theory",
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
      "What is the STRICT role of a 'Dummy Activity' (dashed arrow) in an Activity-on-Arrow (AoA) CPM network, and what constraint breaks if it is omitted at parallel activities?",
    questionNe:
      "AoA नेटवर्क (CPM) मा 'डमी गतिविधि' (Dummy Activity) को अनिवार्य भूमिका के हो र समानान्तर काममा यो नराखे कुन नियम भङ्ग हुन्छ?",
    optionsEn: [
      "Consumes ZERO time & ZERO resources; preserves unique node numbering when two activities share identical start/end events, AND prevents false cross-dependencies at converging merges",
      "Carries zero time but MUST consume indirect overhead resources and project contingency",
      "Converts Activity-on-Node (AoN) precedence diagrams into deterministic Bar Charts",
      "Can be traversed backward in time exclusively to calculate backward-pass Late Finish times",
    ],
    optionsNe: [
      "शून्य समय र शून्य स्रोत लिन्छ; एउटै सुरु-अन्त्य नोड भएका दुई समानान्तर कामलाई अलग चिनाउन तथा गलत क्रस-निर्भरता रोक्न अपरिहार्य हुन्छ",
      "शून्य समय तर ओभरहेड स्रोत खपत गर्छ",
      "AoN लाई बार चार्टमा बदल्छ",
      "ब्याकवार्ड पासमा उल्टो दिशामा जान प्रयोग हुन्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "AoA forbids two distinct activities sharing identical (i, j) node pairs (uniqueness rule) and needs zero-cost dummy arrows to isolate logical precedence without creating phantom dependencies between independent predecessors.",
    explanationNe:
      "AoA मा एउटै (i, j) नोडमा दुई समानान्तर काम राख्न पाइन्न र तर्कसङ्गत निर्भरता नबिगारोस् भनी समय/लागत-शून्य डमी राखिन्छ।",
    codeRef: "CPM AoA Network Logic & Dummies",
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
      "Why are Himalayan Lesser-Zone Phyllite/Schist slopes in Gandaki & Koshi particularly prone to 'Planar / Wedge Slides' rather than deep circular rotational slumps?",
    questionNe:
      "गण्डकी र कोशी क्षेत्रका लेसर हिमालयन फाइलाइट र सिस्ट चट्टानयुक्त पाखाहरूमा गोलाकार रोटेसनल पहिरोभन्दा किन 'प्लेनर वा वेज स्लाइड' (Planar/Wedge Slide) बढी हुन्छ?",
    optionsEn: [
      "Because strong metamorphic foliation/bedding discontinuities & intersecting joint sets control shear failure along discrete pre-existing weak planes daylighting into road cuts/gorges",
      "Because metamorphic phyllite possesses zero tensile strength uniformly in all directions like isotropic soft clay",
      "Because MCT thrust reverses gravitational vector inside valley walls",
      "Because Lesser Himalayan rocks contain exclusively unjointed massive granite plutons",
    ],
    optionsNe: [
      "मेटामोर्फिक फोलिएसन र आपसमा काटिने जोइन्टका कमजोर सतहहरू (Discontinuities) सडक/खोंचतर्फ खुलेर (Daylight) सिधै चिप्लिने हुँदा",
      "फाइलाइट माटो जस्तै आइसोट्रोपिक हुने भएकाले",
      "MCT ले गुरुत्व दिशा उल्ट्याउने भएकाले",
      "लेसर हिमालयमा केवल जोइन्ट नभएको ग्रेनाइट मात्र हुने भएकाले",
    ],
    correctIndex: 0,
    explanationEn:
      "Rotational circular slips govern homogeneous/isotropic soils or heavily crushed gouge. Foliated Lesser Himalayan rocks fail structurally along anisotropic weak bedding/joint intersections whose plunge is flatter than the cut face (daylighting).",
    explanationNe:
      "गोलाकार पहिरो समरूप माटोमा हुन्छ; फोलिएटेड र जोइन्टयुक्त चट्टानमा पूर्व-अवस्थित कमजोर सतह खोलिँदा (Daylighting) प्लेनर/वेज पहिरो जान्छ।",
    codeRef: "Rock Slope Failure & Discontinuities",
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
      "Contrast Pokhara Valley's karstic Quaternary conglomerate/gravels against Kathmandu Valley's fluvio-lacustrine clay from an engineering foundation & groundwater perspective:",
    questionNe:
      "भवन जग र भूगर्भ इन्जिनियरिङ दृष्टिकोणबाट पोखरा उपत्यकाको क्वार्टर्नरी कङ्लोमेरेट/कार्स्ट र काठमाडौँको तालजन्य (Lacustrine) क्लेबीचको मुख्य भिन्नता के हो?",
    optionsEn: [
      "Pokhara's calcareous Seti/Gharmi conglomerates suffer sudden hidden sinkhole dissolution cavities & high seepage voids, whereas Kathmandu's thick Kalimati clays undergo severe long-term consolidation settlement & seismic amplification",
      "Pokhara is underlain strictly by 300 m thick liquefiable soft marine clay",
      "Kathmandu Valley's black Kalimati clay consists primarily of massive unweathered dolomite karst",
      "Neither valley poses differential settlement or seismic site-amplification hazards",
    ],
    optionsNe: [
      "पोखराको चुनयुक्त कङ्लोमेरेटमा भूमिगत घुलेर सिङ्कहोल (Sinkholes/Cavities) र उच्च पानी रसाउने जोखिम हुन्छ, जबकि काठमाडौँको कालीमाटीमा गहिरो कन्सोलिडेसन सेटलमेन्ट र भूकम्पीय एम्प्लिफिकेसन प्रमुख हुन्छ",
      "पोखरामुनि ३०० मी बाक्लो नरम समुद्री क्ले मात्र छ",
      "काठमाडौँको कालीमाटी डोलोमाइट कार्स्ट चट्टान हो",
      "दुवै उपत्यकामा सेटलमेन्ट वा भूकम्पीय जोखिम छैन",
    ],
    correctIndex: 0,
    explanationEn:
      "Pokhara's debris-flow calcareous gravels dissolve locally forming sinkholes (Seti gorge / Davis falls / Mahendra cave karst); Kathmandu's ancient lake bed yields soft compressible Kalimati clay amplifying long-period seismic waves.",
    explanationNe:
      "पोखराको चुनयुक्त कङ्लोमेरेट पानीमा घुल्दा आकस्मिक भासिने सिङ्कहोल बन्छन् भने काठमाडौँको लेक क्लेमा लामो कन्सोलिडेसन र तरङ्ग विस्तार हुन्छ।",
    codeRef: "Nepal Valley Engineering Geology (Gandaki)",
  },
  {
    subjectSlug: "geology",
    province: "koshi",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Geomorphologically, why does the Saptakoshi River inside Koshi Province / Terai plains exhibit historic lateral channel avulsion across mega-fans (such as the 2008 Kushaha breach), unlike deeply entrenched gorges of middle Gandaki?",
    questionNe:
      "भू-आकृति विज्ञान अनुसार कोशी प्रदेश/तराई प्रवेशपछि सप्तकोशी नदीमा किन मध्य गण्डकीका खोंचहरूमा जस्तो नभिई बारम्बार विशाल मेघा-फ्यान (Mega-fan) मा नदी धार परिवर्तन (Avulsion) हुने गर्छ?",
    optionsEn: [
      "Sudden gradient flattening at the Siwalik/Terai foothills forces immense Himalayan bed-load deposition inside its own channel, raising the riverbed ABOVE surrounding floodplain levels (aggradation / perched channel)",
      "Because Koshi waters carry zero suspended sediment after crossing Chatara gorge",
      "Because active uplift raises Koshi Terai plains faster than the High Himalayas",
      "Because bedrock granite outcrops along the eastern Terai border deflect the stream seasonally",
    ],
    optionsNe: [
      "चुरे र चतरापछि ढलान एक्कासि समथर हुँदा भारी गेगर नदीको बीचमै थुप्रिएर नदी पिँध छेउछाउको तराई जमिनभन्दा अग्लो (Aggradation) भई तटबन्ध तोड्ने हुँदा",
      "चतरापछि कोशीमा बालुवा/गेगर शून्य हुने भएकाले",
      "तराई भूभाग हिमालभन्दा छिटो माथि उठिरहेकाले",
      "पूर्वी तराईमा ग्रेनाइट चट्टानले नदी फर्काउने भएकाले",
    ],
    correctIndex: 0,
    explanationEn:
      "Emerging at Chatara onto the flat Terai plain, sediment transport capacity plummets → rapid aggradation elevates the embanked river bed higher than nearby villages, making any levee breach trigger catastrophic lateral avulsion.",
    explanationNe:
      "चतराबाट समथर तराई पस्दा कोशीले बोकेको अपार गेगर थुपारेर नदीको सतह नै वरपरको जमिनभन्दा माथि उठ्ने (Perched channel) भएकाले धार सर्ने जोखिम उच्च रहन्छ।",
    codeRef: "Koshi Basin Fluvial Geomorphology",
  },

  // 8. ESTIMATE, IRRIGATION & WATER SUPPLY (10)
  {
    subjectSlug: "estimate",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Distinguish strictly between a 'Revised Estimate' vs a 'Supplementary Estimate' in Nepal public works administration:",
    questionNe:
      "नेपालको सार्वजनिक निर्माण प्रशासनमा 'संशोधित लागत अनुमान' (Revised Estimate) र 'पूरक लागत अनुमान' (Supplementary Estimate) बीचको ठोस कानुनी भिन्नता के हो?",
    optionsEn: [
      "Revised Estimate is prepared when sanctioned expenditure rises due to material price hikes or quantity excesses beyond permissible variation without changing project scope; Supplementary Estimate covers ENTIRELY NEW additional works omitted from original sanction",
      "Supplementary Estimate covers price escalation only while Revised Estimate covers entirely new buildings omitted originally",
      "Both documents are prohibited under PPA 2063 once a contract exceeds 12 months",
      "Revised Estimate applies exclusively to daily-wage Muster Roll repairs",
    ],
    optionsNe: [
      "सुरु स्वीकृत कार्यक्षेत्र नबदली दररेट/परिमाण वृद्धिका कारण अनुमान नाघेमा 'संशोधित अनुमान' र सुरु स्वीकृतिमा छुटेका पूर्णतः नयाँ अतिरिक्त काम थप्दा 'पूरक अनुमान' बनाइन्छ",
      "पूरक अनुमान केवल मूल्यवृद्धिका लागि र संशोधित नयाँ भवनका लागि हो",
      "१२ महिना नाघेका ठेक्कामा दुवै निषेधित छन्",
      "संशोधित अनुमान केवल ज्यालादारी मर्मतमा मात्र लागू हुन्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "Revised Estimate = re-costing original approved scope when rates/quantities exceed sanction threshold (traditionally >5%). Supplementary Estimate = fresh detailed estimate for newly introduced items outside original sanction.",
    explanationNe:
      "पूरानै काममा मूल्य वा परिमाण सीमा नाघे 'संशोधित', र पहिले नसमेटिएको नितान्त नयाँ काम थप्नु परे 'पूरक' इस्टिमेट तयार पारिन्छ।",
    codeRef: "Engineering Estimating & Works Manual",
  },
  {
    subjectSlug: "estimate",
    province: "both",
    level: "5th",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Under Nepal DoR/DUDBC Standard Rate Analysis Norms, how do 'Overhead & Contractor Profit' and 'Contingencies + Work-Charged Establishment' enter Project Estimate vs Tender Rate?",
    questionNe:
      "नेपालको मानक दर विश्लेषण (Rate Analysis Norms) अनुसार 'ओभरहेड तथा नाफा (१५%)' र 'कन्टिन्जेन्सी/वर्क-चार्ज्ड खर्च' कसरी अलग-अलग समावेश गरिन्छन्?",
    optionsEn: [
      "Direct item unit rates include material + labor + equipment PLUS contractor overhead/profit (~15%); Contingencies (~3–5%) & Work-Charged items are added BELOW total BOQ cost in the Administrative Approval Abstract — NEVER inside contractor BOQ unit rates",
      "Contractor unit rates MUST embed 5% contingencies so the contractor receives contingency funds unconditionally",
      "Contractor 15% overhead/profit is excluded from BOQ item rates and kept purely as secret engineer reserve",
      "Work-charged establishment and contingencies exceed 25% of direct civil material costs",
    ],
    optionsNe: [
      "प्रत्येक आइटम दरमा सामग्री+ज्याला+उपकरण र ठेकेदार ओभरहेड/नाफा (१५%) राखिन्छ; तर कन्टिन्जेन्सी र वर्क-चार्ज्ड खर्च कुल BOQ लागतको तल इस्टिमेट संक्षेपमा मात्र जोडिन्छ — बोलपत्र आइटम दरमा होइन",
      "ठेकेदारको आइटम दरभित्रै ५% कन्टिन्जेन्सी हाल्नुपर्छ",
      "ठेकेदारको १५% नाफा BOQ आइटम दरबाट हटाइन्छ",
      "कन्टिन्जेन्सी सधैँ २५% भन्दा बढी राखिन्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "Standard BOQ item rate = Direct cost (Labor + Material + Plant) + 15% Contractor Overhead & Profit (VAT added at bottom). Contingencies (unexpected minor variations) sit strictly in the department's overall project cost abstract.",
    explanationNe:
      "BOQ एकाइ दरमा ठेकेदारको १५% नाफा/ओभरहेड पर्छ; कन्टिन्जेन्सी भने विभागको प्रशासनिक लागत अनुमान संक्षेपको तल मात्र जोडिन्छ।",
    codeRef: "DUDBC / DoR Standard Rate Analysis",
  },
  {
    subjectSlug: "estimate",
    province: "both",
    level: "4th",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Comparing 'Long-Wall & Short-Wall (Out-to-Out / In-to-In)' vs 'Center-Line Method' for building earthwork & masonry takeoff:",
    questionNe:
      "भवनको परिमाण निकाल्दा 'लङ वाल - सर्ट वाल' (Out-to-Out / In-to-In) विधि र 'सेन्टर-लाइन विधि' बीचको व्यावहारिक तथा सैद्धान्तिक भिन्नता के हो?",
    optionsEn: [
      "Long-Wall/Short-Wall adds one breadth (+b) to center-line of long walls and subtracts one breadth (−b) from short walls at EACH layer width; Center-Line keeps length fixed across depths requiring ONLY T/cross-junction half-width deductions",
      "In Long-Wall/Short-Wall, wall lengths stay identical across trench excavation, PCC, plinth, and superstructure",
      "Center-Line method adds +b per T-junction instead of deducting half wall thickness",
      "Long-Wall/Short-Wall fails on rectangular rooms whereas Center-Line fails only on symmetrical rectangles",
    ],
    optionsNe: [
      "लङ-वाल/सर्ट-वालमा प्रत्येक तहको चौडाइ (b) अनुसार लामोमा +b थपिन्छ र छोटोमा -b घटाइन्छ; तर सेन्टर-लाइनमा लम्बाइ स्थिर रही केवल T/क्रस जंक्सनमा आधा चौडाइ मात्र घटाइन्छ",
      "लङ-वाल/सर्ट-वालमा सबै तहमा लम्बाइ उही रहन्छ",
      "सेन्टर-लाइनमा जंक्सनमा चौडाइ थपिन्छ",
      "लङ-वाल विधि आयताकार कोठामा चल्दैन",
    ],
    correctIndex: 0,
    explanationEn:
      "PWD Long/Short-Wall requires recomputing lengths every step as footing steps shrink from excavation to 230 mm wall. Center-Line needs only junction deductions (0.5·b per T-junction, 1.0·b per cross-junction).",
    explanationNe:
      "लङ/सर्ट वालमा तहपिच्छे चौडाइ बदलिँदा लम्बाइ फेर्नुपर्छ तर सेन्टर-लाइन छिटो हुन्छ जहाँ T-जंक्सनमा १/२ चौडाइ घटाइन्छ।",
    codeRef: "Quantity Surveying Estimation Methods",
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
      "In Nepal Government accounting & field execution, why must EVERY measurement recorded in a 'Measurement Book (MB)' NEVER be erased/overwritten, and what legal status does MB hold?",
    questionNe:
      "नेपालको सरकारी निर्माण लेखाप्रणालीमा 'नापी किताब' (Measurement Book - MB) मा चढाइएको विवरण किन मेट्न (Erase/Overwrite) निषेध छ र यसको कानुनी हैसियत के हो?",
    optionsEn: [
      "MB is the sole statutory original voucher/evidence proving physical work executed for Running/Final Bill payment and OAG audit — errors must ONLY be scored through with a single line and initialed",
      "MB serves solely as an informal rough diary discarded once the contractor submits a VAT invoice",
      "MB can be maintained exclusively by the contractor without government site engineer verification",
      "Errors in MB must be hidden using white correction fluid before submitting for audit",
    ],
    optionsNe: [
      "MB नै रनिङ/अन्तिम बिल भुक्तानी र महालेखापरीक्षक अडिटका लागि काम प्रमाणित गर्ने एकमात्र आधिकारिक प्राथमिक प्रमाण हो — गल्ती भए सिधा धर्काले काटेर सही मात्र गर्नुपर्छ",
      "VAT बिल आएपछि MB नष्ट गरिन्छ",
      "ठेकेदार एक्लैले MB राखे पुग्छ",
      "गल्ती भए करेक्सन फ्लुइडले मेट्नुपर्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "Under Financial Procedures & Fiscal Accountability Act/Rules, MB is the prime legal audit document verifying site quantities. Overwriting or erasing invalidates its integrity; mistakes must be crossed neatly with dated initials.",
    explanationNe:
      "आर्थिक कार्यविधि ऐन/नियमावली अनुसार MB भुक्तानीको मूल कानुनी आधार हो; यसमा टिपेक्स/केरमेट नगरी एउटै धर्काले काटेर दस्तखत गर्नुपर्छ।",
    codeRef: "Nepal Public Works Measurement Book Rules",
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
      "Distinguish strictly between Kennedy's Silt Theory and Lacey's Regime Theory regarding channel width/slope independence and friction assumptions:",
    questionNe:
      "केनेडीको सिल्ट सिद्धान्त र लेसीको रेजिम सिद्धान्तबीच नहरको चौडाइ/ढलान र घर्षणको मान्यतामा मूलभूत अन्तर के हो?",
    optionsEn: [
      "Kennedy assumed eddies rise ONLY from bed and left bed-width-to-depth ratio (B/y) arbitrary (needing Kutter's N); Lacey recognized eddies generate from ENTIRE wetted perimeter, uniquely fixing velocity, hydraulic radius, perimeter, AND regime bed slope via silt factor f",
      "Kennedy fixed canal bed slope uniquely while Lacey required trial-and-error Kutter's N assumption",
      "Lacey applies strictly to rigid concrete-lined steep tunnels rather than alluvial channels",
      "Kennedy proved wetted perimeter equals √Q multiplied by 4.75 independently of bank erosion",
    ],
    optionsNe: [
      "केनेडीले भँवरी तल (Bed) बाट मात्र उठ्ने मानी B/y अनुपात स्वतन्त्र छोडे (कटर N चाहिने); लेसीले पूरै वेटेड पेरिमिटरबाट भँवरी उठ्ने मानी सिल्ट फ्याक्टर f बाट वेग, परिधि र ढलानसमेत निश्चित गरे",
      "केनेडीले ढलान निश्चित गरे र लेसीले कटर N प्रयोग गरे",
      "लेसी केवल कङ्क्रिट लाइनिङ सुरुङमा लागू हुन्छ",
      "केनेडीले P = 4.75√Q निकाले",
    ],
    correctIndex: 0,
    explanationEn:
      "Kennedy solved velocity V₀ = 0.55 m·y^(0.64) + Kutter/Chezy trial, leaving B/y open and missing slope uniqueness. Lacey defined true regime (constant Q, uniform alluvium) completely with perimeter P, R, and slope S.",
    explanationNe:
      "केनेडीमा B/y र ढलान स्वतन्त्र रूपमा ट्रायलबाट छान्नुपर्थ्यो; लेसीले पूरै परिधिबाट इडी उठ्ने मानेर P, R, र S तीनै एउटै रेजिममा निर्धारण गरे।",
    codeRef: "Kennedy vs Lacey Alluvial Canal Design",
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
      "In Khosla's Theory of Weirs on Permeable Foundations, what is 'Exit Gradient (G_E)' vs Bligh's Creep Theory flaw, and why is an impervious upstream vs downstream cutoff wall functionally asymmetric?",
    questionNe:
      "खोस्ला सिद्धान्तमा 'एक्जिट ग्रेडिएन्ट' र ब्लाई सिद्धान्तको कमजोरी के हो, तथा अपस्ट्रीम र डाउनस्ट्रीम कटअफ पर्खाल (Sheet pile) को कार्य किन फरक हुन्छ?",
    optionsEn: [
      "Bligh treated horizontal and vertical creep paths equally without piping exit check; Khosla proved flow streamlines follow potential paths so a DOWNSTREAM cutoff wall crucially cuts Exit Gradient (preventing piping/boiling), while an UPSTREAM pile primarily reduces uplift pressure under floor",
      "Bligh placed greater weight on vertical paths whereas Khosla proved upstream piles prevent downstream boiling without floor pressure reduction",
      "Downstream cutoff walls increase uplift pressure on the upstream apron floor",
      "Exit gradient depends strictly on weir crest height above riverbed and NEVER on downstream pile depth",
    ],
    optionsNe: [
      "ब्लाईले तेर्सो र ठाडो बाटोलाई बराबर मानेका थिए; खोस्लाले डाउनस्ट्रीम पाइलले पाइपिङ/एक्जिट ग्रेडिएन्ट घटाउने र अपस्ट्रीम पाइलले फ्लोरमुनिको अपलिफ्ट चाप घटाउने प्रमाणित गरे",
      "ब्लाईले ठाडो बाटोलाई दोब्बर महत्त्व दिएका थिए",
      "डाउनस्ट्रीम पाइलले अपस्ट्रीम अपलिफ्ट बढाउँछ",
      "एक्जिट ग्रेडिएन्ट डाउनस्ट्रीम पाइलको गहिराइमा निर्भर हुँदैन",
    ],
    correctIndex: 0,
    explanationEn:
      "Without a downstream vertical cutoff, exit gradient at toe theoretically spikes to INFINITY! Downstream pile protects toe against piping (though slightly increasing upstream uplift), while upstream pile slashes uplift across the apron.",
    explanationNe:
      "डाउनस्ट्रीम कटअफ पाइल नभए टोमा एक्जिट ग्रेडिएन्ट अनन्त भई पाइपिङ हुन्छ; तसर्थ पाइपिङ रोक्न डाउनस्ट्रीम र अपलिफ्ट घटाउन अपस्ट्रीम कटअफ चाहिन्छ।",
    codeRef: "Khosla Independent Variables & Cutoff Theory",
  },
  {
    subjectSlug: "irrigation",
    province: "both",
    level: "4th",
    paper: "paper1",
    sectionBucket: "technical",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Distinguish strictly between an 'Aqueduct' vs 'Siphon Aqueduct' vs 'Superpassage' when a Nepal hill canal crosses a natural monsoon khola/drainage:",
    questionNe:
      "नेपालका पहाडी नहरले बर्खे खोला/खोल्सी पार गर्दा बनाइने 'एक्वाडक्ट', 'साइफन एक्वाडक्ट' र 'सुपरप्यासेज' बीचको ठोस स्तर-सम्बन्ध के हो?",
    optionsEn: [
      "In Aqueduct & Siphon Aqueduct, CANAL passes ABOVE drain (Aqueduct: drain HFL lies BELOW canal bed trough; Siphon Aqueduct: drain HFL rises ABOVE canal underside so drain flows under pressurized siphon); in Superpassage, DRAIN passes ABOVE canal",
      "In Superpassage, canal passes above drain under atmospheric pressure",
      "In Siphon Aqueduct, drain passes over the canal inside a pressurized pipe barrel",
      "Aqueduct and Level Crossing are identical whenever drain bed and canal bed differ by >5 m",
    ],
    optionsNe: [
      "एक्वाडक्ट र साइफन एक्वाडक्टमा नहर खोलाभन्दा माथि हुन्छ (एक्वाडक्टमा खोलाको HFL नहर पिँधभन्दा तल; साइफन एक्वाडक्टमा खोलाको HFL नहरको पिँधभन्दा माथि गई चापमा बग्छ); सुपरप्यासेजमा खोला नहरभन्दा माथि हुन्छ",
      "सुपरप्यासेजमा नहर खोलाभन्दा माथि बग्छ",
      "साइफन एक्वाडक्टमा खोला नहरमाथिबाट बग्छ",
      "स्तर ५ मी फरक भए लेभल क्रसिङ बनाइन्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "Canal OVER drain: Aqueduct (drain HFL < canal floor) or Siphon Aqueduct (drain HFL > canal floor → depressed barrel + high uplift!). Drain OVER canal: Superpassage (canal FSL < drain trough) or Canal Siphon.",
    explanationNe:
      "नहर माथि र खोला तल = एक्वाडक्ट (बाढी तल भए) वा साइफन एक्वाडक्ट (बाढी नहर पिँधमाथि भए); खोला माथि र नहर तल = सुपरप्यासेज।",
    codeRef: "Cross-Drainage Works Selection",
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
      "Contrast Slow Sand Filters vs Rapid Gravity Sand Filters across biological mechanism, cleaning method, and underdrain hydraulic tolerance:",
    questionNe:
      "स्लो स्यान्ड फिल्टर (Slow Sand) र रयापिड ग्रयाभिटी फिल्टर (Rapid Sand) बीच शुद्धीकरण प्रक्रिया, सरसफाइ विधि र प्राविधिक क्षमताको अन्तर के हो?",
    optionsEn: [
      "Slow sand removes ~98–99% bacteria biologically via top Schmutzdecke layer without alum coagulation and is cleaned by scraping top 1.5–3 cm sand; Rapid sand uses alum coagulation/flocculation, ~30× higher rate, and hydraulic backwashing",
      "Slow sand filters require heavy alum rapid mixing and high-velocity pressurized air-water backwashing daily",
      "Rapid sand filters rely solely on Schmutzdecke algae maturation so they run at <0.2 m³/m²/hr",
      "Both require identical effective sand grain size D₁₀ and identical filter run duration",
    ],
    optionsNe: [
      "स्लो स्यान्डले बिना आलम बायो-लेयर (Schmutzdecke) मार्फत ९८-९९% ब्याक्टेरिया हटाउँछ र माथिल्लो १.५-३ सेमी बालुवा खुर्केर सफा गरिन्छ; रयापिडमा आलम फ्लोकुलेसन, ३० गुणा छिटो दर र ब्याकवासिङ प्रयोग हुन्छ",
      "स्लो स्यान्डमा दैनिक आलम र ब्याकवासिङ चाहिन्छ",
      "रयापिड फिल्टर श्मट्जडेक लेयरमा भर पर्छ",
      "दुवैमा बालुवाको D₁₀ साइज बराबर हुन्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "Slow Sand: fine sand (D₁₀ ~0.2–0.3 mm), biological Schmutzdecke film, high bacterial removal, slow rate (100–200 L/m²/hr), cleaned by top scraping. Rapid Sand: coarser uniform sand, alum coagulation mandatory, 3000–6000 L/m²/hr, backwashed every 24–48 hrs.",
    explanationNe:
      "स्लो स्यान्ड जैविक तहमा चल्छ (आलम नचाहिने, माथि खुर्कने) र रयापिड फिल्टरमा कोगुलेसन-फ्लोकुलेसन तथा उल्टो पानीले पखाल्ने (Backwash) अनिवार्य हुन्छ।",
    codeRef: "Slow vs Rapid Sand Filtration",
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
      "Why does Aeration in municipal water treatment effectively remove dissolved Fe²⁺, Mn²⁺, H₂S, and CO₂, yet CANNOT remove Calcium/Magnesium Permanent Hardness?",
    questionNe:
      "पानी प्रशोधनमा 'एरिएसन' (Aeration) ले घुलित फलाम (Fe²⁺), म्याङ्गनिज (Mn²⁺), H₂S र CO₂ हटाउन सक्छ तर स्थायी कडापन (Permanent Hardness) किन हटाउन सक्दैन?",
    optionsEn: [
      "Aeration supplies O₂ to oxidize soluble Fe²⁺/Mn²⁺ into filterable insoluble hydroxides and physically strips volatile gases (H₂S/CO₂); permanent hardness salts (CaSO₄/MgCl₂) are non-volatile and do not precipitate upon oxygen exposure",
      "Oxygen dissolves calcium sulfate directly into gaseous carbon dioxide",
      "Permanent hardness evaporates ONLY under vacuum aeration below freezing",
      "H₂S reacts with permanent CaCl₂ hardness to precipitate limestone inside aeration cascades",
    ],
    optionsNe: [
      "एरिएसनले अक्सिजन दिई घुलित Fe/Mn लाई अघुलनशील हाइड्रोक्साइडमा बदल्छ र H₂S/CO₂ ग्यास उडाउँछ; तर CaSO₄/MgCl₂ जस्ता स्थायी कडापनका लवण ग्यास नउड्ने र अक्सिजनले नथिग्रिने भएकाले",
      "अक्सिजनले CaSO₄ लाई ग्यास बनाउँछ",
      "स्थायी कडापन शून्य डिग्रीमा मात्र उड्छ",
      "H₂S ले स्थायी कडापन थिग्र्याउँछ",
    ],
    correctIndex: 0,
    explanationEn:
      "Aeration works via two mechanisms: gas transfer/stripping (CO₂, H₂S, CH₄, volatile organics) and oxidation (Fe²⁺→Fe(OH)₃↓, Mn²⁺→MnO₂↓). Non-carbonate hardness requires Lime-Soda or Ion-Exchange.",
    explanationNe:
      "एरिएसनले ग्यास उडाउने र अक्सिडाइज गरी Fe/Mn थिग्र्याउने मात्र गर्छ; स्थायी कडापन हटाउन आयन-एक्सचेन्ज वा लाइम-सोडा विधि चाहिन्छ।",
    codeRef: "Water Aeration & Hardness Chemistry",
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
      "In sewerage design, why are egg-shaped (ovoid) combined sewers favored theoretically over circular sewers, AND why MUST partial-flow minimum self-cleansing velocity be maintained at daily dry-weather flow (DWF)?",
    questionNe:
      "ढल निकास डिजाइनमा गोलाकारभन्दा अण्डाकार (Egg-shaped) कम्बाइन्ड ढल किन उपयुक्त मानिन्छ र सुक्खा मौसमको न्यूनतम प्रवाह (DWF) मा पनि सेल्फ-क्लिनजिङ वेग किन कायम राख्नुपर्छ?",
    optionsEn: [
      "Narrow inverted bottom of ovoid sewers maintains higher hydraulic mean depth (R) and self-cleansing shear velocity during low DWF flows, preventing organic silt deposition, anaerobic H₂S septicity, and crown corrosion",
      "Egg-shaped sewers resist external vertical soil overburden exclusively by pure tension without arch action",
      "DWF velocity must stay below 0.15 m/s so silt settles protectively inside concrete pipes",
      "Circular sewers have higher hydraulic radius than ovoid sewers at 1/4th full depth",
    ],
    optionsNe: [
      "अण्डाकार ढलको तलतिर साँघुरो भागले कम पानी (DWF) बग्दा पनि हाइड्रोलिक त्रिज्या R र वेग उच्च राखी फोहोर थुप्रिन र H₂S बाट क्राउन खिया लाग्न दिँदैन",
      "अण्डाकार ढलले बाहिरी माटो लोड शुद्ध टेन्सनबाट थाम्छ",
      "DWF मा वेग ०.१५ मी/से भन्दा कम राख्नुपर्छ",
      "थोरै पानी बग्दा गोलाकार ढलको R अण्डाकारभन्दा बढी हुन्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "At low DWF, circular flat bottoms spread shallow flow wide → low velocity → grit deposits → anaerobic H₂S forms → bacterial oxidation to H₂SO₄ eats concrete crown ('crown corrosion'). Narrow bottom of ovoid maintains high R & scouring velocity.",
    explanationNe:
      "सुक्खायामको कम प्रवाहमा साँघुरो पिँधले वेग र घर्षण बचाउँछ, जसले गर्दा फोहोर नजमी H₂S ग्यास र क्राउन खिया (Crown corrosion) रोकिन्छ।",
    codeRef: "Sewerage Design & Crown Corrosion",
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
      "Examine the strict orthographic projection symbol & theory: why does the truncated-cone + circle projection symbol flip left-to-right between First-Angle and Third-Angle projection?",
    questionNe:
      "अर्थोग्राफिक प्रक्षेपण चिन्हमा रहेको शङ्कु (Truncated cone) र वृत्तको स्थान प्रथम-कोण र तृतीय-कोण प्रक्षेपणमा किन बायाँ-दायाँ उल्टो हुन्छ?",
    optionsEn: [
      "First-Angle places the object BETWEEN observer and projection plane (big base nearer observer projects on the far/opposite side of the elevation); Third-Angle places the projection plane BETWEEN observer and object (near view projects on its OWN side)",
      "Third-Angle shrinks circular arcs by isometric factor 0.8165 while First-Angle enlarges them",
      "First-Angle projects purely along 45° oblique receding axes whereas Third-Angle is strictly axonometric",
      "The circle in the symbol always represents a hidden vertical cutting plane rather than the cone end",
    ],
    optionsNe: [
      "प्रथम-कोणमा वस्तु दर्शक र प्लेनको बीचमा हुन्छ (तेर्सोको दृश्य उल्टो छेउमा पर्छ); तृतीय-कोणमा प्लेन दर्शक र वस्तुको बीचमा हुँदा दृश्य त्यही छेउमै पर्छ",
      "तृतीय-कोणमा वृत्त ०.८१६५ ले खुम्चिन्छ",
      "प्रथम-कोण ४५° अब्लिक प्रक्षेपण हो",
      "वृत्तले सधैँ काटेको प्लेन देखाउँछ",
    ],
    correctIndex: 0,
    explanationEn:
      "In First-Angle, looking from left onto the small end projects the concentric circles onto the RIGHT side of the side-elevation trapezoid. In Third-Angle, the transparent plane is between eye and cone → circles sit on the LEFT side.",
    explanationNe:
      "प्रथम-कोणमा प्लेन वस्तु पछाडि हुने हुँदा बायाँबाट देखिने गोलाकार भाग दायाँ राखिन्छ; तृतीय-कोणमा सिसाको प्लेन अगाडि हुँदा त्यही छेउमा पर्छ।",
    codeRef: "IS 15021 Projection Convention",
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
      "Distinguish strictly between 'Isometric Drawing (Isometric View)' vs 'Isometric Projection', AND 'Cabinet Oblique' vs 'Cavalier Oblique' projection:",
    questionNe:
      "'आइसोमेट्रिक भ्यू/ड्रइङ' बनाम 'आइसोमेट्रिक प्रोजेक्सन', तथा 'क्याबिनेट अब्लिक' बनाम 'क्याभेलियर अब्लिक' प्रक्षेपणबीचको सही प्राविधिक अन्तर के हो?",
    optionsEn: [
      "Isometric Projection foreshortens all 3 axes by isometric scale (~81.6%) whereas Isometric View uses true full dimensions; Cavalier Oblique keeps receding depth at true 1:1 scale whereas Cabinet Oblique halves receding depth to reduce visual distortion",
      "Isometric Projection uses 1:1 true lengths on horizontal axes and 0.50 exclusively on vertical axis",
      "Cabinet Oblique keeps receding depth at 1:1 whereas Cavalier halves depth at 45°",
      "Isometric axes lie at 45° to the horizontal base plane rather than 30°",
    ],
    optionsNe: [
      "आइसोमेट्रिक प्रोजेक्सनमा तीनै अक्ष आइसोमेट्रिक स्केल (~८१.६%) ले खुम्चिन्छन् तर आइसोमेट्रिक भ्यूमा साँचो नाप राखिन्छ; क्याभेलियर अब्लिकमा भित्री गहिराइ १:१ र क्याबिनेटमा आधा (१:२) बनाइन्छ",
      "प्रोजेक्सनमा तेर्सो १:१ र ठाडो ०.५० हुन्छ",
      "क्याबिनेटमा १:१ र क्याभेलियरमा १:२ हुन्छ",
      "आइसोमेट्रिक अक्ष ४५° मा हुन्छन्",
    ],
    correctIndex: 0,
    explanationEn:
      "Isometric Projection applies mathematical foreshortening along 30°/90°/30° axes; Isometric Drawing avoids scale conversion using true length (~22% bigger visually). In Oblique, Cavalier draws depth 1:1 (looks stretched); Cabinet cuts receding depth to 1/2.",
    explanationNe:
      "आइसोमेट्रिक प्रोजेक्सनमा स्केल घट्छ र भ्यूमा घट्दैन। अब्लिकमा क्याभेलियर पूरै लम्बाइ (१:१) र क्याबिनेट आधा (१:२) कोरिन्छ।",
    codeRef: "Pictorial Projection Standards",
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
      "Under BIS / IS 962 sectional convention, which internal features MUST NOT be hatched (section-lined) even when the cutting plane slices directly longitudinally through their centerlines?",
    questionNe:
      "IS 962 सेक्सन नियम अनुसार काट्ने सतह (Cutting plane) ठीक बीचैबाट गए पनि तलका कुन अंगहरूमा कहिल्यै ह्याचिङ (Section lines) कोरिँदैन?",
    optionsEn: [
      "Webs/ribs cut longitudinally, solid shafts, bolts, nuts, pins, keys, rivets, and gear teeth",
      "Hollow circular steel pipes and cast-iron cylinder walls sliced transversely",
      "Concrete footings, brick walls, and earth embankments beneath plinth level",
      "Reinforced concrete slab sections cut perpendicular to span",
    ],
    optionsNe: [
      "लम्बाइतर्फ काटिएका रिब्स/वेब्स, ठोस शाफ्ट, बोल्ट, नट, पिन, की, रिभेट र गियरका दाँत",
      "गोलाकार खोक्रो पाइप र कास्ट-आइरन भित्ता",
      "प्लिनथ मुनिको कङ्क्रिट र इँटा गारो",
      "स्प्यानको लम्ब काटिएको RCC स्ल्याब",
    ],
    correctIndex: 0,
    explanationEn:
      "Hatching thin longitudinal webs, solid shafts, bolts, rivets, pins, or keys creates the misleading impression of a massive solid block; BIS/ISO strictly omits section hatching on these when sliced lengthwise.",
    explanationNe:
      "वेब/रिब, शाफ्ट र बोल्ट-नटमा लम्बाइतर्फ ह्याचिङ गर्दा ठोस ब्लक जस्तो भ्रम पर्ने हुँदा कोडले तिनमा ह्याचिङ निषेध गर्छ।",
    codeRef: "IS 10714 / IS 962 Section Exceptions",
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
      "Compare 'Aligned' vs 'Unidirectional' dimensioning systems and 'Chain' vs 'Parallel' dimensioning regarding tolerance accumulation:",
    questionNe:
      "'एलाइन्ड' बनाम 'युनिडाइरेक्सनल' डाइमेन्सन प्रणाली तथा 'चेन' बनाम 'प्यारालल' डाइमेन्सनमा टोलरेन्स थुप्रिने (Tolerance accumulation) बारे सही कथन कुन हो?",
    optionsEn: [
      "Aligned values read from bottom or RIGHT edge only (never left); Unidirectional values ALL read upright from bottom; Parallel dimensioning from a common datum prevents cumulative error unlike Chain dimensioning",
      "Aligned text on vertical lines reads strictly from the LEFT edge of the sheet",
      "Chain dimensioning prevents cumulative machining error whereas Parallel dimensioning multiplies error",
      "Unidirectional dimensioning aligns text perpendicular to every inclined dimension line",
    ],
    optionsNe: [
      "एलाइन्डमा अंक तल वा दायाँबाट मात्र पढिन्छ; युनिडाइरेक्सनलमा सबै अंक सिधा तलबाट पढिन्छन्; चेनमा त्रुटि थुप्रिन्छ तर प्याराललमा एउटै डाटमबाट नापिने हुँदा थुप्रिँदैन",
      "एलाइन्ड प्रणालीमा ठाडो अक्षर बायाँतिरबाट पढिन्छ",
      "चेन प्रणालीले त्रुटि थुप्रिन दिँदैन",
      "युनिडाइरेक्सनलमा अक्षर छड्के रेखाको समानान्तर हुन्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "Aligned dimensions sit above & parallel to dim lines, read from bottom/right edge. Unidirectional places horizontal text inside broken dim lines read strictly horizontally. Parallel/baseline dimensioning eliminates step-by-step chain tolerance stack-up.",
    explanationNe:
      "एलाइन्डमा दायाँ र तलबाट पढिन्छ; युनिडाइरेक्सनलमा सधैँ सिधा। प्यारालल डाइमेन्सनले चेनमा जस्तो प्रत्येक चरणको त्रुटि जोडिन दिँदैन।",
    codeRef: "IS 11669 / Engineering Dimensioning",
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
      "On architectural & structural working drawings in Nepal, what distinguishes a 'Bar Bending Schedule (BBS)' cut-length principle from mere centerline perimeter?",
    questionNe:
      "स्ट्रक्चरल वर्किङ ड्रइङ र बार बेन्डिङ सेड्युल (BBS) तयार पार्दा डन्डीको वास्तविक कटिङ लम्बाइ (Cutting length) सेन्टरलाइनभन्दा किन फरक हुन्छ?",
    optionsEn: [
      "Outer bend fiber stretches permanently during bending (bend elongation), so IS 2502 deducts specific bend allowances (e.g. 2d per 90° bend) while adding 90°/135° seismic hook allowances & clear covers",
      "Bending compresses the outer steel arc so extra +2d per 90° bend must be ADDED to centerline length",
      "Clear cover is deducted ONLY once from total length rather than twice at both beam ends",
      "Stirrup hook length under seismic IS 13920 equals half of longitudinal beam effective depth",
    ],
    optionsNe: [
      "डन्डी बङ्ग्याउँदा बाहिरी भाग तन्किने (Bend elongation) भएकाले IS 2502 अनुसार ९०° मोडमा २d घटाइन्छ र कभर घटाई हुक लम्बाइ थपिन्छ",
      "बङ्ग्याउँदा डन्डी छोट्टिने भएकाले हरेक ९०° मोडमा +२d थपिन्छ",
      "दुवै छेउको कभर एक पटक मात्र घटाइन्छ",
      "रकाबको हुक लम्बाइ बिमको आधा गहिराइ बराबर हुन्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "Steel elongates slightly along tension outside of a cold bend: IS 2502 deducts 1d (45°), 2d (90°), 3d (135°), 4d (180°) from external/centerline sum to match actual cut bar length, plus seismic hook extensions.",
    explanationNe:
      "डन्डी मोड्दा तन्किने हुँदा ९०° मा २d र १३५° मा ३d घटाइन्छ अनि छेउको कभर र भूकम्पीय हुक जोडी वास्तविक कटिङ लम्बाइ निकालिन्छ।",
    codeRef: "IS 2502 Bar Bending Schedule Theory",
  },

  // 10. GK, CONSTITUTION, YOJANA, BIGYAN, SWASTHYA, SANGH SANSTHA, CURRENT AFFAIRS (14)
  {
    subjectSlug: "gk",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "gk",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Under Article 57 and Schedules 5–9 of the Constitution of Nepal (2072), what legal consequence applies if a Provincial or Local Assembly law conflicts with a Federal Law on a CONCURRENT jurisdiction (Schedule 7 or Schedule 9)?",
    questionNe:
      "नेपालको संविधान २०७२ को धारा ५७ र अनुसूची ५–९ अनुसार साझा अधिकार सूची (अनुसूची ७ वा ९) मा प्रदेश वा स्थानीय तहको कानुन संघीय कानुनसँग बाझिएमा के हुन्छ?",
    optionsEn: [
      "The Provincial or Local law becomes VOID to the extent of inconsistency with the Federal law (Doctrine of Federal Paramountcy)",
      "The Local Level law automatically overrides Federal law under Schedule 9 decentralization",
      "The Provincial Assembly suspends Federal law inside its provincial territory",
      "Both laws remain equally enforceable simultaneously until the next Five-Year Plan ends",
    ],
    optionsNe: [
      "संघीय कानुनसँग बाझिएको हदसम्म प्रदेश वा स्थानीय कानुन अमान्य (Void) हुन्छ (Federal Paramountcy सिद्धान्त)",
      "अनुसूची ९ मा स्थानीय कानुन स्वतः सर्वोच्च हुन्छ",
      "प्रदेश सभाले संघीय कानुन निलम्बन गर्न सक्छ",
      "अर्को आवधिक योजनासम्म दुवै बराबर लागू रहन्छन्",
    ],
    correctIndex: 0,
    explanationEn:
      "Constitution Art 57(6) & (7): Any Provincial law inconsistent with Federal law on Schedule 7/9, or Local law inconsistent with Federal/Provincial law on Schedule 9, is void to the extent of inconsistency.",
    explanationNe:
      "संविधानको धारा ५७(६) र (७) अनुसार साझा अधिकार सूचीमा संघीय कानुनसँग बाझिएको हदसम्म प्रदेश वा स्थानीय कानुन स्वतः अमान्य हुन्छ।",
    codeRef: "Constitution of Nepal Art. 57",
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
      "Physiographically inside Gandaki Province, why do Mustang/Manang experience cold arid conditions (<300 mm/yr) while Lumle/Pokhara barely 60 km south receive Nepal's highest rainfall (>5,000 mm/yr)?",
    questionNe:
      "गण्डकी प्रदेशभित्रै मुस्ताङ/मनाङ अत्यन्त सुक्खा मरुभूमि क्षेत्र हुनु तर ६० किमि दक्षिण लुम्ले/पोखरामा नेपालकै सर्वाधिक वर्षा हुनुको मुख्य कारण के हो?",
    optionsEn: [
      "Trans-Himalayan Mustang/Manang lie in the extreme leeward Rain Shadow NORTH of the massive Annapurna–Dhaulagiri barrier, which forces northward monsoon air up sharply on its southern windward flanks (Lumle)",
      "Lumle sits below sea level inside an active volcanic caldera whereas Mustang sits at tropical latitude",
      "Gandaki monsoon winds enter exclusively from Tibet westward and dry out over Annapurna",
      "Kaligandaki river evaporates 90% of moisture strictly south of Baglung before wind passes Pokhara",
    ],
    optionsNe: [
      "अन्नपूर्ण–धौलागिरि हिमशृङ्खलाले मनसुनी बादललाई दक्षिणतर्फ (लुम्ले/पोखरा) ठोकाएर भारी वर्षा गराउने र उत्तरतर्फको मुस्ताङ/मनाङ वृष्टिछाया (Rain shadow) क्षेत्रमा पर्ने हुँदा",
      "लुम्ले समुद्र सतहभन्दा तल ज्वालामुखी खाल्डोमा रहेकाले",
      "मनसुनी हावा तिब्बतबाट आउने भएकाले",
      "कालीगण्डकीले बाग्लुङमै वाष्पीकरण रोक्ने भएकाले",
    ],
    correctIndex: 0,
    explanationEn:
      "Annapurna–Dhaulagiri peaks (>8,000 m) create extreme orographic uplift along Pokhara/Lumle windward foothills and leave trans-Himalayan Mustang & Manang as classic rain-shadow deserts behind the crest.",
    explanationNe:
      "अन्नपूर्ण र धौलागिरिको विशाल पर्खालले दक्षिणी पाखो लुम्लेमा भारी वर्षा गराउँछ र उत्तरी मुस्ताङ-मनाङलाई वृष्टिछाया बनाउँछ।",
    codeRef: "Gandaki Orographic Climate & Geography",
  },
  {
    subjectSlug: "gk",
    province: "koshi",
    level: "both",
    paper: "paper1",
    sectionBucket: "gk",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Which combination of ALL SEVEN tributaries forming the Saptakoshi River system in Koshi Province runs strictly in correct EAST-to-WEST geographic order?",
    questionNe:
      "कोशी प्रदेशमा बहने सप्तकोशी नदी प्रणालीका सातै सहायक नदीहरूको पूर्वबाट पश्चिम (East-to-West) तर्फको सही भौगोलिक क्रम कुन हो?",
    optionsEn: [
      "Tamor → Arun → Dudhkoshi → Likhu → Tamakoshi → Sunkoshi → Indrawati",
      "Indrawati → Sunkoshi → Tamakoshi → Likhu → Dudhkoshi → Arun → Tamor",
      "Arun → Tamor → Likhu → Dudhkoshi → Sunkoshi → Tamakoshi → Indrawati",
      "Tamor → Dudhkoshi → Arun → Tamakoshi → Likhu → Indrawati → Sunkoshi",
    ],
    optionsNe: [
      "तमोर → अरुण → दूधकोशी → लिखु → तामाकोशी → सुनकोशी → इन्द्रावती",
      "इन्द्रावती → सुनकोशी → तामाकोशी → लिखु → दूधकोशी → अरुण → तमोर",
      "अरुण → तमोर → लिखु → दूधकोशी → सुनकोशी → तामाकोशी → इन्द्रावती",
      "तमोर → दूधकोशी → अरुण → तामाकोशी → लिखु → इन्द्रावती → सुनकोशी",
    ],
    correctIndex: 0,
    explanationEn:
      "From east (Taplejung/Panchthar) westward toward Sindhupalchok/Dolalghat: Tamor (easternmost), Arun (trans-Himalayan largest basin), Dudhkoshi, Likhu, Tamakoshi, Sunkoshi, Indrawati (westernmost).",
    explanationNe:
      "पूर्वदेखि पश्चिमतर्फ क्रम: तमोर, अरुण, दूधकोशी, लिखु, तामाकोशी, सुनकोशी र इन्द्रावती (पश्चिमको अन्तिम)।",
    codeRef: "Koshi Province River Hydrology",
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
      "In Nepal's development planning evolution, what fundamental institutional & fiscal shift occurred between the 13th/14th Interim Plans vs the 15th & 16th Periodic Plans?",
    questionNe:
      "नेपालको आवधिक योजनाको विकासक्रममा १३औँ/१४औँ योजनाको तुलनामा १५औँ र १६औँ योजनामा कुन आधारभूत संवैधानिक तथा संरचनागत परिवर्तन लागू भयो?",
    optionsEn: [
      "Shift from centralized unitary governance to three-tier Federal planning aligning NPC macro frameworks with Provincial Planning Commissions, Medium-Term Expenditure Frameworks (MTEF), and SDG localization",
      "Abolition of National Planning Commission and complete ban on Provincial five-year plans",
      "Transition from 5-year planning strictly into permanent 2-year emergency plans only",
      "Elimination of capital infrastructure projects from National Pride categorization",
    ],
    optionsNe: [
      "केन्द्रीकृत एकात्मक शासनबाट तीन तहको संघीय योजना प्रणालीमा प्रवेश गरी प्रदेश योजना आयोग, मध्यकालीन खर्च संरचना (MTEF) र दिगो विकास लक्ष्य (SDGs) स्थानीयकरणसँग जोड्नु",
      "राष्ट्रिय योजना आयोग खारेज गरी प्रदेश योजना निषेध गरिनु",
      "पञ्चवर्षीयबाट सधैँ २-वर्षे आपतकालीन योजनामा जानु",
      "राष्ट्रिय गौरवका आयोजना खारेज गरिनु",
    ],
    correctIndex: 0,
    explanationEn:
      "14th Plan began before full federal elections; 15th & 16th Plans (guided by 'Good Governance, Social Justice & Prosperity') fully operationalize federal-provincial-local coordination, MTEF budget discipline, and project-bank readiness.",
    explanationNe:
      "१५औँ र १६औँ योजनाले संघीयताअनुसार प्रदेश योजना आयोग, मध्यकालीन खर्च संरचना (MTEF), प्रोजेक्ट बैंक र सुशासन-समृद्धिलाई संस्थागत गर्‍यो।",
    codeRef: "NPC Periodic Plans & Federal Planning",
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
      "What is the core purpose of Nepal's 'National Project Bank (राष्ट्रिय आयोजना बैंक)' introduced under NPC & fiscal reform guidelines before admitting capital projects into the annual budget?",
    questionNe:
      "वार्षिक बजेटमा पूँजीगत आयोजना राख्नुअघि राष्ट्रिय योजना आयोगले लागू गरेको 'राष्ट्रिय आयोजना बैंक' (National Project Bank) को मुख्य सैद्धान्तिक उद्देश्य के हो?",
    optionsEn: [
      "Ensure 'Project Readiness' — preventing political/unstudied 'pocket projects' by requiring verified Feasibility Study, DPR, EIA/IEE clearance, land acquisition plan, and MTEF fiscal space PRIOR to budget allocation",
      "Serve solely as a commercial bank granting high-interest housing loans to private contractors",
      "Bypass Public Procurement Act bidding for projects approved directly by Ward Assemblies",
      "Replace Detailed Project Reports (DPR) with verbal political pledges to speed spending",
    ],
    optionsNe: [
      "अध्ययन बिनाका 'पकेट आयोजना' रोकेर बजेट विनियोजनअगावै सम्भाव्यता अध्ययन, DPR, EIA/IEE र जग्गा प्राप्तिको पूर्वतयारी (Project readiness) सुनिश्चित गर्नु",
      "ठेकेदारलाई घरकर्जा दिने वाणिज्य बैंकको काम गर्नु",
      "सार्वजनिक खरिद ऐन छलेर ठेक्का दिनु",
      "DPR बिना नै मौखिक योजनामा बजेट बाँड्नु",
    ],
    correctIndex: 0,
    explanationEn:
      "Chronic low capital budget execution in Nepal stemmed from under-prepared projects entering Red Book without DPR/EIA/land. Project Bank requires readiness appraisal & MTEF alignment first.",
    explanationNe:
      "पूर्वतयारी (DPR, वातावरणीय अध्ययन, जग्गा प्राप्ति) पूरा नभएका हचुवा आयोजनाले पूँजीगत खर्च कमजोर नहोस् भनी आयोजना बैंक बनाइएको हो।",
    codeRef: "Nepal Project Bank & MTEF Governance",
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
      "Why does ice float on liquid water AND why does water exhibit maximum density near 4°C, and how does this physics threaten winter hill concrete & rock slopes in Gandaki/Koshi?",
    questionNe:
      "बरफ पानीमा किन तैरन्छ, पानीको घनत्व ४°C मा किन अधिकतम हुन्छ, र यो भौतिक गुणले उच्च पहाडी सडकको चट्टान र कङ्क्रिटमा कस्तो क्षति गर्छ?",
    optionsEn: [
      "Open tetrahedral hydrogen-bonded ice crystal cages hold larger volume (expanding ~9% on freezing below 0°C); confined water freezing inside rock joints/concrete pores exerts massive frost-heave / freeze-thaw tensile splitting pressure",
      "Water shrinks below 0°C, creating vacuum suction that pulls concrete aggregate inward",
      "Hydrogen bonding breaks completely at 4°C, converting water into a dense gas",
      "Ice floats solely because dissolved air salts lower its density inside mountain rivers",
    ],
    optionsNe: [
      "०°C मुनि जम्दा हाइड्रोजन बन्डले खुला टेट्राहेड्रल जाली बनाउँदा आयतन ~९% ले फैलिन्छ; चट्टान र कङ्क्रिटका छिद्रभित्र थुनिएको पानी जम्दा उच्च फ्रस्ट-हिभ/फ्रीज-थ तनावले संरचना फुटाल्छ",
      "०°C मुनि पानी खुम्चिने भएकाले भित्र तान्छ",
      "४°C मा हाइड्रोजन बन्ड पूर्ण रूपमा टुट्छ",
      "घुलित हावाका कारण मात्र बरफ तैरन्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "Anomalous thermal expansion below 4°C → freezing creates ~9% volumetric expansion against rigid rock fissures or saturated concrete pores unless air-entraining admixtures provide internal expansion voids.",
    explanationNe:
      "४°C मुनि चिसिँदा फैलने र जम्दा ९% आयतन बढ्ने गुणले चट्टानको चिरा तथा प्वालयुक्त कङ्क्रिटलाई फ्रस्ट-वेजिङ (Frost shattering) बाट फुटाउँछ।",
    codeRef: "Water Physics & Freeze-Thaw Weathering",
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
      "In structural steel metallurgy & corrosion chemistry, why does GALVANIZED steel outperform bare painted steel even if a tiny hairline scratch exposes underlying iron to air and rain?",
    questionNe:
      "ग्याल्भनाइज्ड (जिङ्क लेपित) स्टिलमा सानो कोतरिएर भित्रको फलाम बाहिर देखिए पनि साधारण रङ्ग लगाएको फलामभन्दा किन खिया लाग्नबाट सुरक्षित रहन्छ?",
    optionsEn: [
      "Zinc is MORE electrochemically anodic (reactive) than iron, providing SACRIFICIAL CATHODIC PROTECTION — zinc corrodes preferentially across scratches, whereas copper/tin coatings turn iron anodic and accelerate pitting",
      "Zinc has higher melting point than iron, sealing hairline scratches by thermal melting",
      "Zinc converts atmospheric CO₂ directly into an impermeable stainless chromium layer",
      "Zinc is nobler (cathodic) than iron so iron oxidizes slowly to coat the zinc layer",
    ],
    optionsNe: [
      "जिङ्क फलामभन्दा बढी सक्रिय (Anodic) धातु भएकाले सानो स्क्र्याचमा पनि जिङ्कले आफू खिएर फलामलाई क्याथोड बनाई खिया लाग्नबाट जोगाउँछ (Sacrificial protection)",
      "जिङ्कको पग्लिने तापक्रम उच्च हुने भएकाले स्क्र्याच टालिन्छ",
      "जिङ्कले CO₂ लाई स्टेनलेस क्रोमियममा बदल्छ",
      "जिङ्क फलामभन्दा नोबल (कम सक्रिय) भएकाले",
    ],
    correctIndex: 0,
    explanationEn:
      "Galvanic series: Zn is anodic to Fe → even where damaged, exposed steel becomes cathode and does not rust while adjacent Zn sacrifices itself. Conversely, noble tin/paint scratch focuses rapid pitting corrosion right at the gap.",
    explanationNe:
      "जिङ्क एनोडिक भएकाले कोतरिएको ठाउँमा पनि फलाम क्याथोड नै रहन्छ र जिङ्क आफू पग्लिएर फलामलाई बचाउँछ (त्याग सुरक्षा)।",
    codeRef: "Electrochemical Corrosion & Galvanization",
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
      "In Nepal environmental public health & sanitary engineering, contrast 'Water-Borne', 'Water-Washed', and 'Water-Based' diseases precisely:",
    questionNe:
      "खानेपानी र सरसफाइ इन्जिनियरिङमा 'वाटर-बोर्न' (Water-borne), 'वाटर-वास्ड' (Water-washed) र 'वाटर-बेस्ड' (Water-based) रोगहरूबीचको वैज्ञानिक विभाजन के हो?",
    optionsEn: [
      "Water-borne spreads by ingesting pathogen-contaminated water (cholera/typhoid/hepatitis A); Water-washed stems from insufficient water QUANTITY for hygiene (trachoma/scabies); Water-based needs an aquatic intermediate host (schistosomiasis/guinea worm)",
      "Water-borne spreads solely through mosquito breeding around stagnant storm drains",
      "Water-washed diseases disappear purely by boiling drinking water without increasing water supply quantity",
      "Water-based means all diseases transmitted by chemical arsenic toxicity only",
    ],
    optionsNe: [
      "वाटर-बोर्न दूषित पानी पिउँदा (हैजा/टाइफाइड); वाटर-वास्ड सरसफाइका लागि पर्याप्त पानी नपुग्दा (ट्राकोमा/लुतो); र वाटर-बेस्ड पानीमा बस्ने मध्यस्थ जीवबाट सर्छन्",
      "वाटर-बोर्न केवल जमेको पानीको लामखुट्टेबाट मात्र सर्छ",
      "वाटर-वास्ड रोग पानीको मात्रा नबढाई केवल उमालेर पिउँदैमा पूर्ण रोकिन्छ",
      "वाटर-बेस्ड भन्नाले आर्सेनिक विषाक्तता मात्र बुझिन्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "Bradley classification: Water-borne = quality fix (disinfection); Water-washed = quantity/access fix (handwashing/bathing); Water-based = aquatic snail/crustacean host; Water-related insect vector = mosquitoes (malaria/dengue).",
    explanationNe:
      "वाटर-बोर्न पानीको गुणस्तर सुधारेर, वाटर-वास्ड पानीको परिमाण/पहुँच बढाएर र वाटर-बेस्ड जलीय मध्यस्थ जीव नियन्त्रण गरेर रोकिन्छ।",
    codeRef: "Sanitary Engineering Disease Classification",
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
      "Why is 'Thermotolerant Coliform / E. coli' chosen globally and in Nepal NDWQS as the mandatory fecal indicator organism instead of testing directly for Salmonella typhi or Vibrio cholerae in routine samples?",
    questionNe:
      "नेपालको खानेपानी गुणस्तर जाँचमा प्रत्यक्ष टाइफाइड वा हैजाका कीटाणु नजाँची किन 'E. coli / थर्मोटोलरेन्ट कोलिफर्म' लाई अनिवार्य सूचक जीव (Indicator) का रूपमा परीक्षण गरिन्छ?",
    optionsEn: [
      "True pathogens are scarce, short-lived, and hard/costly to culture rapidly; E. coli occurs abundantly ONLY in warm-blooded mammalian intestines, survives slightly longer than pathogens, and responds reliably to identical treatment",
      "E. coli causes instant fatal cholera outbreaks itself even at zero fecal contamination",
      "Pathogenic bacteria disappear completely during sample transport in iceboxes whereas E. coli multiplies rapidly at 0°C",
      "Vibrio cholerae cannot survive in neutral pH water below 50°C",
    ],
    optionsNe: [
      "रोगजनक कीटाणु थोरै र जाँच्न महँगो/कठिन हुन्छन्; E. coli तातो रगत भएका जीवको आन्द्रामा मात्र प्रशस्त पाइने, रोगजनकभन्दा अलि लामो बाँच्ने र जाँच्न सजिलो सूचक हो",
      "E. coli आफैँले तुरुन्त घातक हैजा फैलाउँछ",
      "आइसबक्समा ०°C मा E. coli तीव्र बढ्छ",
      "हैजाका कीटाणु ५०°C मुनि बाँच्न सक्दैनन्",
    ],
    correctIndex: 0,
    explanationEn:
      "E. coli cleanly indicates recent fecal contamination: present in huge numbers in feces, zero natural replication in clean unpolluted water, slightly more resilient to chlorination than enteric pathogens, simple 24h detection.",
    explanationNe:
      "प्रत्यक्ष प्याथोजेन खोज्न कठिन हुँदा दिशाजन्य प्रदूषणको विश्वसनीय, सस्तो र छिटो संकेत दिन E. coli (० CFU/100 ml अनिवार्य) प्रयोग गरिन्छ।",
    codeRef: "WHO / NDWQS Microbial Indicator Logic",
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
      "Under the Constitution of Nepal (Part 21–27) and Public Service Commission principles, why is a Provincial Public Service Commission (PPSC — Gandaki / Koshi) constitutionally protected with financial & functional independence?",
    questionNe:
      "नेपालको संविधानको भाग २३ र प्रदेश लोक सेवा आयोग ऐन अनुसार गण्डकी र कोशी प्रदेश लोक सेवा आयोगलाई संवैधानिक तथा कार्यात्मक स्वायत्तता किन प्रदान गरिएको हो?",
    optionsEn: [
      "To insulate civil service merit recruitment, promotion, and disciplinary advisory against partisan executive interference, ensuring fair meritocracy under federal guidelines enacted by the Federal Parliament",
      "So Provincial Chief Ministers can directly appoint 5th/4th level technicians without competitive exams",
      "Because Provincial Public Service Commissions report directly to the UN Civil Service Board rather than Provincial Assemblies",
      "To allow PPSC to bypass national constitutional standards on open & inclusive quotas completely",
    ],
    optionsNe: [
      "प्रदेश निजामती तथा स्थानीय सेवाको पदपूर्ति, बढुवा र विभागीय कारबाहीमा कार्यपालिकाको राजनीतिक हस्तक्षेप रोकी संघीय संसद्ले बनाएको आधार र मापदण्डभित्र निष्पक्ष योग्यता प्रणाली (Meritocracy) सुनिश्चित गर्न",
      "मुख्यमन्त्रीले परीक्षा बिना नै सिधै प्राविधिक नियुक्त गर्न सकून् भनी",
      "प्रदेश लोक सेवाले संयुक्त राष्ट्रसंघमा रिपोर्ट गर्न",
      "संवैधानिक समावेशी कोटा पूर्णतः हटाउन",
    ],
    correctIndex: 0,
    explanationEn:
      "Constitution Art. 244 mandates PPSC in each province operating under criteria/standards legislated by Federal Parliament so provincial/local hiring remains strictly merit-based and insulated from political patronage.",
    explanationNe:
      "संविधानको धारा २४४ अनुसार संघीय संसद्ले बनाएको आधार/मापदण्डभित्र रही निष्पक्ष योग्यता प्रणाली कायम गर्न PPSC स्वतन्त्र संवैधानिक संरचना हो।",
    codeRef: "Constitution Art. 244 Provincial PSC",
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
      "Distinguish the MANDATE of Nepal's 'Commission for the Investigation of Abuse of Authority (CIAA / अख्तियार)' from 'Office of the Auditor General (OAG / महालेखापरीक्षक)':",
    questionNe:
      "नेपालमा 'अख्तियार दुरुपयोग अनुसन्धान आयोग (CIAA)' र 'महालेखापरीक्षकको कार्यालय (OAG)' को संवैधानिक कार्यादेशबीचको ठोस भिन्नता के हो?",
    optionsEn: [
      "OAG conducts regularity, economy, efficiency & effectiveness AUDITS of public funds submitting reports to President/Legislature (raising beruju/arrears); CIAA investigates & prosecutes CORRUPTION / abuse of authority in Special Court",
      "OAG directly files criminal imprisonment charges in the Special Court while CIAA performs only annual balance-sheet audits",
      "Both OAG and CIAA act strictly as subordinate departments inside the Ministry of Finance",
      "OAG examines private contractor profits whereas CIAA audits only foreign NGO donations",
    ],
    optionsNe: [
      "OAG ले सरकारी खर्चको नियमितता, मितव्ययिता र कार्यदक्षताको लेखापरीक्षण गरी बेरुजु औँल्याउँदै प्रतिवेदन बुझाउँछ; CIAA ले अख्तियार दुरुपयोग/भ्रष्टाचार अनुसन्धान गरी विशेष अदालतमा मुद्दा दायर गर्छ",
      "OAG ले विशेष अदालतमा मुद्दा चलाउँछ र CIAA ले लेखापरीक्षण गर्छ",
      "दुवै अर्थ मन्त्रालय मातहतका विभाग हुन्",
      "CIAA ले विदेशी एनजिओ मात्र हेर्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "Constitution Part 21 (CIAA, Art 238–239): investigates public office holders for corruption/improper conduct & prosecutes in Special Court. Part 22 (OAG, Art 240–241): independent public financial & performance audit reporting to President & Parliament (PAC).",
    explanationNe:
      "भाग २२ अनुसार महालेखापरीक्षकले लेखापरीक्षण र बेरुजु प्रतिवेदन दिन्छ; भाग २१ अनुसार अख्तियारले भ्रष्टाचार अनुसन्धान र अभियोजन गर्छ।",
    codeRef: "Constitution Part 21 (CIAA) vs Part 22 (OAG)",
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
      "Under Nepal's Environment Protection Act 2076 & Rules 2077, what separates when an engineering project needs a 'Brief Environmental Study (BES)', 'Initial Environmental Examination (IEE)', or full 'Environmental Impact Assessment (EIA)'?",
    questionNe:
      "नेपालको वातावरण संरक्षण ऐन २०७६ र नियमावली २०७७ अनुसार निर्माण आयोजनामा संक्षिप्त वातावरणीय अध्ययन (BES), प्रारम्भिक वातावरणीय परीक्षण (IEE) र वातावरणीय प्रभाव मूल्याङ्कन (EIA) कुन आधारमा छुट्टिन्छन्?",
    optionsEn: [
      "Strictly by project scale, threshold criteria, & ecological sensitivity (Schedules 1, 2, 3 — e.g. Protected Areas trigger stricter EIA), with EIA approved by Federal Ministry of Forests & Environment whereas BES/IEE often clear at sectoral/provincial/local agency level",
      "Solely by whether the contractor holds Class 'A' vs Class 'D' construction license",
      "Only EIA applies to private hotels while public highways & hydro dams are completely exempt",
      "IEE is legally stricter and requires more public hearings than a full EIA",
    ],
    optionsNe: [
      "नियमावलीको अनुसूची १, २, र ३ अनुसार आयोजनाको परिमाण, सीमा र संवेदनशील क्षेत्रका आधारमा (EIA वन तथा वातावरण मन्त्रालयबाट र BES/IEE सम्बन्धित क्षेत्रगत/प्रदेश/स्थानीय निकायबाट स्वीकृत हुन्छन्)",
      "ठेकेदारको क वा घ श्रेणी लाइसेन्सका आधारमा मात्र",
      "सरकारी सडक र जलविद्युतमा वातावरणीय अध्ययन चाहिँदैन",
      "IEE कानुनी रूपमा पूर्ण EIA भन्दा कडा हुन्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "EP Act 2076 introduced the 3-tier screen (BES / IEE / EIA via Schedules 1–3) aligning federal, provincial & local authority by physical size (e.g., road length, MW capacity, protected forest proximity).",
    explanationNe:
      "वातावरण संरक्षण नियमावली २०७७ को अनुसूची १-३ ले क्षमता/लम्बाइ र निकुञ्ज क्षेत्रको दूरीअनुसार BES, IEE वा EIA अनिवार्य गरी स्वीकृति तह तोकेको छ।",
    codeRef: "Environment Protection Act 2076 & Rules 2077",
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
      "In Nepal's disaster risk governance (DRRM Act 2074 / विपद् जोखिम न्यूनीकरण तथा व्यवस्थापन ऐन), why was the institutional framework shifted away from pure post-disaster relief toward a multi-tier DRRM Council + NDRRMA?",
    questionNe:
      "नेपालको विपद् जोखिम न्यूनीकरण तथा व्यवस्थापन ऐन २०७४ ले पुरानो दैवी प्रकोप उद्धार ऐन २०३९ लाई विस्थापित गरी बहु-तह संरचना र NDRRMA स्थापना गर्नुको मुख्य सैद्धान्तिक मोड के हो?",
    optionsEn: [
      "Shifted from reactive post-disaster relief ONLY to full disaster-cycle risk governance — encompassing pre-disaster mitigation, land-use zoning, resilient building code enforcement, preparedness, and localized provincial/municipal emergency funds",
      "Centralized all local municipal relief funds strictly under the Ministry of Foreign Affairs",
      "Eliminated Ward-level disaster committees and placed all local roads under military command",
      "Suspended National Building Code enforcement during post-earthquake reconstruction",
    ],
    optionsNe: [
      "विपद् आइसकेपछिको प्रतिक्रियात्मक राहतमा मात्र सीमित नराखी पूर्वतयारी, जोखिम न्यूनीकरण, भू-उपयोग योजना, सुरक्षित भवन संहिता र प्रदेश/स्थानीय कोषसहितको पूर्ण चक्र प्रणालीमा लैजान",
      "स्थानीय विपद् कोष परराष्ट्र मन्त्रालयमा केन्द्रीकृत गर्न",
      "वडास्तरका समिति पूर्णतः खारेज गर्न",
      "पुनर्निर्माणमा भवन संहिता निलम्बन गर्न",
    ],
    correctIndex: 0,
    explanationEn:
      "The 1982 Natural Calamity Act treated disasters purely as post-event relief. The 2074 DRRM Act aligns with Sendai Framework: holistic prevention/mitigation (NBC enforcement, slope stabilization), NDRRMA executive agency, plus Provincial/Local DRRM committees.",
    explanationNe:
      "२०३९ को ऐन केवल घटनापछिको राहतमा सीमित थियो; २०७४ को ऐनले पूर्वतयारी, जोखिम न्यूनीकरण, भवन संहिता र तीनै तहको जिम्मेवारी समेटेको छ।",
    codeRef: "DRRM Act 2074 Risk Governance",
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
      "Under Nepal's federalism, what distinguishes an 'Urban Infrastructure / Smart City' vs 'Integrated Settlement (एकीकृत बस्ती)' policy in hill provinces like Gandaki & Koshi?",
    questionNe:
      "गण्डकी र कोशी जस्ता पहाडी प्रदेशहरूमा 'एकीकृत बस्ती विकास' (Integrated Settlement) नीति र छरिएका ग्रामीण आवासबीचको मुख्य योजनागत कारण के हो?",
    optionsEn: [
      "Scattered hill hamlets make per-capita road, piped water, school, health & grid infrastructure prohibitively costly and landslide-exposed; planned integrated settlements cluster housing on geologically safe terrain with shared municipal lifelines",
      "Integrated settlements intentionally prohibit all road connectivity and piped drinking water",
      "Scattered single-home plots on 45° phyllite ridges reduce municipal utility costs by half",
      "Integrated settlements convert agricultural rice plains inside Koshi directly into open quarries",
    ],
    optionsNe: [
      "छरिएका पहाडी बस्तीमा प्रतिव्यक्ति सडक, खानेपानी, बिजुली र विद्यालय लागत अत्यधिक महँगो र पहिरो जोखिमयुक्त हुने हुँदा भूगर्भीय रूपमा सुरक्षित स्थानमा साझा पूर्वाधारसहित बस्ती एकीकृत गरिन्छ",
      "सडक र खानेपानी सुविधा निषेध गर्न बनाइन्छ",
      "४५° भिरालोमा छरिएका घरले लागत आधा घटाउँछन्",
      "कृषि भूमिमा खानी सञ्चालन गर्न बनाइन्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "Hill topography fragments services and exposes isolated houses to landslides. Integrated settlements consolidate households onto hazard-mapped stable sites, cutting unit engineering infrastructure cost and improving emergency resilience.",
    explanationNe:
      "पहाडी छरपस्ट बस्तीमा सेवा पुर्‍याउन महँगो र असुरक्षित हुने भएकाले जोखिम नक्साङ्कन भएको सुरक्षित स्थानमा एकीकृत पूर्वाधार विकास गरिन्छ।",
    codeRef: "National Urban Development Strategy Nepal",
  },

  // 11. PUBLIC MANAGEMENT: PROCUREMENT, BHRASTACHAR, STHANIYA BUDGET, WODA PAT, BYABASTHAPAN (14)
  {
    subjectSlug: "public-procurement",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "pm",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Under PPA 2063 / PPR 2064, distinguish the exact legal purpose of 'Letter of Intent (आशय पत्र / LOI)' vs 'Letter of Acceptance (बोलपत्र स्वीकृति पत्र / LoA)' during public contract award:",
    questionNe:
      "सार्वजनिक खरिद ऐन २०६३ अनुसार ठेक्का दिँदा जारी गरिने 'आशय पत्र' (LOI) र 'बोलपत्र स्वीकृति पत्र' (LoA) बीचको ठोस कानुनी भिन्नता के हो?",
    optionsEn: [
      "LOI is issued FIRST to ALL participating bidders announcing who is intended to be selected (giving aggrieved losers a mandatory cooling-off/review challenge window BEFORE award); LoA comes AFTER that window passes cleanly, obligating the selected bidder to furnish Performance Security & sign the contract",
      "LoA is sent to losing bidders to forfeit their Bid Security before opening technical proposals",
      "LOI binds the contractor immediately to start trench excavation even before Performance Security is submitted",
      "LOI and LoA are banned in NCB works contracts and used strictly for direct office stationery purchases",
    ],
    optionsNe: [
      "LOI सबै बोलपत्रदातालाई छनोटको आशय जनाउन पहिले दिइन्छ जसले असन्तुष्ट पक्षलाई पुनरावलोकन/उजुरी गर्ने वैधानिक म्याद दिन्छ; त्यो म्याद बिना उजुरी सकिएपछि मात्र छानिएकालाई LoA दिई कार्यसम्पादन जमानत र सम्झौता गर्न बोलाइन्छ",
      "LoA पराजित बोलपत्रदाताको जमानत जफत गर्न पठाइन्छ",
      "LOI पाएपछि जमानत नराखी काम सुरु गर्नैपर्छ",
      "राष्ट्रिय बोलपत्रमा LOI प्रयोग हुँदैन",
    ],
    correctIndex: 0,
    explanationEn:
      "PPA Sec 27: First notify ALL bidders with 7-day Letter of Intent (transparency & Section 47 complaint right). Only if no stay/complaint overturns selection does the entity issue binding Letter of Acceptance requiring Performance Security & contract signing within 15 days.",
    explanationNe:
      "दफा २७ अनुसार उजुरी/पारदर्शिताका लागि पहिले सबैलाई ७ दिने आशय पत्र (LOI) दिइन्छ; उजुरी नपरेमा वा खारेज भएमा मात्र छनोट भएको ठेकेदारलाई जमानत ल्याएर १५ दिनभित्र सम्झौता गर्न स्वीकृति पत्र (LoA) दिइन्छ।",
    codeRef: "PPA 2063 Sec 27 Award Sequence",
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
      "When can a Public Entity procure works/services through a 'Users' Committee / Consumers' Group (उपभोक्ता समिति)' under PPA 2063 & PPR 2064, AND what strict prohibition applies to it?",
    questionNe:
      "सार्वजनिक खरिद ऐन/नियमावली अनुसार 'उपभोक्ता समिति' (Users' Committee) मार्फत काम गराउँदा लागू हुने कडा कानुनी बन्देज (Prohibition) के हो?",
    optionsEn: [
      "Permitted for simple labor-intensive community-benefiting local works without heavy complex equipment within prescribed threshold; the Users' Committee is STRICTLY PROHIBITED from subcontracting the work to a commercial contractor",
      "Users' Committees are obligated to employ heavy tunnel-boring machinery and subcontract 100% to Class 'A' contractors",
      "Users' Committees require 50% higher Bid Security and International Competitive Bidding notice",
      "Only federal ministries can form Users' Committees whereas Municipalities are forbidden",
    ],
    optionsNe: [
      "जटिल मेसिन नचाहिने जनसहभागितामूलक र समुदाय लाभान्वित स्थानीय काम तोकिएको सीमाभित्र गराउन पाइन्छ; तर उपभोक्ता समितिले उक्त काम ठेकेदारलाई उप-ठेक्का (Subcontract) दिन सख्त निषेध छ",
      "उपभोक्ता समितिले १००% काम 'क' वर्गको ठेकेदारलाई दिनुपर्छ",
      "उपभोक्ता समितिले अन्तर्राष्ट्रिय बोलपत्र निकाल्नुपर्छ",
      "स्थानीय तहले उपभोक्ता समिति गठन गर्न पाउँदैन",
    ],
    correctIndex: 0,
    explanationEn:
      "PPA Sec 44 / PPR Rule 97 allows non-complex community-benefiting works via Users' Committees (with mandatory community contribution & zero commercial profit markup), strictly banning subcontracting to private contractors!",
    explanationNe:
      "दफा ४४ र नियम ९७ अनुसार जटिल प्रविधि नचाहिने काम मात्र उपभोक्ता समितिबाट गराउन मिल्छ र ठेकेदारलाई काम जिम्मा लगाउन पूर्णतः निषेध छ।",
    codeRef: "PPA 2063 Sec 44 Users Committee Rules",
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
      "Under PPA 2063 / PPR 2064, why is 'Splitting a Procurement Package (टुक्र्याएर खरिद गर्नु)' into smaller batches to stay under Direct Purchase or Sealed Quotation monetary ceilings a statutory offense?",
    questionNe:
      "सार्वजनिक खरिद ऐन २०६३ अनुसार एउटै प्रकृतिको निर्माण/खरिद कार्यलाई 'टुक्र्याएर' (Splitting) सिलबन्दी वा सोझै खरिद सीमाभित्र पार्नु किन गैरकानुनी मानिन्छ?",
    optionsEn: [
      "Because PPA Sec 8(2) explicitly prohibits splitting procurement to avoid open competition / higher procurement methods, treating artificial fragmentation as corrupt procurement evasion",
      "Because splitting packages doubles the mandatory Bid Security deposited by bidders",
      "Because small packages force mandatory International Competitive Bidding inside municipal wards",
      "Splitting is mandatory whenever two engineers inspect the same construction site",
    ],
    optionsNe: [
      "ऐनको दफा ८(२) ले खुला प्रतिस्पर्धा छल्ने उद्देश्यले खरिद टुक्र्याउन स्पष्ट प्रतिबन्ध लगाएको हुँदा यस्तो कार्य खरिद कानुन उल्लङ्घन र अख्तियारयोग्य कसुर मानिन्छ",
      "टुक्र्याउँदा बोलपत्र जमानत दोब्बर लाग्छ",
      "सानो प्याकेजमा अन्तर्राष्ट्रिय बोलपत्र अनिवार्य हुन्छ",
      "एउटै साइटमा दुई इन्जिनियर भए टुक्र्याउनैपर्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "PPA Sec 8(2): Public entities MUST NOT divide a procurement with intent to avoid higher competitive thresholds (e.g., breaking one road into multiple small direct/quotation packages to bypass NCB bidding).",
    explanationNe:
      "दफा ८(२) अनुसार माथिल्लो प्रतिस्पर्धात्मक विधि छल्ने नियतले एउटै कामलाई टुक्र्याएर सिलबन्दी वा कोटेसनमा सीमित गर्न सख्त मनाही छ।",
    codeRef: "PPA 2063 Sec 8(2) Anti-Splitting Rule",
  },
  {
    subjectSlug: "public-procurement",
    province: "both",
    level: "4th",
    paper: "paper1",
    sectionBucket: "pm",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "What is the fundamental distinction between 'Bid Security (बोलपत्र जमानत)' vs 'Performance Security (कार्यसम्पादन जमानत)' vs 'Retention Money (धरौटी रकम)' in civil contracts?",
    questionNe:
      "निर्माण ठेक्कामा 'बोलपत्र जमानत' (Bid Security), 'कार्यसम्पादन जमानत' (Performance Security) र 'रिटेन्सन मनी/धरौटी' (Retention Money) बीचको कार्यगत भिन्नता के हो?",
    optionsEn: [
      "Bid Security guards against bidder withdrawal/refusal to sign BEFORE contract; Performance Security guards proper execution DURING contract; Retention Money (withheld from running bills) safeguards defect rectification across the Defect Liability Period (DLP)",
      "Bid Security is withheld from monthly running bills after concrete pouring finishes",
      "Retention Money is deposited strictly by losing bidders before opening envelopes",
      "Performance Security covers ONLY office stationery loss inside the employer's department",
    ],
    optionsNe: [
      "बोलपत्र जमानतले सम्झौताअघिको फिर्ता/अस्वीकार रोक्छ; कार्यसम्पादन जमानतले ठेक्का अवधिमा कामको सुनिश्चितता गर्छ; रनिङ बिलबाट काटिने रिटेन्सन धरौटीले त्रुटि सच्याउने अवधि (DLP) सम्म गुणस्तर जोगाउँछ",
      "बोलपत्र जमानत मासिक बिलबाट काटिन्छ",
      "रिटेन्सन मनी हारेका बोलपत्रदाताले जम्मा गर्छन्",
      "कार्यसम्पादन जमानत केवल स्टेसनरीका लागि हो",
    ],
    correctIndex: 0,
    explanationEn:
      "Three distinct risk shields across time: Pre-contract (Bid Security) → Active execution (Performance Security, returned after completion/DLP trigger) → Post-completion DLP defect insurance (Retention Money deducted from IPCs).",
    explanationNe:
      "सम्झौताअघि बोलपत्र जमानत, कार्यकालमा कार्यसम्पादन जमानत र काम सकेपछिको त्रुटि सच्याउने अवधि (DLP) सुरक्षाका लागि रनिङ बिलबाट धरौटी (Retention) काटिन्छ।",
    codeRef: "PPA 2063 & FIDIC Contract Securities",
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
      "Under Prevention of Corruption Act 2059 (Sec 20 — Illegal Acquisition of Property / अकुत सम्पत्ति), how does the BURDEN OF PROOF operate differently from ordinary criminal law?",
    questionNe:
      "भ्रष्टाचार निवारण ऐन २०५९ को दफा २० (गैरकानुनी सम्पत्ति आर्जन / अकुत सम्पत्ति) को मुद्दामा प्रमाणको भार (Burden of Proof) सामान्य फौजदारी कानुनभन्दा कसरी फरक हुन्छ?",
    optionsEn: [
      "Once prosecution establishes assets disproportionate to known lawful income, the BURDEN OF PROOF shifts onto the accused public servant to prove legitimate sources of that wealth (Reverse Onus)",
      "The accused public servant stays completely silent and faces zero obligation to explain mismatched bank assets",
      "Property accumulated inside spouse or relatives' names is strictly immune from Section 20 confiscation",
      "Only retired judges, never engineers or overseers, fall under Section 20 asset scrutiny",
    ],
    optionsNe: [
      "अभियोजन पक्षले वैध आयसँग अमिल्दो सम्पत्ति देखाएपछि सो सम्पत्तिको वैध स्रोत प्रमाणित गर्ने प्रमाणको भार आरोपित राष्ट्रसेवकमाथि नै सर्छ (Reverse Onus)",
      "आरोपित राष्ट्रसेवकले सम्पत्तिको स्रोत देखाउनु पर्दैन",
      "श्रीमती वा नातेदारको नाममा राखेको सम्पत्ति दफा २० बाट पूर्ण मुक्त हुन्छ",
      "इन्जिनियर वा ओभरसियरमा दफा २० लागू हुँदैन",
    ],
    correctIndex: 0,
    explanationEn:
      "Sec 20 creates reverse onus: if a public servant possesses incompatible lifestyle/property (including benami/family holdings without plausible lawful origin), failure by the accused to prove valid source leads to conviction & confiscation.",
    explanationNe:
      "दफा २० अनुसार अमिल्दो सम्पत्ति देखिएमा त्यसको वैध स्रोत पुष्टि गर्ने जिम्मेवारी स्वयं राष्ट्रसेवकको हुन्छ (परिवारको नाममा भए पनि जफत हुन सक्छ)।",
    codeRef: "Prevention of Corruption Act 2059 Sec 20",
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
      "Under Prevention of Corruption Act 2059 Sec 8(4), what specific engineering misconduct constitutes punishable 'Corruption in Construction/Supply Quality & Measurement'?",
    questionNe:
      "भ्रष्टाचार निवारण ऐन २०५९ को दफा ८ बमोजिम निर्माण कार्यमा इन्जिनियर वा प्राविधिक कर्मचारी संलग्न कुन कार्य दण्डनीय भ्रष्टाचार मानिन्छ?",
    optionsEn: [
      "Certifying sub-standard/unexecuted construction works, inflating Measurement Book quantities, altering approved specifications without authority, or submitting fake lab quality test reports with mala fide intent",
      "Rejecting defective brick batches that fail IS compressive strength standards",
      "Ordering contractor to remove honeycombed RCC columns and recast at contractor's own cost",
      "Recommending deduction in Running Bill for uncompleted road sub-base sections",
    ],
    optionsNe: [
      "बदनियतपूर्वक कमसल वा हुँदै नभएको काम प्रमाणित गर्नु, नापी किताबमा बढी परिमाण चढाउनु, अख्तियारी बिना स्पेसिफिकेसन बदल्नु वा झुटो ल्याब रिपोर्ट पास गर्नु",
      "कमसल इँटा अस्वीकृत गर्नु",
      "हनीकम्ब भएको कोलम भत्काएर ठेकेदारकै खर्चमा पुनः ढलान गर्न लगाउनु",
      "नभएको कामको रनिङ बिल कट्टा गर्नु",
    ],
    correctIndex: 0,
    explanationEn:
      "Sec 8 penalizes public officials & contractors who knowingly certify non-compliant quality, fake measurements/MB entries, or manipulate specifications/lab reports causing unlawful loss to public property.",
    explanationNe:
      "दफा ८ ले कमसल सामग्री/निर्माण प्रमाणित गर्ने, झुटो नापी चढाउने वा बदनियतपूर्वक नभएको कामको भुक्तानी सिफारिस गर्ने प्राविधिक र ठेकेदार दुवैलाई कैद/जरिवाना तोकेको छ।",
    codeRef: "Prevention of Corruption Act 2059 Sec 8",
  },
  {
    subjectSlug: "bhrastachar",
    province: "both",
    level: "5th",
    paper: "paper1",
    sectionBucket: "pm",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "What distinguishes 'Judicial/Criminal Corruption Prosecution (CIAA → Special Court)' from 'Internal Departmental Disciplinary Action (निजामती सेवा ऐन)' against a 5th/4th level engineer?",
    questionNe:
      "प्राविधिक कर्मचारीमाथि लाग्ने 'भ्रष्टाचार मुद्दा (अख्तियार → विशेष अदालत)' र 'आन्तरिक विभागीय कारबाही (निजामती सेवा ऐन)' बीचको कानुनी भिन्नता के हो?",
    optionsEn: [
      "Criminal corruption targets corrupt mens rea/illicit gain/loss adjudicated in Special Court carrying imprisonment + disqualification; Departmental action enforces service discipline, absenteeism, negligence, or technical carelessness decided internally by administrative authority",
      "Receiving a minor departmental warning automatically immunizes a technical officer from CIAA corruption prosecution",
      "Departmental heads can sentence subordinates to 8 years prison under Civil Service Rules",
      "Special Court handles ONLY salary increment freezes while Ministries execute criminal jail terms",
    ],
    optionsNe: [
      "भ्रष्टाचार मुद्दा बदनियतपूर्वक गैरकानुनी लाभ/हानी पुर्‍याएकोमा विशेष अदालतबाट कैद/जरिवानासहित चल्छ; विभागीय कारबाही सेवा अनुशासन, लापरबाही वा आचरण उल्लङ्घनमा प्रशासनिक निकायबाट चलाइन्छ",
      "सामान्य विभागीय सचेत पाएमा अख्तियारले मुद्दा चलाउन पाउँदैन",
      "विभागीय प्रमुखले नै ८ वर्ष कैद तोक्न सक्छन्",
      "विशेष अदालतले तलब वृद्धि रोक्ने मात्र गर्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "Double liability tracks separate spheres: Civil Service Act/Regulations enforce administrative discipline (warning to dismissal); Prevention of Corruption Act prosecutes criminal corruption independently in Special Court.",
    explanationNe:
      "आचरण र सेवा अनुशासनका विषय विभागीय कारबाहीमा पर्छन् भने बदनियत र गैरकानुनी आर्थिक लाभ/क्षतिमा विशेष अदालतमा भ्रष्टाचार मुद्दा चल्छ।",
    codeRef: "Civil Service Discipline vs Corruption Act",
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
      "Compare the exact constitutional & fiscal roles of the FOUR Federal-to-Subnational Grants under the Intergovernmental Fiscal Management Act 2074:",
    questionNe:
      "अन्तर-सरकारी वित्त व्यवस्थापन ऐन २०७४ अनुसार संघबाट प्रदेश र स्थानीय तहमा जाने ४ प्रकारका अनुदानहरूबीचको ठोस कार्यात्मक अन्तर के हो?",
    optionsEn: [
      "Fiscal Equalization Grant (unconditional formula-based based on expenditure need & revenue capacity); Conditional Grant (earmarked strictly for specific projects/programs); Complementary/Matching Grant (co-funded capital infrastructure); Special Grant (targeted backwardness/disaster uplift)",
      "Conditional Grant can be spent freely by Ward Chairs on non-budgeted festivals without Federal guidelines",
      "Fiscal Equalization Grant requires 50% matching cash from the Municipality before release",
      "Special Grant and Revenue Sharing VAT are legally identical unconditional funds",
    ],
    optionsNe: [
      "वित्तीय समानीकरण (आवश्यकता र राजस्व क्षमताका आधारमा निःशर्त); सशर्त (तोकिएकै कार्यक्रममा खर्च गर्नुपर्ने); समपूरक (पूर्वाधारमा लागत साझेदारी); विशेष (अति पिछडिएको/विपद्/विशेष विकास लक्षित)",
      "सशर्त अनुदान वडा अध्यक्षले जुनसुकै उत्सवमा खर्च गर्न पाउँछन्",
      "समानीकरण अनुदान पाउन स्थानीय तहले ५०% नगद थप्नैपर्छ",
      "विशेष अनुदान र VAT राजस्व बाँडफाँड एउटै हुन्",
    ],
    correctIndex: 0,
    explanationEn:
      "NNRFC recommends Fiscal Equalization (unconditional autonomy); Conditional comes tied to national/sectoral programs (teachers/health/specific roads); Matching (Samapurak) requires local co-financing on infrastructure; Special addresses deep disparities/emergencies.",
    explanationNe:
      "समानीकरण अनुदान स्थानीय प्राथमिकतामा खर्च हुन्छ; सशर्त तोकिएको काममा मात्र; समपूरक लागत साझेदारीमा पूर्वाधारमा र विशेष लक्षित उत्थानमा प्रयोग हुन्छ।",
    codeRef: "IGFM Act 2074 Four Grant Types",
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
      "Under LGOA 2074, why CANNOT a Mayor or Rural Municipality Chairperson unilaterally modify line-item capital project budgets AFTER the Municipal/Village Assembly passes the Annual Budget without returning to the Assembly (or authorized virement ceiling)?",
    questionNe:
      "स्थानीय सरकार सञ्चालन ऐन २०७४ अनुसार नगर/गाउँ सभाले वार्षिक बजेट पारित गरिसकेपछि प्रमुख/अध्यक्षले एकलौटी रूपमा योजनाको बजेट किन रकमान्तर वा परिवर्तन गर्न पाउँदैनन्?",
    optionsEn: [
      "Under 'No Taxation & Spending without Assembly Appropriation', Executive expenditure power derives strictly from Assembly-approved Appropriation Act; unauthorized off-budget shifts constitute illegal expenditure / OAG beruju",
      "Because all local budgets must be re-approved line-by-line by the Federal President each month",
      "Only Ward Secretaries possess constitutional power to revise municipal capital budgets unilaterally",
      "Municipal Assemblies hold purely symbolic power with zero control over executive expenditure",
    ],
    optionsNe: [
      "सभाबाट विनियोजन ऐन स्वीकृत भएपछि मात्र खर्च गर्ने वैधानिक अख्तियारी प्राप्त हुने हुँदा अख्तियारी बिनाको रकमान्तर अवैध खर्च र महालेखा बेरुजु बन्छ",
      "हरेक महिना राष्ट्रपतिबाट पुनः स्वीकृति लिनुपर्ने भएकाले",
      "वडा सचिवले मात्र एकलौटी बजेट बदल्न पाउने भएकाले",
      "सभाले केवल सल्लाह मात्र दिने भएकाले",
    ],
    correctIndex: 0,
    explanationEn:
      "Local legislative supremacy requires Assembly budget appropriation; Executive (Mayor/CAO) can exercise virement ONLY strictly within percentages/conditions delegated inside the approved Appropriation Act.",
    explanationNe:
      "सभाले पारित गरेको विनियोजन ऐनले तोकेको सीमाभन्दा बाहिर कार्यपालिकाले मनपरी बजेट सार्न पाउँदैन; अन्यथा बेरुजु र अवैध खर्च ठहरिन्छ।",
    codeRef: "LGOA 2074 Fiscal Accountability",
  },
  {
    subjectSlug: "woda-pat",
    province: "both",
    level: "both",
    paper: "paper1",
    sectionBucket: "pm",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Under Good Governance (Management and Operation) Act 2064 (Sec 25) and Rules 2065, what happens legally if an official deliberately denies or delays a service listed in the Citizen Charter (नागरिक वडापत्र) without valid reason?",
    questionNe:
      "सुशासन (व्यवस्थापन तथा सञ्चालन) ऐन २०६४ (दफा २५) अनुसार कर्मचारीले मनासिब कारण बिना नागरिक वडापत्रमा तोकिएको सेवा नदिएमा वा ढिलाइ गरेमा के कानुनी परिणाम हुन्छ?",
    optionsEn: [
      "Such refusal/delay is actionable misconduct incurring departmental punishment AND liability to compensate the aggrieved citizen for direct loss caused by the intentional failure",
      "Citizen Charter is purely an unenforceable decorative welcome board with zero legal accountability",
      "Aggrieved citizens must sue the Municipality directly before the International Court of Justice",
      "Only federal federal-secretariat staff are covered; local Municipalities and Wards are exempt from Citizen Charters",
    ],
    optionsNe: [
      "मनासिब कारण बिना सेवा रोकेमा सम्बन्धित कर्मचारीमाथि विभागीय कारबाही हुनुका साथै सेवाग्राहीलाई परेको हानीनोक्सानीको क्षतिपूर्ति भराउने कानुनी व्यवस्था छ",
      "नागरिक वडापत्र केवल सजावटको सूचना पाटी मात्र हो",
      "अन्तर्राष्ट्रिय अदालतमा मुद्दा हाल्नुपर्छ",
      "स्थानीय तहका वडा कार्यालयमा वडापत्र अनिवार्य छैन",
    ],
    correctIndex: 0,
    explanationEn:
      "Good Governance Act Sec 25 mandates visible Citizen Charters detailing service steps, time, fee, responsible officer & grievance officer — making unjustifiable non-delivery punishable & compensable (Compensation Citizen Charter).",
    explanationNe:
      "सुशासन ऐन दफा २५ ले नागरिक वडापत्रलाई बाध्यकारी बनाउँदै बदनियतपूर्ण सेवा ढिलाइमा विभागीय सजाय र क्षतिपूर्तिको व्यवस्था गरेको छ।",
    codeRef: "Good Governance Act 2064 Sec 25",
  },
  {
    subjectSlug: "woda-pat",
    province: "both",
    level: "4th",
    paper: "paper1",
    sectionBucket: "pm",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "In Nepal municipal Ward engineering administration (4th/5th level), distinguish 'Building Permit (नक्सा पास / Construction Approval)' from 'Completion Certificate (निर्माण सम्पन्न प्रमाणपत्र)' under LGOA 2074:",
    questionNe:
      "स्थानीय सरकार सञ्चालन ऐन २०७४ अनुसार घर निर्माण प्रक्रियामा 'नक्सा पास इजाजत' र 'निर्माण सम्पन्न प्रमाणपत्र' बीचको कानुनी तथा प्राविधिक सम्बन्ध के हो?",
    optionsEn: [
      "Building Permit authorizes starting construction strictly per approved structural/bylaw drawings (plinth tie-beam check at stage 1); Completion Certificate is granted ONLY AFTER post-construction site inspection verifies full conformity with approved drawings & setbacks, enabling utility hookups/collateral use",
      "Completion Certificate is issued BEFORE excavation begins so contractors can mortgage vacant land",
      "Building setbacks and FAR/ground-coverage checks apply ONLY after the roof slab is cast",
      "Ward Committees cannot require NBC compliance for private houses inside urban municipalities",
    ],
    optionsNe: [
      "नक्सा पासले स्वीकृत मापदण्ड/डिजाइन अनुसार निर्माण थाल्ने (पहिले प्लिन्थ तहसम्म र पछि माथि) अनुमति दिन्छ; निर्माण सम्पन्न प्रमाणपत्र काम सकिएपछि साइट जाँच गरी सेटब्याक र नक्साअनुसार ठिक पाइए मात्र दिइन्छ",
      "जग खन्नुअघि नै निर्माण सम्पन्न प्रमाणपत्र दिइन्छ",
      "सेटब्याक र FAR छत ढलानपछि मात्र हेरिन्छ",
      "निजी घरमा भवन संहिता लागू हुँदैन",
    ],
    correctIndex: 0,
    explanationEn:
      "LGOA 2074 Sec 27–39: Two-stage building regulation (DPC/plinth verification → superstructure permit → final inspection for Completion Certificate). Without Completion Certificate, permanent utility & municipal compliance remain uncertified.",
    explanationNe:
      "ऐनको दफा २७–३९ अनुसार प्लिन्थ जाँचसहित नक्सा पास र निर्माण सकिएपछि मात्र फिल्ड प्रमाणीकरण गरेर निर्माण सम्पन्न प्रमाणपत्र दिइन्छ।",
    codeRef: "LGOA 2074 Building Permit & Compliance",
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
      "In Nepal Government office procedure, why must a 'Tippani (टिप्पणी र आदेश)' initiate at the lowest operational desk and travel UPWARD through hierarchy, and what violates official Tippani ethics?",
    questionNe:
      "नेपालको सरकारी कार्यालय व्यवस्थापनमा 'टिप्पणी र आदेश' किन तल्लो कार्यस्थल फाँटबाट उठेर क्रमशः माथि जानुपर्छ र टिप्पणी लेखनमा कुन कार्य आचारसंहिता विपरीत मानिन्छ?",
    optionsEn: [
      "Lower desk verifies facts, laws, budget & records objectively upward so the decision-maker sees complete factual context; omitting unfavorable legal provisions, altering signed notes, or bypassing intermediary channels without written reason violates Tippani rules",
      "Tippani must always conceal budget constraints so higher officers approve projects faster",
      "Every Tippani decision is drafted first by the Minister and mailed downward to clerks for signature",
      "Subordinate staff may write only personal opinions without citing any Act, Rule, or file reference",
    ],
    optionsNe: [
      "तल्लो फाँटले तथ्य, प्रमाण, बजेट र कानुनी व्यवस्था वस्तुनिष्ठ रूपमा प्रस्तुत गरी माथिल्लो अधिकारीलाई निर्णय गर्न सहज बनाउँछ; प्रतिकूल कानुन लुकाउनु, हस्ताक्षरित टिप्पणी केरमेट गर्नु वा अकारण तह नाघ्नु अनुचित मानिन्छ",
      "माथिल्ला अधिकारीले छिटो पास गरून् भनेर बजेट अभाव लुकाउनुपर्छ",
      "टिप्पणी सधैँ मन्त्रीबाट सुरु भई तल आउँछ",
      "कानुन वा फाइल सन्दर्भ नराखी व्यक्तिगत भावना मात्र लेख्नुपर्छ",
    ],
    correctIndex: 0,
    explanationEn:
      "Tippani connects factual records at working level to statutory decision-makers above, establishing clear administrative audit trail. Presenting selective/biased facts or omitting contradicting rules breaches civil service ethics.",
    explanationNe:
      "टिप्पणीले फाइलको तथ्य र कानुनी आधार माथिसम्म पुर्‍याउँछ; प्रतिकूल कानुन/बजेट लुकाउनु वा प्रमाण बिना सिफारिस गर्नु पदीय दुरुपयोग मानिन्छ।",
    codeRef: "Office Management Tippani Procedure",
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
      "Under administrative management theory (Fayol / Gulick / Nepal Civil Service), contrast 'Span of Control' vs 'Unity of Command', and explain why 'Dual Supervision' breaks field engineering execution:",
    questionNe:
      "प्रशासनिक व्यवस्थापनमा 'नियन्त्रणको क्षेत्र' (Span of Control) र 'आदेशको एकता' (Unity of Command) बीचको भिन्नता के हो र फिल्डमा 'दोहोरो आदेश' ले काम किन बिगार्छ?",
    optionsEn: [
      "Span of Control defines how many subordinates one supervisor can manage effectively (vertical pyramid depth); Unity of Command mandates each employee receives orders from ONE boss only — dual conflicting technical/administrative bosses breed confusion and evasion of responsibility",
      "Unity of Command forces one engineer to report simultaneously to three different bosses",
      "Span of Control requires every site overseer to supervise at least 500 uncoordinated contractors",
      "Unity of Command abolishes written technical specifications during bridge supervision",
    ],
    optionsNe: [
      "नियन्त्रणको क्षेत्रले एक प्रमुखले कति मातहत हेर्न सक्छ भन्ने तोक्छ भने आदेशको एकताले एक कर्मचारीले एकै प्रमुखबाट मात्र आदेश पाउनुपर्छ भन्छ — दोहोरो आदेशले भ्रम र जिम्मेवारी पन्छाउने प्रवृत्ति जन्माउँछ",
      "आदेशको एकताले एकैसाथ तीन बोसलाई रिपोर्ट गर्न भन्छ",
      "एक ओभरसियरले ५०० ठेकेदार हेर्नैपर्ने नियम हो",
      "पुल निर्माणमा प्राविधिक मापदण्ड हटाउँछ",
    ],
    correctIndex: 0,
    explanationEn:
      "Fayol's Unity of Command prevents conflicting instructions and blame-shifting. Narrow vs Wide Span of Control trades close technical supervision against organizational hierarchy layers.",
    explanationNe:
      "दोहोरो कमान्ड हुँदा कामदारले कसको मान्ने अन्योल हुन्छ र गल्तीमा दोष पन्छाइन्छ; तसर्थ आदेशको एकता र सन्तुलित नियन्त्रण क्षेत्र अपरिहार्य हुन्छ।",
    codeRef: "Public Administration & Management Principles",
  },
  {
    subjectSlug: "byabasthapan",
    province: "both",
    level: "5th",
    paper: "paper1",
    sectionBucket: "pm",
    difficulty: "hard",
    sourceTag: "ppsc_pattern",
    questionEn:
      "Under Nepal's Right to Information (RTI) Act 2064 (सूचनाको हक सम्बन्धी ऐन), which engineering/procurement file category CANNOT be withheld indefinitely under secrecy, AND which narrow exception justifies temporary confidentiality?",
    questionNe:
      "सूचनाको हक सम्बन्धी ऐन २०६४ अनुसार कुन सार्वजनिक निर्माण सूचना सधैँ गोप्य राख्न मिल्दैन र कुन संकीर्ण अपवादमा मात्र अस्थायी गोपनीयता राख्न मिल्छ?",
    optionsEn: [
      "Awarded contracts, cost estimates, BOQs, quality lab results & payments are public information (cannot hide); ONLY confidential bid-evaluation deliberations BEFORE final award decision or national security/sovereignty exceptions qualify for temporary restriction",
      "Winning contractors' quoted BOQ unit rates remain top state secrets for 50 years after final payment",
      "Every Municipal Ward road estimate is constitutionally exempt from RTI disclosure",
      "Information Officers face zero personal fine for refusing RTI requests without legal justification",
    ],
    optionsNe: [
      "ठेक्का सम्झौता, लागत अनुमान, BOQ र भुक्तानी विवरण सार्वजनिक सूचना हुन्; केवल अन्तिम निर्णय हुनुअघिको बोलपत्र मूल्याङ्कन प्रक्रिया र ऐनको दफा ३(३) का संवेदनशील विषय मात्र अस्थायी रूपमा रोक्न सकिन्छ",
      "ठेक्काको BOQ दर ५० वर्षसम्म गोप्य राखिन्छ",
      "स्थानीय तहका सडक इस्टिमेट RTI बाट पूर्ण मुक्त छन्",
      "सूचना नदिए सूचना अधिकारीलाई कुनै जरिवाना हुँदैन",
    ],
    correctIndex: 0,
    explanationEn:
      "RTI Act Sec 3(3) lists only 5 narrow exemptions (sovereignty, investigation secrecy, economic/trade confidentiality before award, social harmony, personal privacy). Cost estimates, awarded BOQs, and audits MUST be proactively disclosed.",
    explanationNe:
      "ऐनको दफा ३(३) का ५ संकीर्ण अपवाद (जस्तै निर्णयअघि बोलपत्र मूल्याङ्कन गोपनीयता) बाहेक लागत अनुमान र सम्झौता रकम सार्वजनिक हुनैपर्छ।",
    codeRef: "Right to Information Act 2064",
  },
];

export const QUESTIONS_BRUTAL_HARD: ObjectiveQuestionSeed[] = shuffleQuestionBatch(
  RAW_BRUTAL_HARD,
  false
) as ObjectiveQuestionSeed[];
