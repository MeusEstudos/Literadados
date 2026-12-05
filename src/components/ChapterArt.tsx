/**
 * Ilustrações próprias de cada capítulo (SVG, funcionam offline), no traço da imagem de referência:
 * contorno marrom-escuro, cores chapadas com brilhos, atmosfera de cada livro.
 */

const INK = '#3a2412'
const S = { stroke: INK, strokeWidth: 3, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const }
const s2 = { ...S, strokeWidth: 2 }

// ---------- cenários ----------
function Ocean({ children }: { children: React.ReactNode }) {
  return (
    <>
      <defs>
        <linearGradient id="oc" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#3fb3bd" />
          <stop offset=".55" stopColor="#1f6f78" />
          <stop offset="1" stopColor="#0e3b4a" />
        </linearGradient>
        <linearGradient id="ray" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".35" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="brass" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#e7b46a" />
          <stop offset="1" stopColor="#9a6328" />
        </linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#oc)" />
      {[40, 130, 250, 330].map((x, i) => (
        <path key={i} d={`M${x} 0 L${x + 40} 0 L${x + 90} 200 L${x + 30} 200 Z`} fill="url(#ray)" />
      ))}
      <path d="M0 185 Q60 170 120 182 T240 180 T400 178 V200 H0Z" fill="#0b2f3b" />
      {[
        [30, 60, 4], [52, 40, 3], [370, 50, 5], [355, 90, 3], [200, 30, 3], [290, 150, 4],
      ].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="none" stroke="#bff3f7" strokeWidth="1.5" opacity=".7" />
      ))}
      {children}
    </>
  )
}

function Forest({ children }: { children: React.ReactNode }) {
  return (
    <>
      <defs>
        <linearGradient id="fo" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#cfe9c8" />
          <stop offset=".6" stopColor="#9ccf95" />
          <stop offset="1" stopColor="#5b9a5a" />
        </linearGradient>
        <radialGradient id="glowp" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#f3d4ff" />
          <stop offset="1" stopColor="#8e5bc7" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="200" fill="url(#fo)" />
      <path d="M0 0 H70 Q40 60 60 200 H0Z" fill="#6b3fa0" opacity=".85" />
      <path d="M400 0 H330 Q365 70 345 200 H400Z" fill="#6b3fa0" opacity=".85" />
      <circle cx="30" cy="30" r="40" fill="#b07ad9" opacity=".7" />
      <circle cx="380" cy="25" r="45" fill="#b07ad9" opacity=".7" />
      <path d="M0 175 Q100 160 200 172 T400 168 V200 H0Z" fill="#4f8a4c" />
      {[
        [90, 182], [320, 178], [250, 188],
      ].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="6" fill="#d9a6f2" {...s2} />
          <circle cx={x} cy={y} r="2" fill="#f5c542" />
        </g>
      ))}
      {[
        [120, 30], [280, 40], [200, 20], [60, 110], [345, 120],
      ].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y - 5} L${x + 1.5} ${y - 1.5} L${x + 5} ${y} L${x + 1.5} ${y + 1.5} L${x} ${y + 5} L${x - 1.5} ${y + 1.5} L${x - 5} ${y} L${x - 1.5} ${y - 1.5}Z`} fill="#fff6c9" />
      ))}
      {children}
    </>
  )
}

function Sky({ children, sunset = true }: { children: React.ReactNode; sunset?: boolean }) {
  return (
    <>
      <defs>
        <linearGradient id="sk" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#172038" />
          <stop offset=".55" stopColor="#2a3a5c" />
          <stop offset="1" stopColor={sunset ? '#f2a65a' : '#3b4f7a'} />
        </linearGradient>
        <radialGradient id="ast" cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#9aa3b8" />
          <stop offset="1" stopColor="#4d556b" />
        </radialGradient>
      </defs>
      <rect width="400" height="200" fill="url(#sk)" />
      {[
        [30, 25], [80, 50], [140, 20], [220, 35], [300, 18], [360, 45], [380, 90], [20, 90], [260, 70], [110, 85],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 2 : 1.3} fill="#fff4c9" className={i % 2 ? 'twinkle' : undefined} />
      ))}
      {children}
    </>
  )
}

function Star({ x, y, r = 8, fill = '#f5c542' }: { x: number; y: number; r?: number; fill?: string }) {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2
    const rr = i % 2 ? r * 0.45 : r
    return `${x + Math.cos(a) * rr},${y + Math.sin(a) * rr}`
  }).join(' ')
  return <polygon points={pts} fill={fill} {...s2} />
}

// ---------- Vinte Mil Léguas Submarinas ----------
function Sub({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-70 0 Q-60 -28 0 -28 Q60 -28 80 0 Q60 28 0 28 Q-60 28 -70 0Z" fill="url(#brass)" {...S} />
      <path d="M-70 0 L-92 -16 L-92 16Z" fill="#b07a43" {...S} />
      <rect x="-14" y="-44" width="30" height="18" rx="5" fill="url(#brass)" {...S} />
      <path d="M8 -44 V-58 H22" fill="none" {...S} />
      {[-38, -8, 22, 52].map((cx) => (
        <circle key={cx} cx={cx} cy="0" r="9" fill="#6fe3f0" {...s2} />
      ))}
      {[-50, -20, 10, 40].map((cx) => (
        <line key={cx} x1={cx + 6} y1="-26" x2={cx + 6} y2="26" stroke={INK} strokeWidth="1.5" opacity=".5" />
      ))}
      <path d="M80 0 L96 0" {...S} />
    </g>
  )
}

function Eng1() {
  return (
    <Ocean>
      <Sub x={120} y={70} scale={0.9} />
      <path d="M190 80 Q250 90 260 150" fill="none" {...s2} />
      <path d="M230 100 Q270 95 300 120 Q320 170 270 180 Q225 178 228 140 Z" fill="#e9d6a8" fillOpacity=".55" {...s2} />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${235 + i * 16} 105 Q${245 + i * 14} 140 ${238 + i * 12} 178`} fill="none" stroke={INK} strokeWidth="1.2" opacity=".6" />
      ))}
      <path d="M232 125 Q275 120 312 132 M228 152 Q270 150 314 158" fill="none" stroke={INK} strokeWidth="1.2" opacity=".6" />
      <path d="M250 140 q10 -8 20 0 q-10 8 -20 0 l-6 -5 v10z" fill="#f2a65a" {...s2} />
      <rect x="276" y="148" width="14" height="14" fill="#8fe3b0" {...s2} />
      <text x="283" y="159" fontSize="9" textAnchor="middle" fontFamily="monospace" fill={INK}>{'{}'}</text>
      <path d="M262 160 q6 -10 12 0z" fill="#f0cf7a" {...s2} />
      <text x="40" y="170" fontSize="12" fontFamily="monospace" fill="#bff3f7" opacity=".8">0101 API</text>
      <text x="320" y="70" fontSize="12" fontFamily="monospace" fill="#bff3f7" opacity=".8">CSV · CDC</text>
    </Ocean>
  )
}

function Eng2() {
  return (
    <Ocean>
      <path d="M10 120 H120" stroke={INK} strokeWidth="22" strokeLinecap="round" />
      <path d="M10 120 H120" stroke="url(#brass)" strokeWidth="16" strokeLinecap="round" />
      <rect x="120" y="85" width="70" height="70" rx="10" fill="#b07a43" {...S} />
      <path d="M135 100 H175 L160 125 V140 H150 V125Z" fill="#f6ebd3" {...s2} />
      <text x="155" y="80" fontSize="11" textAnchor="middle" fontFamily="serif" fontWeight="bold" fill="#fff8e6">FILTRO</text>
      <path d="M190 120 H270" stroke={INK} strokeWidth="22" strokeLinecap="round" />
      <path d="M190 120 H270" stroke="url(#brass)" strokeWidth="16" strokeLinecap="round" />
      <circle cx="310" cy="120" r="42" fill="none" stroke="#6fe3f0" strokeWidth="3" strokeDasharray="6 6" />
      <g transform="translate(310 120)">
        {[0, 120, 240].map((a) => (
          <path key={a} transform={`rotate(${a})`} d="M0 0 Q20 -30 6 -38 Q-8 -30 0 0Z" fill="url(#brass)" {...s2} />
        ))}
        <circle r="8" fill="#9a6328" {...s2} />
      </g>
      <path d="M215 60 L230 85 L220 85 L235 110" fill="none" stroke="#f5c542" strokeWidth="4" strokeLinejoin="round" />
      <text x="60" y="160" fontSize="13" textAnchor="middle" fontFamily="serif" fontWeight="bold" fill="#fff8e6">E</text>
      <text x="155" y="175" fontSize="13" textAnchor="middle" fontFamily="serif" fontWeight="bold" fill="#fff8e6">T</text>
      <text x="310" y="185" fontSize="13" textAnchor="middle" fontFamily="serif" fontWeight="bold" fill="#fff8e6">L</text>
      {[30, 55, 80].map((x) => (
        <circle key={x} cx={x} cy={100} r="4" fill="#5b3a1e" opacity=".8" />
      ))}
      {[215, 240].map((x) => (
        <circle key={x} cx={x} cy={100} r="4" fill="#6fe3f0" />
      ))}
    </Ocean>
  )
}

function Eng3() {
  const comp = [
    { x: 70, c: '#cd7f32', l: 'BRONZE' },
    { x: 165, c: '#c0c6cf', l: 'SILVER' },
    { x: 260, c: '#f0cf7a', l: 'GOLD' },
  ]
  return (
    <Ocean>
      <path d="M40 100 Q50 40 200 40 Q350 40 365 100 Q350 160 200 160 Q50 160 40 100Z" fill="url(#brass)" {...S} />
      {comp.map((k) => (
        <g key={k.l}>
          <rect x={k.x} y="62" width="80" height="76" rx="8" fill="#0e3b4a" {...s2} />
          <rect x={k.x + 10} y="105" width="22" height="22" fill={k.c} {...s2} />
          <rect x={k.x + 36} y="105" width="22" height="22" fill={k.c} {...s2} />
          <rect x={k.x + 23} y="84" width="22" height="22" fill={k.c} {...s2} />
          <text x={k.x + 40} y="76" fontSize="10" textAnchor="middle" fontFamily="serif" fontWeight="bold" fill="#fff8e6">{k.l}</text>
        </g>
      ))}
      <path d="M150 100 h15 M245 100 h15" stroke="#6fe3f0" strokeWidth="3" />
      <circle cx="355" cy="100" r="7" fill="#6fe3f0" {...s2} />
    </Ocean>
  )
}

function Eng4() {
  return (
    <Ocean>
      <rect x="60" y="40" width="200" height="130" rx="6" fill="url(#brass)" {...S} />
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3, 4, 5].map((c) => <circle key={`${r}-${c}`} cx={78 + c * 33} cy={56 + r * 33} r="3.5" fill="#5b3a1e" />),
      )}
      <path d="M120 70 L135 95 L125 110 L145 140" fill="none" stroke={INK} strokeWidth="3" />
      <rect x="112" y="98" width="40" height="18" rx="3" fill="#8fe3b0" fillOpacity=".8" {...s2} transform="rotate(-20 132 107)" />
      <g transform="translate(300 95)">
        <path d="M0 -45 L38 -30 V5 Q38 35 0 50 Q-38 35 -38 5 V-30Z" fill="#f6ebd3" {...S} />
        <path d="M-16 4 L-4 18 L20 -12" fill="none" stroke="#2e8b57" strokeWidth="6" strokeLinecap="round" />
      </g>
      <g transform="translate(220 150) rotate(-35)">
        <rect x="-6" y="-40" width="12" height="60" rx="4" fill="#9aa3b8" {...s2} />
        <path d="M-14 -40 a14 14 0 1 1 28 0 l-8 0 v-8 h-12 v8z" fill="#9aa3b8" {...s2} />
      </g>
      <text x="300" y="175" fontSize="11" textAnchor="middle" fontFamily="serif" fontWeight="bold" fill="#fff8e6">QUALIDADE</text>
    </Ocean>
  )
}

function Eng5() {
  return (
    <Ocean>
      <circle cx="340" cy="35" r="18" fill="#fff4c9" {...s2} />
      <path d="M0 40 Q50 25 100 40 T200 40 T300 40" fill="none" stroke="#e9f9fb" strokeWidth="4" opacity=".9" />
      <text x="20" y="25" fontSize="11" fontFamily="serif" fontWeight="bold" fill="#fff8e6">MARÉ · batch</text>
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M-10 ${100 + i * 26} C80 ${70 + i * 26}, 160 ${140 + i * 26}, 240 ${100 + i * 26} S360 ${80 + i * 26}, 410 ${105 + i * 26}`}
          fill="none"
          stroke={['#6fe3f0', '#8fe3b0', '#bff3f7'][i]}
          strokeWidth="6"
          strokeDasharray="14 10"
          className="flow-line"
        />
      ))}
      <text x="270" y="190" fontSize="11" fontFamily="serif" fontWeight="bold" fill="#fff8e6">CORRENTE · streaming</text>
      <path d="M150 112 q14 -12 28 0 q-14 12 -28 0 l-9 -7 v14z" fill="#f2a65a" {...s2} />
      <path d="M260 135 q12 -10 24 0 q-12 10 -24 0 l-8 -6 v12z" fill="#f0cf7a" {...s2} />
      <Sub x={70} y={150} scale={0.4} />
    </Ocean>
  )
}

// ---------- Alice no País das Maravilhas ----------
function Cie1() {
  return (
    <Forest>
      <g transform="translate(110 100)">
        <path d="M-12 -55 H12 V-35 Q35 -20 35 15 V45 Q35 60 20 60 H-20 Q-35 60 -35 45 V15 Q-35 -20 -12 -35Z" fill="#b9e4f2" fillOpacity=".85" {...S} />
        <path d="M-33 15 Q0 25 33 15 V45 Q33 58 20 58 H-20 Q-33 58 -33 45Z" fill="#c86bd8" />
        <rect x="-14" y="-68" width="28" height="14" rx="3" fill="#b07a43" {...S} />
        <path d="M30 -20 l40 -10 l4 26 l-40 6z" fill="#f6ebd3" {...s2} />
        <text x="52" y="-6" fontSize="10" textAnchor="middle" fontFamily="serif" fontWeight="bold" fill={INK} transform="rotate(-8 52 -10)">BEBA-ME</text>
      </g>
      <g transform="translate(205 0)">
        {[18, 30, 52, 70, 46, 24, 12].map((h, i) => (
          <rect key={i} x={i * 12} y={150 - h} width="10" height={h} fill="#8e5bc7" {...s2} />
        ))}
        <text x="40" y="168" fontSize="9" textAnchor="middle" fontFamily="serif" fill={INK}>escala original</text>
      </g>
      <g transform="translate(300 0)">
        {[10, 22, 40, 62, 75, 60, 38].map((h, i) => (
          <rect key={i} x={i * 9} y={150 - h} width="7" height={h} fill="#d9a6f2" {...s2} />
        ))}
        <text x="30" y="168" fontSize="9" textAnchor="middle" fontFamily="serif" fill={INK}>log(x)</text>
      </g>
      <rect x="350" y="150" width="20" height="28" rx="10" fill="#b07a43" {...s2} />
    </Forest>
  )
}

function Cie2() {
  return (
    <Forest>
      <path d="M0 60 Q120 40 260 70 Q300 75 330 60" fill="none" stroke="#5b3a1e" strokeWidth="14" strokeLinecap="round" />
      <path d="M0 60 Q120 40 260 70 Q300 75 330 60" fill="none" stroke="#8a5a2b" strokeWidth="9" strokeLinecap="round" />
      <g transform="translate(180 105)">
        <path d="M-70 0 Q-60 -55 0 -55 Q60 -55 70 0 Q60 55 0 55 Q-60 55 -70 0Z" fill="none" stroke="#6b3fa0" strokeWidth="2" strokeDasharray="5 6" opacity=".7" />
        <path d="M-50 -48 L-40 -78 L-22 -55 M50 -48 L40 -78 L22 -55" fill="none" stroke="#6b3fa0" strokeWidth="2" strokeDasharray="5 6" opacity=".7" />
        <ellipse cx="-24" cy="-15" rx="12" ry="9" fill="#f5c542" {...s2} />
        <ellipse cx="24" cy="-15" rx="12" ry="9" fill="#f5c542" {...s2} />
        <ellipse cx="-24" cy="-15" rx="3" ry="8" fill={INK} />
        <ellipse cx="24" cy="-15" rx="3" ry="8" fill={INK} />
        <path d="M-50 8 Q0 50 50 8 Q0 28 -50 8Z" fill="#fff" {...S} />
        {[-36, -24, -12, 0, 12, 24, 36].map((x) => (
          <line key={x} x1={x} y1={14 + Math.abs(x) * -0.1} x2={x} y2={26 - Math.abs(x) * 0.25} stroke={INK} strokeWidth="1.5" />
        ))}
      </g>
      <g transform="translate(300 150)">
        <rect x="-62" y="-22" width="124" height="40" rx="8" fill="#f6ebd3" {...s2} />
        <text x="0" y="-3" fontSize="13" textAnchor="middle" fontFamily="serif" fontWeight="bold" fill="#3a1f5e">P(H|E) ≈ 16%</text>
        <text x="0" y="12" fontSize="9" textAnchor="middle" fontFamily="serif" fill={INK}>não esqueça a taxa-base</text>
      </g>
    </Forest>
  )
}

function Card({ x, y, suit, r = 0 }: { x: number; y: number; suit: '♥' | '♠'; r?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <rect x="-16" y="-24" width="32" height="48" rx="4" fill="#fffaf0" {...s2} />
      <text x="0" y="8" fontSize="22" textAnchor="middle" fill={suit === '♥' ? '#c0392b' : INK}>{suit}</text>
    </g>
  )
}

function Cie3() {
  return (
    <Forest>
      <path d="M200 20 L180 190" stroke="#3a1f5e" strokeWidth="3" strokeDasharray="8 6" />
      {[
        [80, 80, -8], [120, 130, 6], [60, 150, 10], [140, 70, -4],
      ].map(([x, y, r], i) => (
        <Card key={i} x={x} y={y} suit="♥" r={r} />
      ))}
      {[
        [260, 70, 8], [300, 120, -6], [330, 70, 4], [250, 145, -10],
      ].map(([x, y, r], i) => (
        <Card key={i} x={x} y={y} suit="♠" r={r} />
      ))}
      <g transform="translate(196 38)">
        <path d="M-26 10 L-30 -16 L-14 -2 L0 -22 L14 -2 L30 -16 L26 10Z" fill="#f5c542" {...S} />
        <circle cx="0" cy="-22" r="4" fill="#c0392b" {...s2} />
      </g>
      <g transform="translate(205 165) rotate(-30)">
        <rect x="-22" y="-10" width="44" height="20" rx="4" fill="#8a5a2b" {...s2} />
        <rect x="-4" y="10" width="8" height="30" fill="#b07a43" {...s2} />
      </g>
    </Forest>
  )
}

function Cup({ x, y, c }: { x: number; y: number; c: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-10 -8 H10 L8 8 H-8Z" fill={c} {...s2} />
      <path d="M10 -4 q8 2 0 8" fill="none" {...s2} />
      <ellipse cx="0" cy="10" rx="13" ry="3" fill="#fffaf0" {...s2} />
    </g>
  )
}

function Cie4() {
  const groups = [
    { c: '#c0652f', pts: [[60, 128], [85, 120], [72, 145]] },
    { c: '#1f6f78', pts: [[180, 118], [205, 128], [192, 145], [215, 112]] },
    { c: '#8e5bc7', pts: [[310, 125], [335, 118], [322, 145]] },
  ]
  return (
    <Forest>
      <path d="M20 135 H380 L370 160 H30Z" fill="#fffaf0" {...S} />
      <path d="M30 160 V188 M370 160 V188 M120 160 V188 M280 160 V188" {...S} />
      {groups.map((g) => (
        <g key={g.c}>
          <ellipse cx={g.pts.reduce((s, p) => s + p[0], 0) / g.pts.length} cy="128" rx="50" ry="26" fill={g.c} opacity=".18" />
          {g.pts.map(([x, y], i) => (
            <Cup key={i} x={x} y={y - 10} c={g.c} />
          ))}
        </g>
      ))}
      <g transform="translate(130 92)">
        <path d="M-22 0 Q-22 -26 0 -26 Q22 -26 22 0Z" fill="#f6ebd3" {...S} />
        <path d="M22 -12 L40 -26" {...S} />
        <path d="M-22 -10 q-14 0 -10 12" fill="none" {...S} />
        <ellipse cx="0" cy="0" rx="26" ry="5" fill="#d9a6f2" {...s2} />
      </g>
      <g transform="translate(270 70)">
        <rect x="-18" y="-40" width="36" height="40" fill="#3a1f5e" {...S} />
        <ellipse cx="0" cy="0" rx="32" ry="7" fill="#3a1f5e" {...S} />
        <rect x="-18" y="-14" width="36" height="8" fill="#c86bd8" />
        <rect x="6" y="-30" width="14" height="10" fill="#fffaf0" {...s2} />
        <text x="13" y="-22" fontSize="6" textAnchor="middle" fill={INK}>10/6</text>
      </g>
      <text x="200" y="30" fontSize="13" textAnchor="middle" fontFamily="serif" fontWeight="bold" fill="#3a1f5e">K = 3 mesas</text>
    </Forest>
  )
}

function Cie5() {
  const dots = [
    [40, 140], [70, 115], [95, 100], [120, 95], [150, 102], [175, 118], [200, 135], [225, 140], [250, 128], [275, 105], [300, 88],
  ]
  return (
    <Forest>
      <rect x="20" y="40" width="300" height="130" rx="10" fill="#fffaf0" fillOpacity=".75" {...s2} />
      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4" fill="#3a1f5e" />
      ))}
      <path d="M30 128 L310 110" fill="none" stroke="#9aa3b8" strokeWidth="3" strokeDasharray="6 4" />
      <path d="M30 150 C80 70, 140 90, 160 100 S230 160, 310 80" fill="none" stroke="#6b3fa0" strokeWidth="4" />
      <path d="M30 145 L45 135 L58 125 L70 112 L82 108 L95 98 L107 99 L120 92 L135 108 L150 100 L162 112 L175 116 L188 136 L200 133 L212 145 L225 138 L238 135 L250 126 L262 118 L275 104 L288 98 L300 86 L310 92" fill="none" stroke="#c0392b" strokeWidth="2" />
      <text x="170" y="58" fontSize="10" textAnchor="middle" fontFamily="serif" fill={INK}>
        <tspan fill="#7d8aa3">simples demais</tspan> · <tspan fill="#6b3fa0" fontWeight="bold">certo</tspan> · <tspan fill="#c0392b">decorou o ruído</tspan>
      </text>
      <g transform="translate(360 125)">
        <rect x="-18" y="-40" width="36" height="60" rx="18" fill="#b07a43" {...S} />
        <circle cx="0" cy="-5" r="5" fill={INK} />
        <path d="M-3 -2 L-5 10 H5 L3 -2Z" fill={INK} />
      </g>
      <g transform="translate(355 50) rotate(30)">
        <circle r="7" fill="none" stroke="#f5c542" strokeWidth="4" />
        <path d="M7 0 H24 M18 0 V6 M22 0 V5" stroke="#f5c542" strokeWidth="4" />
      </g>
    </Forest>
  )
}

// ---------- O Pequeno Príncipe ----------
function Asteroid({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="url(#ast)" {...S} />
      <circle cx={x - r * 0.4} cy={y - r * 0.2} r={r * 0.15} fill="#5d6680" />
      <circle cx={x + r * 0.35} cy={y + r * 0.3} r={r * 0.12} fill="#5d6680" />
    </g>
  )
}

function Ana1() {
  return (
    <Sky>
      <Asteroid x={130} y={185} r={70} />
      <g transform="translate(130 105)">
        <path d="M-32 12 Q-32 -45 0 -45 Q32 -45 32 12Z" fill="#dff6ff" fillOpacity=".35" {...S} />
        <path d="M0 10 V-12" stroke="#2e8b57" strokeWidth="3" />
        <path d="M0 -2 q-10 -4 -12 4 q8 2 12 -4" fill="#2e8b57" {...s2} />
        <circle cx="0" cy="-20" r="10" fill="#c0392b" {...s2} />
        <path d="M-6 -22 q6 -8 12 0" fill="none" stroke="#7a1f14" strokeWidth="1.5" />
        <ellipse cx="0" cy="12" rx="36" ry="5" fill="#b07a43" {...s2} />
      </g>
      <g transform="translate(290 95)">
        <rect x="-60" y="-50" width="120" height="100" rx="6" fill="#f6ebd3" {...S} />
        <text x="0" y="-30" fontSize="10" textAnchor="middle" fontFamily="serif" fontWeight="bold" fill={INK}>ESTRELAS: 501.622.731</text>
        {[-12, 2, 16, 30].map((yy) => (
          <line key={yy} x1="-48" x2="48" y1={yy} y2={yy} stroke="#b07a43" strokeWidth="1" />
        ))}
        <path d="M-48 40 L48 -40" stroke="#c0392b" strokeWidth="3" opacity=".75" />
      </g>
      <Star x={225} y={30} />
      <Star x={360} y={30} r={6} />
      <text x="130" y="60" fontSize="11" textAnchor="middle" fontFamily="serif" fontWeight="bold" fill="#f7c97a">KPI 🌹</text>
    </Sky>
  )
}

function Ana2() {
  return (
    <Sky>
      <Asteroid x={300} y={200} r={60} />
      <g transform="translate(150 120)">
        <path d="M-60 -20 L0 -45 L60 -20 L0 5Z" fill="#f0d9a6" {...S} />
        <path d="M-60 -20 V35 L0 60 V5Z" fill="#e3c793" {...S} />
        <path d="M60 -20 V35 L0 60 V5Z" fill="#d4b47a" {...S} />
        {[[-38, 10], [-22, 20], [-30, 30], [28, 12], [40, 22]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="3.5" fill={INK} />
        ))}
      </g>
      <g transform="translate(255 55)">
        <path d="M-50 -30 H60 Q70 -30 70 -20 V20 Q70 30 60 30 H-10 L-30 48 L-26 30 H-50 Q-60 30 -60 20 V-20 Q-60 -30 -50 -30Z" fill="#fffaf0" {...S} />
        <path d="M-45 18 V-18 M-45 18 H58" stroke={INK} strokeWidth="1.5" />
        <polyline points="-40,12 -22,6 -6,9 10,-4 26,-2 44,-16" fill="none" stroke="#c0652f" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="44" cy="-16" r="3.5" fill="#c0652f" />
      </g>
      <text x="150" y="40" fontSize="11" textAnchor="middle" fontFamily="serif" fontStyle="italic" fill="#f7c97a">“o carneiro está dentro”</text>
    </Sky>
  )
}

function Ana3() {
  return (
    <Sky sunset={false}>
      <Asteroid x={110} y={210} r={80} />
      <defs>
        <linearGradient id="beam" x1="0" x2="1">
          <stop offset="0" stopColor="#f5c542" stopOpacity=".7" />
          <stop offset="1" stopColor="#f5c542" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M118 62 L380 30 L380 175 Z" fill="url(#beam)" />
      <g transform="translate(110 130)">
        <rect x="-4" y="-60" width="8" height="70" fill="#3a2412" />
        <path d="M-14 -60 H14 L10 -82 H-10Z" fill="#f5c542" {...S} />
        <path d="M-16 -82 H16 L0 -94Z" fill="#5b3a1e" {...S} />
      </g>
      <g transform="translate(290 105)">
        <rect x="-70" y="-50" width="140" height="95" rx="8" fill="#fffaf0" {...S} />
        <rect x="-60" y="-40" width="36" height="20" rx="3" fill="#eef1f5" {...s2} />
        <rect x="-18" y="-40" width="36" height="20" rx="3" fill="#eef1f5" {...s2} />
        <rect x="24" y="-40" width="36" height="20" rx="3" fill="#f6d3c8" {...s2} />
        {[22, 26, 30, 14, 28, 33].map((h, i) => (
          <rect key={i} x={-56 + i * 19} y={34 - h} width="12" height={h} fill={i === 3 ? '#c0652f' : '#b9b4aa'} />
        ))}
        <line x1="-60" x2="60" y1="10" y2="10" stroke="#1f2a4d" strokeWidth="1.5" strokeDasharray="4 3" />
      </g>
    </Sky>
  )
}

function Ana4() {
  return (
    <Sky>
      <Asteroid x={170} y={160} r={70} />
      <path d="M170 92 C150 120 175 140 150 175 M170 92 C190 125 165 150 200 185 M150 175 L130 190 M200 185 L225 195" fill="none" stroke="#5b3a1e" strokeWidth="4" strokeLinecap="round" />
      <path d="M140 160 L150 172 L142 182" fill="none" stroke={INK} strokeWidth="2" />
      <g transform="translate(170 92)">
        <path d="M0 0 V-20" stroke="#2e8b57" strokeWidth="4" />
        <path d="M0 -14 q-16 -8 -20 4 q12 4 20 -4 M0 -18 q16 -8 20 4 q-12 4 -20 -4" fill="#3fa14b" {...s2} />
      </g>
      <g transform="translate(300 110)">
        <circle r="34" fill="#dff6ff" fillOpacity=".35" stroke={INK} strokeWidth="5" />
        <path d="M24 24 L52 52" stroke={INK} strokeWidth="9" strokeLinecap="round" />
        <path d="M24 24 L52 52" stroke="#b07a43" strokeWidth="5" strokeLinecap="round" />
        <text x="0" y="6" fontSize="16" textAnchor="middle" fontFamily="serif" fontWeight="bold" fill="#f7c97a">por quê?</text>
      </g>
      {['1', '2', '3', '4', '5'].map((n, i) => (
        <g key={n} transform={`translate(${40 + i * 0} ${40 + i * 30})`}>
          <circle r="10" fill="#f6ebd3" {...s2} />
          <text y="4" fontSize="11" textAnchor="middle" fontFamily="serif" fontWeight="bold" fill={INK}>{n}</text>
        </g>
      ))}
    </Sky>
  )
}

function Ana5() {
  return (
    <Sky>
      <circle cx="320" cy="150" r="34" fill="#f7c97a" opacity=".9" />
      <path d="M0 160 Q120 130 240 150 T400 145 V200 H0Z" fill="#d9a441" {...S} />
      {Array.from({ length: 22 }).map((_, i) => (
        <path key={i} d={`M${10 + i * 18} ${170 - (i % 3) * 4} q3 -14 0 -22`} fill="none" stroke="#8a5a2b" strokeWidth="2" />
      ))}
      <g transform="translate(150 140)">
        <path d="M-30 10 Q-30 -20 0 -22 Q26 -22 28 8 Q20 20 0 20 Q-24 20 -30 10Z" fill="#e0743f" {...S} />
        <path d="M18 -14 Q40 -30 52 -20 Q48 -6 30 -4Z" fill="#e0743f" {...S} />
        <path d="M30 -24 L32 -40 L42 -28 M42 -22 L50 -36 L54 -20" fill="#e0743f" {...s2} />
        <circle cx="44" cy="-18" r="2" fill={INK} />
        <path d="M-30 6 Q-60 -10 -62 -36 Q-46 -22 -30 -10" fill="#e0743f" {...S} />
        <path d="M-58 -30 Q-52 -24 -48 -26" fill="none" stroke="#fffaf0" strokeWidth="3" />
      </g>
      {[
        { x: 250, l: 'A', c: '#9aa3b8' },
        { x: 290, l: 'B', c: '#c0652f' },
      ].map((f) => (
        <g key={f.l} transform={`translate(${f.x} 70)`}>
          <line x1="0" y1="0" x2="0" y2="70" {...S} />
          <path d="M0 0 H28 L22 10 L28 20 H0Z" fill={f.c} {...s2} />
          <text x="12" y="15" fontSize="12" textAnchor="middle" fontFamily="serif" fontWeight="bold" fill="#fffaf0">{f.l}</text>
        </g>
      ))}
      <Star x={60} y={40} r={7} />
    </Sky>
  )
}

const ART: Record<string, () => React.ReactElement> = {
  'eng-1': Eng1,
  'eng-2': Eng2,
  'eng-3': Eng3,
  'eng-4': Eng4,
  'eng-5': Eng5,
  'cie-1': Cie1,
  'cie-2': Cie2,
  'cie-3': Cie3,
  'cie-4': Cie4,
  'cie-5': Cie5,
  'ana-1': Ana1,
  'ana-2': Ana2,
  'ana-3': Ana3,
  'ana-4': Ana4,
  'ana-5': Ana5,
}

export const hasChapterArt = (id: string) => id in ART

export function ChapterArt({ chapterId, title, className = '' }: { chapterId: string; title: string; className?: string }) {
  const Art = ART[chapterId]
  if (!Art) return null
  return (
    <svg viewBox="0 0 400 200" className={`block h-full w-full ${className}`} role="img" aria-label={`Ilustração: ${title}`} preserveAspectRatio="xMidYMid slice">
      <Art />
    </svg>
  )
}
