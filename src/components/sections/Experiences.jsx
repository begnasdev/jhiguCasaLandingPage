import { motion } from 'framer-motion'
import { experiences } from '../../content/site'
import { EASE, inView } from '../../lib/motion'
import './experiences.css'

/* Services we provide — a curated sequence of full-width editorial
   bands, each alternating image and words, numbered as you go. */
export default function Experiences() {
  return (
    <section id="experiences" className="exp" aria-label="Services we provide">
      <div className="container">
        <div className="exp__head">
          <motion.h2 className="exp__heading" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={inView} transition={{ duration: 1, ease: EASE }}>
            Services we provide
          </motion.h2>
          <motion.p className="exp__sub" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={inView} transition={{ duration: 1, ease: EASE, delay: 0.1 }}>
            <em>Small kindnesses, and big journeys.</em> Everything a good host thinks of before you have to ask — arranged, quietly, so your stay is nothing but easy.
          </motion.p>
        </div>

        <div className="exp__bands">
          {experiences.map((e, i) => (
            <motion.article
              key={e.id}
              className="exp__band"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={inView}
              transition={{ duration: 1, ease: EASE }}
            >
              <div className={`exp__media ${e.image ? '' : 'exp__media--empty'}`}>
                {e.image && <img src={e.image} alt={e.name} loading="lazy" />}
                <span className="exp__tag">{e.tag}</span>
              </div>
              <div className="exp__body">
                <span className="exp__no">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="exp__name">{e.name}</h3>
                <p className="exp__line">{e.line}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
