import { motion } from 'framer-motion';

interface TextGenerateEffectProps {
  words: string;
  className?: string;
  delay?: number;
}

export function TextGenerateEffect({
  words,
  className = '',
  delay = 0.25,
}: TextGenerateEffectProps) {
  const wordArray = words.split(' ');

  return (
    <p className={className}>
      {wordArray.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0, y: 7 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.36,
            delay: delay + idx * 0.028,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block will-change-transform"
        >
          {word}
          {idx < wordArray.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </p>
  );
}
