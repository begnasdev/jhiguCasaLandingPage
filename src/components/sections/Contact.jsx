import { motion } from 'framer-motion'
import { brand } from '../../content/site'
import { scene } from '../../content/scenes'
import { EASE, inView } from '../../lib/motion'
import MagneticButton from '../primitives/MagneticButton'
import './contact.css'
import { useBooking } from '../booking/BookingContext'

const tel = (n) => `tel:${n.replace(/[^+\d]/g, '')}`

/* How far we are, measured by road — the owner's own figures. */
const routes = [
  { from: 'Kalanki', distance: '2.5 km' },
  { from: 'Kathmandu Durbar Sq.', distance: '9 km' },
  { from: 'Tribhuvan Int’l Airport', distance: '13 km' },
]

/* line-drawn glyphs for the card headers */
const CardIcon = ({ name }) => {
  const p = {
    pin: <><path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11z" /><circle cx="12" cy="10" r="2.4" /></>,
    chat: <path d="M21 12a8 8 0 0 1-11.7 7.1L4.5 20l.9-4.7A8 8 0 1 1 21 12z" />,
    phone: <path d="M6 3h3l1.6 5-2 1.4a11 11 0 0 0 6 6l1.4-2 5 1.6V19a2 2 0 0 1-2.2 2A16 16 0 0 1 5 5.2 2 2 0 0 1 6 3z" />,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="M4 7l8 6 8-6" /></>,
    route: <><circle cx="6" cy="6" r="2" /><circle cx="18" cy="18" r="2" /><path d="M8 6h7a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h7" /></>,
    star: <path d="M12 4l2.2 4.8L19 9.4l-3.6 3.4.9 5-4.3-2.5L7.7 17.8l.9-5L5 9.4l4.8-.6z" />,
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {p[name] || p.pin}
    </svg>
  )
}

const SocialIcon = ({ label }) => {
  const p = {
    Instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.7" fill="currentColor" /></>,
    Facebook: <path d="M14 8.5h2.5V5.5H14c-1.9 0-3.2 1.4-3.2 3.3v1.7H8.5v3h2.3V21h3v-7.5h2.4l.5-3h-2.9V9c0-.4.3-.5.6-.5z" />,
    TikTok: <path d="M14.5 4c.4 2.6 2 4.2 4.5 4.4M14.5 4v9.8a3.6 3.6 0 1 1-3.1-3.57" />,
    WhatsApp: <path d="M4 20l1.3-3.6A7 7 0 1 1 8.1 19.2L4 20zM9 8.8c.2 2 3 4.9 5 5.1l1-1.3 2.1.8-.3 1.9c-2.7.7-6.6-2.5-7.8-5.6L10 7.9 9 8.8z" />,
    Viber: <><path d="M12 3.2C7.2 3.2 4 6.1 4 10c0 2 .9 3.7 2.4 5l-.5 3.3 3.2-1.1c.9.3 1.9.4 2.9.4 4.8 0 8-2.9 8-6.6S16.8 3.2 12 3.2z" /><path d="M9.4 8.3c.2 1.8 2.1 3.7 3.9 3.9l.8-1 1.7.7-.3 1.6c-2.1.5-5.1-1.9-5.7-4.1l1-.3z" /></>,
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {p[label] || p.Instagram}
    </svg>
  )
}

export default function Contact() {
  const { openBooking } = useBooking()
  const rise = {
    hidden: { opacity: 0, y: 26 },
    show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE, delay: i * 0.06 } }),
  }
  return (
    <section id="contact" className="contact" aria-label="Find Jhigu Casa">
      {/* animated warm-night backdrop — no photograph */}
      <div className="contact__bg" aria-hidden="true">
        <span className="contact__glow contact__glow--a" />
        <span className="contact__glow contact__glow--b" />
        <span className="contact__glow contact__glow--c" />
        <svg className="contact__mandala" viewBox="0 0 200 200">
          {Array.from({ length: 24 }).map((_, i) => (
            <path key={i} d="M100 30 C110 50 110 50 100 66 C90 50 90 50 100 30 Z" fill="none" stroke="currentColor" strokeWidth="0.5" transform={`rotate(${(i / 24) * 360} 100 100)`} />
          ))}
          <circle cx="100" cy="100" r="48" fill="none" stroke="currentColor" strokeWidth="0.4" />
        </svg>
        <div className="contact__embers">
          {Array.from({ length: 18 }).map((_, i) => (<span key={i} style={{ '--i': i }} />))}
        </div>
        <div className="contact__grain" />
      </div>

      <div className="container contact__inner">
        <motion.header className="contact__header" initial="hidden" whileInView="show" viewport={inView} variants={rise}>
          <motion.span className="contact__kicker" variants={rise} custom={0}>Find us · Jhigu Casa · Kirtipur</motion.span>
          <motion.h2 className="contact__title" variants={rise} custom={1}>The door is open.<br /><em>Come home.</em></motion.h2>
          <motion.p className="contact__blurb" variants={rise} custom={2}>
            We can meet you at the airport, or you can arrive on your own — and we’ll
            welcome you at our doorstep.
          </motion.p>
          <motion.div className="contact__actions" variants={rise} custom={3}>
            <MagneticButton onClick={() => openBooking('contact')} className="btn btn--light">Book Your Room</MagneticButton>
            <a className="btn btn--ghostLight" href={brand.mapsUrl} target="_blank" rel="noreferrer">Get directions</a>
          </motion.div>
        </motion.header>

        <motion.div className="contact__grid" initial="hidden" whileInView="show" viewport={inView} variants={rise}>
          {/* WHERE WE ARE — wide, with the animated radar + map link */}
          <motion.a className="contact__cx contact__cx--map" href={brand.mapsUrl} target="_blank" rel="noreferrer" variants={rise} custom={0}>
            <span className="contact__radar" aria-hidden="true">
              <span className="contact__ring" />
              <span className="contact__ring" />
              <span className="contact__ring" />
              <svg className="contact__pin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 22s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" strokeLinejoin="round" fill="currentColor" fillOpacity="0.15" />
                <circle cx="12" cy="11" r="2.4" />
              </svg>
            </span>
            <span className="contact__mapText">
              <span className="contact__cxLabel">Where we are</span>
              <span className="contact__mapName">Kirtipur · Kathmandu Valley</span>
              <span className="contact__mapLink">Open in Google Maps
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
            </span>
          </motion.a>

          {/* MESSAGE US — WhatsApp / Viber (same number) */}
          <motion.div className="contact__cx contact__cx--msg" variants={rise} custom={1}>
            <span className="contact__cxHead"><span className="contact__cxIcon"><CardIcon name="chat" /></span><span className="contact__cxLabel">Message us</span></span>
            <div className="contact__chat">
              <a className="contact__chatBtn contact__chatBtn--wa" href={brand.whatsapp} target="_blank" rel="noreferrer"><SocialIcon label="WhatsApp" /> WhatsApp</a>
              <a className="contact__chatBtn contact__chatBtn--vb" href={brand.viber}><SocialIcon label="Viber" /> Viber</a>
            </div>
          </motion.div>

          {/* CALL */}
          <motion.div className="contact__cx contact__cx--call" variants={rise} custom={2}>
            <span className="contact__cxHead"><span className="contact__cxIcon"><CardIcon name="phone" /></span><span className="contact__cxLabel">Call</span></span>
            <ul className="contact__list">
              <li><a href={tel(brand.phone)}><span>Contact number</span><b>{brand.phone}</b></a></li>
              <li><a href={brand.phoneAltTel ? `tel:${brand.phoneAltTel}` : tel(brand.phoneAlt)}><span>Contact number</span><b>{brand.phoneAlt}</b></a></li>
              <li><a href={brand.landlineTel ? `tel:${brand.landlineTel}` : tel(brand.landline)}><span>Office number</span><b>{brand.landline}</b></a></li>
            </ul>
          </motion.div>

          {/* WRITE */}
          <motion.div className="contact__cx contact__cx--write" variants={rise} custom={3}>
            <span className="contact__cxHead"><span className="contact__cxIcon"><CardIcon name="mail" /></span><span className="contact__cxLabel">Write</span></span>
            <ul className="contact__list">
              <li><a href={`mailto:${brand.email}`}><span>Email</span><b>{brand.email}</b></a></li>
              <li><a href={`mailto:${brand.emailInfo}`}><span>Email</span><b>{brand.emailInfo}</b></a></li>
            </ul>
          </motion.div>

          {/* GETTING HERE — distances */}
          <motion.div className="contact__cx contact__cx--here" variants={rise} custom={4}>
            <span className="contact__cxHead"><span className="contact__cxIcon"><CardIcon name="route" /></span><span className="contact__cxLabel">Getting here</span></span>
            <ul className="contact__routes">
              {routes.map((r) => (
                <li key={r.from}><span>{r.from}</span><span className="contact__time">{r.distance}</span></li>
              ))}
            </ul>
          </motion.div>

          {/* FOLLOW — all socials */}
          <motion.div className="contact__cx contact__cx--follow" variants={rise} custom={5}>
            <span className="contact__cxHead"><span className="contact__cxIcon"><CardIcon name="star" /></span><span className="contact__cxLabel">Find us on</span></span>
            <div className="contact__socials">
              {brand.socials.map((s) => (
                <a key={s.label} className="contact__social" data-net={s.label} href={s.href} target={s.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" aria-label={s.label}>
                  <span className="contact__socialIcon"><SocialIcon label={s.label} /></span>
                  <span className="contact__socialText">
                    <span className="contact__socialNet">{s.label}</span>
                    <span className="contact__socialHandle">{s.handle}</span>
                  </span>
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="container contact__farewell"
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={inView}
        transition={{ duration: 1.1, ease: EASE }}
      >
        <span className="contact__farewellPhoto">
          <img src={scene.welcomeHost} alt="A host offering a namaste" loading="lazy" />
        </span>
        <p className="contact__farewellLine">Looking forward to welcoming you soon.</p>
        <span className="contact__farewellNamaste">Namaste</span>
      </motion.div>
    </section>
  )
}
