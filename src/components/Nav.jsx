import { useEffect, useRef, useState } from 'react'
import { gsap, goTo, lenis } from '../lib/motion'
import { profile } from '../data'

const links = [['About', '#about'], ['Journey', '#journey'], ['Expertise', '#expertise'], ['Programmes', '#programmes'], ['Moments', '#moments'], ['Credentials', '#credentials']]

export default function Nav({ ready }) {
  const ref = useRef(null)
  const [open, setOpen] = useState(false)
  const [stuck, setStuck] = useState(false)
  useEffect(() => { if (ready) gsap.from(ref.current, { y: -80, opacity: 0, duration: 1.1, delay: 0.3 }) }, [ready])
  useEffect(() => {
    // after the hero the bar becomes a floating glass pill that hides on scroll-down
    let last = 0
    const on = () => {
      const y = scrollY
      setStuck(y > innerHeight * 0.6)
      if (ref.current && !open) ref.current.classList.toggle('is-hidden', y > last && y > innerHeight)
      last = y
    }
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [open])
  const go = (e, h) => { e.preventDefault(); setOpen(false); goTo(h) }
  useEffect(() => { if (open) lenis?.stop(); else lenis?.start() }, [open])
  return (
    <header className={`nav ${open ? 'is-open' : ''} ${stuck ? 'is-stuck' : ''}`} ref={ref}>
      <a href="#top" className="nav-brand" onClick={(e) => go(e, '#top')}>
        <img src={profile.avatar} alt="" />
        <span>rp saibabu<em>.</em></span>
      </a>
      <nav className="nav-links" aria-label="Primary">
        {links.map(([l, h]) => <a key={h} href={h} onClick={(e) => go(e, h)}>{l}</a>)}
      </nav>
      <a href="#contact" className="btn btn-coral nav-cta" onClick={(e) => go(e, '#contact')}>Let’s talk <span>✦</span></a>
      <button className="nav-burger" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Menu"><i /><i /></button>
      <div className="nav-sheet">
        {links.concat([['Contact', '#contact']]).map(([l, h]) => <a key={h} href={h} onClick={(e) => go(e, h)}>{l}</a>)}
      </div>
    </header>
  )
}
