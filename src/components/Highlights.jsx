import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/motion'
import { highlights } from '../data'
import { Squiggle, Icon } from './Bits'
import Wave from './Wave'
import Odometer, { rollOdometers } from './Odometer'

/** Professional highlights: cards drop in with a stagger and their numbers roll into place. */
export default function Highlights() {
  const root = useRef(null)
  useGSAP(() => {
    gsap.to('.hl-title .squiggle path', { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut', scrollTrigger: { trigger: '.hl-title', start: 'top 80%' } })
    const tl = gsap.timeline({ scrollTrigger: { trigger: '.hl-grid', start: 'top 80%' } })
    tl.from('.hl-card', { y: 70, rotate: (i) => (i % 2 ? 5 : -5), opacity: 0, stagger: 0.09, duration: 1, ease: 'back.out(1.5)' })
    rollOdometers(gsap.utils.toArray('.hl-card .odo-col', root.current), tl, 0.2)
    tl.from('.hl-icon', { scale: 0, rotate: -40, stagger: 0.1, duration: 0.8, ease: 'back.out(3)' }, 0.5)
  }, { scope: root })
  return (
    <section className="highlights section" id="highlights" ref={root}>
      <Wave flip />
      <div className="wrap">
        <div className="sec-head center">
          <span className="pill">Professional highlights</span>
          <h2 className="h2 hl-title">Twenty-five years, <span className="hl">one craft<Squiggle /></span></h2>
          <p className="hand sec-note">from branch banking to boardroom training ↓</p>
        </div>
        <div className="hl-grid">
          {highlights.map((h) => (
            <article className={`hl-card ${h.icon ? 'is-icon' : ''}`} key={h.label}>
              {h.icon
                ? <span className="hl-icon"><Icon name={h.icon} size={34} /></span>
                : <div className="hl-val"><Odometer value={h.value} /><small>{h.suffix}</small></div>}
              <h3>{h.label}</h3>
              <p>{h.note}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
