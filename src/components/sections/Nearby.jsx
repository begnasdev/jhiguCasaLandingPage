import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { nearby } from '../../content/site'
import { EASE, inView } from '../../lib/motion'
import './nearby.css'

/* Places nearby — grouped by Kirtipur (right at our door) and the
   three royal cities of the Kathmandu Valley. Photo tiles tilt in 3D
   toward the cursor, and open a full-size lightbox on click/tap. */
export default function Nearby() {
  const [canTilt] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches
  )
  const [zoom, setZoom] = useState(null) // the place being viewed large

  const onTilt = (e) => {
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    const max = 9
    el.style.setProperty('--ry', `${(px - 0.5) * 2 * max}deg`)
    el.style.setProperty('--rx', `${-(py - 0.5) * 2 * max}deg`)
    el.style.setProperty('--mx', `${px * 100}%`)
    el.style.setProperty('--my', `${py * 100}%`)
    el.style.setProperty('--s', '1.04')
  }
  const resetTilt = (e) => {
    const el = e.currentTarget
    el.style.setProperty('--ry', '0deg')
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--s', '1')
  }

  // While the lightbox is open, hold the page still and close on Escape.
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
    <section id="nearby" className="near" aria-label="Places nearby">
      <div className="container near__head">
        <motion.h2 className="near__title" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={inView} transition={{ duration: 1, ease: EASE }}>
          Places Nearby
        </motion.h2>
      </div>

      {nearby.map((group) => (
        <div key={group.id} className="container near__group">
          <motion.div
            className="near__groupHead"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inView}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <h3 className="near__area">{group.area}</h3>
            <span className="near__areaLabel">{group.label}</span>
          </motion.div>

          <div className="near__grid">
            {group.places.map((p, i) => (
              <motion.article
                key={p.name}
                className={`near__tile ${p.image ? 'near__tile--photo' : 'near__tile--plain'}`}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={inView}
                transition={{ duration: 0.7, ease: EASE, delay: Math.min(i * 0.04, 0.3) }}
                onMouseMove={canTilt ? onTilt : undefined}
                onMouseLeave={canTilt ? resetTilt : undefined}
                onClick={p.image ? () => setZoom(p) : undefined}
                role={p.image ? 'button' : undefined}
                tabIndex={p.image ? 0 : undefined}
                onKeyDown={p.image ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setZoom(p) } } : undefined}
                aria-label={p.image ? `View ${p.name}` : undefined}
              >
                <div className="near__tileInner">
                  {p.image && <img className="near__tileImg" src={p.image} alt={p.name} loading="lazy" style={p.focal ? { objectPosition: p.focal } : undefined} />}
                  {p.image && <span className="near__tileGrade" aria-hidden="true" />}
                  {p.image && (
                    <span className="near__tileZoom" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3M11 8v6M8 11h6" /></svg>
                    </span>
                  )}
                  <div className="near__tileText">
                    <span className="near__tileTop">
                      <span className="near__tileName">{p.name}</span>
                      <span className="near__tileKind">{p.kind}</span>
                    </span>
                    {p.distance && (
                      <span className="near__tileDist">{p.distance}</span>
                    )}
                  </div>
                  <span className="near__tileGlare" aria-hidden="true" />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      ))}

      {/* full-size viewer */}
      {zoom && (
        <motion.div
          className="near__lightbox"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.28, ease: EASE }}
          onMouseDown={(e) => { if (e.target === e.currentTarget) setZoom(null) }}
        >
          <button className="near__lightboxClose" onClick={() => setZoom(null)} aria-label="Close">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
          <motion.figure
            className="near__lightboxInner"
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <img src={zoom.image} alt={zoom.name} />
            <figcaption className="near__lightboxCap">
              <span className="near__lightboxName">{zoom.name}</span>
              <span className="near__lightboxMeta">{zoom.kind}{zoom.distance ? ` · ${zoom.distance}` : ''}</span>
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </section>
  )
}
