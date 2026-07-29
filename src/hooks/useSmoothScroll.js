import { useEffect } from 'react'
import Lenis from 'lenis'

/* Smooth, weighted scrolling — the single biggest contributor to
   a page feeling "expensive". Disabled automatically for guests
   who prefer reduced motion. Exposes lenis on window so anchor
   navigation can scroll-to with the same easing. */
export function useSmoothScroll(enabled = true) {
  useEffect(() => {
    if (!enabled) return
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    if (prefersReduced) return

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6,
    })

    window.__lenis = lenis

    let raf
    const loop = (time) => {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      window.__lenis = undefined
    }
  }, [enabled])
}

/* Scroll to a section id with Lenis if present, else native.
   'top' is a special target (the brand logo) — scroll to the very top. */
export function scrollToId(id) {
  if (id === 'top') {
    if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.2 })
    else window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  const el = document.getElementById(id)
  if (!el) return
  if (window.__lenis) {
    window.__lenis.scrollTo(el, { offset: -10, duration: 1.4 })
  } else {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
