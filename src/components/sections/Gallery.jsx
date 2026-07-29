import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { galleryClips } from '../../content/scenes'
import { EASE, inView } from '../../lib/motion'
import './gallery.css'

/* Video gallery — poster cards that open a full-size player on click.
   The video files only download once a clip is opened, so the section
   never weighs down the initial page. */
export default function Gallery() {
  const [playing, setPlaying] = useState(null) // the clip being played

  useEffect(() => {
    if (!playing) return
    const onKey = (e) => { if (e.key === 'Escape') setPlaying(null) }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.__lenis?.stop()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
      window.__lenis?.start()
    }
  }, [playing])

  return (
    <section id="gallery" className="gallery" aria-label="Video gallery">
      <div className="container gallery__head">
        <motion.span className="gallery__kicker" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={inView} transition={{ duration: 0.9, ease: EASE }}>
          Jhigu Casa · in motion
        </motion.span>
        <motion.h2 className="gallery__title" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={inView} transition={{ duration: 1, ease: EASE, delay: 0.05 }}>
          Gallery
        </motion.h2>
      </div>

      <div className="container gallery__grid">
        {galleryClips.map((c, i) => (
          <motion.button
            key={c.id}
            type="button"
            className="gallery__tile"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inView}
            transition={{ duration: 0.8, ease: EASE, delay: Math.min(i * 0.06, 0.3) }}
            onClick={() => setPlaying(c)}
            aria-label={`Play video ${i + 1}`}
          >
            <img className="gallery__poster" src={c.poster} alt="" loading="lazy" />
            <span className="gallery__tileGrade" aria-hidden="true" />
            <span className="gallery__play" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.2v13.6a1 1 0 0 0 1.5.87l11-6.8a1 1 0 0 0 0-1.74l-11-6.8A1 1 0 0 0 8 5.2z" /></svg>
            </span>
            <span className="gallery__no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
          </motion.button>
        ))}
      </div>

      {/* full-size player */}
      {playing && (
        <motion.div
          className="gallery__lightbox"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.28, ease: EASE }}
          onMouseDown={(e) => { if (e.target === e.currentTarget) setPlaying(null) }}
        >
          <button className="gallery__lightboxClose" onClick={() => setPlaying(null)} aria-label="Close">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
          <motion.div
            className="gallery__player"
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <video src={playing.src} poster={playing.poster} controls autoPlay playsInline preload="auto" />
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}
