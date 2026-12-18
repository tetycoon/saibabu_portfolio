import { useCallback, useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, lenis } from '../lib/motion'
import { moments, pillars } from '../data'
import { Squiggle } from './Bits'
import Wave from './Wave'

const scatter = [
  { x: -140, y: 120, r: -16 },
  { x: 60, y: 200, r: 12 },
  { x: 160, y: 90, r: 14 },
  { x: -60, y: 160, r: -10 },
  { x: 120, y: 140, r: 9 },
]
const rest = [-2.5, 2, 3, -1.5, 2.5]

function Lightbox({ index, onClose, onStep }) {
  const ref = useRef(null)
  const m = moments[index]
  useEffect(() => {
    lenis?.stop()
    ref.current.querySelector('.lb-close').focus()
    gsap.fromTo(ref.current, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power2.out' })
    const key = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onStep(1)
      if (e.key === 'ArrowLeft') onStep(-1)
    }
    addEventListener('keydown', key)
    return () => { removeEventListener('keydown', key); lenis?.start() }
  }, [onClose, onStep])
  useEffect(() => {
    gsap.fromTo(ref.current.querySelector('.lb-frame'), { y: 40, scale: 0.9, rotate: -3, opacity: 0 }, { y: 0, scale: 1, rotate: 0, opacity: 1, duration: 0.7, ease: 'back.out(1.5)' })
  }, [index])
  return (
    <div className="lightbox" ref={ref} role="dialog" aria-modal="true" aria-label={m.caption} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <figure className="lb-frame">
        <img src={m.src} alt={m.caption} />
        <figcaption><b>{m.caption}</b><span className="hand">{m.note}</span><small>{index + 1} / {moments.length}</small></figcaption>
      </figure>
      <button className="lb-btn lb-prev" onClick={() => onStep(-1)} aria-label="Previous photo">←</button>
      <button className="lb-btn lb-next" onClick={() => onStep(1)} aria-label="Next photo">→</button>
      <button className="lb-btn lb-close" onClick={onClose} aria-label="Close">✕</button>
    </div>
  )
}

/** Polaroids start tossed on the table and settle as you scroll; photos develop in; click to view. */
export default function Moments() {
  const root = useRef(null)
  const [open, setOpen] = useState(-1)
  const close = useCallback(() => setOpen(-1), [])
  const step = useCallback((d) => setOpen((i) => (i + d + moments.length) % moments.length), [])

  useGSAP(() => {
    gsap.to('.mo-title .squiggle path', { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut', scrollTrigger: { trigger: '.mo-title', start: 'top 80%' } })
    const cards = gsap.utils.toArray('.mo-item', root.current)
    const mm = gsap.matchMedia()
    mm.add('(min-width: 761px)', () => {
      cards.forEach((c, i) => {
        const s = scatter[i % scatter.length]
        gsap.fromTo(c, { x: s.x, y: s.y, rotate: s.r }, { x: 0, y: 0, rotate: rest[i % rest.length], ease: 'none', scrollTrigger: { trigger: '.mo-board', start: 'top 95%', end: 'top 30%', scrub: 0.6 } })
      })
    })
    mm.add('(max-width: 760px)', () => {
      cards.forEach((c, i) => gsap.fromTo(c, { y: 70, rotate: i % 2 ? 8 : -8, opacity: 0 }, { y: 0, rotate: rest[i % rest.length], opacity: 1, duration: 1, ease: 'back.out(1.4)', scrollTrigger: { trigger: c, start: 'top 90%' } }))
    })
    // photos "develop": a clip reveal plus a warm fade, like an instant print
    gsap.utils.toArray('.mo-photo', root.current).forEach((p) => {
      gsap.fromTo(p, { clipPath: 'inset(0 0 100% 0)', filter: 'sepia(0.8) brightness(1.4)' }, { clipPath: 'inset(0 0 0% 0)', filter: 'sepia(0) brightness(1)', duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: p, start: 'top 85%' } })
    })
  }, { scope: root })

  return (
    <section className="moments section navy" id="moments" ref={root}>
      <Wave flip />
      <div className="wrap">
        <div className="sec-head center">
          <span className="pill pill-light">Training moments</span>
          <h2 className="h2 mo-title">Where learning <span className="hl">happens<Squiggle /></span></h2>
          <p className="hand sec-note">tap a photo to take a closer look</p>
        </div>
        <div className="mo-board">
          {moments.map((m, i) => (
            <button className={`mo-item polaroid mo-${m.shape} mo-${i}`} key={m.src} onClick={() => setOpen(i)} aria-label={`Open photo: ${m.caption}`}>
              <span className="tape" />
              <span className="mo-photo"><img src={m.src} alt={m.caption} loading="lazy" /></span>
              <span className="mo-cap hand">{m.note}</span>
              <span className="mo-zoom" aria-hidden="true">⤢</span>
            </button>
          ))}
          <div className="mo-item mo-note" aria-label="Training pillars">
            <span className="hand">how every session is built</span>
            <ul>{pillars.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        </div>
      </div>
      {open >= 0 && <Lightbox index={open} onClose={close} onStep={step} />}
    </section>
  )
}
