import { useEffect, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';

const HEX_CHARS =
  '0123456789ABCDEFabcdefLUKSx9kQpZrV7nT4mW8yB2jH5dG0xtan3_SIEM';

function generateCipherString(length: number) {
  let result = '';
  for (let i = 0; i < length; i++) {
    result += HEX_CHARS.charAt(Math.floor(Math.random() * HEX_CHARS.length));
  }
  return result;
}

interface EvervaultCardProps {
  badge: string;
  label: string;
  sublabel: string;
  onClick?: () => void;
}

export function EvervaultCard({
  badge,
  label,
  sublabel,
  onClick,
}: EvervaultCardProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [cipherText, setCipherText] = useState('');

  useEffect(() => {
    setCipherText(generateCipherString(850));
  }, []);

  function onMouseMove({
    currentTarget,
    clientX,
    clientY,
  }: React.MouseEvent<HTMLDivElement>) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
    setCipherText(generateCipherString(850));
  }

  const maskImage = useMotionTemplate`radial-gradient(190px at ${mouseX}px ${mouseY}px, white, transparent)`;

  return (
    <div
      onMouseMove={onMouseMove}
      onClick={onClick}
      className="group/card relative flex h-full min-h-[132px] cursor-pointer flex-col justify-between overflow-hidden rounded-lg border border-white/[0.08] bg-[#0b0c0b] p-3.5 transition-colors hover:border-[#52a384]/50 md:min-h-[190px] md:p-4"
    >
      {/* Animated Cryptographic Matrix Revealed Under Pointer */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#52a384]/12 via-transparent to-[#e09b4b]/10 opacity-50 transition-opacity duration-300 group-hover/card:opacity-100" />
        <p className="break-all font-mono text-[10px] leading-[1.28] text-[#52a384]/14 select-none transition-opacity duration-300 group-hover/card:opacity-20">
          {cipherText}
        </p>
        <motion.div
          className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
          style={{ maskImage, WebkitMaskImage: maskImage }}
        >
          <p className="break-all font-mono text-[10px] leading-[1.28] font-semibold text-[#52a384]/85 select-none">
            {cipherText}
          </p>
        </motion.div>
      </div>

      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase">
        <span className="rounded border border-[#52a384]/40 bg-[#0b0c0b]/85 px-2 py-0.5 text-[#52a384] backdrop-blur-sm">
          {badge}
        </span>
        <span className="font-mono text-[10px] text-[#8b9187]">0xtan3/Lockdown</span>
      </div>

      <div className="relative z-10 my-auto flex flex-col items-center justify-center py-2 text-center md:py-4">
        <div className="rounded-xl border border-white/15 bg-[#101210]/90 px-4 py-2.5 shadow-xl backdrop-blur-md transition-transform duration-300 group-hover/card:scale-105">
          <span
            className="text-lg font-semibold tracking-tight text-[#f5f2eb]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {label}
          </span>
        </div>
      </div>

      <p className="relative z-10 font-mono text-[11px] text-[#9da399]">
        {sublabel}
      </p>
    </div>
  );
}
