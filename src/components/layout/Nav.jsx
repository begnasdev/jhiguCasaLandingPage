import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { brand, nav } from '../../content/site'
import { logo } from '../../content/scenes'
import { scrollToId } from '../../hooks/useSmoothScroll'
import MagneticButton from '../primitives/MagneticButton'
import './layout.css'
import { useBooking } from '../booking/BookingContext'

/* Quiet, editorial top bar. Transparent over the hero, then it
   gathers a warm paper backing once you begin to scroll. */
export default function Nav() {
  const { openBooking } = useBooking()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id) => {
    setOpen(false)
    scrollToId(id)
  }

  return (
    <motion.header
      className={`nav ${scrolled ? 'nav--solid' : ''} ${open ? 'nav--open' : ''}`}
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
    >
      <div className="nav__inner container container--wide">
        <button className="nav__brand" onClick={() => go('top')} aria-label="Jhigu Casa — home">
          <span className="nav__brandLogo">
            <img src={logo} alt="" width="46" height="46" />
          </span>
          <span className="nav__brandName">
            Jhigu Casa
            <em>{brand.slogan}</em>
          </span>
        </button>

        <nav className="nav__links" aria-label="Primary">
          {nav.map((n) => (
            <button key={n.id} className="nav__link" onClick={() => go(n.id)}>
              {n.label}
            </button>
          ))}
        </nav>

        <div className="nav__actions">
          <MagneticButton onClick={() => openBooking('nav')} className="btn btn--pill">
            Book Your Room
          </MagneticButton>
        </div>

        <button className="btn btn--pill nav__mobileCta" onClick={() => openBooking('nav-mobile')}>
          Book Your Room
        </button>

        <button
          className="nav__toggle"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          <span />
          <span />
        </button>
      </div>

      {/* Mobile sheet */}
      <div className="nav__sheet" aria-hidden={!open}>
        {nav.map((n) => (
          <button key={n.id} className="nav__sheetLink" onClick={() => go(n.id)}>
            {n.label}
          </button>
        ))}
        <button className="btn btn--pill nav__sheetCta" onClick={() => { setOpen(false); openBooking('nav-sheet') }}>
          Book Your Room
        </button>
      </div>
    </motion.header>
  )
}
