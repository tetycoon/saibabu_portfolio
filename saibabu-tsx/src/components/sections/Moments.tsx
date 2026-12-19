import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { gallery } from '../../data/profile';
import { EASE, EASE_IN_OUT } from '../../lib/motion';
import { useSmoothScroll } from '../../lib/SmoothScroll';
import { RevealImage } from '../ui/RevealImage';
import { SectionHeading } from '../ui/SectionHeading';

const layout = [
  'lg:col-span-8 lg:row-span-1 aspect-[4/3] lg:aspect-auto',
  'lg:col-span-4 lg:row-span-2 aspect-[3/4] lg:aspect-auto',
  'lg:col-span-4 aspect-[4/3] lg:aspect-auto',
  'lg:col-span-4 aspect-[4/3] lg:aspect-auto',
];
// visual order: classroom, conversation (tall), activity, outdoor
const order = [0, 2, 1, 3];
const froms = ['bottom', 'top', 'left', 'bottom'] as const;

function Lightbox({ index, onClose, onNav }: { index: number; onClose: () => void; onNav: (dir: 1 | -1) => void }) {
  const [dir, setDir] = useState<1 | -1>(1);
  const closeRef = useRef<HTMLButtonElement>(null);
  const item = gallery[index];

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setDir(1);
        onNav(1);
      }
      if (e.key === 'ArrowLeft') {
        setDir(-1);
        onNav(-1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, onNav]);

  const nav = (d: 1 | -1) => {
    setDir(d);
    onNav(d);
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Training photo: ${item.caption}`}
      className="fixed inset-0 z-[120] flex flex-col bg-navy-950/95 backdrop-blur-md"
      initial={{ clipPath: 'inset(50% 0% 50% 0%)' }}
      animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      exit={{ clipPath: 'inset(50% 0% 50% 0%)' }}
      transition={{ duration: 0.8, ease: EASE_IN_OUT }}
      onClick={onClose}
      data-lenis-prevent
    >
      <div className="flex items-center justify-between px-6 py-5 sm:px-10" onClick={(e) => e.stopPropagation()}>
        <span className="text-[11px] uppercase tracking-[0.3em] text-ice">
          {String(index + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')} — {item.caption}
        </span>
        <button ref={closeRef} onClick={onClose} className="border border-ice/30 px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-ice-soft transition-colors hover:border-ice" aria-label="Close gallery">
          Close ✕
        </button>
      </div>
      <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 pb-6 sm:px-20">
        <AnimatePresence mode="popLayout" custom={dir} initial={false}>
          <motion.img
            key={item.src}
            src={item.src}
            alt={item.alt}
            custom={dir}
            variants={{
              enter: (d: number) => ({ x: `${d * 12}%`, opacity: 0, scale: 0.96, filter: 'blur(8px)' }),
              center: { x: '0%', opacity: 1, scale: 1, filter: 'blur(0px)' },
              exit: (d: number) => ({ x: `${d * -12}%`, opacity: 0, scale: 0.96, filter: 'blur(8px)' }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.9, ease: EASE }}
            className="max-h-full max-w-full rounded-sm object-contain shadow-[0_30px_80px_rgba(0,0,0,0.7)]"
            onClick={(e) => e.stopPropagation()}
          />
        </AnimatePresence>
        {(['prev', 'next'] as const).map((k) => (
          <button
            key={k}
            onClick={(e) => {
              e.stopPropagation();
              nav(k === 'next' ? 1 : -1);
            }}
            aria-label={k === 'next' ? 'Next photo' : 'Previous photo'}
            className={`absolute top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-ice/30 bg-navy-900/70 text-ice-soft transition-colors hover:border-ice sm:flex ${
              k === 'next' ? 'right-5' : 'left-5'
            }`}
          >
            {k === 'next' ? '→' : '←'}
          </button>
        ))}
      </div>
      <div className="flex justify-center gap-3 pb-6 sm:hidden" onClick={(e) => e.stopPropagation()}>
        <button onClick={() => nav(-1)} aria-label="Previous photo" className="h-11 w-11 border border-ice/30 text-ice-soft">←</button>
        <button onClick={() => nav(1)} aria-label="Next photo" className="h-11 w-11 border border-ice/30 text-ice-soft">→</button>
      </div>
    </motion.div>
  );
}

export function Moments() {
  const [open, setOpen] = useState<number | null>(null);
  const { stop, start } = useSmoothScroll();
  const wasOpen = useRef(false);

  useEffect(() => {
    if (open !== null) {
      wasOpen.current = true;
      stop();
    } else if (wasOpen.current) {
      wasOpen.current = false;
      start();
    }
  }, [open, stop, start]);

  const onNav = useCallback((d: 1 | -1) => setOpen((i) => (i === null ? i : (i + d + gallery.length) % gallery.length)), []);
  const onClose = useCallback(() => setOpen(null), []);

  return (
    <section id="moments" aria-labelledby="moments-title" className="relative overflow-hidden px-6 py-24 sm:px-12 lg:px-20 lg:py-32">
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div id="moments-title">
            <SectionHeading index="06" label="Training Moments" line1="Learning, lived." line2="In the room and outdoors." />
          </div>
          <p className="max-w-xs text-xs font-light leading-relaxed text-muted sm:text-sm">Classroom cohorts, outbound programmes and activity-based learning. Select a photo to view it full screen.</p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:grid-rows-[22rem_22rem] lg:gap-5 xl:grid-rows-[25rem_25rem]">
          {order.map((gi, slot) => {
            const g = gallery[gi];
            return (
              <button
                key={g.src}
                type="button"
                onClick={() => setOpen(gi)}
                data-cursor="View"
                aria-label={`Open photo: ${g.caption}`}
                className={`group relative block w-full overflow-hidden rounded-sm text-left ${layout[slot]} ${slot === 0 ? 'sm:col-span-2' : ''}`}
              >
                <RevealImage
                  src={g.src}
                  srcSet={`${g.sm} 720w, ${g.src} ${g.w}w`}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 60vw"
                  alt={g.alt}
                  width={g.w}
                  height={g.h}
                  from={froms[slot]}
                  delay={slot * 0.1}
                  className="absolute inset-0"
                  zoomClassName="transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/0 to-transparent opacity-80 transition-opacity duration-700 group-hover:opacity-100" />
                <div className="pointer-events-none absolute inset-0 border border-ice/0 transition-colors duration-700 group-hover:border-ice/40" />
                <div className="pointer-events-none absolute bottom-0 left-0 right-0 flex items-end justify-between p-5 sm:p-6">
                  <div className="overflow-hidden">
                    <span className="block text-[10px] uppercase tracking-[0.3em] text-ice">{String(slot + 1).padStart(2, '0')}</span>
                    <span className="block translate-y-1 font-display text-2xl uppercase tracking-wide text-white transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 sm:text-3xl">
                      {g.caption}
                    </span>
                  </div>
                  <span className="translate-y-2 text-ice opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">↗</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence>{open !== null && <Lightbox index={open} onClose={onClose} onNav={onNav} />}</AnimatePresence>
    </section>
  );
}
