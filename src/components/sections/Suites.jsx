import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { suites, roomFeatures, brand, suiteLore, suiteMotto, roomPlan, ORDINALS, bed, taxNote } from '../../content/site'

// $27, $2.50 — whole dollars show plain, cents show two places.
const money = (n) => (Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`)

// Occupancy scales with the number of beds: 1 bed → 2 adults + 1 child,
// 2 beds → 4 adults + 2 children.
const sleepsFor = (beds = 1) => {
  const b = beds > 1 ? beds : 1
  return `${2 * b} adult${2 * b > 1 ? 's' : ''} + ${b} child${b > 1 ? 'ren' : ''}`
}
import { EASE, inView } from '../../lib/motion'
import MagneticButton from '../primitives/MagneticButton'
import { Lattice } from '../primitives/Motif'
import './suites.css'
import { useBooking } from '../booking/BookingContext'

function RoomIcon({ type }) {
  const paths = {
    R: <path d="M3 17v-5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v5M3 13h14M3 17v2M21 12v7M21 12h-4" />,
    K: <path d="M6 3v7M9 3v7M6 10a1.5 1.5 0 0 0 3 0M7.5 10v10M16 3c-1.4 0-2.5 1.8-2.5 4S14.6 12 16 12v8" />,
    B: <path d="M4 12h16v3a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3zM6 12V6a2 2 0 0 1 2-2 2 2 0 0 1 2 2M9 4.5h1.5M7 20l-1 2M18 20l1 2" />,
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[type] || paths.R}
    </svg>
  )
}

export default function Suites() {
  const { openBooking } = useBooking()
  const [active, setActive] = useState('bagh-bhairab')
  const [shown, setShown] = useState({ img: null, label: null, key: null })

  const suite = suites.find((s) => s.id === active)
  // Suite letter for room labels, e.g. "B" → B-101R / B-100K.
  // Taken from the generated room codes (mkRooms), like "B-101R".
  const prefix = (suite.rooms?.[0]?.code || '').split('-')[0]
  // Step through the suites with the arrows (wraps around).
  const activeIndex = suites.findIndex((s) => s.id === active)
  const goSuite = (dir) => setActive(suites[(activeIndex + dir + suites.length) % suites.length].id)
  const lore = suiteLore[suite.id] || {}
  const plan = roomPlan[suite.id] || {}
  const planRooms = plan.rooms || []
  const bedrooms = planRooms.filter((r) => r.type === 'R')
  const kitchens = planRooms.filter((r) => r.type === 'K')
  const gallery = suite.images || []

  // Opening on a suite shows its first bedroom.
  useEffect(() => {
    const rooms = (roomPlan[active]?.rooms || []).filter((r) => r.type === 'R')
    const first = rooms[0]
    const s = suites.find((x) => x.id === active)
    setShown({
      img: first?.img || s?.images?.[0] || s?.ambient || null,
      label: first ? `${ORDINALS[0]} bedroom · ${first.code}` : null,
      key: first ? `${first.code}-R` : null,
    })
  }, [active])

  const pick = (key, img, label) => {
    if (img) setShown({ img, label, key })
  }

  return (
    <section id="suites" className="suites" aria-label="Suites">
      <Lattice className="suites__seam" height={22} />
      <div className="container container--wide">
        <header className="suites__head">
          <motion.h2 className="suites__title" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={inView} transition={{ duration: 1, ease: EASE }}>
            Our <em>Suites</em>
          </motion.h2>
          <motion.p className="suites__sub" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={inView} transition={{ duration: 1, ease: EASE, delay: 0.1 }}>
            Seven suites, each borrowing its name from a peak or temple you can see
            from Kirtipur.
          </motion.p>
        </header>

        {/* guided stepper — arrows, current suite, counter, and dots so
            all seven are reachable without any sideways scrolling */}
        <div className="suites__nav">
          <button className="suites__navArrow" onClick={() => goSuite(-1)} aria-label="Previous suite">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <div className="suites__navCenter" aria-live="polite">
            <span className="suites__navNo">Suite {suite.suiteNo}</span>
            <span className="suites__navName">{suite.name}</span>
            <span className="suites__navCount">{String(activeIndex + 1).padStart(2, '0')} / {String(suites.length).padStart(2, '0')}</span>
          </div>
          <button className="suites__navArrow" onClick={() => goSuite(1)} aria-label="Next suite">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
        <div className="suites__dots" role="tablist" aria-label="Suites">
          {suites.map((s) => (
            <button
              key={s.id}
              role="tab"
              aria-selected={s.id === active}
              className={`suites__dot ${s.id === active ? 'is-active' : ''}`}
              onClick={() => setActive(s.id)}
              aria-label={`${s.suiteNo} · ${s.name}`}
              title={`${s.suiteNo} · ${s.name}`}
            >
              <span className="suites__dotName">{s.name}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.article
            key={suite.id}
            className="suites__spread"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <span className="suites__ghost" aria-hidden="true">{suite.suiteNo}</span>

            {/* visual — shows whichever room you select */}
            <div className="suites__visual">
              <div className="suites__stage">
                <AnimatePresence>
                  {shown.img && <motion.img
                    key={shown.img}
                    className="suites__lead"
                    src={shown.img}
                    alt={`${suite.name}${shown.label ? ' — ' + shown.label : ''}`}
                    loading="lazy"
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, ease: EASE }}
                  />}
                </AnimatePresence>
                <AnimatePresence>
                  {shown.label && (
                    <motion.span
                      className="suites__roomTag"
                      key={shown.label}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.3, ease: EASE }}
                    >
                      {shown.label}
                    </motion.span>
                  )}
                </AnimatePresence>
                <span className="suites__frame" aria-hidden="true" />
              </div>

              {gallery.length > 1 && (
                <div className="suites__strip">
                  {gallery.map((src, i) => (
                    <button
                      key={src}
                      className={`suites__thumb ${src === shown.img ? 'is-active' : ''}`}
                      onClick={() => setShown({ img: src, label: null, key: null })}
                      aria-label={`View photo ${i + 1}`}
                    >
                      <img src={src} alt="" loading="lazy" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* editorial */}
            <div className="suites__editorial">
              <span className="suites__motto" title={suiteMotto.roman}>
                <span lang="ne">{suiteMotto.deva}</span>
                <em>{suiteMotto.roman}</em>
              </span>
              <h3 className="suites__name">
                {suite.name}
                {plan.ac !== undefined && (
                  <span className={`suites__ac ${plan.ac ? 'is-ac' : ''}`}>
                    {plan.ac ? 'Air-conditioned' : 'Non-AC'}
                  </span>
                )}
              </h3>
              <p className="suites__line">“{suite.line}”</p>
              {lore.story && <p className="suites__story">{lore.story}</p>}

              <div className="suites__pricing">
                <span className="suites__price">
                  <span className="suites__priceK">Suite no.</span>
                  <b>{suite.suiteNo}</b>
                </span>
                <span className="suites__price">
                  <span className="suites__priceK">Suite price</span>
                  <b>{money(suite.price)} <i>/ night · {taxNote}</i></b>
                </span>
              </div>

              <div className="suites__amenities">
                <span className="suites__amenTitle">Explore the rooms <em>— tap a room to see it</em></span>
                <div className="suites__amenGrid">
                  {bedrooms.map((r, i) => (
                    <article key={r.code} className="suites__amenCard">
                      {/* the bedroom */}
                      <div
                        className={`suites__roomBlock ${shown.key === `${r.code}-R` ? 'is-active' : ''}`}
                        onClick={() => pick(`${r.code}-R`, r.img, `${ORDINALS[i]} bedroom · ${r.code}`)}
                      >
                        <div className="suites__amenHead">
                          <span className="suites__amenIcon"><RoomIcon type="R" /></span>
                          <span className="suites__amenName">{ORDINALS[i]} bedroom</span>
                        </div>
                        <ul className="suites__amenList">
                          <li className="suites__amenSize"><span>Room no.</span><b>{prefix}-{r.code}R</b></li>
                          {r.price != null && (
                            <li className="suites__amenSize"><span>Price</span><b>{money(r.price)} <i>/ night · {taxNote}</i></b></li>
                          )}
                          {r.size && (
                            <li className="suites__amenSize"><span>Room size</span><b>{r.size}</b></li>
                          )}
                          <li className="suites__amenSize"><span>Bed size</span><b>{bed.size}{r.beds > 1 ? ` (${r.beds} beds)` : ''}</b></li>
                          <li className="suites__amenSize"><span>Sleeps up to</span><b>{sleepsFor(r.beds)}</b></li>
                          {roomFeatures.R.items.map((it) => <li key={it}>{it}</li>)}
                        </ul>
                      </div>

                      {/* its attached restroom */}
                      <div
                        className={`suites__restroom ${shown.key === `${r.code}-B` ? 'is-active' : ''}`}
                        onClick={() => pick(`${r.code}-B`, r.restImg, `Restroom · ${r.code}`)}
                      >
                        <span className="suites__restTitle">
                          <span className="suites__amenIcon"><RoomIcon type="B" /></span>
                          Attached restroom
                        </span>
                        <ul className="suites__amenList">
                          {r.rest && (
                            <li className="suites__amenSize"><span>Restroom size</span><b>{r.rest}</b></li>
                          )}
                          {roomFeatures.B.items.map((it) => <li key={it}>{it}</li>)}
                        </ul>
                      </div>

                      {r.balcony && (
                        <div className="suites__restroom">
                          <span className="suites__restTitle">Private balcony</span>
                          <ul className="suites__amenList">
                            <li className="suites__amenSize"><span>Balcony size</span><b>{r.balcony}</b></li>
                            <li>Open-air outlook over the valley</li>
                          </ul>
                        </div>
                      )}
                    </article>
                  ))}

                  {kitchens.map((k) => (
                    <article
                      key={k.code || 'kitchen'}
                      className={`suites__amenCard suites__amenCard--tap ${shown.key === 'kitchen' ? 'is-active' : ''}`}
                      onClick={() => pick('kitchen', k.img, 'Kitchen')}
                    >
                      <div className="suites__amenHead">
                        <span className="suites__amenIcon"><RoomIcon type="K" /></span>
                        <span className="suites__amenName">Kitchen</span>
                      </div>
                      <ul className="suites__amenList">
                        {k.code && (
                          <li className="suites__amenSize"><span>Room no.</span><b>{prefix}-{k.code}K</b></li>
                        )}
                        {k.size && (
                          <li className="suites__amenSize"><span>Kitchen size</span><b>{k.size}</b></li>
                        )}
                        {roomFeatures.K.items.map((it) => <li key={it}>{it}</li>)}
                      </ul>
                    </article>
                  ))}
                </div>
              </div>

              {lore.highlights && (
                <div className="suites__lore">
                  <span className="suites__loreK">The story of the name</span>
                  <ul className="suites__highlights">
                    {lore.highlights.map((h) => (
                      <li key={h} className="suites__highlight">{h}</li>
                    ))}
                  </ul>
                </div>
              )}

              <MagneticButton onClick={() => openBooking(`suite:${suite.id}`)} className="btn btn--pill suites__cta">
                Book This Room
              </MagneticButton>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  )
}
