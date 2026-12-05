import { useState } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { flipTiming } from '../guide/motion';

type Props = Omit<HTMLMotionProps<'div'>, 'children'> & { children: (back: boolean) => React.ReactNode };

/** The one flip card: squeeze to the centre, swap the face, open again. A tiny state machine means exactly one flip per click. */
export default function FlipCard({ children, ...rest }: Props) {
  const [back, setBack] = useState(false);
  const [phase, setPhase] = useState<'idle' | 'close' | 'open'>('idle');
  // selecting text inside a card (to copy code) must not turn it over
  const flip = () => { if (phase === 'idle' && !window.getSelection()?.toString()) setPhase('close'); };
  return (
    <motion.div role="button" tabIndex={0} aria-pressed={back} {...rest}
      onClick={flip} onKeyDown={(e) => { if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); flip(); } }}
      animate={{ scaleX: phase === 'close' ? 0 : 1 }} whileHover={{ y: -3 }} transition={{ duration: phase === 'close' ? flipTiming.close : flipTiming.open, ease: 'easeInOut' }}
      onAnimationComplete={() => { if (phase === 'close') { setBack((b) => !b); setPhase('open'); } else if (phase === 'open') setPhase('idle'); }}>
      {children(back)}
    </motion.div>
  );
}
