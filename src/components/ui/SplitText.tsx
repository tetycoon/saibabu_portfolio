import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef, type ElementType } from 'react';
import { EASE } from '../../lib/motion';

interface SplitTextProps {
  text: string;
  as?: ElementType;
  by?: 'word' | 'char';
  className?: string;
  /** class applied to every animated unit (use for bg-clip gradients). */
  unitClassName?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  /** 'inView' plays on scroll, otherwise pass `play` to control it. */
  play?: boolean;
  blur?: boolean;
}

/**
 * Masked line/word/char reveal: each unit rises from y:110% inside an
 * overflow-hidden mask, with the reference expo-out curve. Screen readers
 * get the full string via aria-label.
 */
export function SplitText({
  text,
  as: Tag = 'span',
  by = 'word',
  className = '',
  unitClassName = '',
  delay = 0,
  stagger,
  duration = 1.1,
  play,
  blur = false,
}: SplitTextProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const reduce = useReducedMotion();
  const active = play === undefined ? inView : play;
  const step = stagger ?? (by === 'char' ? 0.035 : 0.07);

  const words = text.split(' ');
  let index = 0;

  const unit = (content: string, key: string) => {
    const i = index++;
    return (
      <span key={key} className="split-mask" aria-hidden="true">
        <motion.span
          className={`inline-block will-change-transform ${unitClassName}`}
          initial={reduce ? false : { y: '110%', rotate: 4, filter: blur ? 'blur(6px)' : 'blur(0px)' }}
          animate={active || reduce ? { y: '0%', rotate: 0, filter: 'blur(0px)' } : undefined}
          transition={{ duration, ease: EASE, delay: delay + i * step }}
        >
          {content}
        </motion.span>
      </span>
    );
  };

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {words.map((word, wi) => (
        <span key={wi} className="inline-block whitespace-nowrap" aria-hidden="true">
          {by === 'char' ? [...word].map((ch, ci) => unit(ch, `${wi}-${ci}`)) : unit(word, `${wi}`)}
          {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </Tag>
  );
}
