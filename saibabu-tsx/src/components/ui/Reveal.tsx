import { motion, type HTMLMotionProps } from 'framer-motion';
import type { ReactNode } from 'react';
import { fadeUp, stagger, viewportOnce } from '../../lib/motion';

/** Reference stagger container that plays when scrolled into view. */
export function Stagger({
  children,
  className,
  gap = 0.16,
  delay = 0.1,
  ...rest
}: { children: ReactNode; className?: string; gap?: number; delay?: number } & HTMLMotionProps<'div'>) {
  return (
    <motion.div variants={stagger(gap, delay)} initial="hidden" whileInView="visible" viewport={viewportOnce} className={className} {...rest}>
      {children}
    </motion.div>
  );
}

/** Child of <Stagger>: the reference fadeUp (y + blur → sharp). */
export function Item({
  children,
  className,
  y = 26,
  blur = 8,
  as = 'div',
}: {
  children: ReactNode;
  className?: string;
  y?: number;
  blur?: number;
  as?: 'div' | 'li' | 'p' | 'article';
}) {
  const C = motion[as];
  return (
    <C variants={fadeUp(y, blur)} className={className}>
      {children}
    </C>
  );
}

/** Standalone fadeUp that plays on its own when in view. */
export function FadeUp({ children, className, delay = 0, y = 26 }: { children: ReactNode; className?: string; delay?: number; y?: number }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={fadeUp(y)}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
