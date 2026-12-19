import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { EASE } from '../../lib/motion';

interface RevealImageProps {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  /** Class for a plain wrapper around the image (safe for CSS hover transforms). */
  zoomClassName?: string;
  width?: number;
  height?: number;
  delay?: number;
  /** Direction the mask opens from. */
  from?: 'bottom' | 'left' | 'top';
  /** Scroll-linked parallax inside the mask (percentage of height). */
  parallax?: number;
  priority?: boolean;
}

const masks = {
  bottom: 'inset(100% 0% 0% 0%)',
  top: 'inset(0% 0% 100% 0%)',
  left: 'inset(0% 100% 0% 0%)',
};

/**
 * Cinematic image reveal: a clip-path mask opens while the image settles
 * from scale 1.3 → 1, then drifts with a subtle scroll parallax.
 *
 * The in-view trigger lives on the unclipped outer box; the mask is applied
 * to an inner layer via variants. (Observing an element whose own clip-path
 * is fully closed can report zero intersection on some mobile browsers.)
 */
export function RevealImage({
  src,
  srcSet,
  sizes,
  alt,
  className = '',
  imgClassName = '',
  zoomClassName = '',
  width,
  height,
  delay = 0,
  from = 'bottom',
  parallax = 8,
  priority = false,
}: RevealImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${parallax}%`, `${parallax}%`]);

  return (
    <motion.div
      ref={ref}
      className={`${className.includes('absolute') ? '' : 'relative'} overflow-hidden ${className}`}
      initial={reduce ? 'visible' : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      <motion.div
        className="absolute inset-0 overflow-hidden"
        variants={{
          hidden: { clipPath: masks[from] },
          visible: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.4, ease: EASE, delay } },
        }}
      >
        <motion.div className="absolute inset-[-10%]" style={reduce ? undefined : { y }}>
          <div className={`h-full w-full ${zoomClassName}`}>
            <motion.img
              src={src}
              srcSet={srcSet}
              sizes={sizes}
              alt={alt}
              width={width}
              height={height}
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              className={`h-full w-full object-cover ${imgClassName}`}
              variants={{
                hidden: { scale: 1.3 },
                visible: { scale: 1, transition: { duration: 1.8, ease: EASE, delay } },
              }}
            />
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
