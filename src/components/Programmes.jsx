import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/motion'
import { portfolio } from '../data'
import { Squiggle, Icon } from './Bits'
import Wave from './Wave'

const scatter = [
  { x: 110, y: 70, r: -9 },
  { x: 0, y: 150, r: 7 },
  { x: -110, y: 50, r: -5 },
  { x: 160, y: 40, r: 6 },
  { x: -160, y: 110, r: -8 },
]

function ProgrammeCard({ p, i }) {
  return (
    <article className="pg-card">
      <div className="pg-window" style={{ background: p.color }}>
        <div className="pg-bar"><i /><i /><i /><span>{p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}</span></div>
        <div className="pg-art">
          <span className="pg-icon"><Icon name={p.icon} size={46} /></span>
          <span className="pg-count"><b>{p.items.length}</b>{i === 4 ? 'industries' : 'programmes'}</span>
          <span className="pg-orbit" aria-hidden="true">{p.items.slice(0, 2).map((t, k) => <em key={t} style={{ '--k': k }}>{t}</em>)}</span>
        </div>
      </div>
      <div className="pg-body">
        <div className="pg-top"><span className="pg-no">0{i + 1}</span><span className="pg-tag">{i === 4 ? 'Sectors' : 'Programmes'}</span></div>
        <h3>{p.title}</h3>
        <ul className="chips">{p.items.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
    </article>
  )
}

/** Programme cards start tossed on a table and settle into a tidy layout as you scroll. */
export default function Programmes() {
  const root = useRef(null)
  useGSAP(() => {
    gsap.to('.pg-title .squiggle path', { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut', scrollTrigger: { trigger: '.pg-title', start: 'top 80%' } })
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1001px)', () => {
      gsap.utils.toArray('.pg-card', root.current).forEach((c, i) => {
        const s = scatter[i % scatter.length]
        gsap.fromTo(c, { x: s.x, y: s.y, rotate: s.r }, {
          x: 0, y: 0, rotate: 0, ease: 'none',
          scrollTrigger: { trigger: c, start: 'top 98%', end: 'top 45%', scrub: 0.6 },
        })
      })
    })
    mm.add('(max-width: 1000px)', () => {
      gsap.utils.toArray('.pg-card', root.current).forEach((c, i) => {
        gsap.from(c, { y: 60, rotate: i % 2 ? 4 : -4, opacity: 0, duration: 1, scrollTrigger: { trigger: c, start: 'top 88%' } })
      })
    })
    gsap.from('.pg-card .chips li', { y: 10, opacity: 0, stagger: 0.015, duration: 0.5, scrollTrigger: { trigger: '.pg-cards', start: 'top 60%' } })
  }, { scope: root })

  return (
    <section className="programmes section tint" id="programmes" ref={root}>
      <Wave />
      <div className="wrap">
        <div className="sec-head">
          <span className="pill">Training portfolio</span>
          <h2 className="h2 pg-title">Programmes I <span className="hl">deliver<Squiggle /></span></h2>
          <p className="hand sec-note">scroll to tidy up the table ↓</p>
        </div>
        <div className="pg-cards">
          {portfolio.map((p, i) => <ProgrammeCard key={p.title} p={p} i={i} />)}
        </div>
      </div>
    </section>
  )
}
