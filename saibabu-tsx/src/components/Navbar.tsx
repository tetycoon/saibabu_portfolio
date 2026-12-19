import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { useEffect, useState, type MouseEvent } from 'react';
import { navItems, profile } from '../data/profile';
import { EASE, EASE_IN_OUT } from '../lib/motion';
import { useIntro } from '../lib/intro';
import { useSmoothScroll } from '../lib/SmoothScroll';

/**
 * Reference nav (logo left, tracked links centred with underline grow,
 * bordered CTA right) made sticky: it hides on scroll-down, returns on
 * scroll-up, gains a glass backdrop after the hero, highlights the active
 * section and collapses into a full-screen curtain menu on mobile.
 */
export function Navbar() {
  const { ready } = useIntro();
  const { scrollTo, stop, start } = useSmoothScroll();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>('');

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 160 && !open);
    setSolid(y > window.innerHeight * 0.6);
  });

  useEffect(() => {
    const ids = [...navItems.map((n) => n.href.slice(1)), 'contact'];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (open) stop();
    else if (ready) start();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, ready, stop, start]);

  const go = (e: MouseEvent, href: string) => {
    e.preventDefault();
    setOpen(false);
    // let the curtain start closing before travelling
    setTimeout(() => scrollTo(href), open ? 350 : 0);
    history.replaceState(null, '', href);
  };

  return (
    <>
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={ready ? { y: hidden ? '-110%' : 0, opacity: 1 } : undefined}
        transition={{ duration: hidden ? 0.5 : 0.9, ease: EASE, delay: ready && !solid && !hidden ? 0.9 : 0 }}
        className="fixed inset-x-0 top-0 z-[90]"
      >
        <div
          className={`transition-[background-color,backdrop-filter,border-color] duration-700 ${
            solid ? 'border-b border-ice/10 bg-navy-950/70 backdrop-blur-xl' : 'border-b border-transparent'
          }`}
        >
          <nav aria-label="Primary" className="relative mx-auto flex h-16 max-w-[90rem] items-center justify-between px-6 sm:h-20 sm:px-12 lg:px-16">
            <a href="#top" onClick={(e) => go(e, '#top')} className="text-xs font-semibold uppercase tracking-[0.35em] text-ice-soft transition-opacity hover:opacity-75 sm:text-sm">
              RP Saibabu<span className="text-ice">.</span>
            </a>

            <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 text-[11px] font-light uppercase tracking-[0.28em] text-muted lg:flex xl:gap-9">
              {navItems.map((item) => {
                const isActive = active === item.href.slice(1);
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => go(e, item.href)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`group relative py-1 transition-colors duration-300 hover:text-white ${isActive ? 'text-white' : ''}`}
                    >
                      {item.label}
                      <span
                        className={`absolute bottom-0 left-0 h-px bg-ice/70 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full ${
                          isActive ? 'w-full' : 'w-0'
                        }`}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-3">
              <a
                href="#contact"
                onClick={(e) => go(e, '#contact')}
                className="group hidden items-center gap-2 border border-ice/30 px-4 py-2 text-[11px] font-light uppercase tracking-[0.24em] text-ice-soft backdrop-blur-sm transition-all duration-300 hover:border-ice sm:flex"
              >
                <span>Let&apos;s Talk</span>
                <span className="text-xs transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
              </a>

              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? 'Close menu' : 'Open menu'}
                className="relative flex h-11 w-11 items-center justify-center border border-ice/30 lg:hidden"
              >
                <motion.span className="absolute h-px w-5 bg-ice-soft" animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }} transition={{ duration: 0.5, ease: EASE }} />
                <motion.span className="absolute h-px w-5 bg-ice-soft" animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }} transition={{ duration: 0.5, ease: EASE }} />
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[85] flex flex-col justify-between bg-navy-950 px-6 pb-10 pt-28 sm:px-12 lg:hidden"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.8, ease: EASE_IN_OUT }}
          >
            <div className="pointer-events-none absolute -right-20 top-1/3 h-80 w-80 rounded-full bg-royal/15 blur-[120px]" />
            <ul className="relative space-y-1">
              {[...navItems, { label: 'Contact', href: '#contact' }].map((item, i) => (
                <li key={item.href} className="overflow-hidden">
                  <motion.a
                    href={item.href}
                    onClick={(e) => go(e, item.href)}
                    className="flex items-baseline gap-4 py-1 font-display text-5xl uppercase leading-none text-ink sm:text-6xl"
                    initial={{ y: '110%' }}
                    animate={{ y: '0%' }}
                    exit={{ y: '110%' }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.25 + i * 0.06 }}
                  >
                    <span className="font-sans text-[10px] tracking-[0.3em] text-ice">0{i + 1}</span>
                    <span className={active === item.href.slice(1) ? 'text-grad-ice' : ''}>{item.label}</span>
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.div
              className="relative space-y-2 text-xs tracking-wide text-muted"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.6 }}
            >
              <a href={profile.phoneHref} className="block hover:text-white">{profile.phone}</a>
              <a href={`mailto:${profile.email}`} className="block hover:text-white">{profile.email}</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[95] h-[2px] origin-left bg-gradient-to-r from-royal via-ice to-ice-soft"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
