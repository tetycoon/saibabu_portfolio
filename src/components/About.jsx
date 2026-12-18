import { useRef, useState } from 'react'
import { gsap, useGSAP } from '../lib/motion'
import { about, profile } from '../data'
import { Squiggle } from './Bits'
import Wave from './Wave'

/** A fanned stack of real photos (Peach Portfolio). Click / tap / Enter sends the top photo to the back. */
function PhotoStack() {
  const [order, setOrder] = useState(about.photos.map((_, i) => i))
  const stack = useRef(null)
  const busy = useRef(false)
  const next = () => {
    if (busy.current) return
    busy.current = true
    const top = stack.current.querySelector(`[data-i="${order[0]}"]`)
    gsap.timeline({ onComplete: () => { busy.current = false } })
      .to(top, { x: 260, y: -40, rotate: 18, duration: 0.35, ease: 'power2.in' })
      .add(() => setOrder((o) => [...o.slice(1), o[0]]))
      .to(top, { x: 0, y: 0, rotate: 0, duration: 0.5, ease: 'back.out(1.6)' })
  }
  return (
    <div className="stack" ref={stack} onClick={next} role="button" tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), next())} aria-label="Show the next photo and role">
      {about.photos.map((p, i) => {
        const pos = order.indexOf(i)
        return (
          <figure key={p.src} data-i={i} className={`stack-card ${pos === 0 ? 'is-top' : ''}`} style={{ zIndex: 10 - pos, '--pos': pos }}>
            <img src={p.src} alt={p.alt} loading="lazy" />
            <figcaption><span className="role-kicker hand">I’m a</span><span className="role-name">{p.role}</span></figcaption>
          </figure>
        )
      })}
      <span className="stack-hint hand">tap to see my other roles ↻</span>
    </div>
  )
}

export default function About() {
  const root = useRef(null)
  useGSAP(() => {
    gsap.from('.stack-card', { y: 80, rotate: 0, opacity: 0, stagger: 0.12, duration: 1.1, ease: 'back.out(1.4)', scrollTrigger: { trigger: root.current, start: 'top 72%' } })
    gsap.from('.ab-copy > *', { y: 40, opacity: 0, stagger: 0.1, duration: 1.1, scrollTrigger: { trigger: '.ab-copy', start: 'top 80%' } })
    gsap.to('.ab-title .squiggle path', { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut', scrollTrigger: { trigger: '.ab-title', start: 'top 80%' } })
    gsap.from('.ab-area', { y: 20, scale: 0.8, opacity: 0, stagger: 0.07, duration: 0.8, ease: 'back.out(2)', scrollTrigger: { trigger: '.ab-areas', start: 'top 90%' } })
    gsap.from('.ab-quote', { y: 50, rotate: -4, opacity: 0, duration: 1.1, ease: 'back.out(1.5)', scrollTrigger: { trigger: '.ab-quote', start: 'top 88%' } })
  }, { scope: root })
  return (
    <section className="about section tint" id="about" ref={root}>
      <Wave />
      <div className="wrap ab-grid">
        <PhotoStack />
        <div className="ab-copy">
          <span className="pill">About me</span>
          <h2 className="h2 ab-title">Banker turned <span className="hl">trainer<Squiggle /></span></h2>
          {about.paragraphs.map((p) => <p className="lead" key={p}>{p}</p>)}
          <ul className="ab-areas" aria-label="Areas of experience">
            {about.areas.map((a) => <li className="ab-area" key={a}>{a}</li>)}
          </ul>
          <blockquote className="ab-quote">
            <span className="hand">my training philosophy</span>
            <p>“{about.philosophy}”</p>
          </blockquote>
          <p className="ab-langs"><b>Languages</b> {profile.languages.join(' · ')}</p>
        </div>
      </div>
    </section>
  )
}
