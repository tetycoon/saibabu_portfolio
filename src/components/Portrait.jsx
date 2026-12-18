import { useEffect, useRef, useState } from 'react'
import { gsap, coarse, reduced } from '../lib/motion'
import { heroSticker, pillars } from '../data'

/**
 * Single-photo alternative to Peach Portfolio's frame-by-frame "LookAt" head turn.
 * Only one cut-out exists, so instead of faking a video sequence the sticker leans
 * toward the cursor in 3D, the backdrop parallaxes the other way and a soft spotlight
 * follows the pointer. Touch screens get a gentle idle float and tap-to-react.
 */
export default function Portrait({ ready }) {
  const root = useRef(null)
  const [say, setSay] = useState(0)

  useEffect(() => {
    const el = root.current
    const person = el.querySelector('.hr-person')
    const back = el.querySelectorAll('[data-depth]')
    if (reduced) return
    if (coarse) {
      const t = gsap.to(person, { y: -10, rotate: 1.2, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1 })
      return () => t.kill()
    }
    const rx = gsap.quickTo(person, 'rotationX', { duration: 0.9, ease: 'power3.out' })
    const ry = gsap.quickTo(person, 'rotationY', { duration: 0.9, ease: 'power3.out' })
    const px = gsap.quickTo(person, 'x', { duration: 0.9, ease: 'power3.out' })
    const layers = [...back].map((b) => ({ d: +b.dataset.depth, x: gsap.quickTo(b, 'x', { duration: 1.2, ease: 'power3.out' }), y: gsap.quickTo(b, 'y', { duration: 1.2, ease: 'power3.out' }) }))
    const move = (e) => {
      const r = el.getBoundingClientRect()
      const nx = gsap.utils.clamp(-1, 1, (e.clientX - (r.left + r.width / 2)) / (innerWidth / 2))
      const ny = gsap.utils.clamp(-1, 1, (e.clientY - (r.top + r.height * 0.3)) / (innerHeight / 2))
      ry(nx * 11); rx(-ny * 6); px(nx * 18)
      layers.forEach((l) => { l.x(nx * l.d); l.y(ny * l.d * 0.6) })
      el.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`)
      el.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`)
    }
    const leave = () => { ry(0); rx(0); px(0); layers.forEach((l) => { l.x(0); l.y(0) }) }
    addEventListener('pointermove', move)
    document.addEventListener('pointerleave', leave)
    return () => { removeEventListener('pointermove', move); document.removeEventListener('pointerleave', leave) }
  }, [])

  // the speech bubble cycles through his four pillars
  useEffect(() => {
    if (!ready) return
    const id = setInterval(() => setSay((s) => (s + 1) % pillars.length), 2800)
    return () => clearInterval(id)
  }, [ready])
  useEffect(() => {
    if (ready) gsap.fromTo(root.current.querySelector('.hr-say b'), { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, ease: 'back.out(2)' })
  }, [say, ready])

  const poke = () => {
    setSay((s) => (s + 1) % pillars.length)
    gsap.fromTo(root.current.querySelector('.hr-person'), { scale: 0.97 }, { scale: 1, duration: 0.8, ease: 'elastic.out(1, 0.4)' })
  }

  return (
    <div className="hr-stage" ref={root}>
      <div className="hr-ring" data-depth="-26" />
      <div className="hr-blob" data-depth="-12" />
      <div className="hr-dot" data-depth="34" />
      <div className="hr-spot" />
      <picture>
        <source media="(max-width: 819px)" srcSet={heroSticker.sm} />
        <img className="hr-person" src={heroSticker.lg} alt="RP Saibabu, corporate trainer, smiling with a headset microphone" onClick={poke} draggable="false" />
      </picture>
      <span className="hr-say hand" aria-live="polite"><b key={say}>{pillars[say]}</b></span>
    </div>
  )
}
