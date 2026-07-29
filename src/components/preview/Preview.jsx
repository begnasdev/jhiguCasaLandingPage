import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { scene, logo, jcOpenVideo } from '../../content/scenes'
import { Torana } from '../primitives/Motif'
import { EASE } from '../../lib/motion'
import './preview.css'

/* JHIGU CASA — CINEMATIC PREVIEW
   A photographic opening sequence in the spirit of a luxury travel
   documentary: slow camera over real Nepali imagery, cross-dissolves,
   letterbox and grain, the meaning of the name given room to breathe,
   and an elegant logo reveal that hands off into the landing page.
   Skippable; reduced motion gets a still. */

const TAGLINE = 'Come as a guest. Leave as family.'

/* Each beat: a photograph, a slow camera, one quiet line.
   Shot at Jhigu Casa unless noted — the opening is our own.
   (The film opens on the Shiva-shrine fountain video above; the
   greeting portrait was dropped as it cropped poorly.) */
const BEATS = [
  { img: scene.jcViewHero, focal: '50% 55%', kicker: 'Kirtipur · Kathmandu Valley', line: 'Where the clouds come down to the rooftops.' },
  { img: scene.jcExterior, focal: '50% 45%', line: 'A house of red brick and carved wood.' },
  { img: scene.jcReception, focal: '50% 50%', line: 'A home for the happiness of guests.' },
  { img: scene.jcViewFlags, focal: '50% 50%', line: 'Prayer flags over a thousand rooftops.' },
  { img: '/images/rooms/champadevi/251.jpg', focal: '50% 50%', line: 'A room that already feels like yours.' },
  { img: scene.foodThali, focal: '50% 46%', line: 'A table set the way it is set for family.' },
  { img: scene.jcViewDusk, focal: '50% 50%', line: 'An evening that belongs only to you.' },
]

const T = { open: 7600, beat: 2900, meaning: 5200, logo: 5200 }
const BEATS_MS = BEATS.length * T.beat
const TOTAL = T.open + BEATS_MS + T.meaning + T.logo

export default function Preview({ onComplete }) {
  const reduced = useReducedMotion()
  // Dev aid: `?pv=3` / `?pv=meaning` / `?pv=logo` holds a phase for review. No effect in prod.
  const hold = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('pv') : null
  const holdPhase = hold == null ? null : /^\d+$/.test(hold) ? Number(hold) : hold
  const [phase, setPhase] = useState(holdPhase ?? 'open') // 'open' shrine-fountain video · 0..n beats · 'meaning' · 'logo'
  const [exiting, setExiting] = useState(false)
  const [muted, setMuted] = useState(true)
  const timers = useRef([])
  const done = useRef(false)
  const openVideo = useRef(null)

  const finish = () => {
    if (done.current) return
    done.current = true
    timers.current.forEach(clearTimeout)
    setExiting(true)
    setTimeout(onComplete, 1000)
  }

  useEffect(() => {
    if (reduced || holdPhase != null) return
    // Preload beat imagery so dissolves never stutter.
    BEATS.forEach((b) => { const im = new Image(); im.src = b.img })
    const t = []
    t.push(setTimeout(() => setPhase(0), T.open))
    BEATS.forEach((_, i) => { if (i > 0) t.push(setTimeout(() => setPhase(i), T.open + i * T.beat)) })
    t.push(setTimeout(() => setPhase('meaning'), T.open + BEATS_MS))
    t.push(setTimeout(() => setPhase('logo'), T.open + BEATS_MS + T.meaning))
    t.push(setTimeout(finish, TOTAL))
    timers.current = t
    return () => t.forEach(clearTimeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced])

  // Open the film on the shrine-fountain clip, and try to play it WITH sound.
  // Browsers block autoplay-with-audio without a prior gesture, so we fall
  // back to muted and un-mute on the guest's first interaction.
  useEffect(() => {
    if (reduced || (holdPhase != null && holdPhase !== 'open')) return
    const v = openVideo.current
    if (!v) return
    v.volume = 0.85
    v.muted = false
    v.play().then(() => setMuted(false)).catch(() => {
      v.muted = true
      setMuted(true)
      v.play().catch(() => {})
    })
    const unmute = () => {
      if (openVideo.current && phase === 'open') {
        openVideo.current.muted = false
        openVideo.current.volume = 0.85
        setMuted(false)
      }
    }
    window.addEventListener('pointerdown', unmute, { once: true })
    window.addEventListener('keydown', unmute, { once: true })
    return () => {
      window.removeEventListener('pointerdown', unmute)
      window.removeEventListener('keydown', unmute)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced])

  if (reduced) {
    return (
      <div className="pv pv--still" role="dialog" aria-label="Welcome to Jhigu Casa">
        <div className="pv__stillInner">
          <img className="pv__logo" src={logo} alt="Jhigu Casa" width="150" height="150" />
          <span className="pv__brand">Jhigu Casa</span>
          <p className="pv__tagline">{TAGLINE}</p>
          <button className="pv__enter" onClick={onComplete}>Enter</button>
        </div>
      </div>
    )
  }

  const beat = typeof phase === 'number' && phase >= 0 ? BEATS[phase] : null
  const kb = typeof phase === 'number' ? phase % 2 : 0 // alternate Ken Burns direction

  return (
    <div className="pv" role="dialog" aria-label="Opening film">
      {/* the film opens on our Shiva shrine + fountain, with its own sound */}
      <AnimatePresence>
        {phase === 'open' && (
          <motion.div
            className="pv__open"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: EASE }}
          >
            <video
              ref={openVideo}
              className="pv__openVideo"
              src={jcOpenVideo}
              poster={scene.jcShiva}
              autoPlay
              loop
              playsInline
              preload="auto"
            />
            <motion.div
              className="pv__openWords"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 1.2, ease: EASE }}
            >
              <span className="pv__kicker">Jhigu Casa · Kirtipur</span>
              <p className="pv__line">Under the gaze of Mahadev.</p>
            </motion.div>
            <button
              className="pv__mute"
              onClick={() => {
                const v = openVideo.current
                if (!v) return
                v.muted = !v.muted
                if (!v.muted) v.volume = 0.85
                setMuted(v.muted)
              }}
              aria-label={muted ? 'Turn on sound' : 'Mute sound'}
            >
              {muted ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z" /><path d="M23 9l-6 6M17 9l6 6" /></svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z" /><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a9 9 0 0 1 0 14" /></svg>
              )}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* photographic beats */}
      <div className="pv__stage" aria-hidden="true">
        <AnimatePresence>
          {beat && (
            <motion.div
              key={phase}
              className="pv__frame"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.3, ease: EASE }}
            >
              <motion.img
                src={beat.img}
                alt=""
                style={{ objectPosition: beat.focal }}
                initial={{ scale: 1.12, x: kb ? '-2.5%' : '2.5%' }}
                animate={{ scale: 1.02, x: '0%' }}
                transition={{ duration: T.beat / 1000 + 1.6, ease: 'linear' }}
              />
              <div className="pv__grade" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* per-beat caption */}
      <div className="pv__caption">
        <AnimatePresence mode="wait">
          {beat && (
            <motion.div
              key={`cap-${phase}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1, ease: EASE }}
              className="pv__captionInner"
            >
              {beat.kicker && <span className="pv__kicker">{beat.kicker}</span>}
              {beat.line && <p className="pv__line">{beat.line}</p>}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* the name, given room to breathe */}
      <AnimatePresence>
        {phase === 'meaning' && (
          <motion.div className="pv__meaning" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.2, ease: EASE }}>
            <motion.p className="pv__mRow" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 1, ease: EASE }}>
              Jhigu <em>— our</em>
            </motion.p>
            <motion.p className="pv__mRow" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4, duration: 1, ease: EASE }}>
              Casa <em>— home</em>
            </motion.p>
            <motion.p className="pv__mTogether" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.6, duration: 1.2, ease: EASE }}>
              Our Home.
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* logo reveal */}
      <AnimatePresence>
        {phase === 'logo' && (
          <motion.div className="pv__logoStage" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.9, ease: EASE }}>
            <div className="pv__torana"><Torana width={340} /></div>
            <motion.img className="pv__logo" src={logo} alt="Jhigu Casa" width="150" height="150" initial={{ opacity: 0, scale: 0.82 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5, duration: 1.3, ease: EASE }} />
            <motion.span className="pv__brand" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, duration: 1, ease: EASE }}>Jhigu Casa</motion.span>
            <motion.p className="pv__tagline" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.3, duration: 1.1, ease: EASE }}>{TAGLINE}</motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* film framing */}
      <div className="pv__grain" aria-hidden="true" />
      <div className="pv__vignette" aria-hidden="true" />
      <div className={`pv__bar pv__bar--top ${exiting ? 'is-open' : ''}`} aria-hidden="true" />
      <div className={`pv__bar pv__bar--bottom ${exiting ? 'is-open' : ''}`} aria-hidden="true" />

      {/* warm bloom into the house */}
      <motion.div className="pv__bloom" initial={{ opacity: 0 }} animate={{ opacity: exiting ? 1 : 0 }} transition={{ duration: 1, ease: EASE }} aria-hidden="true" />

      <button className="pv__skip" onClick={finish} aria-label="Skip the opening">
        Skip
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
      </button>

      <div className="pv__progress" aria-hidden="true"><i style={{ animationDuration: `${TOTAL}ms` }} /></div>
    </div>
  )
}
