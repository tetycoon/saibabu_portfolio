import { motion } from 'framer-motion';
import { slideRight, viewportOnce } from '../../lib/motion';
import { SplitText } from './SplitText';

/** Reference eyebrow: "01 / ABOUT ME" + gradient hairline, sliding from x:-20. */
export function Eyebrow({ index, label, className = '' }: { index: string; label: string; className?: string }) {
  return (
    <motion.div variants={slideRight} initial="hidden" whileInView="visible" viewport={viewportOnce} className={`mb-6 flex items-center gap-4 ${className}`}>
      <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-ice sm:text-[11px] sm:tracking-[0.35em]">
        {index} / {label}
      </span>
      <motion.span
        className="hairline block h-px w-12 shrink-0 origin-left sm:w-20"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={viewportOnce}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      />
    </motion.div>
  );
}

/** Two-tone Bebas headline (silver line + ice line) with masked word reveal. */
export function SectionHeading({
  index,
  label,
  line1,
  line2,
  className = '',
  size = 'text-5xl sm:text-6xl md:text-7xl lg:text-[5.4rem]',
}: {
  index: string;
  label: string;
  line1: string;
  line2: string;
  className?: string;
  size?: string;
}) {
  return (
    <div className={className}>
      <Eyebrow index={index} label={label} />
      <h2 className={`font-display uppercase leading-[0.88] tracking-tight select-none ${size}`}>
        <SplitText text={line1} className="block" unitClassName="text-grad-silver" />
        <SplitText text={line2} className="block" unitClassName="text-grad-ice" delay={0.15} />
      </h2>
    </div>
  );
}
