import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import type { MouseEvent, ReactNode } from 'react';
import { useSmoothScroll } from '../../lib/SmoothScroll';

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'ghost';
  icon?: ReactNode;
  external?: boolean;
  className?: string;
  ariaLabel?: string;
}

/**
 * Premium CTA. Keeps the reference's language (hairline top flare, tracked
 * caps, arrow nudge, scale 1.02) and adds a magnetic pull plus a liquid
 * fill that sweeps up on hover.
 */
export function Button({ href, children, variant = 'primary', icon = '↗', external, className = '', ariaLabel }: ButtonProps) {
  const { scrollTo } = useSmoothScroll();
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 18, mass: 0.4 });
  const y = useSpring(my, { stiffness: 220, damping: 18, mass: 0.4 });

  const onMove = (e: MouseEvent<HTMLAnchorElement>) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - (r.left + r.width / 2)) * 0.18);
    my.set((e.clientY - (r.top + r.height / 2)) * 0.28);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      scrollTo(href);
      history.replaceState(null, '', href);
    }
  };

  const base =
    'group relative inline-flex items-center justify-center gap-3 overflow-hidden whitespace-nowrap px-5 sm:px-7 py-3.5 text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.2em] sm:tracking-[0.24em] transition-colors duration-500';
  const styles =
    variant === 'primary'
      ? 'border border-ice/50 bg-navy-850/80 text-ice-soft shadow-[0_0_25px_rgba(156,195,255,0.16)] hover:border-ice hover:text-navy-950'
      : 'border border-ice/25 text-muted hover:border-ice/70 hover:text-ink';

  return (
    <motion.a
      href={href}
      aria-label={ariaLabel}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClick}
      style={{ x, y }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${base} ${styles} ${className}`}
    >
      <span className="hairline-center pointer-events-none absolute inset-x-0 top-0 h-px opacity-60" />
      <span
        className={`pointer-events-none absolute inset-0 translate-y-[101%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 ${
          variant === 'primary' ? 'bg-ice-soft' : 'bg-ice/10'
        }`}
        style={{ borderRadius: '40% 40% 0 0 / 30% 30% 0 0' }}
      />
      <span className="relative z-10">{children}</span>
      {icon && (
        <span className="relative z-10 text-xs transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          {icon}
        </span>
      )}
    </motion.a>
  );
}
