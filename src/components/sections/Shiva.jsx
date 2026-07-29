import { motion } from 'framer-motion'
import { welcome } from '../../content/site'
import { scene } from '../../content/scenes'
import { EASE, inView } from '../../lib/motion'
import './shiva.css'

/* The opening. Lord Shiva on the left; on the right the Namaste
   welcome begins, and continues into the host portrait below. */
export default function Shiva() {
  return (
    <section id="shiva" className="shiva" aria-label="Welcome to Jhigu Casa">
      <div className="shiva__bg" aria-hidden="true">
        <span className="shiva__glow" />
      </div>

      <div className="container shiva__inner">
        <motion.figure
          className="shiva__frame"
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={inView}
          transition={{ duration: 1.3, ease: EASE }}
        >
          <img src={scene.jcShiva} alt="The Lord Shiva shrine at Jhigu Casa, set against a hand-painted Kailash mural" loading="eager" />
          <span className="shiva__frameGrade" aria-hidden="true" />
          <figcaption className="shiva__caption">Our shrine · Mahadev over Kailash</figcaption>
        </motion.figure>

        <div className="shiva__words">
          <motion.span
            className="shiva__kicker"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inView}
            transition={{ duration: 0.9, ease: EASE }}
          >
            Jhigu Casa · Kirtipur
          </motion.span>

          <motion.h1
            className="shiva__title"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inView}
            transition={{ duration: 1.2, ease: EASE, delay: 0.15 }}
          >
            At Jhigu Casa, the grace of the Lord is part of our journey —
            <em> come and experience the serenity.</em>
          </motion.h1>

          <motion.div
            className="shiva__welcome"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inView}
            transition={{ duration: 1.1, ease: EASE, delay: 0.5 }}
          >
            <span className="shiva__greeting">
              <img className="shiva__greetNewa" src="/brand/newari-namaste-gold.png" alt="Namaste, in Newari" />
              <span className="shiva__greetDot" aria-hidden="true">·</span>
              <span lang="ne">{welcome.greeting.devanagari}</span>
              <span className="shiva__greetDot" aria-hidden="true">·</span>
              <em>{welcome.greeting.roman}</em>
            </span>
            <p className="shiva__lede">{welcome.lede}</p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
