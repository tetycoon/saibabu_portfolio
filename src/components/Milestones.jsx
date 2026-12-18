import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/motion'
import { achievements, credentials, numbers } from '../data'
import { Squiggle, Icon } from './Bits'
import Wave from './Wave'
import Odometer, { rollOdometers } from './Odometer'

const icons = ['trophy', 'people', 'spark', 'bank', 'mind', 'star']

/** Achievements, then the certificate wall, then "by the numbers" with rolling odometers (Peach Portfolio). */
export default function Milestones() {
  const root = useRef(null)
  useGSAP(() => {
    gsap.utils.toArray('.squiggle path', root.current).forEach((p) =>
      gsap.to(p, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut', scrollTrigger: { trigger: p, start: 'top 85%' } }))
    gsap.from('.ac-card', { x: (i) => (i % 2 ? 50 : -50), opacity: 0, stagger: 0.08, duration: 1, scrollTrigger: { trigger: '.ac-grid', start: 'top 82%' } })
    gsap.from('.ac-icon', { scale: 0, rotate: -60, stagger: 0.08, duration: 0.8, ease: 'back.out(3)', delay: 0.3, scrollTrigger: { trigger: '.ac-grid', start: 'top 82%' } })
    gsap.from('.cert-frame', { y: 50, rotate: (i) => (i % 2 ? 8 : -8), opacity: 0, stagger: 0.06, duration: 0.9, ease: 'back.out(1.6)', scrollTrigger: { trigger: '.ms-wall', start: 'top 85%' } })
    gsap.from('.cert-seal', { scale: 0, rotate: -90, stagger: 0.06, duration: 0.7, ease: 'back.out(3)', delay: 0.5, scrollTrigger: { trigger: '.ms-wall', start: 'top 85%' } })

    const tl = gsap.timeline({ scrollTrigger: { trigger: '.nums', start: 'top 82%' } })
    tl.from('.num-cell', { y: 40, opacity: 0, stagger: 0.12, duration: 0.8, ease: 'power3.out' })
    rollOdometers(gsap.utils.toArray('.nums .odo-col', root.current), tl)
    tl.from('.num-line', { scaleX: 0, stagger: 0.12, duration: 1.2, ease: 'expo.inOut' }, 0.4)
      .from('.num-meta, .num-note', { y: 12, opacity: 0, stagger: 0.08, duration: 0.6 }, 0.9)
  }, { scope: root })

  return (
    <section className="milestones section tint" id="credentials" ref={root}>
      <Wave flip />
      <div className="wrap">
        <div className="sec-head center">
          <span className="pill">Achievements</span>
          <h2 className="h2">Key <span className="hl">achievements<Squiggle /></span></h2>
        </div>
        <div className="ac-grid">
          {achievements.map((a, i) => (
            <article className="ac-card" key={a.title}>
              <span className="ac-icon"><Icon name={icons[i]} size={26} /></span>
              <div><h3>{a.title}</h3><p>{a.text}</p></div>
            </article>
          ))}
        </div>

        <div className="sec-head center ms-sub">
          <span className="pill">Credentials</span>
          <h2 className="h2">Certificate <span className="hl">wall<Squiggle /></span></h2>
        </div>
        <div className="ms-wall">
          {credentials.map(([t, by], i) => (
            <figure className="cert-frame" key={t} style={{ '--r': `${[-2, 1.5, -1, 2][i % 4]}deg` }}>
              <span className="cert-border">
                <span className="cert-logo"><Icon name={i < 4 ? 'star' : 'cap'} size={26} /></span>
                <b>{t}</b>
                <span className="cert-by">{by}</span>
                <span className="cert-seal">✓</span>
              </span>
            </figure>
          ))}
        </div>

        <div className="sec-head center ms-sub">
          <h2 className="h2">By the <span className="hl">numbers<Squiggle /></span></h2>
        </div>
        <div className="nums">
          {numbers.map((s) => (
            <div className="num-cell" key={s.label}>
              <div className="num-val"><Odometer value={s.value} /><small>{s.suffix}</small></div>
              <i className="num-line" />
              <div className="num-meta"><b>{s.label}</b></div>
              <span className="num-note">{s.note}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
