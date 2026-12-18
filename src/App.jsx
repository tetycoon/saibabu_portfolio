import { useEffect, useState } from 'react'
import { startScroll, lenis, ScrollTrigger } from './lib/motion'
import { profile, heroSticker } from './data'
import Loader from './components/Loader'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Highlights from './components/Highlights'
import Journey from './components/Journey'
import Expertise from './components/Expertise'
import Programmes from './components/Programmes'
import Moments from './components/Moments'
import Organisations from './components/Organisations'
import Milestones from './components/Milestones'
import Education from './components/Education'
import Contact from './components/Contact'

const BASE = import.meta.env.BASE_URL
const load = (src) => new Promise((r) => { const i = new Image(); i.onload = i.onerror = r; i.src = src })

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    startScroll()
    const t0 = performance.now()
    Promise.all([
      document.fonts?.ready,
      load(BASE + profile.avatar),
      load(BASE + (innerWidth < 820 ? heroSticker.sm : heroSticker.lg)),
    ]).then(() => setTimeout(() => setLoaded(true), Math.max(0, 1500 - (performance.now() - t0))))
  }, [])

  const finish = () => { setReady(true); lenis?.start(); ScrollTrigger.refresh() }

  return (
    <>
      <Loader done={loaded} onFinish={finish} />
      <Nav ready={ready} />
      <main>
        <Hero ready={ready} />
        <About />
        <Highlights />
        <Journey />
        <Expertise />
        <Programmes />
        <Moments />
        <Organisations />
        <Milestones />
        <Education />
        <Contact />
      </main>
    </>
  )
}
