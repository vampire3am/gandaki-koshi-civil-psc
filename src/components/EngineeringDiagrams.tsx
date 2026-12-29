import React from "react";

export function EngineeringDiagrams({ subjectSlug }: { subjectSlug: string }) {
  if (subjectSlug === "drawing") {
    return (
      <div className="grid gap-6 md:grid-cols-2">
        <figure className="rounded-lg border border-[#cfc7b8] bg-[#faf8f3] p-4">
          <figcaption className="text-xs font-mono uppercase tracking-wider text-[#4a5560] mb-3">
            Fig 1 · First Angle vs Third Angle Projection (ISO / IS 15021)
          </figcaption>
          <svg
            viewBox="0 0 420 170"
            className="w-full h-auto text-[#1c2329]"
            fill="none"
          >
            {/* 1st Angle */}
            <rect x="8" y="10" width="194" height="150" rx="4" stroke="#cfc7b8" />
            <text x="20" y="30" fontSize="11" fontWeight="700" fill="#135e66">
              FIRST ANGLE (NEPAL / ISO)
            </text>
            {/* Frustum */}
            <polygon points="35,75 85,62 85,112 35,99" stroke="#1c2329" strokeWidth="1.6" />
            <line x1="25" y1="87" x2="95" y2="87" stroke="#b44323" strokeDasharray="6 3 2 3" />
            {/* Concentric Circles on Right */}
            <circle cx="145" cy="87" r="25" stroke="#1c2329" strokeWidth="1.6" />
            <circle cx="145" cy="87" r="12" stroke="#1c2329" strokeWidth="1.4" />
            <line x1="112" y1="87" x2="178" y2="87" stroke="#b44323" strokeDasharray="6 3 2 3" />
            <line x1="145" y1="54" x2="145" y2="120" stroke="#b44323" strokeDasharray="6 3 2 3" />
            <text x="20" y="146" fontSize="10" fill="#4a5560">
              Top View sits BELOW Front View
            </text>

            {/* 3rd Angle */}
            <rect x="218" y="10" width="194" height="150" rx="4" stroke="#cfc7b8" />
            <text x="230" y="30" fontSize="11" fontWeight="700" fill="#b44323">
              THIRD ANGLE (US / ANSI)
            </text>
            <circle cx="265" cy="87" r="25" stroke="#1c2329" strokeWidth="1.6" />
            <circle cx="265" cy="87" r="12" stroke="#1c2329" strokeWidth="1.4" />
            <line x1="232" y1="87" x2="298" y2="87" stroke="#135e66" strokeDasharray="6 3 2 3" />
            <line x1="265" y1="54" x2="265" y2="120" stroke="#135e66" strokeDasharray="6 3 2 3" />
            <polygon points="325,75 375,62 375,112 325,99" stroke="#1c2329" strokeWidth="1.6" />
            <line x1="315" y1="87" x2="385" y2="87" stroke="#135e66" strokeDasharray="6 3 2 3" />
            <text x="230" y="146" fontSize="10" fill="#4a5560">
              Top View sits ABOVE Front View
            </text>
          </svg>
        </figure>

        <figure className="rounded-lg border border-[#cfc7b8] bg-[#faf8f3] p-4">
          <figcaption className="text-xs font-mono uppercase tracking-wider text-[#4a5560] mb-3">
            Fig 2 · Stepped Brick Foundation Section (4th &amp; 5th Level Paper II)
          </figcaption>
          <svg
            viewBox="0 0 420 170"
            className="w-full h-auto text-[#1c2329]"
            fill="none"
          >
            {/* Ground level */}
            <line x1="20" y1="56" x2="280" y2="56" stroke="#135e66" strokeWidth="1.5" />
            <text x="24" y="50" fontSize="10" fill="#135e66" fontWeight="600">GL</text>
            {/* Superstructure 230 */}
            <rect x="125" y="14" width="50" height="24" fill="#eae4d7" stroke="#1c2329" strokeWidth="1.5" />
            {/* 40mm DPC */}
            <rect x="115" y="38" width="70" height="7" fill="#b44323" />
            {/* Plinth */}
            <rect x="115" y="45" width="70" height="30" fill="#eae4d7" stroke="#1c2329" strokeWidth="1.5" />
            {/* Step 2 */}
            <rect x="98" y="75" width="104" height="22" fill="#eae4d7" stroke="#1c2329" strokeWidth="1.5" />
            {/* Step 1 */}
            <rect x="82" y="97" width="136" height="24" fill="#eae4d7" stroke="#1c2329" strokeWidth="1.5" />
            {/* Lean PCC Bed */}
            <rect x="65" y="121" width="170" height="22" fill="#d8d0c1" stroke="#1c2329" strokeWidth="1.5" />
            {/* Labels */}
            <text x="248" y="28" fontSize="10" fill="#1c2329">230 mm Wall</text>
            <text x="248" y="44" fontSize="10" fill="#b44323" fontWeight="700">40 mm DPC (1:1.5:3)</text>
            <text x="248" y="65" fontSize="10" fill="#1c2329">Plinth 345 mm</text>
            <text x="248" y="90" fontSize="10" fill="#1c2329">Step 2 (460 mm)</text>
            <text x="248" y="113" fontSize="10" fill="#1c2329">Step 1 (690 mm)</text>
            <text x="248" y="136" fontSize="10" fill="#1c2329">PCC Bed 1:3:6 (900 mm)</text>
            <line x1="180" y1="25" x2="242" y2="25" stroke="#4a5560" strokeDasharray="2 2" />
            <line x1="188" y1="41" x2="242" y2="41" stroke="#b44323" strokeDasharray="2 2" />
            <line x1="238" y1="132" x2="242" y2="132" stroke="#4a5560" strokeDasharray="2 2" />
          </svg>
        </figure>
      </div>
    );
  }

  if (subjectSlug === "highway") {
    return (
      <figure className="rounded-lg border border-[#cfc7b8] bg-[#faf8f3] p-4">
        <figcaption className="text-xs font-mono uppercase tracking-wider text-[#4a5560] mb-3">
          Fig · Typical Hill Road Half-Cut Section (Gandaki / Koshi Mountain Terrain)
        </figcaption>
        <svg viewBox="0 0 560 175" className="w-full h-auto" fill="none">
          {/* Natural Hill Slope */}
          <path d="M25 22 L125 65 L125 130 L420 130 L535 168" stroke="#4a5560" strokeDasharray="4 3" />
          {/* Catch water drain */}
          <path d="M68 38 L78 48 L90 48 L96 42" stroke="#135e66" strokeWidth="1.8" />
          <text x="32" y="20" fontSize="10" fill="#135e66" fontWeight="700">Catch-water Drain</text>
          {/* Breast Wall */}
          <polygon points="125,65 142,65 152,130 125,130" fill="#d8d0c1" stroke="#1c2329" strokeWidth="1.5" />
          <text x="150" y="82" fontSize="10" fill="#1c2329" fontWeight="600">Breast Wall (Cut Side)</text>
          {/* Side Drain */}
          <path d="M152 130 L162 140 L176 140 L182 130" stroke="#135e66" strokeWidth="1.8" />
          <text x="154" y="158" fontSize="10" fill="#135e66">Side Drain</text>
          {/* Carriageway */}
          <line x1="182" y1="130" x2="355" y2="130" stroke="#1c2329" strokeWidth="3" />
          <text x="230" y="120" fontSize="10" fill="#1c2329" fontWeight="700">Carriageway + Camber (2.5%)</text>
          {/* Retaining Wall */}
          <polygon points="365,130 392,130 412,165 365,165" fill="#eae4d7" stroke="#b44323" strokeWidth="1.6" />
          <text x="415" y="148" fontSize="10" fill="#b44323" fontWeight="700">Retaining / Gabion Wall (Valley Side)</text>
          {/* Parapet */}
          <rect x="366" y="114" width="12" height="16" fill="#1c2329" />
          <text x="355" y="106" fontSize="10" fill="#1c2329">Parapet</text>
        </svg>
      </figure>
    );
  }

  if (subjectSlug === "water-supply") {
    return (
      <figure className="rounded-lg border border-[#cfc7b8] bg-[#faf8f3] p-4">
        <figcaption className="text-xs font-mono uppercase tracking-wider text-[#4a5560] mb-3">
          Fig · Rural Hill Gravity Water Supply Profile (Intake → BPT → RVT → Tapstand)
        </figcaption>
        <svg viewBox="0 0 560 150" className="w-full h-auto" fill="none">
          {/* Hill Profile */}
          <path d="M20 30 Q140 50 220 82 T390 105 T540 132" stroke="#cfc7b8" strokeWidth="1.5" />
          {/* Intake */}
          <rect x="30" y="20" width="44" height="24" fill="#e0eeef" stroke="#135e66" strokeWidth="1.6" />
          <text x="34" y="36" fontSize="9.5" fontWeight="700" fill="#135e66">INTAKE</text>
          {/* BPT */}
          <rect x="175" y="58" width="44" height="24" fill="#f6ead6" stroke="#b44323" strokeWidth="1.6" />
          <text x="186" y="74" fontSize="9.5" fontWeight="700" fill="#b44323">BPT</text>
          {/* RVT */}
          <rect x="330" y="84" width="54" height="26" fill="#e0eeef" stroke="#135e66" strokeWidth="1.6" />
          <text x="345" y="101" fontSize="9.5" fontWeight="700" fill="#135e66">RVT</text>
          {/* Tapstand */}
          <rect x="488" y="114" width="48" height="22" fill="#eae4d7" stroke="#1c2329" strokeWidth="1.6" />
          <text x="494" y="129" fontSize="9" fontWeight="700" fill="#1c2329">TAP</text>
          {/* Pipe Line */}
          <path d="M74 34 L175 70 M219 72 L330 98 M384 100 L488 125" stroke="#135e66" strokeWidth="2.2" />
          {/* Air Valve */}
          <circle cx="122" cy="51" r="4" fill="#b44323" />
          <text x="102" y="42" fontSize="9" fill="#b44323">Air Valve</text>
        </svg>
      </figure>
    );
  }

  return null;
}
