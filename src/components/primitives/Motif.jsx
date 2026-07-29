/* ============================================================
   NEWARI MOTIFS
   Subtle, hand-drawn cultural geometry — not clip-art. Used as
   quiet dividers and accents so the page feels rooted in Kirtipur
   without ever shouting "Nepal". All inherit `currentColor`.
   ============================================================ */

/* A slim lattice band, echoing carved wooden window screens (aankhijhyal).
   Tiles horizontally; use as a divider between scenes. */
export function Lattice({ className = '', height = 22 }) {
  return (
    <svg
      className={`motif motif--lattice ${className}`}
      height={height}
      viewBox="0 0 48 24"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      role="presentation"
    >
      <defs>
        <pattern id="latticeTile" width="24" height="24" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M12 1 L23 12 L12 23 L1 12 Z" />
            <path d="M12 7 L17 12 L12 17 L7 12 Z" />
            <path d="M0 12 H2 M22 12 H26 M12 0 V2 M12 22 V26" />
          </g>
        </pattern>
      </defs>
      <rect width="48" height="24" fill="url(#latticeTile)" />
    </svg>
  )
}

/* A centered rule with a diamond — a gentle full-width divider. */
export function Rule({ className = '' }) {
  return (
    <div className={`motif-rule ${className}`} aria-hidden="true">
      <span className="motif-rule__line" />
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor">
        <path d="M8 1 L15 8 L8 15 L1 8 Z" strokeWidth="1" />
        <circle cx="8" cy="8" r="1.6" fill="currentColor" stroke="none" />
      </svg>
      <span className="motif-rule__line" />
    </div>
  )
}

/* A temple-arch (torana) silhouette to crown a headline or frame. */
export function Torana({ className = '', width = 120 }) {
  return (
    <svg
      className={`motif motif--torana ${className}`}
      width={width}
      viewBox="0 0 120 46"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      role="presentation"
    >
      <path d="M4 45 V22 Q60 -12 116 22 V45" strokeWidth="1.2" />
      <path d="M14 45 V26 Q60 -1 106 26 V45" strokeWidth="0.8" opacity="0.6" />
      <path d="M60 6 V0 M56 3 h8" strokeWidth="1" />
      <circle cx="60" cy="20" r="2" fill="currentColor" stroke="none" />
    </svg>
  )
}

/* A hand-drawn underline — an ink stroke, never a straight rule.
   Draws itself on view when `draw` is set. */
export function Underline({ className = '', draw = true }) {
  return (
    <svg
      className={`motif-underline ${draw ? 'is-draw' : ''} ${className}`}
      viewBox="0 0 300 16"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M4 9 C 60 3, 110 13, 160 8 S 250 3, 296 10"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

/* The endless knot (a Buddhist auspicious symbol) — a small mark of
   continuity, used as an ornament between thoughts. */
export function Knot({ className = '', size = 26 }) {
  return (
    <svg
      className={`motif motif--knot ${className}`}
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
      aria-hidden="true"
      role="presentation"
    >
      <path d="M14 14 h12 v12 h-12 z" transform="rotate(45 20 20)" />
      <path d="M9 20 h22 M20 9 v22" />
      <path d="M13 13 l14 14 M27 13 l-14 14" opacity="0.55" />
    </svg>
  )
}

/* A small sun/lotus seal — a stamp for section openers. */
export function Seal({ className = '', size = 34 }) {
  const rays = Array.from({ length: 12 })
  return (
    <svg
      className={`motif motif--seal ${className}`}
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      role="presentation"
    >
      <circle cx="20" cy="20" r="7" strokeWidth="1.1" />
      <circle cx="20" cy="20" r="2" fill="currentColor" stroke="none" />
      {rays.map((_, i) => {
        const a = (i / 12) * Math.PI * 2
        const x1 = 20 + Math.cos(a) * 10
        const y1 = 20 + Math.sin(a) * 10
        const x2 = 20 + Math.cos(a) * 15
        const y2 = 20 + Math.sin(a) * 15
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="1" />
      })}
    </svg>
  )
}
