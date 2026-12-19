import { AnimatePresence, MotionConfig } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { Navbar, ScrollProgress } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { About } from './components/sections/About';
import { Contact } from './components/sections/Contact';
import { Credentials, Education } from './components/sections/Credentials';
import { Expertise } from './components/sections/Expertise';
import { Hero } from './components/sections/Hero';
import { Highlights } from './components/sections/Highlights';
import { Journey } from './components/sections/Journey';
import { Moments } from './components/sections/Moments';
import { Organizations } from './components/sections/Organizations';
import { Philosophy } from './components/sections/Philosophy';
import { Programs } from './components/sections/Programs';
import { IntroContext } from './lib/intro';
import { SmoothScroll, useSmoothScroll } from './lib/SmoothScroll';

function Site() {
  const { stop, start, scrollTo } = useSmoothScroll();
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    stop();
  }, [stop]);

  const onReveal = useCallback(() => {
    setReady(true);
    start();
    // honour deep links such as /#contact once the intro hands off
    if (location.hash && location.hash.length > 1) setTimeout(() => scrollTo(location.hash), 900);
  }, [start, scrollTo]);

  return (
    <IntroContext.Provider value={{ ready }}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:bg-ice focus:px-4 focus:py-2 focus:text-navy-950">
        Skip to content
      </a>
      <AnimatePresence>{loading && <Preloader onReveal={onReveal} onDone={() => setLoading(false)} />}</AnimatePresence>
      <CustomCursor />
      <ScrollProgress />
      <Navbar />

      <main id="main" className="grain relative">
        {/* Pinned hero; every following section slides over it (reference fixed-layer effect). */}
        <Hero />
        <div className="relative z-10 bg-navy-950 shadow-[0_-40px_80px_rgba(0,0,0,0.65)]">
          <div className="hairline-center absolute inset-x-0 top-0 h-px opacity-60" />
          <Highlights />
          <About />
          <Journey />
          <Expertise />
          <Programs />
          <Moments />
          <Philosophy />
          <Organizations />
          <Credentials />
          <Education />
          <Contact />
        </div>
      </main>
    </IntroContext.Provider>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <Site />
      </SmoothScroll>
    </MotionConfig>
  );
}
