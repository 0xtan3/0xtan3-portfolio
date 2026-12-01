import { motion } from 'framer-motion';

interface SpotlightProps {
  className?: string;
  fill?: string;
}

export function Spotlight({
  className = '',
  fill = 'rgba(224, 155, 75, 0.2)',
}: SpotlightProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-[1] overflow-hidden ${className}`}
    >
      <motion.svg
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <g filter="url(#aceternity-spotlight-blur)">
          <ellipse
            cx="780"
            cy="340"
            rx="460"
            ry="135"
            transform="rotate(28 780 340)"
            fill={fill}
          />
        </g>
        <defs>
          <filter
            id="aceternity-spotlight-blur"
            x="0"
            y="0"
            width="1440"
            height="900"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur stdDeviation="110" />
          </filter>
        </defs>
      </motion.svg>
    </div>
  );
}
