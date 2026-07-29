import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { views } from '../../content/site'
import { jcValleyVideo, scene } from '../../content/scenes'
import { EASE, inView } from '../../lib/motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import './views.css'

/* Breathtaking views — each framed by a specific unit or hall of the
   house. Tap any view to open it full-size, with its full caption. */
export default function Views() {
  const reduced = useReducedMotion()
  const [zoom, setZoom] = useState(null)

  // Hold the page still and close on Escape while the viewer is open.
  useEffect(() => {
    if (!zoom) return
    const onKey = (e) => { if (e.key === 'Escape') setZoom(null) }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.__lenis?.stop()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
      window.__lenis?.start()
    }
  }, [zoom])

  return (
    <section id="views" className="views" aria-label="Views from Jhigu Casa">
      <div className="container views__head">
        <motion.span
          className="views__kicker"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={inView}
          transition={{ duration: 0.9, ease: EASE }}
        >
          The outlook
        </motion.span>
        <motion.h2
          className="views__title"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={inView}
          transition={{ duration: 1, ease: EASE, delay: 0.05 }}
        >
          Sceneries from units
        </motion.h2>
      </div>

      <div className="container">
        <motion.div
          className="views__reel"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={inView}
          transition={{ duration: 1.1, ease: EASE }}
        >
          {reduced ? (
            <img className="views__reelMedia" src={scene.jcViewPanorama} alt="The valley from the Jhigu Casa rooftop" />
          ) : (
            <video
              className="views__reelMedia"
              src={jcValleyVideo}
              poster={scene.jcViewChandragiri}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
          )}
          <span className="views__reelGrade" aria-hidden="true" />
          <span className="views__reelTag">Live from our rooftop</span>
        </motion.div>
      </div>

      <div className="container views__grid">
        {views.map((v, i) => (
          <motion.article
            key={v.id}
            className={`views__card views__card--${i % 2 === 0 ? 'tall' : 'wide'}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inView}
            transition={{ duration: 1, ease: EASE, delay: (i % 2) * 0.1 }}
            onClick={() => setZoom(v)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setZoom(v) } }}
            aria-label={`View ${v.title}`}
          >
            <img className="views__img" src={v.image} alt={`${v.title} — ${v.time}`} loading="lazy" />
            <div className="views__grade" aria-hidden="true" />
            <span className="views__zoom" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3M11 8v6M8 11h6" /></svg>
            </span>
            <div className="views__content">
              <h3 className="views__name">{v.title}</h3>
              {v.caption && <p className="views__caption">{v.caption}</p>}
            </div>
          </motion.article>
        ))}
      </div>

      {/* full-size viewer */}
      {zoom && (
        <motion.div
          className="views__lightbox"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.28, ease: EASE }}
          onMouseDown={(e) => { if (e.target === e.currentTarget) setZoom(null) }}
        >
          <button className="views__lightboxClose" onClick={() => setZoom(null)} aria-label="Close">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
          <motion.figure
            className="views__lightboxInner"
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <img src={zoom.image} alt={zoom.title} />
            <figcaption className="views__lightboxCap">
              <span className="views__lightboxName">{zoom.title}</span>
              {(zoom.story || zoom.caption) && (
                <span className="views__lightboxText">{zoom.story || zoom.caption}</span>
              )}
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </section>
  )
}
