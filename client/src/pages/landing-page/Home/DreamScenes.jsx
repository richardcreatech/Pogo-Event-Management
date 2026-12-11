/* ------------------------------------------------------------------ *
 * PLACEHOLDER ILLUSTRATIONS (viewBox 0 0 1200 800).                    *
 * The head sits at (430,430) in both scenes.                           *
 * ------------------------------------------------------------------ */

const TAU = Math.PI * 2;

export const P_REALITY = {
  skin: "#a07e6c",
  hair: "#1f2230",
  phones: "#46567a",
  cup: "#7d8fb5",
  ink: "#0f1320",
};
export const P_DREAM = {
  skin: "#c98660",
  hair: "#17131f",
  phones: "#009ffd",
  cup: "#ffc857",
  ink: "#17131f",
};

/** Same character in both worlds (local coords, head radius 50). */
function Face({ mode, P }) {
  const sleep = mode === "sleep";
  return (
    <>
      <circle r="50" fill={P.skin} />
      <path
        d="M-50,-4 A50 50 0 0 1 50,-4 Q34 -34 0 -36 Q-34 -34 -50 -4Z"
        fill={P.hair}
      />
      <path d="M0,2 q-5,11 3,13" stroke="#000" strokeOpacity=".25" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {sleep ? (
        <>
          <path d="M10,-4 q8,7 16,0" stroke={P.ink} strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M-10,31 q10,-7 20,0" stroke={P.ink} strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="22" cy="14" r="7" fill="#e58a9a" opacity=".22" />
          <path d="M-34,-12 Q-6,-30 50,-14" stroke={P.ink} strokeWidth="3" fill="none" />
          <ellipse cx="-18" cy="-4" rx="15" ry="12" fill={P.ink} />
        </>
      ) : (
        <>
          <path d="M-28,-2 q9,-11 18,0" stroke={P.ink} strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M10,-2 q9,-11 18,0" stroke={P.ink} strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M-15,16 Q0,42 15,16Z" fill="#7a1f3d" stroke={P.ink} strokeWidth="3" strokeLinejoin="round" />
          <path d="M-7,27 Q0,22 7,27 Q0,34 -7,27Z" fill="#ff7aa5" />
          <circle cx="-30" cy="12" r="8" fill="#ff3d8b" opacity=".45" />
          <circle cx="30" cy="12" r="8" fill="#ff3d8b" opacity=".45" />
          {/* eye patch pushed up onto the forehead */}
          <path d="M-50,-20 Q0,-42 50,-20" stroke={P.ink} strokeWidth="3" fill="none" />
          <ellipse cx="-6" cy="-38" rx="15" ry="11" fill={P.ink} transform="rotate(-16 -6 -38)" />
        </>
      )}
      {/* headphones */}
      <path d="M-53,4 A53 58 0 0 1 53,4" stroke={P.phones} strokeWidth="8" fill="none" strokeLinecap="round" />
      <rect x="-62" y="-12" width="16" height="32" rx="7" fill={P.cup} stroke={P.ink} strokeWidth="2.5" />
      <rect x="46" y="-12" width="16" height="32" rx="7" fill={P.cup} stroke={P.ink} strokeWidth="2.5" />
    </>
  );
}

/* ====================== STATE 1: THE REALITY ====================== */
export function RealityScene() {
  const P = P_REALITY;
  return (
    <g>
      <rect width="1200" height="560" fill="#28344d" />
      {[...Array(10)].map((_, i) => (
        <rect key={i} x={i * 120 + 60} width="60" height="560" fill="#fff" opacity=".025" />
      ))}
      <rect y="560" width="1200" height="240" fill="#182033" />
      <rect y="552" width="1200" height="10" fill="#0f1524" opacity=".7" />

      {/* window + moon */}
      <rect x="820" y="90" width="230" height="280" rx="6" fill="#2f4168" stroke="#141b2e" strokeWidth="10" />
      <circle cx="930" cy="190" r="46" fill="#dbe4f2" />
      <circle cx="952" cy="178" r="42" fill="#2f4168" />
      {[[860,140],[1000,130],[880,300],[990,260],[1010,330]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.4" fill="#dbe4f2" opacity=".7" />
      ))}
      <path d="M935 90 V370 M820 230 H1050" stroke="#141b2e" strokeWidth="8" />
      <polygon points="820,370 1050,370 930,640 520,640" fill="#a9bde0" opacity=".07" />

      {/* poster */}
      <rect x="110" y="110" width="150" height="200" fill="#33405e" stroke="#141b2e" strokeWidth="8" />
      <circle cx="185" cy="190" r="34" fill="#46567a" />
      <path d="M130,290 L185,225 L240,290Z" fill="#1f2a44" />

      {/* nightstand + dark lamp */}
      <rect x="1010" y="470" width="130" height="160" fill="#2a3552" stroke="#141b2e" strokeWidth="6" />
      <rect x="1030" y="500" width="90" height="50" fill="#222c46" />
      <rect x="1070" y="420" width="10" height="50" fill="#141b2e" />
      <polygon points="1040,425 1110,425 1095,370 1055,370" fill="#46567a" />

      {/* rug + bed */}
      <ellipse cx="620" cy="690" rx="470" ry="52" fill="#101728" />
      <rect x="232" y="340" width="50" height="280" rx="10" fill="#3a4766" />
      <rect x="940" y="440" width="38" height="180" rx="8" fill="#3a4766" />
      <rect x="236" y="572" width="740" height="52" rx="8" fill="#334060" />
      <rect x="250" y="500" width="700" height="76" rx="24" fill="#6f7f9c" />
      <rect x="300" y="445" width="200" height="66" rx="32" fill="#a9b6cc" />

      {/* the person, lying on their side */}
      <g transform="translate(430 430) rotate(-80)">
        <Face mode="sleep" P={P} />
      </g>

      {/* breathing blanket + phone + cable */}
      <g className="bd_breathe">
        <path d="M468,478 C480,430 560,418 640,430 C760,448 860,440 940,478 L940,548 L468,548 Z" fill="#8a9bb5" />
        <path d="M468,478 C490,452 520,448 540,452 L540,548 L468,548 Z" fill="#a4b2c8" />
        <path className="bd_fold" d="M560,478 C650,462 770,478 910,490" stroke="#6b7b97" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path className="bd_fold" d="M600,520 C700,508 800,516 900,524" stroke="#6b7b97" strokeWidth="4" fill="none" strokeLinecap="round" />
        <g transform="rotate(-8 612 460)">
          <rect x="590" y="420" width="46" height="78" rx="8" fill="#0f1524" />
          <rect className="bd_screen" x="596" y="428" width="34" height="56" rx="4" fill="#6f8fc6" />
        </g>
      </g>
      <path d="M446,374 C520,326 592,346 604,424" stroke="#c6d3ea" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".7" />

      {/* tears */}
      <path className="bd_tear" d="M424,462 C422,476 430,486 426,508" stroke="#b8d3ff" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path className="bd_tear bd_tear2" d="M414,458 C410,470 416,480 412,496" stroke="#b8d3ff" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle className="bd_drop" cx="426" cy="508" r="4" fill="#b8d3ff" />

      {/* faint music */}
      {[["♪", 490, 330, 0], ["♫", 540, 300, 2.3], ["♪", 450, 300, 4.4]].map(([c, x, y, d], i) => (
        <text key={i} className="bd_note" x={x} y={y} fontSize="34" fill="#9fb4d8" style={{ animationDelay: `${d}s` }}>
          {c}
        </text>
      ))}

      <rect width="1200" height="800" fill="url(#dr_vignette)" />
    </g>
  );
}

/* ======================= STATE 2: THE DREAM ======================= */
const CONFETTI = ["#ffc857", "#ff3d8b", "#009ffd", "#fff"];

export function DreamScene() {
  const P = P_DREAM;
  const rays = [...Array(28)].map((_, k) => {
    const a0 = (k / 28) * TAU;
    const a1 = ((k + 0.5) / 28) * TAU;
    const f = (a) => `${(430 + Math.cos(a) * 1600).toFixed(0)},${(430 + Math.sin(a) * 1600).toFixed(0)}`;
    return <polygon key={k} points={`430,430 ${f(a0)} ${f(a1)}`} fill="#5a2fe0" />;
  });
  return (
    <g>
      <rect width="1200" height="800" fill="#3d1fbd" />
      {rays}

      {/* spot beams */}
      <g className="pt_light" style={{ transformOrigin: "150px 0" }}>
        <polygon points="110,0 200,0 560,700 60,700" fill="#ffc857" opacity=".3" />
      </g>
      <g className="pt_light pt_light2" style={{ transformOrigin: "1100px 0" }}>
        <polygon points="1040,0 1150,0 900,700 560,700" fill="#ff3d8b" opacity=".3" />
      </g>

      {/* floor */}
      <rect y="640" width="1200" height="160" fill="url(#dr_checker)" />

      {/* disco ball with a heart tile */}
      <line x1="860" y1="0" x2="860" y2="92" stroke="#17131f" strokeWidth="4" />
      <circle cx="860" cy="172" r="80" fill="#e9f0ff" stroke="#17131f" strokeWidth="5" />
      <circle cx="860" cy="172" r="80" fill="url(#dr_tiles)" />
      <path d="M860,200 C836,182 832,160 846,156 C854,154 860,160 860,164 C860,160 866,154 874,156 C888,160 884,182 860,200Z" fill="#009ffd" stroke="#17131f" strokeWidth="3" />
      <path d="M810,140 A62 62 0 0 1 850,112" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" />

      {/* crowd */}
      {[[640, 700], [730, 676], [830, 706], [930, 684]].map(([x, y], i) => (
        <g key={i} className="pt_crowd" style={{ animationDelay: `${i * 0.17}s` }}>
          <path d={`M${x - 46},800 Q${x - 42},${y + 40} ${x},${y + 36} Q${x + 42},${y + 40} ${x + 46},800Z`} fill="#1a0f5c" />
          <circle cx={x} cy={y} r="28" fill="#1a0f5c" />
          <path d={`M${x - 34},${y + 50} L${x - 54},${y - 28}`} stroke="#1a0f5c" strokeWidth="14" strokeLinecap="round" />
        </g>
      ))}

      {/* speaker stack */}
      <rect x="1030" y="470" width="150" height="330" fill="#17131f" />
      <circle cx="1105" cy="560" r="40" fill="#083d77" stroke="#009ffd" strokeWidth="6" />
      <circle cx="1105" cy="690" r="54" fill="#083d77" stroke="#009ffd" strokeWidth="6" />
      <circle cx="1105" cy="690" r="20" fill="#009ffd" />

      {/* the dancing person */}
      <g className="pt_dance" style={{ transformOrigin: "430px 800px" }}>
        <path d="M362,560 L300,466" stroke="#ff3d8b" strokeWidth="46" strokeLinecap="round" />
        <path d="M300,466 L262,356" stroke={P.skin} strokeWidth="34" strokeLinecap="round" />
        <circle cx="260" cy="344" r="22" fill={P.skin} />
        <path d="M498,560 L572,450" stroke="#ff3d8b" strokeWidth="46" strokeLinecap="round" />
        <path d="M572,450 L616,330" stroke={P.skin} strokeWidth="34" strokeLinecap="round" />
        <circle cx="620" cy="318" r="22" fill={P.skin} />
        <rect x="414" y="468" width="32" height="46" fill={P.skin} />
        <path d="M338,800 L354,548 Q430,498 506,548 L522,800Z" fill="#ff3d8b" />
        <path d="M430,520 L430,800" stroke="#c4165f" strokeWidth="4" />
        <g transform="translate(430 430)">
          <Face mode="joy" P={P} />
        </g>
      </g>

      {/* confetti + notes */}
      {[...Array(26)].map((_, i) => (
        <rect key={i} className="pt_confetti" x={(i * 173) % 1180} y={(i * 97) % 600 + 20} width={i % 3 ? 12 : 8} height={i % 3 ? 8 : 18} fill={CONFETTI[i % 4]} transform={`rotate(${i * 37} ${(i * 173) % 1180} ${(i * 97) % 600})`} style={{ animationDelay: `${(i % 6) * 0.3}s` }} />
      ))}
      {[["♫", 560, 250, "#ffc857", 70], ["♪", 250, 260, "#ff7aa5", 56], ["♪", 640, 560, "#fff", 48]].map(([c, x, y, f, s], i) => (
        <text key={i} className="pt_confetti" x={x} y={y} fontSize={s} fill={f} style={{ animationDelay: `${i * 0.4}s` }}>
          {c}
        </text>
      ))}
    </g>
  );
}

/** <defs> shared by both scenes. */
export function SceneDefs() {
  return (
    <>
      <radialGradient id="dr_vignette" cx="36%" cy="55%" r="75%">
        <stop offset="45%" stopColor="#0b1020" stopOpacity="0" />
        <stop offset="100%" stopColor="#0b1020" stopOpacity=".6" />
      </radialGradient>
      <pattern id="dr_checker" width="160" height="80" patternUnits="userSpaceOnUse">
        <rect width="160" height="80" fill="#083d77" />
        <rect width="80" height="40" fill="#009ffd" />
        <rect x="80" y="40" width="80" height="40" fill="#009ffd" />
      </pattern>
      <pattern id="dr_tiles" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M0,0 H20 M0,0 V20" stroke="#8da2d6" strokeWidth="1.6" fill="none" />
      </pattern>
    </>
  );
}