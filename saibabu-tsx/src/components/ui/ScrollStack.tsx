import { useEffect, useRef, type ReactNode } from 'react';

/**
 * Port of the reference's React-Bits ScrollStack: cards pin near the top
 * and scale down progressively as the next card stacks over them.
 *
 * Differences from the reference (behaviour preserved):
 *  - It reads native window scroll (driven by the global Lenis instance)
 *    instead of creating a second Lenis.
 *  - Card positions are measured with offsetTop (unaffected by transforms)
 *    and re-measured on resize / layout change, so late-loading images and
 *    fonts can't desync the pin points.
 */
export function ScrollStackItem({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`scroll-stack-card relative w-full origin-top ${className}`}>{children}</div>;
}

interface Props {
  children: ReactNode;
  itemDistance?: number;
  itemScale?: number;
  itemStackDistance?: number;
  stackPosition?: number; // fraction of viewport height
  scaleEndPosition?: number;
  baseScale?: number;
}

const absTop = (el: HTMLElement) => {
  let top = 0;
  let node: HTMLElement | null = el;
  while (node) {
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return top;
};

export function ScrollStack({
  children,
  itemDistance = 24,
  itemScale = 0.035,
  itemStackDistance = 28,
  stackPosition = 0.15,
  scaleEndPosition = 0.06,
  baseScale = 0.88,
}: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const end = endRef.current;
    if (!root || !end) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cards = Array.from(root.querySelectorAll<HTMLElement>('.scroll-stack-card'));
    let tops: number[] = [];
    let endTop = 0;
    let vh = window.innerHeight;
    const last = new Map<number, string>();

    cards.forEach((card, i) => {
      card.style.zIndex = String(i + 1);
      if (i < cards.length - 1) card.style.marginBottom = `${itemDistance}px`;
      card.style.willChange = 'transform';
      card.style.backfaceVisibility = 'hidden';
    });

    const measure = () => {
      vh = window.innerHeight;
      tops = cards.map(absTop);
      endTop = absTop(end);
    };

    const update = () => {
      const scrollTop = window.scrollY;
      // Shorter stack offset on small screens so tall cards still fit.
      const compact = window.innerWidth < 768;
      const stackPx = vh * (compact ? 0.1 : stackPosition);
      const scaleEndPx = vh * scaleEndPosition;
      const stackDist = compact ? itemStackDistance * 0.6 : itemStackDistance;
      const pinEnd = endTop - vh / 2;

      cards.forEach((card, i) => {
        const cardTop = tops[i];
        const triggerStart = cardTop - stackPx - stackDist * i;
        const triggerEnd = cardTop - scaleEndPx;
        const p = scrollTop < triggerStart ? 0 : scrollTop > triggerEnd ? 1 : (scrollTop - triggerStart) / (triggerEnd - triggerStart);
        const targetScale = baseScale + i * itemScale;
        const scale = 1 - p * (1 - targetScale);

        let ty = 0;
        if (scrollTop >= triggerStart && scrollTop <= pinEnd) ty = scrollTop - cardTop + stackPx + stackDist * i;
        else if (scrollTop > pinEnd) ty = pinEnd - cardTop + stackPx + stackDist * i;

        // Dim cards that are buried in the stack.
        const next = tops[i + 1];
        const buried = next !== undefined ? Math.min(1, Math.max(0, (scrollTop - (next - stackPx - stackDist * (i + 1) - vh * 0.5)) / (vh * 0.5))) : 0;

        const t = `translate3d(0, ${ty.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
        const key = `${t}|${buried.toFixed(2)}`;
        if (last.get(i) !== key) {
          card.style.transform = t;
          card.style.setProperty('--buried', buried.toFixed(2));
          last.set(i, key);
        }
      });
    };

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    const onResize = () => {
      measure();
      last.clear();
      update();
    };

    measure();
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    const ro = new ResizeObserver(onResize);
    ro.observe(document.body);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      ro.disconnect();
      cards.forEach((c) => {
        c.style.transform = '';
      });
    };
  }, [itemDistance, itemScale, itemStackDistance, stackPosition, scaleEndPosition, baseScale]);

  return (
    <div ref={rootRef} className="relative w-full">
      <div className="relative w-full pb-[40vh] pt-[4vh]">
        {children}
        <div ref={endRef} className="h-px w-full" />
      </div>
    </div>
  );
}
