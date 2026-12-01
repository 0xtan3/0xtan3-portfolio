import { useEffect, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';

interface DirectionalSlideProps {
  children: ReactNode;
  direction?: 'left' | 'right' | 'up';
  distance?: number;
  delay?: number;
  className?: string;
}

const EASE_CINEMA: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function DirectionalSlide({
  children,
  direction = 'up',
  distance = 72,
  delay = 0,
  className = '',
}: DirectionalSlideProps) {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(max-width: 767px)').matches
      : false,
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = () => setIsMobile(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const effectiveDistance = isMobile ? Math.min(distance, 26) : distance;
  const initialX =
    direction === 'left'
      ? -effectiveDistance
      : direction === 'right'
        ? effectiveDistance
        : 0;
  const initialY = direction === 'up' ? effectiveDistance : isMobile ? 10 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: initialX, y: initialY, scale: isMobile ? 0.985 : 1 }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: isMobile ? 0.08 : 0.14 }}
      transition={{
        duration: isMobile ? 0.48 : 0.62,
        delay: isMobile ? Math.min(delay, 0.18) : delay,
        ease: EASE_CINEMA,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
