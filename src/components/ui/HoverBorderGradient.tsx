import { useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';

interface HoverBorderGradientProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  containerClassName?: string;
}

export function HoverBorderGradient({
  children,
  href,
  onClick,
  className = '',
  containerClassName = '',
}: HoverBorderGradientProps) {
  const [hovered, setHovered] = useState(false);

  const shared = (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative inline-flex overflow-hidden rounded-full p-[1.5px] ${containerClassName}`}
    >
      <motion.span
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{
          duration: hovered ? 1.8 : 4.5,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute inset-[-120%] bg-[conic-gradient(from_90deg_at_50%_50%,#e09b4b_0%,#121412_35%,#52a384_60%,#121412_85%,#e09b4b_100%)]"
      />
      <div
        className={`relative z-10 inline-flex items-center gap-2 rounded-full bg-[#101210] px-4 py-2 font-mono text-xs font-medium text-[#f5f2eb] transition-colors hover:bg-[#141714] ${className}`}
      >
        {children}
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} className="inline-block">
        {shared}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className="inline-block text-left">
      {shared}
    </button>
  );
}
