import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, Draggable, coarse } from '../lib/motion'
import { expertise } from '../data'
import { Squiggle } from './Bits'
import Wave from './Wave'

const stickers = expertise.flatMap((g, gi) => g.items.map((s) => ({ s, gi, tone: g.tone })))

/** Sticker sheet of skills (Peach Portfolio): drag them around, or hit Shuffle. */
export default function Expertise() {
  const root = useRef(null)
  const board = useRef(null)
  const [focus, setFocus] = useState(-1)

  const layout = (animate) => {
    const els = gsap.utils.toArray('.skill', board.current)
    const flow = innerWidth < 900
    board.current.classList.toggle('flow', flow)
    if (flow) {
      board.current.style.height = ''
      if (animate) {
        const parent = board.current
        els.sort(() => Math.random() - 0.5).forEach((el) => parent.appendChild(el))
      }
      els.forEach((el, k) => gsap.to(el, { x: 0, y: 0, xPercent: 0, yPercent: 0, rotate: animate ? gsap.utils.random(-7, 7) : ((k * 29) % 11) - 5, duration: animate ? 0.8 : 0, ease: 'elastic.out(1, 0.6)' }))
      return
    }
    const cols = 3
    const rows = Math.ceil(els.length / cols)
    const rowH = 80
    board.current.style.height = `${rows * rowH + 60}px`
    const order = els.map((_, i) => i)
    if (animate) order.sort(() => Math.random() - 0.5)
    els.forEach((el, k) => {
      const idx = order[k]
      const c = idx % cols, r = Math.floor(idx / cols)
      const jx = animate ? gsap.utils.random(-1.5, 1.5) : (((k * 37) % 7) - 3) * 0.5
      const jy = animate ? gsap.utils.random(-12, 12) : ((k * 53) % 21) - 10
      gsap.to(el, {
        left: `${4 + ((c + 0.5) / cols) * 92 + jx}%`,
        top: `${30 + (r + 0.5) * rowH + jy * 0.6}px`,
        x: 0, y: 0, xPercent: -50, yPercent: -50, rotate: animate ? gsap.utils.random(-12, 12) : ((k * 29) % 17) - 8,
        duration: animate ? 1.1 : 0, ease: 'elastic.out(1, 0.6)', delay: animate ? k * 0.015 : 0,
      })
    })
  }

  useEffect(() => {
    layout(false)
    let w = innerWidth
    const on = () => { if (innerWidth !== w) { w = innerWidth; layout(false) } }
    addEventListener('resize', on)
    return () => removeEventListener('resize', on)
  }, [])

  useGSAP(() => {
    gsap.to('.sk-title .squiggle path', { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut', scrollTrigger: { trigger: '.sk-title', start: 'top 80%' } })
    gsap.from('.skill', { scale: 0, stagger: { each: 0.03, from: 'random' }, duration: 0.7, ease: 'back.out(2.6)', scrollTrigger: { trigger: board.current, start: 'top 80%' } })
    gsap.from('.sk-legend button', { y: 16, opacity: 0, stagger: 0.07, duration: 0.7, scrollTrigger: { trigger: '.sk-legend', start: 'top 90%' } })
    Draggable.create('.skill', {
      bounds: board.current,
      allowNativeTouchScrolling: coarse, // touch: vertical swipes scroll the page, sideways swipes toss a sticker
      onPress() { gsap.to(this.target, { scale: 1.15, rotate: 0, zIndex: 5, duration: 0.2 }) },
      onRelease() { gsap.to(this.target, { scale: 1, rotate: gsap.utils.random(-12, 12), zIndex: 1, duration: 0.6, ease: 'elastic.out(1, 0.5)' }) },
    })
  }, { scope: root })

  return (
    <section className="skills section" id="expertise" ref={root}>
      <Wave flip />
      <div className="wrap">
        <div className="sec-head sk-head">
          <div>
            <span className="pill">Core expertise</span>
            <h2 className="h2 sk-title">What I <span className="hl">bring<Squiggle /></span></h2>
          </div>
          <div className="sk-side">
            <p className="hand sec-note">{coarse ? 'swipe a sticker sideways to toss it' : 'psst, these stickers are draggable'}</p>
            <button className="btn btn-line" onClick={() => layout(true)}>Shuffle ✦</button>
          </div>
        </div>
        <div className="sk-legend" role="group" aria-label="Highlight an expertise area">
          {expertise.map((g, gi) => (
            <button key={g.group} className={`tone-${g.tone} ${focus === gi ? 'is-on' : ''}`} aria-pressed={focus === gi}
              onClick={() => setFocus((f) => (f === gi ? -1 : gi))}>
              <i />{g.group}<small>{g.items.length}</small>
            </button>
          ))}
        </div>
        <div className={`sk-board ${focus >= 0 ? 'has-focus' : ''}`} ref={board}>
          {stickers.map(({ s, gi, tone }) => <span key={s} className={`skill tone-${tone} ${focus === gi ? 'is-focus' : ''}`}>{s}</span>)}
        </div>
      </div>
    </section>
  )
}
