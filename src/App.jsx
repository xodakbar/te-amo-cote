import { useEffect, useRef, useState } from 'react'
import Bahia, { Pareja } from './Bahia.jsx'
import { dibujos } from './Lugares.jsx'
import { contenido as c } from './contenido.js'
import { tiempoJuntos, proximoAniversario, lunas, navidades } from './tiempo.js'

const CLAVE = 'regalo-destino'
const leer = (k = CLAVE) => { try { return localStorage.getItem(k) } catch { return null } }
const guardar = (v, k = CLAVE) => { try { localStorage.setItem(k, v) } catch { /* sin almacenamiento */ } }
const num = (n) => n.toLocaleString('es-CL')
const uno = (n, s, p) => (n === 1 ? s : p)

const CORAZON = 'M50 88 C8 56 4 30 14 17 C26 3 44 8 50 26 C56 8 74 3 86 17 C96 30 92 56 50 88Z'
const Corazon = (p) => <svg viewBox="0 0 100 92" aria-hidden="true" {...p}><path d={CORAZON} fill="currentColor" /></svg>

function Corazones() {
  return (
    <div className="corazones" aria-hidden="true">
      {Array.from({ length: 16 }, (_, i) => (
        <Corazon key={i} style={{ left: `${(i * 37 + 4) % 97}%`, width: 14 + (i * 7) % 24, animationDuration: `${11 + (i * 5) % 9}s`, animationDelay: `${-i * 1.9}s` }} />
      ))}
    </div>
  )
}

function Apertura() {
  return (
    <section className="banda guayaba apertura" id="apertura">
      <p>{c.apertura.titulo}.</p>
      <h2>{c.apertura.texto}</h2>
    </section>
  )
}

function Declaracion() {
  return (
    <section className="banda rosa declaracion" id="te-amo">
      <h2>{c.declaracion.titulo}</h2>
      {c.declaracion.textos.map((t) => <p key={t}>{t}</p>)}
    </section>
  )
}

function Razones() {
  const [abiertas, setAbiertas] = useState([])
  const quedan = c.razones.length - abiertas.length
  return (
    <section className="banda rosa" id="razones">
      <h2>{c.razones.length} razones por las que te amo</h2>
      <p className="grande" aria-live="polite">{quedan ? `Toca cada corazón para abrirlo. ${uno(quedan, 'Queda', 'Quedan')} ${quedan}.` : 'Las abriste todas, y todavía me quedan muchas más.'}</p>
      <ul className="razones">
        {c.razones.map((r, i) => (
          <li key={r}>{abiertas.includes(i)
            ? <p>{r}</p>
            : <button id={`razon-${i + 1}`} aria-label={`Abrir la razón ${i + 1}`} onClick={() => setAbiertas([...abiertas, i])}><Corazon /></button>}
          </li>
        ))}
      </ul>
    </section>
  )
}

function Mundo() {
  return (
    <section id="mundo">
      <div className="banda claro entrada">
        <h2>Y después, el mundo entero contigo</h2>
        <p className="grande">Quiero aprender a decirte te amo en todos los idiomas.</p>
      </div>
      {c.mundo.map((m) => {
        const Dibujo = dibujos[m.dibujo]
        return (
          <div key={m.lugar} className={m.dibujo} id={m.dibujo}>
          <article className="lugar">
            <Dibujo />
            <div>
              <h3>{m.lugar}</h3>
              <p className="teamo">{m.teAmo}</p>
              <p className="idioma">Te amo, {m.idioma}</p>
              <p className="grande">{m.texto}</p>
              <ul>{m.planes.map((x) => <li key={x}><Corazon />{x}</li>)}</ul>
            </div>
          </article>
          <div className="banda viaje">
            <p className="grande">¿Por dónde partimos? Elige tú.</p>
            <Pase destinos={m.destinos} clave={`${CLAVE}-${m.dibujo}`} />
          </div>
          </div>
        )
      })}
    </section>
  )
}

const CLAVE_VALES = 'regalo-vales'
function Vales() {
  const [usados, setUsados] = useState(() => { try { return JSON.parse(leer(CLAVE_VALES)) || [] } catch { return [] } })
  const cambiar = (v) => {
    const n = usados.includes(v) ? usados.filter((x) => x !== v) : [...usados, v]
    setUsados(n); guardar(JSON.stringify(n), CLAVE_VALES)
  }
  return (
    <section className="banda sol" id="vales">
      <h2>Vales para usar cuando quieras</h2>
      <p className="grande">Son tuyos. Márcalos cuando me los cobres.</p>
      <ul className="vales">
        {c.vales.map(([v, t], i) => {
          const u = usados.includes(v)
          return (
            <li key={v} className={u ? 'usado' : ''}>
              <span>Vale por</span><h3>{v}</h3><p>{t}</p>
              <button id={`vale-${i + 1}`} className="boton" aria-pressed={u} onClick={() => cambiar(v)}>{u ? 'Cobrado con amor' : 'Cobrar este vale'}</button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function Final() {
  return (
    <section className="final" id="final">
      <h2>{c.final.titulo}</h2>
      <p>{c.final.texto}</p>
      <svg viewBox="304 344 600 456" preserveAspectRatio="xMidYMax meet" role="img" aria-label="Los dos cocos juntos bajo la luna llena">
        <circle cx="604" cy="560" r="206" fill="#fff0d0" opacity=".12" /><circle cx="604" cy="560" r="164" fill="#fff0d0" />
        <g fill="#f0d9b4"><circle cx="520" cy="500" r="22" /><circle cx="690" cy="620" r="28" /><circle cx="700" cy="480" r="13" /></g>
        <rect x="-3000" y="700" width="7200" height="110" fill="#8a1c46" />
        <g className="bombillas"><Pareja /></g>
      </svg>
    </section>
  )
}

function Contador() {
  const [ahora, setAhora] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setAhora(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  const t = tiempoJuntos(c.inicio, ahora)
  const p = proximoAniversario(c.inicio, ahora)
  const grandes = [
    [t.anos, uno(t.anos, 'año', 'años')],
    [t.meses, uno(t.meses, 'mes', 'meses')],
    [t.dias, uno(t.dias, 'día', 'días')],
  ]
  const reloj = [t.horas, t.minutos, t.segundos].map((n) => String(n).padStart(2, '0')).join(':')
  return (
    <section className="banda mar" id="contador">
      <h2>El tiempo que llevamos juntos</h2>
      <dl className="cifras">
        {grandes.map(([n, l]) => <div key={l}><dd>{n}</dd><dt>{l}</dt></div>)}
      </dl>
      <p className="reloj"><time>{reloj}</time> de un nuevo día contigo</p>
      <ul className="cuentas">
        {[[num(t.total), 'días queriéndote'], [lunas(ahora), 'lunas llenas'], [navidades(c.inicio, ahora), 'Navidades juntos']].map(([n, l]) => <li key={l}><b>{n}</b> {l}</li>)}
      </ul>
      <p className="pie">
        {p.faltan === 0
          ? `Hoy cumplimos ${p.cumple} años. ¡Feliz aniversario!`
          : `${uno(p.faltan, 'Falta', 'Faltan')} ${num(p.faltan)} ${uno(p.faltan, 'día', 'días')} para el 22 de julio de ${p.ano}, cuando cumplimos ${p.cumple} años.`}
      </p>
    </section>
  )
}

function Cancion({ musica }) {
  const s = c.cancion
  return (
    <section className="banda sol" id="cancion">
      <div className="dos">
        <svg className="disco" viewBox="0 0 300 300" aria-hidden="true">
          <g className="gira">
            <circle cx="150" cy="150" r="146" fill="#2b1021" />
            {[128, 112, 96, 80].map((r) => <circle key={r} cx="150" cy="150" r={r} fill="none" stroke="#5c3049" strokeWidth="1.5" />)}
            <path d="M150 150 L92 18 A144 144 0 0 1 150 6Z M150 150 L208 282 A144 144 0 0 1 150 294Z" fill="#fff6ea" opacity=".13" />
            <circle cx="150" cy="150" r="58" fill="#d72f55" />
            <text x="150" y="137" textAnchor="middle" fill="#fff6ea" fontSize="30" fontFamily="Shrikhand, serif">{s.titulo}</text>
            <text x="150" y="182" textAnchor="middle" fill="#fff6ea" fontSize="13" fontWeight="600">{s.banda}</text>
            <circle cx="150" cy="154" r="6" fill="#ffe14d" />
          </g>
        </svg>
        <div>
          <h2>Nuestra canción se llama «{s.titulo}»</h2>
          <p className="grande">{s.texto}</p>
          <p className="botones">
            <button id="tocar-cancion" className="boton" onClick={musica.alternar}>{musica.sonando ? 'Pausar la canción' : 'Reproducir la canción'}</button>
            {s.links.map(([t, u]) => <a key={u} className="boton" href={u} target="_blank" rel="noopener noreferrer">{t}</a>)}
          </p>
          <div className="video" ref={musica.caja} />
          {musica.falla && <p className="pie" role="alert">No se pudo cargar la canción aquí, pero puedes escucharla en Spotify o YouTube.</p>}
        </div>
      </div>
    </section>
  )
}

function Fotos() {
  if (!c.fotos.length) return null
  return (
    <section className="banda claro" id="fotos">
      <h2>Nosotros</h2>
      <div className="fotos">
        {c.fotos.map((f) => <figure key={f.src} className={f.tam}><img src={f.src} alt={f.texto || 'Foto familiar'} loading="lazy" />{f.texto && <figcaption>{f.texto}</figcaption>}</figure>)}
      </div>
    </section>
  )
}

// Botones de ciudades + pase de abordar. Cada viaje recuerda su elección con su propia clave.
function Pase({ destinos, clave }) {
  const [codigo, setCodigo] = useState(() => leer(clave) || destinos[0].codigo)
  const d = destinos.find((x) => x.codigo === codigo) || destinos[0]
  const elegir = (v) => { setCodigo(v); guardar(v, clave) }
  return (
    <>
      <div className="botones ciudades" role="group" aria-label="Elige el destino">
        {destinos.map((x) => (
          <button key={x.codigo} id={`destino-${x.codigo}`} className="boton" aria-pressed={x === d} onClick={() => elegir(x.codigo)}>{x.ciudad}</button>
        ))}
      </div>
      <article className="pase" aria-live="polite">
        <div className="cuerpo">
          <div className="ruta">
            <p><b>{c.origen.codigo}</b><span>{c.origen.ciudad}</span></p>
            <svg viewBox="0 0 200 60" aria-hidden="true">
              <path d="M6 50 Q100 -22 194 50" fill="none" stroke="#d72f55" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
              <path transform="translate(100 14) scale(1.25)" d="M20 0 C20 -3 15 -3 11 -3 L2 -16 H-3 L2 -3 H-10 L-14 -8 H-18 L-15 0 L-18 8 H-14 L-10 3 H2 L-3 16 H2 L11 3 C15 3 20 3 20 0Z" fill="#075058" />
            </svg>
            <p><b key={d.codigo} className="llega">{d.codigo}</b><span>{d.ciudad}</span></p>
          </div>
          <p className="plan">{d.plan}</p>
        </div>
        <dl className="talon">
          <div><dt>Pasajeros</dt><dd>Tú y yo</dd></div>
          <div><dt>Asientos</dt><dd>Juntos</dd></div>
          <div><dt>Fecha</dt><dd>La elegimos los dos</dd></div>
        </dl>
      </article>
    </>
  )
}

function Brasil() {
  return (
    <section className="banda guayaba" id="brasil">
      <h2>Nuestro primer destino es Brasil</h2>
      <p className="grande">Eu te amo: así se dice te amo en portugués. Tú eliges por dónde partimos.</p>
      <Pase destinos={c.destinos} clave={CLAVE} />
    </section>
  )
}

function Planes() {
  return (
    <section className="banda claro" id="planes">
      <h2>Nuestra historia recién empieza</h2>
      <ol className="planes">
        {c.planes.map(([cuando, que, texto], i) => (
          <li key={que} className={i < 2 ? 'hecho' : ''}><span>{cuando}</span><h3>{que}</h3><p>{texto}</p></li>
        ))}
      </ol>
    </section>
  )
}

function Carta() {
  const [abierta, setAbierta] = useState(false)
  return (
    <section className="banda mar" id="carta">
      <h2>Te escribí una carta</h2>
      {abierta ? (
        <article className="hoja">
          <p className="saludo">Para {c.ella}:</p>
          {c.carta.map((p) => <p key={p}>{p}</p>)}
          <p className="firma">{c.firma}</p>
        </article>
      ) : (
        <button className="sobre" id="abrir-carta" onClick={() => setAbierta(true)}>
          <svg viewBox="0 0 400 250" aria-hidden="true">
            <rect width="400" height="250" rx="10" fill="#fff6ea" />
            <path d="M0 240 L160 118 H240 L400 240 Q400 250 390 250 H10 Q0 250 0 240Z" fill="#f3dfc6" />
            <path d="M0 10 Q0 0 10 0 H390 Q400 0 400 10 L216 146 Q200 157 184 146Z" fill="#ffd9b8" />
            <circle cx="200" cy="140" r="36" fill="#d72f55" />
            <path d="M200 160 C176 143 180 124 191 124 C197 124 200 130 200 132 C200 130 203 124 209 124 C220 124 224 143 200 160Z" fill="#fff6ea" />
          </svg>
          <span>Tócala para abrirla</span>
        </button>
      )}
    </section>
  )
}

// Reproductor de YouTube en loop, controlado por los botones de la página.
let apiYouTube
const cargarYouTube = () => (apiYouTube ??= new Promise((listo, error) => {
  window.onYouTubeIframeAPIReady = () => listo(window.YT)
  const s = document.createElement('script')
  s.src = 'https://www.youtube.com/iframe_api'
  s.onerror = error
  document.head.append(s)
}))

function useMusica() {
  const caja = useRef(null)
  const player = useRef(null) // solo se llena cuando el reproductor está listo
  const pendiente = useRef(false)
  const [sonando, setSonando] = useState(false)
  const [empezo, setEmpezo] = useState(false)
  const [falla, setFalla] = useState(false)

  useEffect(() => {
    let vivo = true
    let p
    const hueco = document.createElement('div')
    caja.current.append(hueco)
    cargarYouTube().then((YT) => {
      if (!vivo) return
      p = new YT.Player(hueco, {
        host: 'https://www.youtube-nocookie.com',
        videoId: c.cancion.youtube,
        playerVars: { playsinline: 1, rel: 0 },
        events: {
          onReady: () => { player.current = p; if (pendiente.current) p.playVideo() },
          onStateChange: ({ data }) => {
            if (data === YT.PlayerState.PLAYING) { setSonando(true); setEmpezo(true); setFalla(false) }
            if (data === YT.PlayerState.PAUSED) setSonando(false)
            if (data === YT.PlayerState.ENDED) { p.seekTo(0); p.playVideo() } // loop
          },
          onError: () => { setSonando(false); setFalla(true) },
        },
      })
    }).catch(() => { if (vivo) setFalla(true) })

    // Se pausa al salir de la pestaña y sigue al volver
    let seguir = false
    const visibilidad = () => {
      const a = player.current
      if (!a) return
      if (document.hidden) { seguir = a.getPlayerState() === 1; if (seguir) a.pauseVideo() } else if (seguir) a.playVideo()
    }
    document.addEventListener('visibilitychange', visibilidad)
    return () => {
      vivo = false
      document.removeEventListener('visibilitychange', visibilidad)
      p?.destroy?.()
    }
  }, [])

  const alternar = () => {
    if (!player.current) pendiente.current = true // parte apenas cargue
    else if (sonando) player.current.pauseVideo()
    else player.current.playVideo()
  }
  return { sonando, empezo, falla, alternar, caja }
}

// Botón fijo para silenciar desde cualquier parte. Aparece cuando la canción ya empezó.
function BotonMusica({ musica: { sonando, alternar } }) {
  return (
    <button id="musica" className="musica" onClick={alternar}>
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 9v6h4l5 4V5L8 9Z" fill="currentColor" />
        <path d={sonando ? 'M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11' : 'M17 9.5l5 5M22 9.5l-5 5'} />
      </svg>
      {sonando ? 'Silenciar' : 'Activar música'}
    </button>
  )
}

export default function App() {
  const musica = useMusica()
  return (
    <>
      {musica.empezo && <BotonMusica musica={musica} />}
      <header className="portada">
        <div className="titulo">
          <h1>Feliz Navidad, {c.ella}</h1>
          <p>Hice este lugar para decirte cuánto te amo y todo lo que quiero vivir contigo.</p>
        </div>
        <Corazones />
        <Bahia />
      </header>
      <main>
        <Apertura />
        <Declaracion />
        <Contador />
        <Cancion musica={musica} />
        <Fotos />
        <Razones />
        <Brasil />
        <Mundo />
        <Planes />
        <Vales />
        <Carta />
        <Final />
      </main>
      <footer>Hecho a mano para ti, con todo mi amor. Navidad de 2026.</footer>
    </>
  )
}
