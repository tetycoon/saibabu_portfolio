import { useRef, useState } from 'react'
import { gsap, useGSAP, goTo } from '../lib/motion'
import Wave from './Wave'
import { Icon } from './Bits'
import { profile, contactSticker, pillars } from '../data'

export default function Contact() {
  const root = useRef(null)
  const [copied, setCopied] = useState(false)
  useGSAP(() => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 70%' } })
    tl.from('.ct-card', { y: 80, scale: 0.94, opacity: 0, duration: 1.1 })
      .from('.ct-sticker', { yPercent: 40, rotate: 10, opacity: 0, duration: 1.1, ease: 'back.out(1.5)' }, 0.25)
      .from('.ct-bubble', { scale: 0, duration: 0.7, ease: 'back.out(3)' }, 0.9)
      .from('.ct-copy > *', { y: 30, opacity: 0, stagger: 0.08, duration: 0.9 }, 0.3)
    gsap.to('.ct-sticker', { rotate: 2, duration: 2.4, yoyo: true, repeat: -1, ease: 'sine.inOut', transformOrigin: '50% 100%' })
  }, { scope: root })
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch { /* clipboard blocked */ }
  }
  return (
    <section className="contact section blue" id="contact" ref={root}>
      <Wave flip />
      <div className="wrap">
        <div className="ct-card">
          <div className="ct-copy">
            <span className="pill pill-light">Let’s connect</span>
            <h2 className="h2">Let’s build<br />great teams.</h2>
            <p>Planning a leadership programme, a behavioural skills workshop, BFSI capability building or an outbound team experience? Let’s talk about what your people need.</p>
            <div className="ct-mail">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <button onClick={copy}>{copied ? 'Copied ✓' : 'Copy'}</button>
            </div>
            <div className="ct-links">
              <a className="btn btn-white" href={profile.phoneHref}><Icon name="phone" size={18} />{profile.phone}</a>
              <a className="btn btn-ghost" href={`mailto:${profile.email}?subject=Training%20enquiry`}><Icon name="mail" size={18} />Send an email</a>
              <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin" size={17} />LinkedIn ↗</a>
            </div>
          </div>
          <div className="ct-media">
            <span className="ct-bubble hand">let’s connect! 👋</span>
            <img className="ct-sticker" src={contactSticker} alt="RP Saibabu smiling" loading="lazy" />
          </div>
        </div>
        <footer className="foot">
          <span>© {new Date().getFullYear()} {profile.full} · {profile.title}</span>
          <span className="hand">{pillars.join(' · ')}</span>
          <button onClick={() => goTo('#top')}>Back to top ↑</button>
        </footer>
      </div>
    </section>
  )
}
