import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/motion'
import { organisations } from '../data'
import { Squiggle } from './Bits'
import Wave from './Wave'

/** Logo wall: tiles pop in like pinned cards, then breathe gently; hover lifts one. */
export default function Organisations() {
  const root = useRef(null)
  useGSAP(() => {
    gsap.to('.og-title .squiggle path', { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut', scrollTrigger: { trigger: '.og-title', start: 'top 80%' } })
    gsap.from('.og-tile', {
      y: 60, scale: 0.7, rotate: () => gsap.utils.random(-14, 14), opacity: 0,
      stagger: { each: 0.06, from: 'random' }, duration: 0.9, ease: 'back.out(1.8)',
      scrollTrigger: { trigger: '.og-wall', start: 'top 82%' },
    })
    gsap.from('.og-tile img', { scale: 0.6, opacity: 0, stagger: { each: 0.06, from: 'random' }, duration: 0.8, delay: 0.25, scrollTrigger: { trigger: '.og-wall', start: 'top 82%' } })
  }, { scope: root })
  return (
    <section className="orgs section" id="organisations" ref={root}>
      <Wave />
      <div className="wrap">
        <div className="sec-head center">
          <span className="pill">Organisations associated</span>
          <h2 className="h2 og-title">Trusted <span className="hl">by<Squiggle /></span></h2>
          <p className="hand sec-note">banks, academies, universities and manufacturers</p>
        </div>
        <ul className="og-wall">
          {organisations.map((o, i) => (
            <li className="og-tile" key={o.name} style={{ '--d': `${(i % 5) * -0.7}s` }}>
              <img src={o.logo} alt={o.name} loading="lazy" />
              <span className="og-name">{o.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
