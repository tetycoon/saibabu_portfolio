/* Small hand-drawn bits used around the site (from Peach Portfolio, MIT) + a line-icon set. */
export function Squiggle({ className = '' }) {
  return (
    <svg className={`squiggle ${className}`} viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
      <path d="M2 14 C 30 2, 50 24, 80 12 S 130 2, 160 13 S 215 24, 245 11 S 285 4, 298 12" pathLength="1" />
    </svg>
  )
}

export function Arrow({ className = '' }) {
  return (
    <svg className={`hand-arrow ${className}`} viewBox="0 0 120 80" aria-hidden="true">
      <path d="M6 10 C 40 4, 86 18, 100 60" pathLength="1" />
      <path d="M86 52 L 101 64 L 108 46" pathLength="1" />
    </svg>
  )
}

export function Spark({ className = '' }) {
  return (
    <svg className={`spark ${className}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0c.8 6.4 3.6 9.6 12 12-8.4 2.4-11.2 5.6-12 12-.8-6.4-3.6-9.6-12-12C8.4 9.6 11.2 6.4 12 0z" />
    </svg>
  )
}

const paths = {
  bank: 'M3 10h18M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18M12 3l9 5H3l9-5z',
  star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3z',
  people: 'M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM2.5 20c.6-3.6 3.3-6 6.5-6s5.9 2.4 6.5 6M16 4.3a3.5 3.5 0 010 6.4M18 14.3c2 .8 3.2 2.9 3.5 5.7',
  mind: 'M9 21v-3H6.5A1.5 1.5 0 015 16.5V14l-2-.6L5 10a7 7 0 1114 1.5c0 2.3-1 3.7-2 4.7V21M11 7.5a2.5 2.5 0 012.5 2.5M12 13h0',
  spark: 'M12 2v4M12 18v4M2 12h4M18 12h4M5 5l2.8 2.8M16.2 16.2L19 19M5 19l2.8-2.8M16.2 7.8L19 5M12 8.5a3.5 3.5 0 110 7 3.5 3.5 0 010-7z',
  factory: 'M3 21V10l5 3V10l5 3V10l5 3V4h3v17H3zM7 17h2M12 17h2M17 17h1',
  growth: 'M3 20h18M5 16l4.5-4.5 3.5 3.5L20 8M15 8h5v5',
  headset: 'M4 14v-2a8 8 0 0116 0v2M4 14h3v5H5a1 1 0 01-1-1v-4zM20 14h-3v5h2a1 1 0 001-1v-4zM17 19c0 1.5-2 2.5-5 2.5',
  desk: 'M3 18h18M5 18v3M19 18v3M12 7v2M6 15a6 6 0 0112 0H6zM10.5 5.5h3',
  ledger: 'M6 3h11a2 2 0 012 2v16H8a2 2 0 01-2-2V3zM6 19a2 2 0 012-2h11M10 7h6M10 10.5h6M10 14h3',
  mic: 'M12 3a3 3 0 013 3v5a3 3 0 01-6 0V6a3 3 0 013-3zM6 11a6 6 0 0012 0M12 17v4M8.5 21h7',
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z',
  mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
  linkedin: 'M4 9h3.5v11H4zM5.75 3.5a2 2 0 110 4 2 2 0 010-4zM10.5 9H14v1.6c.6-1 1.8-1.9 3.6-1.9 3.2 0 3.9 2.1 3.9 4.9V20H18v-5.6c0-1.4 0-3-1.9-3s-2.1 1.4-2.1 2.9V20h-3.5z',
  cap: 'M2 9l10-5 10 5-10 5L2 9zM6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  trophy: 'M8 4h8v5a4 4 0 01-8 0V4zM8 6H4.5a3 3 0 003.5 4M16 6h3.5a3 3 0 01-3.5 4M12 13v4M8 21h8M9.5 17h5',
}

/** Line icon. `fill` icons (linkedin) are filled, the rest stroked. */
export function Icon({ name, size = 24, className = '' }) {
  const filled = name === 'linkedin'
  return (
    <svg className={`icon ${className}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"
      fill={filled ? 'currentColor' : 'none'} stroke={filled ? 'none' : 'currentColor'} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  )
}
