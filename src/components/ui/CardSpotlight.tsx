import { useEffect, useState, type ReactNode } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';

interface CardSpotlightProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  radius?: number;
}

export function CardSpotlight({
  children,
  className = '',
  onClick,
  radius = 300,
}: CardSpotlightProps) {
  const mouseX = useMotionValue(-radius);
  const mouseY = useMotionValue(-radius);
  const [canHover, setCanHover] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(hover: hover) and (pointer: fine)').matches
      : true,
  );

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const onChange = () => setCanHover(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!canHover) return;
    const { left, top } = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  }

  function handleMouseLeave() {
    mouseX.set(-radius);
    mouseY.set(-radius);
  }

  const background = useMotionTemplate`
    radial-gradient(
      ${radius}px circle at ${mouseX}px ${mouseY}px,
      rgba(224, 155, 75, 0.14),
      rgba(82, 163, 132, 0.06) 45%,
      transparent 80%
    )
  `;

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`group/spotlight relative overflow-hidden rounded-xl border border-white/10 bg-[#101210] transition-colors hover:border-[#e09b4b]/50 ${className}`}
    >
      {canHover && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition-opacity duration-300 group-hover/spotlight:opacity-100"
          style={{ background }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
