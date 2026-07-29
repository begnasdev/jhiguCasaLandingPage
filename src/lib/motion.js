/* ============================================================
   JHIGU CASA — MOTION LANGUAGE
   Shared Framer Motion variants. Motion here is meant to feel
   like weight and breath, never like a demo of what can move.
   Natural easing, gentle overshoot, honest timing.
   ============================================================ */

export const EASE = [0.22, 1, 0.36, 1] // soft ease-out
export const EASE_SOFT = [0.33, 1, 0.68, 1]

/* Fade + rise. The workhorse for text and blocks. */
export const rise = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE },
  },
}

/* Slower, larger settle for hero-scale elements. */
export const riseSlow = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 1.2, ease: EASE } },
}

/* Container that staggers its children on reveal. */
export const stagger = (delay = 0, each = 0.09) => ({
  hidden: {},
  show: {
    transition: { staggerChildren: each, delayChildren: delay },
  },
})

/* A single word/line for split-text reveals. */
export const word = {
  hidden: { opacity: 0, y: '0.5em' },
  show: {
    opacity: 1,
    y: '0em',
    transition: { duration: 0.7, ease: EASE },
  },
}

/* Image "breathing" scale — subtle, on view. */
export const imageReveal = {
  hidden: { scale: 1.12, opacity: 0 },
  show: {
    scale: 1,
    opacity: 1,
    transition: { duration: 1.4, ease: EASE },
  },
}

/* Shared viewport config so reveals fire once, a little early.
   `amount` is kept low (0.2) on purpose: a higher threshold can
   fail to ever trigger for elements taller than the viewport,
   which would leave content permanently hidden on small screens. */
export const inView = { once: true, amount: 0.2, margin: '0px 0px -8% 0px' }
