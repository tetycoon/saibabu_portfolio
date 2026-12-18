import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/motion'
import { education } from '../data'
import { Squiggle, Icon } from './Bits'
import Wave from './Wave'
import Odometer, { rollOdometers } from './Odometer'

/** Education as diploma cards that flip up in 3D, years rolling in; hover tilts toward the pointer. */
export default function Education() {
  const root = useRef(null)
  useGSAP(() => {
    gsap.to('.ed-title .squiggle path', { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut', scrollTrigger: { trigger: '.ed-title', start: 'top 80%' } })
    const tl = gsap.timeline({ scrollTrigger: { trigger: '.ed-grid', start: 'top 80%' } })
    tl.from('.ed-card', { rotationX: -75, y: 60, opacity: 0, transformOrigin: '50% 100%', stagger: 0.15, duration: 1.2, ease: 'back.out(1.3)' })
    rollOdometers(gsap.utils.toArray('.ed-card .odo-col', root.current), tl, 0.3)
    tl.from('.ed-ribbon', { scale: 0, rotate: -30, stagger: 0.15, duration: 0.7, ease: 'back.out(3)' }, 0.8)
  }, { scope: root })

  const tilt = (e) => {
    const c = e.currentTarget, r = c.getBoundingClientRect()
    gsap.to(c, { rotationY: ((e.clientX - r.left) / r.width - 0.5) * 10, rotationX: -((e.clientY - r.top) / r.height - 0.5) * 8, duration: 0.5, ease: 'power3.out', transformPerspective: 900 })
  }
  const reset = (e) => gsap.to(e.currentTarget, { rotationY: 0, rotationX: 0, duration: 0.8, ease: 'elastic.out(1, 0.5)' })

  return (
    <section className="education section" id="education" ref={root}>
      <Wave />
      <div className="wrap">
        <div className="sec-head center">
          <span className="pill">Education</span>
          <h2 className="h2 ed-title">Always a <span className="hl">student<Squiggle /></span></h2>
          <p className="hand sec-note">and a Certified NLP Master Practitioner</p>
        </div>
        <div className="ed-grid">
          {education.map((e) => (
            <article className="ed-card" key={e.degree} onPointerMove={tilt} onPointerLeave={reset}>
              <span className="ed-ribbon"><Icon name="cap" size={22} /></span>
              <span className="ed-year"><Odometer value={e.year} /></span>
              <span className="ed-short">{e.short}</span>
              <h3>{e.degree}</h3>
              <span className="ed-spec">{e.spec}</span>
              <p>{e.school}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
