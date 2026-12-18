import { useRef } from 'react'
import { gsap, useGSAP, goTo, SplitText } from '../lib/motion'
import { profile, heroCounts } from '../data'
import Portrait from './Portrait'
import { Squiggle, Arrow, Spark } from './Bits'

const Chars = ({ text }) => text.split('').map((c, i) => <span className="ch-mask" key={i}><span className="ch">{c}</span></span>)

export default function Hero({ ready }) {
  const root = useRef(null)

  useGSAP(() => {
    if (!ready) return
    const quote = SplitText.create('.hr-quote', { type: 'words', mask: 'words' })
    const tl = gsap.timeline()
    tl.from('.hr-hello', { y: 20, opacity: 0, duration: 0.8 })
      .from('.hr-name .ch', { yPercent: 110, rotate: 8, stagger: 0.05, duration: 1.1 }, 0.1)
      .to('.hr-name .squiggle path', { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut' }, 0.7)
      .from('.hr-role', { y: 24, opacity: 0, duration: 0.9 }, 0.45)
      .from(quote.words, { yPercent: 105, stagger: 0.035, duration: 0.9 }, 0.6)
      .from('.hr-counts, .hr-ctas', { y: 30, opacity: 0, stagger: 0.1, duration: 1 }, 0.9)
      .from('.hr-blob', { scale: 0.6, opacity: 0, duration: 1.4, ease: 'elastic.out(1, 0.7)' }, 0.1)
      .from('.hr-ring', { scale: 0.3, opacity: 0, duration: 1.4, ease: 'expo.out' }, 0.2)
      .from('.hr-dot', { scale: 0, duration: 0.9, ease: 'back.out(3)' }, 0.8)
      .from('.hr-person', { yPercent: 30, opacity: 0, duration: 1.2, ease: 'back.out(1.4)' }, 0.3)
      .from('.hr-say', { scale: 0, opacity: 0, duration: 0.7, ease: 'back.out(2.5)' }, 1.3)
      .from('.hr-note', { opacity: 0, x: -10, duration: 0.6 }, 1.6)
      .to('.hr-note .hand-arrow path', { strokeDashoffset: 0, duration: 0.8, stagger: 0.3, ease: 'power2.inOut' }, 1.6)
    return () => quote.revert()
  }, { scope: root, dependencies: [ready] })

  useGSAP(() => {
    gsap.to('.hr-visual', { yPercent: -8, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
  }, { scope: root })

  return (
    <section className="hero" id="top" ref={root}>
      <div className="hr-grid">
        <div className="hr-copy">
          <p className="hr-hello hand">Hello, I’m <span aria-hidden="true">👋</span></p>
          <h1 className="hr-name" aria-label={profile.full}>
            <span className="hr-rp" aria-hidden="true"><Chars text="RP" /></span>
            <span className="hr-name-text" aria-hidden="true"><Chars text="SAIBABU" /><Squiggle /></span>
          </h1>
          <p className="hr-role">
            {profile.title.split(' | ').map((t, i) => <span key={t}>{i > 0 && <Spark />}{t}</span>)}
          </p>
          <p className="hr-quote">{profile.headline.join(' ')}</p>
          <ul className="hr-counts" aria-label="Highlights">
            {heroCounts.map((c) => <li key={c.label}><b>{c.value}</b><span>{c.label}</span></li>)}
          </ul>
          <div className="hr-ctas">
            <button className="btn btn-navy" onClick={() => goTo('#programmes')}>Explore programmes <span>→</span></button>
            <button className="btn btn-line" onClick={() => goTo('#contact')}>Book a session</button>
          </div>
        </div>

        <div className="hr-visual">
          <Portrait ready={ready} />
          <div className="hr-note hand">
            move your cursor,<br />I’ll lean in!
            <Arrow />
          </div>
        </div>
      </div>
    </section>
  )
}
