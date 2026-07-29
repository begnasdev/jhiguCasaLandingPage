import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { welcome } from '../../content/site'
import { scene } from '../../content/scenes'
import { EASE, inView } from '../../lib/motion'
import './meaning.css'

const fade = {
  hidden: { opacity: 0, y: 22 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 1, ease: EASE, delay: i * 0.08 } }),
}

/* The welcome, continued — the story of the house and its town,
   folded into a quiet accordion so a lot of words stay minimal:
   one chapter opens at a time, beside the host's namaste. */
export default function Meaning() {
  const [open, setOpen] = useState(0)
  // On devices with a real pointer, chapters open as the cursor glides over
  // them; touch devices (no hover) fall back to tapping.
  const [canHover] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches
  )

  return (
    <section id="welcome" className="welcome" aria-label="A welcome to Jhigu Casa">
      <div className="container welcome__inner">
        <div className="welcome__words">
          <motion.span className="welcome__kicker" variants={fade} custom={0} initial="hidden" whileInView="show" viewport={inView}>
            Why our guests linger
          </motion.span>
          <motion.h2 className="welcome__heading" variants={fade} custom={1} initial="hidden" whileInView="show" viewport={inView}>
            Come for the home,<em> stay for the town.</em>
          </motion.h2>

          <motion.ul className="welcome__acc" variants={fade} custom={2} initial="hidden" whileInView="show" viewport={inView}>
            {welcome.blocks.map((b, i) => {
              const isOpen = open === i
              return (
                <li key={b.k} className={`welcome__accItem ${isOpen ? 'is-open' : ''}`}>
                  <button
                    className="welcome__accHead"
                    onMouseEnter={canHover ? () => setOpen(i) : undefined}
                    onFocus={canHover ? () => setOpen(i) : undefined}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                  >
                    <span className="welcome__accNo">{String(i + 1).padStart(2, '0')}</span>
                    <span className="welcome__accTitle">{b.k}</span>
                    <span className="welcome__accToggle" aria-hidden="true" />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        className="welcome__accBody"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: EASE }}
                      >
                        <p className="welcome__accText">{b.t}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </motion.ul>

          <motion.p className="welcome__close" variants={fade} custom={3} initial="hidden" whileInView="show" viewport={inView}>
            {welcome.close}
          </motion.p>
        </div>

        <div className="welcome__media">
          <motion.figure
            className="welcome__portrait"
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={inView}
            transition={{ duration: 1.3, ease: EASE }}
          >
            <img src={scene.welcomeHost} alt="A host in traditional Newari dress, offering a namaste" loading="lazy" />
            <span className="welcome__portraitGrade" aria-hidden="true" />
            <figcaption className="welcome__namaste">
              <img src="/brand/newari-namaste-light.png" alt="Namaste, in Newari" />
            </figcaption>
          </motion.figure>

          {/* the house itself — red brick and carved wood, as described above */}
          <motion.figure
            className="welcome__house"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inView}
            transition={{ duration: 1.2, ease: EASE, delay: 0.15 }}
          >
            <img src={scene.jcExteriorSign} alt="The Jhigu Casa house — red-brick Newari architecture with carved wooden windows" loading="lazy" />
            <figcaption className="welcome__houseCap">Our home on south west ridge of Kirtipur</figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  )
}
