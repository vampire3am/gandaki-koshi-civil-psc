import type { StudyChapterSeed } from "./chapters-tech-part1";

export const CHAPTERS_TECH_PART2: StudyChapterSeed[] = [
  {
    subjectSlug: "mos",
    slug: "mos-sfd-bmd-bending-torsion-columns",
    titleEn: "Mechanics of Structures (MOS): Elastic Constants, SFD/BMD, Torsion & Columns",
    titleNe: "संरचना यान्त्रिकी (MOS): इलास्टिक कन्स्ट्यान्ट, SFD/BMD, बेन्डिङ र कोलम",
    levelTag: "both",
    overviewEn:
      "Covers stress-strain behavior, Hooke's law, E/G/K relations, shear force & bending moment diagrams, flexural/shear stresses, torsion, slope & deflection, Euler column buckling, and trusses.",
    overviewNe:
      "स्ट्रेस-स्ट्रेन, हुकको नियम, E/G/K सम्बन्ध, SFD र BMD, बेन्डिङ र सियर स्ट्रेस, टोर्सन, डिफ्लेक्सन र युलर बक्लिङ।",
    keyConcepts: [
      {
        headingEn: "Elastic Constants & Principal Stresses",
        headingNe: "इलास्टिक कन्स्ट्यान्ट र प्रिन्सिपल स्ट्रेस",
        bodyEn:
          "E = 2G(1 + μ) = 3K(1 − 2μ); E = 9KG / (3K + G). Poisson's ratio μ ranges from 0 to 0.5 for engineering materials (steel ~0.30, concrete ~0.15–0.20, cork 0, rubber 0.5). Maximum shear stress τmax = (σ₁ − σ₂)/2.",
        bodyNe:
          "मुख्य सम्बन्ध: E = 2G(1+μ) = 3K(1−2μ) र E = 9KG/(3K+G)। स्टिलको लागि प्वाइसन अनुपात μ ≈ ०.३० र कंक्रिटमा ०.१५–०.२० हुन्छ।",
      },
      {
        headingEn: "SFD, BMD & Bending Equation",
        headingNe: "SFD, BMD र बेन्डिङ समीकरण",
        bodyEn:
          "dV/dx = −w; dM/dx = V. Point of contraflexure is where Bending Moment changes sign (M = 0). Maximum BM occurs where SF = 0 or changes sign. Flexural formula: M/I = σ/y = E/R. For rectangular section, τmax = 1.5·τavg; for circular section, τmax = (4/3)·τavg.",
        bodyNe:
          "जहाँ सियर फोर्स शून्य हुन्छ त्यहाँ बेन्डिङ मोमेन्ट अधिकतम हुन्छ। मोमेन्टले चिह्न फेर्ने बिन्दुलाई Point of Contraflexure भनिन्छ। आयताकार खण्डमा τmax = 1.5·τavg हुन्छ।",
      },
      {
        headingEn: "Deflection & Euler's Buckling Load",
        headingNe: "डिफ्लेक्सन र युलरको बक्लिङ भार",
        bodyEn:
          "Simply supported beam UDL w: max BM = wL²/8, max deflection = 5wL⁴/(384EI). Cantilever tip point load P: max BM = PL, max deflection = PL³/(3EI). Euler crippling load Pe = π²EI / Le² where Le = L (both hinged), 0.5L (both fixed), 2L (one fixed one free), L/√2 (fixed-hinged).",
        bodyNe:
          "सिम्पली सपोर्टेड बिममा UDL हुँदा अधिकतम डिफ्लेक्सन 5wL⁴/(384EI) हुन्छ। दुवै छेउ हिन्ज भएको कोलममा प्रभावकारी लम्बाइ Le = L र एक छेउ फिक्स्ड अर्को खुला हुँदा Le = 2L हुन्छ।",
      },
    ],
    formulas: [
      {
        name: "Elastic Constants Relation",
        expression: "E = 2G(1 + μ) = 3K(1 − 2μ);  E = 9KG / (3K + G)",
        variables: "E = Young's, G = Shear, K = Bulk modulus, μ = Poisson's ratio",
        notes: "Valid for homogeneous, isotropic, linearly elastic materials",
      },
      {
        name: "Torsion Equation (Circular Shaft)",
        expression: "T / J = τ / R = G·θ / L",
        variables: "J = πD⁴/32 polar moment of inertia, θ = angle of twist",
        notes: "Power P = 2πNT / 60",
      },
      {
        name: "Euler Buckling Load",
        expression: "Pe = π² · E · Imin / Le²",
        variables: "Le = effective length based on end conditions",
        notes: "Slenderness ratio λ = Le / rmin",
      },
    ],
    codesAndStandards: [
      {
        code: "Structural Analysis Standard",
        clause: "Determinacy & Trusses",
        summaryEn:
          "Statically determinate pin-jointed plane truss: m + r = 2j (where m = members, r = support reactions, j = joints). For simple statically determinate truss r = 3, m = 2j − 3.",
        summaryNe:
          "सामान्य पिन-ज्वाइन्ट ट्रस स्ट्याटिकल्ली डिटरमिनेट हुन m = 2j − 3 हुनुपर्छ।",
      },
    ],
    comparisonTable: {
      title: "Standard Bending Moment & Deflection Cases",
      headers: ["Beam & Loading", "Max BM", "Max Deflection"],
      rows: [
        ["Cantilever with tip load W", "W·L", "W·L³ / (3·E·I)"],
        ["Cantilever with UDL w", "w·L² / 2", "w·L⁴ / (8·E·I)"],
        ["Simply Supported center load W", "W·L / 4", "W·L³ / (48·E·I)"],
        ["Simply Supported full UDL w", "w·L² / 8", "5·w·L⁴ / (384·E·I)"],
      ],
    },
    workedExamples: [
      {
        question:
          "A simply supported beam of span 4 m carries a central point load of 20 kN. Find max bending moment and max shear force.",
        solutionSteps: [
          "Reactions RA = RB = 20 / 2 = 10 kN",
          "Max Shear Force = 10 kN",
          "Max Bending Moment at center = W·L / 4 = (20 × 4) / 4 = 20 kN·m",
        ],
        answer: "Max SF = 10 kN, Max BM = 20 kN·m",
      },
    ],
    examTips: [
      "Section modulus Z of rectangle = bd²/6; of circle = πd³/32.",
      "Shear stress at neutral axis is maximum for rectangle/circle, whereas bending stress is ZERO at neutral axis.",
      "Middle-third rule: eccentricity e ≤ B/6 keeps base completely under compression (no tension).",
    ],
    sortOrder: 8,
  },
  {
    subjectSlug: "estimate",
    slug: "estimate-rate-analysis-valuation-nepal",
    titleEn: "Estimating, Costing & Valuation: Norms, Rate Analysis, BBS & MB",
    titleNe: "लागत अनुमान तथा मूल्याङ्कन: दर विश्लेषण, BBS, मूल्याङ्कन र नापी किताब",
    levelTag: "both",
    overviewEn:
      "Covers units of measurement, Long-Wall/Short-Wall & Centerline methods, earthwork volume (Prismoidal & Trapezoidal), Nepal DoR/DUDBC rate analysis norms, bar bending schedule, valuation, and running bills.",
    overviewNe:
      "नाप एकाइ, सेन्टरलाइन र लामो-छोटो पर्खाल विधि, नेपाल सरकारको दर विश्लेषण नर्म्स, बार बेन्डिङ सेड्युल (BBS), मूल्याङ्कन र नापी किताब।",
    keyConcepts: [
      {
        headingEn: "Methods of Quantity Take-off & Units",
        headingNe: "परिमाण निकाल्ने विधि र एकाइ",
        bodyEn:
          "Long-wall / Short-wall (PWD) method: Long-wall length = Center-to-center + Breadth; Short-wall length = Center-to-center − Breadth. Centerline method multiplies total centerline length by width and depth (deduct half-width per T-junction). Earthwork, brickwork (>10 cm), concrete, and stone masonry are measured in m³; plastering, painting, DPC, and formwork in m²; skirting, cornice, and pipes in running meters (rm); steel reinforcement in kg or MT.",
        bodyNe:
          "माटो खन्ने, गारो, ढलान m³ मा; प्लास्टर, डीपीसी, फर्मवर्क, पेन्टिङ m² मा; रड केजी/मेट्रिक टनमा; पाइप र स्कर्टीङ रनिङ मिटरमा नापिन्छ।",
      },
      {
        headingEn: "Nepal Government Norms & Material Dry Volumes",
        headingNe: "नेपाल सरकारको दर विश्लेषण नर्म्स र सुक्खा आयतन",
        bodyEn:
          "For 1 m³ wet concrete, dry volume = 1.52 to 1.54 m³ (52–54% bulking/voids). For 1 m³ brick masonry (~500 standard bricks in India / ~530–560 Nepal local bricks with mortar), dry mortar required ≈ 0.25–0.30 m³ (1.30–1.33× wet mortar for plaster). Overhead & Contractor profit in Nepal DoR/DUDBC Norms = 15%.",
        bodyNe:
          "१ घन मिटर भिजा कंक्रिटका लागि १.५४ घन मिटर सुक्खा सामग्री चाहिन्छ। दर विश्लेषणमा ठेकेदारको ओभरहेड र मुनाफा १५% जोडिन्छ।",
      },
      {
        headingEn: "Bar Bending Schedule, Valuation & Measurement Book (MB)",
        headingNe: "BBS, मूल्याङ्कन र नापी किताब (MB)",
        bodyEn:
          "Unit weight of steel bar = D² / 162.2 kg/m (D in mm). Straight-line depreciation = (C − S)/n; Sinking fund factor = i / [(1+i)^n − 1]; Year's Purchase YP = 100 / r. All contractor payments are recorded in the Measurement Book (MB) and paid via Running Account (RA) bills with 5% retention money.",
        bodyNe:
          "डन्डीको तौल (kg/m) = D² / 162.2 (जहाँ D मि.मी. मा)। भुक्तानी नापी किताब (MB) को आधारमा रनिङ बिलबाट ५% धरौटी कट्टा गरी गरिन्छ।",
      },
    ],
    formulas: [
      {
        name: "Unit Weight of Reinforcing Steel",
        expression: "w = D² / 162.2 (kg/m)",
        variables: "D = bar diameter in mm",
        notes: "12 mm ≈ 0.89 kg/m; 16 mm ≈ 1.58 kg/m; 20 mm ≈ 2.47 kg/m",
      },
      {
        name: "Earthwork Volume (Prismoidal Formula)",
        expression: "V = (L / 3) · [A₁ + Aₙ + 4·(Even Areas) + 2·(Odd Areas)]",
        variables: "L = interval between cross-sections",
        notes: "More accurate than Trapezoidal formula V = (L/2)[A₁ + Aₙ + 2·ΣA_mid]",
      },
      {
        name: "Plinth Area & Contingencies",
        expression: "Detailed Estimate + 3–5% Contingencies + 2% Work-charged Est. + 13% VAT",
        variables: "Used for total administrative approval (AA) cost",
        notes: "Plinth area estimate is approximate; detailed estimate is item-rate accurate",
      },
    ],
    codesAndStandards: [
      {
        code: "DoR / DUDBC Standard Norms (Nepal)",
        clause: "Rate Analysis & MB",
        summaryEn:
          "Standard 15% contractor overhead/profit on labor + material + equipment; 13% VAT added at bottom of BOQ summary.",
        summaryNe:
          "सरकारी नर्म्स अनुसार १५% ठेकेदार ओभरहेड र BOQ को अन्त्यमा १३% मूल्य अभिवृद्धि कर (VAT) जोडिन्छ।",
      },
    ],
    comparisonTable: {
      title: "Standard Deduction Rules in Masonry & Plastering",
      headers: ["Opening Size", "Brick / Stone Masonry", "Plastering (Both Faces)"],
      rows: [
        ["Area ≤ 0.1 m²", "No deduction", "No deduction"],
        ["0.1 m² < Area ≤ 0.5 m²", "Full opening deducted", "No deduction (jambs balance)"],
        ["0.5 m² < Area ≤ 3.0 m²", "Full opening deducted", "Deduct 1 face only"],
        ["Area > 3.0 m²", "Full opening deducted", "Deduct both faces, add jambs/sills"],
      ],
    },
    workedExamples: [
      {
        question:
          "Calculate bags of cement required for 10 m³ of M20 (1:1.5:3) PCC concrete.",
        solutionSteps: [
          "Dry volume for 10 m³ wet concrete = 10 × 1.54 = 15.4 m³",
          "Sum of proportions = 1 + 1.5 + 3 = 5.5",
          "Volume of cement = 15.4 × (1 / 5.5) = 2.80 m³",
          "Number of 50 kg bags (1 bag = 0.0347 m³) = 2.80 / 0.0347 ≈ 80.7 -> 81 bags",
        ],
        answer: "81 bags of cement",
      },
    ],
    examTips: [
      "90° hook allowance in BBS = 9d (or 10d for 135° seismic hook per NBC 205); 180° U-hook = 9d per side.",
      "Earnest money / Bid Security ≈ 2–3% of estimated cost; Performance security = 5% of contract price (plus extra if bid < 15% below estimate).",
      "Scrap value is ~10% of original cost; Salvage value is end-of-life utility value without dismantling.",
    ],
    sortOrder: 9,
  },
  {
    subjectSlug: "highway",
    slug: "highway-nrs2070-geometric-pavement",
    titleEn: "Highway Engineering: NRS 2070, Geometric Design, Pavement & Hill Roads",
    titleNe: "सडक इन्जिनियरिङ: नेपाल सडक मापदण्ड २०७०, जियोमेट्रिक र पेभमेन्ट डिजाइन",
    levelTag: "both",
    overviewEn:
      "Covers Nepal Road Standard 2070 (NRS 2070) road hierarchy, sight distances (SSD/OSD), camber, super-elevation, transition curves, CBR flexible pavement, rigid pavement joints, hill roads, and drainage.",
    overviewNe:
      "नेपाल सडक मापदण्ड २०७० अनुसार सडक वर्गीकरण, SSD/OSD, क्याम्बर, सुपर-इलिभेसन, पेभमेन्ट डिजाइन र पहाडी सडक संरचना।",
    keyConcepts: [
      {
        headingEn: "Nepal Road Standard (NRS 2070) Classification",
        headingNe: "नेपाल सडक मापदण्ड २०७० वर्गीकरण",
        bodyEn:
          "Strategic Roads under NRS 2070: National Highway (NH), Feeder Road (FR), District Road (DR), Urban Road (UR). Design classes Class I to IV based on AADT/PCU and terrain (Plain, Rolling, Mountainous, Steep). Standard lane width = 3.5 m (2-lane 7.0 m), single lane = 3.75 m. Right of Way (ROW): National Highway 50 m (25 m either side), Feeder Road 30 m.",
        bodyNe:
          "NRS २०७० अनुसार राष्ट्रिय राजमार्गको Right of Way ५० मिटर (दायाँबायाँ २५–२५ मि.) र फिडर रोडको ३० मिटर हुन्छ। मानक लेन चौडाइ ३.५ मिटर हुन्छ।",
      },
      {
        headingEn: "Sight Distance, Camber & Super-elevation",
        headingNe: "साइट डिस्ट्यान्स, क्याम्बर र सुपर-इलिभेसन",
        bodyEn:
          "Stopping Sight Distance SSD = 0.278·V·t + V²/(254·(f ± 0.01n)) where reaction time t = 2.5 s (PIEV theory), longitudinal friction f = 0.35–0.40. Design super-elevation e = V²/(225·R) (assumes 75% speed & zero friction); max super-elevation in plain terrain = 7% (0.07), snow-bound hill roads = 10% (or 7% per NRS). Camber for bituminous concrete = 2.5%, WBM/gravel = 3–4%.",
        bodyNe:
          "SSD गणना गर्दा रिएक्सन समय t = २.५ सेकेन्ड लिइन्छ। डिजाइन सुपर-इलिभेसन e = V²/(225R) हुन्छ र समथरमा अधिकतम ७% सम्म राखिन्छ।",
      },
      {
        headingEn: "Pavements, Bitumen Tests & Hill Road Retaining Structures",
        headingNe: "पेभमेन्ट, बिटुमेन र पहाडी सडक सुरक्षा",
        bodyEn:
          "Flexible pavement (asphalt) transfers load grain-to-grain (low flexural strength); Rigid pavement (CC slab) transfers load by slab/beam action (Westergaard theory). Gabion walls, breast walls (cut side), retaining walls (valley side), catch-water drains, and hair-pin bends (min radius 15–20 m) are vital in Gandaki/Koshi hill highways.",
        bodyNe:
          "पहाडी सडकमा पहिरो रोक्न कट-साइडमा Breast Wall र भ्याली-साइडमा Retaining Wall तथा ग्याबियन वाल लगाइन्छ।",
      },
    ],
    formulas: [
      {
        name: "Equilibrium & Design Super-elevation",
        expression: "e + f = V² / (127·R);  Design e = V² / (225·R)",
        variables: "V in km/h, R = curve radius in m, f = 0.15 lateral friction",
        notes: "Check if e > emax (0.07); if so, restrict e = 0.07 and check f ≤ 0.15",
      },
      {
        name: "Extra Widening on Horizontal Curves",
        expression: "We = (n · l²) / (2 · R) + V / (9.5 · √R)",
        variables: "n = lanes, l = wheelbase (6.0–6.1 m), V in km/h",
        notes: "First term = mechanical widening; second = psychological widening",
      },
      {
        name: "Ruling Minimum Radius",
        expression: "Rmin = V² / [127 · (emax + f)]",
        variables: "emax = 0.07, f = 0.15",
        notes: "Maximum ruling gradient in mountainous terrain = 6–7%",
      },
    ],
    codesAndStandards: [
      {
        code: "NRS 2070 & DoR Standard Specs",
        clause: "Roadway Geometrics",
        summaryEn:
          "Spiral is the ideal horizontal transition curve; parabolic curve is preferred for vertical summit/valley curves.",
        summaryNe:
          "तेर्सो ट्रान्जिसन कर्भका लागि Spiral र ठाडो कर्भका लागि Parabolic (Square parabola) उत्कृष्ट मानिन्छ।",
      },
    ],
    comparisonTable: {
      title: "Flexible vs Rigid Highway Pavements",
      headers: ["Feature", "Flexible Pavement (Bituminous)", "Rigid Pavement (CC Slab)"],
      rows: [
        ["Load transfer", "Grain-to-grain through layers", "Slab bending action (flexural)"],
        ["Design basis", "CBR / Empirical / Mechanistic", "Westergaard modulus of subgrade reaction (k)"],
        ["Joints & Curing", "No expansion joints needed", "Requires expansion/contraction joints & 28d curing"],
        ["Initial cost vs Maintenance", "Lower initial, higher maintenance", "Higher initial, long life (~30 yrs)"],
      ],
    },
    workedExamples: [
      {
        question:
          "Calculate design super-elevation for a 2-lane hill highway curve of radius 100 m and design speed 50 km/h.",
        solutionSteps: [
          "Design e = V² / (225 × R) = 50² / (225 × 100) = 2500 / 22500 = 0.111 (11.1%)",
          "Since 0.111 > emax (0.07 or 0.10), restrict e = 0.07 (7%)",
          "Check lateral friction developed: f = V²/(127R) − e = 2500/12700 − 0.07 = 0.197 − 0.07 = 0.127 < 0.15 (SAFE)",
        ],
        answer: "Provide e = 7% (0.07), Safe",
      },
    ],
    examTips: [
      "Los Angeles Abrasion Test measures hardness/wear resistance of road aggregates.",
      "CBR test evaluates subgrade strength (2.5 mm and 5.0 mm penetration).",
      "Prime coat seals porous WBM base; Tack coat bonds existing bituminous surface to new asphalt overlay.",
    ],
    sortOrder: 10,
  },
  {
    subjectSlug: "irrigation",
    slug: "irrigation-duty-delta-canals-headworks",
    titleEn: "Irrigation Engineering: Duty-Delta, Canals, Headworks & Cross-Drainage",
    titleNe: "सिँचाइ इन्जिनियरिङ: ड्युटी-डेल्टा, नहर डिजाइन, हेडवर्क्स र क्रस-ड्रेनेज",
    levelTag: "both",
    overviewEn:
      "Covers soil-moisture constants, duty/delta/base period, Kennedy's & Lacey's regime canal theories, canal lining, diversion headworks (weir/barrage, silt excluder), cross-drainage works, and Nepal FMIS.",
    overviewNe:
      "ड्युटी, डेल्टा र बेस पिरियड, केनेडी र लेसीको नहर डिजाइन, ब्यारेज/वेयर, क्रस-ड्रेनेज (Aqueduct/Syphon) र नेपालको कृषक व्यवस्थित सिँचाइ।",
    keyConcepts: [
      {
        headingEn: "Duty, Delta & Crop Water Relationships",
        headingNe: "ड्युटी, डेल्टा र बालीको पानी आवश्यकता",
        bodyEn:
          "Duty (D) = area irrigated in hectares per cumec of continuous supply. Delta (Δ) = total depth of water required by crop during Base Period (B days). Fundamental equation: Δ = 8.64·B / D (meters). Kor watering is the first watering after crop grows a few cm (Kor period is most critical).",
        bodyNe:
          "मुख्य सम्बन्ध: Δ = 8.64·B / D (मिटरमा)। धान जस्तो बालीको ड्युटी कम (डेल्टा धेरै ~१२० से.मी.) र गहुँको ड्युटी धेरै (~३७.५ से.मी. डेल्टा) हुन्छ।",
      },
      {
        headingEn: "Alluvial Canal Design: Kennedy vs Lacey",
        headingNe: "नहर डिजाइन: केनेडी र लेसी सिद्धान्त",
        bodyEn:
          "Kennedy assumed silt is kept in suspension by eddies from bed only: critical velocity Vo = 0.55·m·y^(0.64) (uses Kutter's/Manning's formula, requires trial-and-error B/y). Lacey assumed eddies arise from wetted perimeter (bed + sides), introduces silt factor f = 1.76·√d_mm, regime velocity V = (Q·f² / 140)^(1/6), wetted perimeter P = 4.75·√Q.",
        bodyNe:
          "लेसीको सिद्धान्तमा वेटेड पेरिमिटर P = 4.75·√Q र सिल्ट फ्याक्टर f = 1.76·√d हुन्छ।",
      },
      {
        headingEn: "Diversion Headworks & Cross-Drainage Works",
        headingNe: "हेडवर्क्स र क्रस-ड्रेनेज संरचना",
        bodyEn:
          "Barrage uses adjustable gates for ponding (less afflux, costlier); Weir relies on raised crest (higher afflux). Cross-drainage: Aqueduct (canal OVER drain, drain HFL below canal bed); Syphon Aqueduct (canal over drain, drain HFL above canal bed); Superpassage (drain OVER canal); Level Crossing (canal & drain at same level).",
        bodyNe:
          "नहर माथि र खोला तल भए Aqueduct (र उल्टो खोला माथि भए Superpassage) भनिन्छ। खोलाको पानीको सतह नहरको भुइँभन्दा माथि भएमा Syphon Aqueduct बनाइन्छ।",
      },
    ],
    formulas: [
      {
        name: "Duty - Delta - Base Period Relation",
        expression: "Δ = 8.64 · B / D  (meters)",
        variables: "B = base period (days), D = duty (ha/cumec), Δ = delta (m)",
        notes: "If Δ is in cm, Δ = 864·B / D",
      },
      {
        name: "Lacey's Regime Equations",
        expression: "f = 1.76·√d;  P = 4.75·√Q;  R = 2.5·V²/f;  S = f^(5/3) / (3340·Q^(1/6))",
        variables: "d = mean sediment size (mm), Q = discharge (m³/s)",
        notes: "Scour depth R = 0.473·(Q/f)^(1/3) near bridges/piers",
      },
    ],
    codesAndStandards: [
      {
        code: "DoI (Dept of Irrigation) Nepal",
        clause: "Canal Lining & Hill FMIS",
        summaryEn:
          "Canal lining reduces seepage losses by 60–80%, prevents waterlogging, increases velocity, and reduces cross-section area.",
        summaryNe:
          "नहर लाइनिङले पानी चुहावट ६०–८०% घटाउँछ र सिँचित क्षेत्रफल बढाउँछ।",
      },
    ],
    comparisonTable: {
      title: "Cross-Drainage Structures Selection Matrix",
      headers: ["Structure", "Relative Elevation", "Drain HFL vs Canal Bed"],
      rows: [
        ["Aqueduct", "Canal OVER Drainage", "Drain HFL well below canal bed"],
        ["Syphon Aqueduct", "Canal OVER Drainage", "Drain HFL above canal bed (uplift check)"],
        ["Superpassage", "Drainage OVER Canal", "Canal FSL below drainage trough"],
        ["Canal Syphon", "Drainage OVER Canal", "Canal runs under pressure below drain"],
      ],
    },
    workedExamples: [
      {
        question:
          "If rice requires a total water depth (delta) of 120 cm during a base period of 120 days, find the duty of water.",
        solutionSteps: [
          "Δ = 120 cm = 1.20 m, B = 120 days",
          "D = 8.64 × B / Δ = (8.64 × 120) / 1.20",
          "D = 864 ha/cumec",
        ],
        answer: "864 hectares/cumec",
      },
    ],
    examTips: [
      "Khosla's theory of exit gradient prevents piping failure beneath weirs on permeable foundations.",
      "GCA = Gross Command Area; CCA = Culturable Command Area (GCA − unculturable land); Intensity of irrigation = % of CCA irrigated.",
      "In Nepal, Farmer Managed Irrigation Systems (FMIS) cover ~70% of irrigated hill/terai command areas.",
    ],
    sortOrder: 11,
  },
  {
    subjectSlug: "water-supply",
    slug: "water-supply-sanitary-ndwqs2079",
    titleEn: "Water Supply & Sanitary: Demand, Treatment, Gravity Schemes & Sewerage",
    titleNe: "खानेपानी र सरसफाइ: माग प्रक्षेपण, शुद्धीकरण, ग्राभिटी प्रणाली र ढल",
    levelTag: "both",
    overviewEn:
      "Covers water demand, population forecasting, NDWQS 2079 water quality standards, hill gravity water supply (break-pressure tanks, air/washout valves), treatment processes, distribution layouts, and septic tanks.",
    overviewNe:
      "खानेपानी माग, जनसंख्या प्रक्षेपण, NDWQS २०७९ गुणस्तर मापदण्ड, पहाडी ग्राभिटी प्रणाली (BPT), फिल्ट्रेसन, क्लोरिनेसन र सेप्टिक ट्याङ्क।",
    keyConcepts: [
      {
        headingEn: "Water Demand & Population Forecasting",
        headingNe: "पानीको माग र जनसंख्या प्रक्षेपण",
        bodyEn:
          "Rural Nepal gravity schemes typically use 45–65 LPCD; urban municipal supply 100–135 LPCD (plus fire demand via Kuichling's formula Q = 3182√P L/min). Peak factor = 2.0–3.0 (typically 3.0 for small rural tapstands). Arithmetic increase suits old/stable towns; Geometric increase suits rapidly growing urban centers (Pokhara, Biratnagar, Itahari).",
        bodyNe:
          "नेपालको ग्रामीण खानेपानीमा सामान्यतया ४५–६५ लिटर प्रतिव्यक्ति प्रतिदिन र सहरी क्षेत्रमा १००–१३५ LPCD लिइन्छ। तीव्र वृद्धि हुने सहरमा Geometric Increase विधि उपयुक्त हुन्छ।",
      },
      {
        headingEn: "Water Quality (NDWQS 2079) & Treatment Train",
        headingNe: "पानीको गुणस्तर (NDWQS २०७९) र शुद्धीकरण",
        bodyEn:
          "NDWQS 2079 limits: pH 6.5–8.5, Turbidity ≤ 5 NTU, Total Hardness ≤ 500 mg/L, Iron ≤ 0.3 mg/L (3.0 max if no alternative), Arsenic ≤ 0.05 mg/L (WHO 0.01), Free Residual Chlorine 0.1–0.2 mg/L at tail end (or 0.2–0.5), E. coli = 0 CFU/100 mL. Treatment sequence: Screening → Plain Sedimentation → Coagulation (Alum) → Flocculation → Filtration (SSF/RSF) → Disinfection (Chlorination).",
        bodyNe:
          "NDWQS २०७९ अनुसार pH ६.५–८.५, टर्बिडिटी ≤ ५ NTU, आर्सेनिक ≤ ०.०५ mg/L, E. coli शून्य र क्लोरिन अवशेष ०.१–०.२ mg/L हुनुपर्छ।",
      },
      {
        headingEn: "Rural Hill Gravity Flow & Sanitary Engineering",
        headingNe: "पहाडी ग्राभिटी प्रणाली र ढल/सेप्टिक ट्याङ्क",
        bodyEn:
          "In hill gravity systems (Gandaki & Koshi hills), Break Pressure Tanks (BPT) reset static head to zero so HDPE pipes do not burst (>60–100 m head). Air release valves go at summits; washout (scour) valves at valleys. Minimum septic tank width = 750 mm, liquid depth 1.0–1.8 m, detention time 24–36 hrs, followed by soak pit. Self-cleansing velocity in sewers = 0.6–0.85 m/s.",
        bodyNe:
          "पहाडी प्रणालीमा पाइपमा चाप घटाउन Break Pressure Tank (BPT) राखिन्छ। उच्च बिन्दुमा Air Valve र खाल्डोमा Washout Valve राखिन्छ। सेप्टिक ट्याङ्कको न्यूनतम चौडाइ ७५० मि.मी. हुन्छ।",
      },
    ],
    formulas: [
      {
        name: "Arithmetic & Geometric Population Forecasting",
        expression: "Arithmetic: Pn = P₀ + n·x̄;  Geometric: Pn = P₀ · (1 + r/100)ⁿ",
        variables: "P₀ = base population, n = decades, x̄ = avg increase, r = growth rate %",
        notes: "Incremental increase adds n(n+1)/2 × ȳ to arithmetic formula",
      },
      {
        name: "BOD & Detention Time",
        expression: "Detention Time t = Volume (V) / Discharge (Q)",
        variables: "Plain sedimentation t = 4–8 hrs; Coagulation tank t = 2–4 hrs",
        notes: "Surface overflow rate SOR = Q / (B × L)",
      },
    ],
    codesAndStandards: [
      {
        code: "NDWQS 2079 (Nepal Drinking Water Quality Standard)",
        clause: "Microbial & Chemical Limits",
        summaryEn:
          "E. coli / Thermotolerant coliform must be 0 in 100 mL sample; Fluoride ≤ 1.5 mg/L; Nitrate ≤ 50 mg/L.",
        summaryNe:
          "इ-कोलाई र थर्मोटोलरेन्ट कोलिफर्म १०० मि.लि. पानीमा शून्य हुनुपर्छ।",
      },
    ],
    comparisonTable: {
      title: "Slow Sand Filter (SSF) vs Rapid Sand Filter (RSF)",
      headers: ["Parameter", "Slow Sand Filter (SSF)", "Rapid Sand Filter (RSF)"],
      rows: [
        ["Rate of filtration", "100–200 L/hr/m²", "3,000–6,000 L/hr/m²"],
        ["Effective sand size (D10)", "0.20–0.35 mm", "0.35–0.55 mm"],
        ["Cleaning method", "Scraping top 15–30 mm sand", "Backwashing (15–30 min)"],
        ["Bacterial removal", "98–99% (biological schmutzdecke)", "80–90% (requires chlorination)"],
      ],
    },
    workedExamples: [
      {
        question:
          "Design a rectangular sedimentation tank for 2.4 MLD (2,400 m³/day) with 4-hour detention time and depth 3.0 m (L = 3B).",
        solutionSteps: [
          "Volume required V = Q × t = 2400 × (4/24) = 400 m³",
          "Surface area A = V / Depth = 400 / 3.0 = 133.33 m²",
          "Since L = 3B: 3B² = 133.33 -> B² = 44.44 -> B ≈ 6.7 m, L ≈ 20.0 m",
        ],
        answer: "20.0 m × 6.7 m × 3.0 m (plus 0.5 m freeboard)",
      },
    ],
    examTips: [
      "Dead-end (tree) distribution is cheap for irregular rural roads; Grid-iron eliminates dead ends and allows isolation by sluice valves.",
      "pH < 7 is acidic (causes pipe corrosion); pH > 7 is alkaline.",
      "ODF = Open Defecation Free; Nepal was declared an ODF nation on 2076 Ashwin 13.",
    ],
    sortOrder: 12,
  },
  {
    subjectSlug: "drawing",
    slug: "drawing-orthographic-building-drafting",
    titleEn: "Engineering Drawing: Projections, Building Plans, Working Drawings & Scales",
    titleNe: "इन्जिनियरिङ ड्रइङ: प्रोजेक्सन, भवन प्लान-सेक्सन, स्केल र ड्राफ्टिङ नियम",
    levelTag: "4th",
    overviewEn:
      "Tailored strongly for 4th Level Assistant Sub-Civil Engineer Paper I & Paper II (Drawing + Technical) and 5th Level detailing: paper sizes, line types, orthographic 1st/3rd angle projections, building plans/sections, and road/canal cross-sections.",
    overviewNe:
      "चौथो तह सहायक सब-इन्जिनियरको लागि विशेष महत्वपूर्ण: ड्रइङ सिट साइज, लाइन प्रकार, फर्स्ट/थर्ड एङ्गल प्रोजेक्सन, भवनको प्लान-इलिभेसन-सेक्सन र स्केल।",
    keyConcepts: [
      {
        headingEn: "Drawing Sheets, Scales & Line Conventions",
        headingNe: "ड्रइङ सिट, स्केल र रेखाका नियम",
        bodyEn:
          "ISO 'A' series ratio is 1 : √2. A0 = 841×1189 mm (~1 m²), A1 = 594×841 mm, A2 = 420×594 mm, A3 = 297×420 mm, A4 = 210×297 mm. Title block sits at bottom-right (185×65 mm). Thick continuous line = visible outlines; dashed thin = hidden edges; chain thin = centerlines; chain thin with thick ends = cutting plane.",
        bodyNe:
          "A0 सिट ८४१×११८९ मि.मी. र A4 २१०×२९७ मि.मी. हुन्छ। ड्रइङको दायाँ तल Title Block राखिन्छ। ड्यास लाइनले नदेखिने (hidden) किनारा जनाउँछ।",
      },
      {
        headingEn: "First Angle vs Third Angle Projection",
        headingNe: "फर्स्ट एङ्गल र थर्ड एङ्गल प्रोजेक्सन",
        bodyEn:
          "In First Angle Projection (standard in Nepal/India/ISO): object lies in 1st quadrant (between observer and plane). Top View (Plan) goes BELOW Front View; Left Side View goes on the RIGHT of Front View. In Third Angle Projection (USA): Top View goes ABOVE Front View; Left Side View goes on the LEFT.",
        bodyNe:
          "नेपाल र ISO प्रणालीमा First Angle Projection प्रयोग गरिन्छ जहाँ Top View (Plan) सधैँ Front View को तल बन्छ र बायाँ दृश्य दायाँपट्टि राखिन्छ।",
      },
      {
        headingEn: "Building Plan, Elevation & Section Detailing",
        headingNe: "भवनको प्लान, इलिभेसन र सेक्सन",
        bodyEn:
          "Floor Plan is a horizontal section cut at window-sill height (~1.0–1.2 m above floor) looking downward (shows walls, door swings, windows, stairs). Section shows vertical slice through wall, foundation footing, plinth DPC, sill, lintel/chajja, slab, parapet, and roof waterproofing. Typical architectural scale = 1:50 or 1:100; structural detail = 1:10 or 1:20.",
        bodyNe:
          "भवनको प्लान झ्यालको सिल लेभल (करिब १.२ मि.) मा तेर्सो काटेर तलतिर हेर्दा बन्छ। सामान्य भवन ड्रइङ १:५० वा १:१०० स्केलमा बनाइन्छ।",
      },
    ],
    formulas: [
      {
        name: "Representative Fraction (RF) & Diagonal Scale",
        expression: "RF = Length on Drawing / Actual Length on Object (same units)",
        variables: "RF < 1 reducing scale (1:50); RF = 1 full size; RF > 1 enlarging",
        notes: "Plain scale reads 2 consecutive units; Diagonal scale reads 3 consecutive units",
      },
      {
        name: "Isometric Foreshortening Factor",
        expression: "Isometric length = 0.8165 × True length  (√(2/3))",
        variables: "Isometric axes are inclined at 120° to each other (30° to horizontal)",
        notes: "Isometric projection uses 0.8165 scale; Isometric view uses true 1:1 scale",
      },
    ],
    codesAndStandards: [
      {
        code: "IS 962 / SP 46:2003",
        clause: "Engineering Drawing Symbols",
        summaryEn:
          "Brickwork hatched at 45° double lines; Concrete shown by triangles + dots; Earth by alternating vertical/horizontal short strokes.",
        summaryNe:
          "इँटाको गारो ४५° दोहोरो धर्काले र कंक्रिट त्रिभुज तथा थोप्लाले संकेत गरिन्छ।",
      },
    ],
    comparisonTable: {
      title: "Standard Pencil Grades & Architectural Scales",
      headers: ["Application", "Pencil Grade", "Typical Scale"],
      rows: [
        ["Construction / Center / Dimension Lines", "2H or 3H (hard, thin)", "1:50 / 1:100 (Building Plan)"],
        ["Visible Object Outlines & Lettering", "HB or H (crisp dark)", "1:10 / 1:20 (Stair / Footing Detail)"],
        ["Site Plan & Road Alignment", "H / HB", "1:500 to 1:2000"],
      ],
    },
    workedExamples: [
      {
        question:
          "A room measures 4.5 m × 3.6 m. What are its dimensions in cm on a 1:50 scale floor plan?",
        solutionSteps: [
          "Scale RF = 1 / 50",
          "Drawing length = 450 cm / 50 = 9.0 cm",
          "Drawing width = 360 cm / 50 = 7.2 cm",
        ],
        answer: "9.0 cm × 7.2 cm",
      },
    ],
    examTips: [
      "45° hatching lines represent cut solid surfaces in sectional views.",
      "Door symbol shows arc of 90° indicating swing direction; Window W1, Door D1 tagged with schedule table.",
      "For 4th Level Paper II: always draw neat labeled freehand/scale sketches of stepped brick footing, lintel with chajja, septic tank, or hill road cross-section.",
    ],
    sortOrder: 13,
  },
  {
    subjectSlug: "geology",
    slug: "geology-himalayan-rocks-landslides",
    titleEn: "Engineering Geology: Rocks, Structures, Nepal Himalayan Tectonics & Landslides",
    titleNe: "इन्जिनियरिङ भूगर्भशास्त्र: चट्टान, फल्ट, नेपालको हिमाली भूगोल र पहिरो",
    levelTag: "both",
    overviewEn:
      "Covers mineral properties, igneous/sedimentary/metamorphic rocks, folds/faults/joints, Nepal's 5 physiographic geological zones (MFT/MBT/MCT), rock mass rating (RMR), landslide stabilization, and dam/tunnel geology.",
    overviewNe:
      "चट्टान वर्गीकरण, फोल्ड/फल्ट, नेपालको हिमाली भूगर्भीय क्षेत्र (MFT, MBT, MCT), रक मास क्लासिफिकेसन र पहिरो नियन्त्रण।",
    keyConcepts: [
      {
        headingEn: "Rocks & Mineral Identification",
        headingNe: "चट्टान र खनिज पहिचान",
        bodyEn:
          "Igneous (Granite, Basalt, Gabbro — massive, high strength), Sedimentary (Sandstone, Limestone, Shale — stratified, may dissolve/slake), Metamorphic (Quartzite from sandstone, Marble from limestone, Slate/Schist/Gneiss from shale/granite — foliation planes). Mohs hardness scale: Talc (1) to Quartz (7) to Diamond (10).",
        bodyNe:
          "बालुवा ढुङ्गा रूपान्तरित भई क्वार्टजाइट र चुनढुङ्गा रूपान्तरित भई मार्बल बन्छ। ग्रेनाइट र बेसाल्ट आग्नेय (Igneous) चट्टान हुन्।",
      },
      {
        headingEn: "Nepal Himalayan Thrust Zones & Structures",
        headingNe: "नेपालको हिमाली भूगर्भीय क्षेत्र र थ्रस्ट",
        bodyEn:
          "South to North belts separated by major faults: Terai → MFT (Main Frontal Thrust / HFT) → Siwaliks/Churia (weak sandstone/mudstone) → MBT (Main Boundary Thrust) → Lesser Himalaya (phyllite, slate, dolomite, quartzite — covers Pokhara/Gandaki & Koshi middle hills) → MCT (Main Central Thrust) → Higher Himalaya (gneiss, schist, granite) → STDS → Tibetan Tethys.",
        bodyNe:
          "दक्षिणबाट उत्तरतर्फ क्रमशः MFT (चुरे सीमा), MBT (महाभारत/लेसर हिमालय सीमा) र MCT (उच्च हिमालय सीमा) रहेका छन्। गण्डकी र कोशीका पहाडी सडकहरू लेसर हिमालय र चुरे क्षेत्रमा पर्दछन्।",
      },
      {
        headingEn: "Landslides, Dam Sites & Tunnel Alignment",
        headingNe: "पहिरो नियन्त्रण, बाँध र सुरुङ छनोट",
        bodyEn:
          "Dip slope (strata dipping parallel to hill slope) is highly unstable for road cuts and landslides; strata dipping INTO the hill (anti-dip) is stable. Dam sites prefer upstream-dipping beds (prevents uplift/sliding). Landslide mitigation combines subsurface drainage, bio-engineering (bamboo/broom grass), check dams, and anchored gabion/retaining walls.",
        bodyNe:
          "पहाडी भिरालो र चट्टानको झुकाव (Dip) एउटै दिशामा भएमा पहिरोको जोखिम उच्च हुन्छ। बाँध बनाउँदा चट्टानको तह पानीको बहाव विपरीत (Upstream dip) हुनु उत्तम मानिन्छ।",
      },
    ],
    formulas: [
      {
        name: "Rock Quality Designation (RQD)",
        expression: "RQD (%) = (Σ Length of core pieces ≥ 100 mm / Total core run length) × 100",
        variables: "Measured on NX size (54.7 mm) diamond drill core",
        notes: "RQD > 90% Excellent; 75–90% Good; 50–75% Fair; < 25% Very Poor",
      },
    ],
    codesAndStandards: [
      {
        code: "IS 13365 / Bieniawski RMR",
        clause: "Rock Mass Classification",
        summaryEn:
          "RMR sums 5 parameters (UCS, RQD, Joint spacing, Joint condition, Groundwater) minus joint orientation adjustment (0–100 scale).",
        summaryNe:
          "RMR प्रणालीले चट्टानको मजबुती, RQD, जोइन्ट दूरी र भूमिगत पानीका आधारमा ०–१०० अंक दिन्छ।",
      },
    ],
    comparisonTable: {
      title: "Metamorphic Equivalents Commonly Tested in PSC",
      headers: ["Parent Rock", "Type", "Metamorphic Rock"],
      rows: [
        ["Sandstone", "Sedimentary", "Quartzite"],
        ["Limestone", "Sedimentary", "Marble"],
        ["Shale / Mudstone", "Sedimentary", "Slate → Phyllite → Schist"],
        ["Granite", "Igneous", "Gneiss"],
      ],
    },
    workedExamples: [
      {
        question:
          "In a 1.5 m (1500 mm) NX drill core run, sound core pieces ≥ 100 mm measure 220, 180, 150, 310, 110 mm. Compute RQD and rock quality.",
        solutionSteps: [
          "Sum of pieces ≥ 100 mm = 220 + 180 + 150 + 310 + 110 = 970 mm",
          "RQD = (970 / 1500) × 100 = 64.7%",
          "50–75% falls in 'Fair' rock quality class.",
        ],
        answer: "RQD = 64.7% (Fair)",
      },
    ],
    examTips: [
      "Strike and Dip are always perpendicular (90°) to each other.",
      "Normal fault results from tension (hanging wall moves down); Reverse/Thrust fault results from compression (hanging wall moves up — like MBT/MCT).",
      "Siwalik (Churia) hills have youngest, poorly consolidated sandstone/mudstone causing severe flash erosion.",
    ],
    sortOrder: 14,
  },
];
