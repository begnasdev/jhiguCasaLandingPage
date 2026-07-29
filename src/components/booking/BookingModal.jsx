import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { brand } from '../../content/site'
import { countryCodes } from '../../content/countries'
import { EASE } from '../../lib/motion'
import { useBooking } from './BookingContext'
import './booking.css'

const EMPTY = {
  name: '',
  email: '',
  phoneCountry: 'Nepal',
  phone: '',
  arrival: '',
  departure: '',
  adults: '2',
  children: '0',
  details: '',
  whatsapp: '',
  viber: '',
}

const TODAY = new Date().toISOString().slice(0, 10)

const DETAILS_PLACEHOLDER = `Need airport pick up and drop off service?
Need first night cooking supplies?
Need laundry service?
Meal service from kitchen?`

// Dial code for a country name, and a code+number joined only when a number
// was typed. Country is keyed by NAME so +1 (US/Canada), +7 (Russia/
// Kazakhstan) etc. stay distinctly selectable.
const dialOf = (country) => countryCodes.find((c) => c.n === country)?.d || ''
const withCode = (country, num) => (num && num.trim() ? `${dialOf(country)} ${num.trim()}` : '')

/* --- small inline glyphs --- */
const WaIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20l1.3-3.6A7 7 0 1 1 8.1 19.2L4 20zM9 8.8c.2 2 3 4.9 5 5.1l1-1.3 2.1.8-.3 1.9c-2.7.7-6.6-2.5-7.8-5.6L10 7.9 9 8.8z" /></svg>
)
const ViberIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3.2C7.2 3.2 4 6.1 4 10c0 2 .9 3.7 2.4 5l-.5 3.3 3.2-1.1c.9.3 1.9.4 2.9.4 4.8 0 8-2.9 8-6.6S16.8 3.2 12 3.2z" /><path d="M9.4 8.3c.2 1.8 2.1 3.7 3.9 3.9l.8-1 1.7.7-.3 1.6c-2.1.5-5.1-1.9-5.7-4.1l1-.3z" /></svg>
)
const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3.5 6.5L12 13l8.5-6.5" /></svg>
)

/* Whole nights between two YYYY-MM-DD dates, or null if the pair isn't a
   valid forward range. Drives the "how many days" figure automatically. */
function nightsBetween(arrival, departure) {
  if (!arrival || !departure) return null
  const a = new Date(`${arrival}T00:00:00`)
  const d = new Date(`${departure}T00:00:00`)
  if (Number.isNaN(+a) || Number.isNaN(+d)) return null
  const n = Math.round((d - a) / 86400000)
  return n > 0 ? n : null
}

/* Everything the guest typed, written out the way it will read in the
   inbox — also the body of the mailto / WhatsApp fallback. */
function asPlainText(f) {
  const n = nightsBetween(f.arrival, f.departure)
  const rows = [
    ['Name', f.name],
    ['Email', f.email],
    ['Phone', withCode(f.phoneCountry, f.phone)],
    ['WhatsApp', f.whatsapp],
    ['Viber', f.viber],
    ['Arrival', f.arrival],
    ['Departure', f.departure],
    ['Nights', n != null ? String(n) : ''],
    ['Guests', `${f.adults} adult(s), ${f.children} child(ren)`],
    ['Details', f.details],
  ]
  return rows.filter(([, v]) => v && String(v).trim()).map(([k, v]) => `${k}: ${v}`).join('\n')
}

export default function BookingModal() {
  const { open, source, closeBooking } = useBooking()
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState('idle') // idle | sameday | wa | sending | sent | error
  // The messenger-number step's own working fields.
  const [waApp, setWaApp] = useState('WhatsApp') // WhatsApp | Viber
  const [waCountry, setWaCountry] = useState('Nepal')
  const [waNumber, setWaNumber] = useState('')
  const firstField = useRef(null)
  const waField = useRef(null)
  const sheet = useRef(null)

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  // Nights are derived from the two dates — never typed by the guest.
  const nights = nightsBetween(form.arrival, form.departure)
  const badRange = form.arrival && form.departure && nights == null

  // Close on Escape, hold the page still behind the sheet, and put the
  // cursor in the first field so the keyboard is usable straight away.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') closeBooking() }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    // Pause the smooth-scroll engine so the page behind the sheet stays put —
    // body overflow alone doesn't stop Lenis from scrolling the document.
    window.__lenis?.stop()
    const t = setTimeout(() => firstField.current?.focus(), 350)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
      window.__lenis?.start()
      clearTimeout(t)
    }
  }, [open, closeBooking])

  // A fresh sheet each time it is opened.
  useEffect(() => {
    if (open) {
      setForm(EMPTY); setStatus('idle')
      setWaApp('WhatsApp'); setWaCountry('Nepal'); setWaNumber('')
    }
  }, [open])

  // When the messenger step appears, prefill it with the phone they gave
  // (a good guess) and focus the number field.
  useEffect(() => {
    if (status !== 'wa') return
    if (form.phone.trim()) { setWaCountry(form.phoneCountry); setWaNumber(form.phone.trim()) }
    const t = setTimeout(() => waField.current?.focus(), 250)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status])

  const mailtoHref = `mailto:${brand.enquiryTo}?subject=${encodeURIComponent(
    'Room enquiry — Jhigu Casa'
  )}&body=${encodeURIComponent(asPlainText(form) || 'I would like to enquire about a room.')}`

  const whatsappHref = `${brand.whatsapp}?text=${encodeURIComponent(
    `Namaste! I'd like to enquire about a room at Jhigu Casa.\n\n${asPlainText(form)}`.trim()
  )}`
  const viberHref = brand.viber

  // Reusable "reach us directly" trio — WhatsApp · Viber · Email.
  const ReachButtons = () => (
    <div className="bk__reach">
      <a className="bk__reachBtn bk__reachBtn--wa" href={whatsappHref} target="_blank" rel="noreferrer"><WaIcon /> WhatsApp</a>
      <a className="bk__reachBtn bk__reachBtn--vb" href={viberHref}><ViberIcon /> Viber</a>
      <a className="bk__reachBtn" href={mailtoHref}><MailIcon /> Email</a>
    </div>
  )

  // Step 1 — the guest submits the form. Same-day stays are routed to a
  // "message us now" prompt; otherwise we ask for a WhatsApp/Viber number.
  const submit = (e) => {
    e.preventDefault()
    if (badRange) return
    if (form.arrival && form.arrival === TODAY) { setStatus('sameday'); return }
    setStatus('wa')
  }

  // Step 2 — save to Firestore; a Cloud Function emails it to brand.enquiryTo.
  // `skip` sends without a messenger number.
  const finalize = async (skip) => {
    if (status === 'sending') return
    const number = skip ? '' : withCode(waCountry, waNumber)
    const whatsapp = (!skip && waApp === 'WhatsApp') ? number : ''
    const viber = (!skip && waApp === 'Viber') ? number : ''
    setForm((f) => ({ ...f, whatsapp, viber }))
    setStatus('sending')
    try {
      const { submitBooking } = await import('../../lib/bookings')
      await submitBooking({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: withCode(form.phoneCountry, form.phone),
        whatsapp,
        viber,
        arrival: form.arrival,
        departure: form.departure,
        nights: nights != null ? String(nights) : '',
        adults: form.adults,
        children: form.children,
        details: form.details.trim(),
        source: source || 'site',
      })
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="bk"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: EASE }}
          onMouseDown={(e) => { if (e.target === e.currentTarget) closeBooking() }}
        >
          <motion.div
            ref={sheet}
            className="bk__sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="bk-title"
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.985 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <button className="bk__close" onClick={closeBooking} aria-label="Close">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>

            {status === 'sent' ? (
              <div className="bk__done">
                <span className="bk__doneMark" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 12.5l5 5L20 6.5" />
                  </svg>
                </span>
                <h2 className="bk__title" id="bk-title">
                  Thank you, {form.name.split(' ')[0] || 'friend'}. We’ll get back to you soon.
                </h2>
                <p className="bk__lede">Prefer to chat? Reach us directly on WhatsApp or Viber.</p>
                <ReachButtons />
                <button className="btn btn--ghost bk__doneClose" onClick={closeBooking}>Close</button>
              </div>
            ) : status === 'sameday' ? (
              <div className="bk__waStep">
                <header className="bk__head">
                  <span className="bk__kicker">Arriving today</span>
                  <h2 className="bk__title" id="bk-title">Let’s sort this out right away</h2>
                  <p className="bk__lede">
                    For a stay starting today, please message us directly — we’ll
                    confirm a room for you in minutes.
                  </p>
                </header>
                <div className="bk__chatRow">
                  <a className="bk__chat bk__chat--wa" href={whatsappHref} target="_blank" rel="noreferrer"><WaIcon /> Contact on WhatsApp</a>
                  <a className="bk__chat bk__chat--vb" href={viberHref}><ViberIcon /> Contact on Viber</a>
                </div>
                <div className="bk__waActions">
                  <button className="btn btn--pill" onClick={() => setStatus('wa')}>Send a request instead</button>
                  <button className="btn btn--ghost" onClick={closeBooking}>Close</button>
                </div>
              </div>
            ) : status === 'wa' || status === 'sending' || status === 'error' ? (
              <div className="bk__waStep">
                <header className="bk__head">
                  <span className="bk__kicker">Almost there</span>
                  <h2 className="bk__title" id="bk-title">Your WhatsApp or Viber number?</h2>
                  <p className="bk__lede">
                    So we can reach you quickly to confirm your booking. It’s optional —
                    tap Skip if you’d rather not.
                  </p>
                </header>

                <div className="bk__appToggle" role="tablist" aria-label="Choose messaging app">
                  <button type="button" role="tab" aria-selected={waApp === 'WhatsApp'} className={`bk__appOpt ${waApp === 'WhatsApp' ? 'is-active' : ''}`} onClick={() => setWaApp('WhatsApp')}>
                    <WaIcon /> WhatsApp
                  </button>
                  <button type="button" role="tab" aria-selected={waApp === 'Viber'} className={`bk__appOpt ${waApp === 'Viber' ? 'is-active' : ''}`} onClick={() => setWaApp('Viber')}>
                    <ViberIcon /> Viber
                  </button>
                </div>

                <label className="bk__field bk__field--wide">
                  <span>{waApp} number <i>optional</i></span>
                  <div className="bk__phone">
                    <select className="bk__code" value={waCountry} onChange={(e) => setWaCountry(e.target.value)} aria-label="Country">
                      {countryCodes.map((c) => <option key={c.n} value={c.n}>{c.n} ({c.d})</option>)}
                    </select>
                    <input ref={waField} type="tel" value={waNumber} onChange={(e) => setWaNumber(e.target.value)} placeholder={`${waApp} number`} />
                  </div>
                </label>

                {status === 'error' && (
                  <p className="bk__error" role="alert">
                    That didn’t go through. Please{' '}
                    <a href={mailtoHref}>send it by email</a> or{' '}
                    <a href={whatsappHref} target="_blank" rel="noreferrer">message us on WhatsApp</a> —
                    your answers are already filled in.
                  </p>
                )}

                <div className="bk__waActions">
                  <button className="btn btn--pill bk__submit" onClick={() => finalize(false)} disabled={status === 'sending'}>
                    {status === 'sending' ? 'Sending…' : 'Add & send request'}
                  </button>
                  <button className="btn btn--ghost" onClick={() => finalize(true)} disabled={status === 'sending'}>
                    Skip
                  </button>
                </div>
              </div>
            ) : (
              <>
                <header className="bk__head">
                  <span className="bk__kicker">Jhigu Casa · Kirtipur</span>
                  <h2 className="bk__title" id="bk-title">Book your room</h2>
                  <p className="bk__lede">
                    Tell us who is coming and when. We’ll confirm availability and hold
                    the room for you — no payment needed to enquire.
                  </p>
                </header>

                <form className="bk__form" onSubmit={submit} noValidate={false}>
                  {/* a bot-only field: real guests never see or fill it */}
                  <input type="text" name="_honey" className="bk__honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />

                  <label className="bk__field bk__field--wide">
                    <span>Your name</span>
                    <input ref={firstField} type="text" value={form.name} onChange={set('name')} required autoComplete="name" placeholder="Full name" />
                  </label>

                  <label className="bk__field">
                    <span>Email</span>
                    <input type="email" value={form.email} onChange={set('email')} required autoComplete="email" placeholder="you@example.com" />
                  </label>

                  <label className="bk__field">
                    <span>Phone <i>optional</i></span>
                    <div className="bk__phone">
                      <select className="bk__code" value={form.phoneCountry} onChange={set('phoneCountry')} aria-label="Country">
                        {countryCodes.map((c) => <option key={c.n} value={c.n}>{c.n} ({c.d})</option>)}
                      </select>
                      <input type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" placeholder="Phone number" />
                    </div>
                  </label>

                  <label className="bk__field">
                    <span>Arrival <i>optional</i></span>
                    <input type="date" value={form.arrival} onChange={set('arrival')} min={TODAY} />
                  </label>

                  <label className="bk__field">
                    <span>Departure <i>optional</i></span>
                    <input type="date" value={form.departure} onChange={set('departure')} min={form.arrival || TODAY} />
                  </label>

                  {/* nights are computed from the two dates, never typed */}
                  <p className={`bk__nights bk__field--wide ${badRange ? 'is-warn' : ''}`} aria-live="polite">
                    {nights != null ? (
                      <><b>{nights} night{nights === 1 ? '' : 's'}</b> — {form.arrival} → {form.departure}</>
                    ) : badRange ? (
                      'Departure should be after arrival.'
                    ) : (
                      'Pick arrival and departure and we’ll work out the nights.'
                    )}
                  </p>

                  <label className="bk__field">
                    <span>Adults</span>
                    <input type="number" min="1" max="40" value={form.adults} onChange={set('adults')} required />
                  </label>

                  <label className="bk__field">
                    <span>Children</span>
                    <input type="number" min="0" max="40" value={form.children} onChange={set('children')} />
                  </label>

                  <label className="bk__field bk__field--wide">
                    <span>Anything else we should know? <i>optional</i></span>
                    <textarea rows="5" value={form.details} onChange={set('details')} placeholder={DETAILS_PLACEHOLDER} />
                  </label>

                  <div className="bk__actions">
                    <button className="btn btn--pill bk__submit" type="submit" disabled={badRange}>
                      Request Booking
                    </button>
                    <span className="bk__or">or reach us directly</span>
                    <ReachButtons />
                  </div>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
