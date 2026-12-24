const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches
const punto = ([a, b, c], t) =>
  [0, 1].map((i) => (1 - t) ** 2 * a[i] + 2 * (1 - t) * t * b[i] + t * t * c[i])

// Los cables del teleférico: aquí cuelgan las luces de Navidad.
const cables = [
  [[180, 640], [330, 590], [462, 432]],
  [[462, 432], [610, 420], [742, 214]],
]
const ruta = cables.map(([a, b, c], i) => `${i ? '' : `M${a}`} Q${b} ${c}`).join(' ')
const luces = cables.flatMap((c, k) =>
  Array.from({ length: 11 }, (_, i) => [...punto(c, (i + 0.5) / 11), k * 11 + i]))
const colores = ['#ffe14d', '#fff6ea', '#19b5a5', '#ff3d6e']

function Coco({ x, giro, gorro }) {
  return (
    <g transform={`translate(${x} 742) rotate(${giro})`}>
      <path d="M-66 -8 C-70 -58 -34 -76 0 -76 C34 -76 70 -58 66 -8 C62 38 30 54 0 54 C-30 54 -62 38 -66 -8Z" fill="#3f9b4b" />
      <path d="M18 -75 C48 -70 70 -50 66 -8 C62 38 30 54 0 54 C-12 54 -22 51 -32 46 C20 40 42 -10 18 -75Z" fill="#23703d" />
      <ellipse cy="-62" rx="34" ry="12" fill="#fff6ea" />
      <ellipse cy="-61" rx="23" ry="7" fill="#e6cfae" />
      {gorro && (
        <g transform="translate(26 -62) rotate(24)">
          <path d="M-30 0 C-24 -40 0 -62 40 -58 C54 -56 58 -40 54 -26 C46 -36 38 -36 32 -30 L30 0Z" fill="#d91f4a" />
          <path d="M8 -52 C20 -40 26 -20 24 0 L30 0 L32 -30 C38 -36 46 -36 54 -26 C58 -40 54 -56 40 -58Z" fill="#a51239" />
          <rect x="-36" y="-9" width="72" height="19" rx="9.5" fill="#fff6ea" />
          <circle cx="54" cy="-22" r="12" fill="#fff6ea" />
        </g>
      )}
    </g>
  )
}

// Los dos cocos; las bombillas se cruzan y forman un corazón.
export function Pareja() {
  return (
    <g>
      <Coco x={540} giro={6} />
      <Coco x={668} giro={-6} gorro />
      <g fill="none" stroke="#fff6ea" strokeWidth="9" strokeLinecap="round">
        <path d="M548 684 C584 650 664 610 664 560 C664 516 612 514 604 556" />
        <path d="M652 684 C624 650 544 610 544 560 C544 516 596 514 604 556" />
      </g>
    </g>
  )
}

export default function Bahia() {
  return (
    <svg className="bahia" viewBox="-400 80 2000 720" preserveAspectRatio="xMidYMax slice" role="img"
      aria-label="Bahía de Río al atardecer: el Pan de Azúcar con una estrella de Navidad en la punta, luces en el cable del teleférico y dos cocos juntos cuyas bombillas forman un corazón">
      <defs>
        <linearGradient id="mar" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#ff9d78" /><stop offset=".4" stopColor="#12868a" /><stop offset="1" stopColor="#075058" /></linearGradient>
        <pattern id="calcada" width="150" height="64" patternUnits="userSpaceOnUse" y="700">
          <rect width="150" height="64" fill="#fff6ea" />
          <path d="M0 22 C38 -14 38 -14 75 22 S112 58 150 22 V48 C112 84 112 84 75 48 S38 12 0 48Z" fill="#2b1021" />
        </pattern>
      </defs>

      <circle cx="610" cy="380" r="190" fill="#ffc18f" opacity=".55" />
      <circle cx="610" cy="380" r="128" fill="#ffe9a8" />

      <path d="M-400 440 C-300 380 -180 400 -100 460 C-60 490 -30 510 0 520 C70 470 120 400 190 388 C240 330 280 290 318 290 C352 292 372 370 430 420 C520 470 560 480 640 500 C800 470 900 440 980 380 C1050 400 1120 440 1200 420 C1330 370 1450 380 1600 450 V600 H-400Z" fill="#e4576a" />
      <path d="M314 291 V266 H296 V260 H314 a4.500 5 0 1 1 8 0 H340 V266 H322 V291Z" fill="#fff6ea" />

      <rect x="-400" y="556" width="2000" height="160" fill="url(#mar)" />
      <g fill="#ffe9a8" opacity=".8">
        <rect x="520" y="572" width="180" height="5" rx="2.500" /><rect x="555" y="590" width="120" height="5" rx="2.500" /><rect x="530" y="612" width="150" height="5" rx="2.500" /><rect x="585" y="636" width="70" height="5" rx="2.500" />
      </g>

      <path d="M250 610 C300 560 350 470 410 440 C450 424 490 426 520 446 C570 480 610 560 660 610Z" fill="#7c1f4c" />
      <path d="M462 430 C490 428 505 436 520 446 C570 480 610 560 660 610 H520 C530 540 500 480 462 430Z" fill="#581339" />
      <path d="M596 616 C640 560 640 470 660 370 C676 280 700 216 742 212 C796 210 826 290 846 390 C862 480 890 560 950 616Z" fill="#8f2452" />
      <path d="M742 212 C796 210 826 290 846 390 C862 480 890 560 950 616 H800 C812 500 800 320 742 212Z" fill="#611740" />
      <path d="M668 400 C684 300 706 236 736 222" fill="none" stroke="#ff9d78" strokeWidth="5" strokeLinecap="round" opacity=".8" />

      <path d="M168 692 L174 634 H186 L192 692Z" fill="#2b1021" />
      <path d={ruta} fill="none" stroke="#2b1021" strokeWidth="3" />
      {luces.map(([x, y, i]) => (
        <g key={i} className="luz" style={{ animationDelay: `${-(i % 4) * 0.7}s` }}>
          <circle cx={x} cy={y + 9} r="16" fill={colores[i % 4]} opacity=".28" />
          <circle cx={x} cy={y + 9} r="7" fill={colores[i % 4]} />
        </g>
      ))}
      <g transform={quieto ? 'translate(610 366)' : undefined}>
        {!quieto && <animateMotion dur="26s" repeatCount="indefinite" path={ruta} keyPoints="0;1;1;0;0" keyTimes="0;.46;.5;.96;1" calcMode="linear" />}
        <path d="M0 0 V16" stroke="#2b1021" strokeWidth="4" />
        <rect x="-27" y="14" width="54" height="34" rx="12" fill="#ffe14d" />
        <rect x="-20" y="20" width="17" height="13" rx="3" fill="#075058" /><rect x="3" y="20" width="17" height="13" rx="3" fill="#075058" />
      </g>
      <g transform="translate(742 180)">
        <circle r="54" fill="#ffe14d" opacity=".25" />
        <path d="M0 -36 L9 -12 L34 -11 L14 5 L21 30 L0 16 L-21 30 L-14 5 L-34 -11 L-9 -12Z" fill="#ffe14d" />
      </g>

      <rect x="-400" y="690" width="2000" height="110" fill="#2b1021" />
      <rect x="-400" y="700" width="2000" height="100" fill="url(#calcada)" />
      <ellipse cx="605" cy="790" rx="150" ry="10" fill="#2b1021" opacity=".45" />
      <Pareja />
    </svg>
  )
}
