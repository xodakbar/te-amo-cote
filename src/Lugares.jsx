const serie = (n, f) => Array.from({ length: n }, (_, i) => f(i))

function Paris() {
  return (
    <svg viewBox="0 0 600 560" preserveAspectRatio="xMidYMax slice" role="img" aria-label="La Torre Eiffel iluminada al anochecer">
      <defs><linearGradient id="cieloP" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#8d2a5b" /><stop offset="1" stopColor="#ff9f9a" /></linearGradient></defs>
      <rect width="600" height="560" fill="url(#cieloP)" />
      <circle cx="455" cy="120" r="44" fill="#fff0d0" />
      <path d="M0 440 H46 V410 L60 396 H120 L134 410 V436 H190 V416 H420 V432 H470 V400 L486 384 H550 L566 400 V430 H600 V560 H0Z" fill="#c85173" />
      <path d="M176 500 C246 410 276 300 291 120 L300 44 L309 120 C324 300 354 410 424 500 H366 C356 446 334 420 300 420 C266 420 244 446 234 500Z" fill="#3a1029" />
      <path d="M300 44 L309 120 C324 300 354 410 424 500 H396 C340 410 312 300 300 44Z" fill="#250818" />
      <path d="M276 376 L289 306 H311 L324 376Z M290 284 L297 170 H303 L310 284Z" fill="#e58089" />
      <g fill="#ffe14d"><rect x="236" y="380" width="128" height="9" rx="3" /><rect x="264" y="290" width="72" height="8" rx="3" /><rect x="286" y="140" width="28" height="6" rx="3" /></g>
      {[[300, 44], [292, 150], [309, 200], [285, 240], [317, 262], [276, 320], [326, 336], [262, 362], [340, 372], [246, 412], [358, 420], [226, 446], [380, 450], [206, 476], [400, 482], [300, 404]].map(([x, y], i) => (
        <circle key={i} className="luz" style={{ animationDelay: `${-(i % 5) * 0.55}s` }} cx={x} cy={y} r="4.500" fill="#fff3b8" />
      ))}
      <path d="M0 494 C160 480 440 480 600 494 V560 H0Z" fill="#5a1740" />
      {[[90, 500], [510, 500]].map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <circle cy="-112" r="34" fill="#ffe14d" opacity=".25" /><path d="M-4 40 V-90 H4 V40Z M-14 40 H14 V28 H-14Z" fill="#250818" /><path d="M-12 -126 H12 L8 -92 H-8Z" fill="#ffe9a8" /><path d="M-16 -126 L0 -142 L16 -126Z" fill="#250818" />
        </g>
      ))}
    </svg>
  )
}

function Pino({ x, y, e = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${e})`}>
      <path d="M-6 0 L-3 -110 L-26 -150 H-16 L1 -122 L18 -150 H28 L6 -110 L8 0Z" fill="#5b2a22" />
      <path d="M-84 -150 C-80 -196 -30 -208 0 -206 C34 -208 82 -194 84 -150 C40 -138 -40 -138 -84 -150Z" fill="#2f7a48" />
      <path d="M10 -206 C44 -206 82 -192 84 -150 C62 -143 36 -141 10 -141 C44 -160 40 -190 10 -206Z" fill="#1f5a38" />
    </g>
  )
}

function Roma() {
  const curva = (x) => 12 * (1 - ((x - 300) / 240) ** 2)
  const filas = [[196, 9], [272, 10], [350, 12]]
  return (
    <svg viewBox="0 0 600 560" preserveAspectRatio="xMidYMax slice" role="img" aria-label="El Coliseo de Roma al atardecer, entre pinos">
      <defs>
        <linearGradient id="cieloR" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#f0633f" /><stop offset="1" stopColor="#ffd08a" /></linearGradient>
        <path id="muro" d="M56 450 V214 Q58 176 118 166 C220 150 330 150 404 164 L416 196 L440 204 L448 240 L484 250 L494 296 L544 306 V450 Q300 490 56 450Z" />
        <clipPath id="enmuro"><use href="#muro" /></clipPath>
      </defs>
      <rect width="600" height="560" fill="url(#cieloR)" />
      <circle cx="452" cy="170" r="74" fill="#fff0b0" />
      <path d="M0 420 C120 380 480 380 600 420 V560 H0Z" fill="#d97a45" />
      <use href="#muro" fill="#f7dcae" />
      <g clipPath="url(#enmuro)">
        <path d="M400 140 H560 V480 H360 C400 380 410 260 400 140Z" fill="#dba66f" />
        {filas.map(([y, n], f) => serie(n, (i) => {
          const x = 76 + i * 39, h = f === 2 ? 58 : 46, yy = y + curva(x)
          return <path key={`${f}${i}`} d={`M${x} ${yy + h} V${yy + 13} A13 13 0 0 1 ${x + 26} ${yy + 13} V${yy + h}Z`} fill="#8b3a24" />
        }))}
        {[252, 330].map((y) => <path key={y} d={`M50 ${y} Q300 ${y + 24} 550 ${y}`} fill="none" stroke="#b97a49" strokeWidth="6" />)}
      </g>
      <path d="M0 452 C160 486 440 486 600 448 V560 H0Z" fill="#a8432c" />
      <Pino x={62} y={500} e={1.25} /><Pino x={560} y={496} e={0.95} />
    </svg>
  )
}

function Cupula({ x, y, r }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-r - 6} width={2 * r + 12} height={r * 1.5} fill="#fff" /><rect x={r * 0.3} width={r * 0.7 + 6} height={r * 1.5} fill="#cfe2f3" />
      <path d={`M${-r} 0 A${r} ${r} 0 0 1 ${r} 0Z`} fill="#1c63c4" /><path d={`M0 ${-r} A${r} ${r} 0 0 1 ${r} 0 H${r * 0.35} A${r} ${r * 1.4} 0 0 0 0 ${-r}Z`} fill="#124591" />
      <path d={`M-2.500 ${-r} V${-r - 26} H2.500 V${-r}Z M-9 ${-r - 19} H9 V${-r - 14} H-9Z`} fill="#fff" />
      {[-0.55, 0, 0.55].map((k) => <path key={k} d={`M${k * r - 6} ${r * 0.9} V${r * 0.45} a6 6 0 0 1 12 0 V${r * 0.9}Z`} fill="#1c63c4" />)}
    </g>
  )
}

function Grecia() {
  const casas = [[0, 300, 110], [96, 346, 96], [180, 392, 110], [276, 436, 100], [0, 400, 90], [360, 470, 90]]
  const flores = [[20, 470], [44, 452], [66, 476], [30, 500], [88, 498], [60, 516], [110, 520], [6, 520], [134, 538], [90, 540], [40, 544]]
  return (
    <svg viewBox="0 0 600 560" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Casas blancas y cúpulas azules de Santorini frente al mar">
      <defs><linearGradient id="cieloG" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#4fb4ea" /><stop offset="1" stopColor="#ffe0c4" /></linearGradient></defs>
      <rect width="600" height="560" fill="url(#cieloG)" />
      <circle cx="430" cy="262" r="62" fill="#fff3b8" />
      <path d="M300 300 C350 270 380 284 420 268 C480 250 540 280 600 274 V310 H300Z" fill="#8aa5d8" />
      <rect y="300" width="600" height="260" fill="#1f7fce" />
      <g fill="#fff3b8" opacity=".85"><rect x="380" y="312" width="100" height="5" rx="2.500" /><rect x="400" y="330" width="66" height="5" rx="2.500" /><rect x="386" y="352" width="90" height="5" rx="2.500" /></g>
      <path d="M500 384 L540 384 L532 396 H508Z M518 380 V336 L546 376Z" fill="#fff" />
      <path d="M0 330 L120 360 L300 440 L470 560 H0Z" fill="#b5654a" />
      <Cupula x={150} y={292} r={48} />
      {casas.map(([x, y, w], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height="220" fill="#fff" /><rect x={x + w * 0.7} y={y} width={w * 0.3} height="220" fill="#cfe2f3" />
          <path d={`M${x + 16} ${y + 52} V${y + 30} a9 9 0 0 1 18 0 V${y + 52}Z`} fill="#1c63c4" />
        </g>
      ))}
      <Cupula x={262} y={398} r={36} />
      {flores.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 2 ? 19 : 24} fill={i % 3 ? '#e0307a' : '#b81c62'} />)}
    </svg>
  )
}

export const dibujos = { paris: Paris, roma: Roma, grecia: Grecia }
