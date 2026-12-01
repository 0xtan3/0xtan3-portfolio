import { useRef, type ReactNode } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'framer-motion';

export interface StickySceneItem {
  id: string;
  num: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  summary: string;
  bullets: string[];
  tag: string;
}

interface StickyScrollRevealProps {
  items: StickySceneItem[];
  activeIndex: number;
  onActiveIndexChange: (index: number) => void;
  renderStage: (activeId: string, direction: number) => ReactNode;
  actionButton: ReactNode;
}

export function StickyScrollReveal({
  items,
  activeIndex,
  onActiveIndexChange,
  renderStage,
  actionButton,
}: StickyScrollRevealProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const prevIndexRef = useRef(0);
  const directionRef = useRef(1);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const progressHeight = useTransform(scrollYProgress, [0, 1], ['8%', '100%']);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) return;
    const step = Math.min(
      items.length - 1,
      Math.max(0, Math.floor(latest * items.length)),
    );
    if (step !== prevIndexRef.current) {
      directionRef.current = step > prevIndexRef.current ? 1 : -1;
      prevIndexRef.current = step;
      onActiveIndexChange(step);
    }
  });

  const handleJumpToChapter = (idx: number) => {
    directionRef.current = idx >= activeIndex ? 1 : -1;
    prevIndexRef.current = idx;
    onActiveIndexChange(idx);

    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const trackTop = rect.top + window.scrollY;
    const scrollable = Math.max(0, el.offsetHeight - window.innerHeight);
    const targetFraction = (idx + 0.15) / items.length;
    window.scrollTo({
      top: trackTop + scrollable * targetFraction,
      behavior: 'smooth',
    });
  };

  const current = items[activeIndex] ?? items[0];

  return (
    <div ref={trackRef} className="relative lg:h-[240svh]">
      {/* Desktop Sticky Cinema Viewport With Balanced Centering & Dock Clearance */}
      <div className="mx-auto max-w-6xl px-4 sm:px-8 lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:pb-[84px] lg:pt-6">
        <div className="flex flex-col justify-between gap-3 border-b border-white/[0.08] pb-3.5 md:gap-4 md:pb-5 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <div className="flex items-center gap-2.5 font-mono text-[11px] font-medium tracking-[0.16em] text-[#e09b4b] uppercase">
              <span>Core Engineering Domains</span>
              <span className="hidden text-[#7b8278] lg:inline">
                · {current.num} / 0{items.length}
              </span>
            </div>
            <h2
              className="mt-1.5 text-xl font-semibold tracking-[-0.03em] text-[#f5f2eb] sm:text-[1.95rem]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Systems built for threat telemetry, graphs &amp; scale.
            </h2>
          </div>

          <div
            className="grid grid-cols-2 gap-2 sm:flex sm:flex-nowrap sm:items-center"
            role="tablist"
            aria-label="Engineering domains"
          >
            {items.map((cap, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={cap.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleJumpToChapter(idx)}
                  className={`relative flex shrink-0 items-center gap-2 rounded-lg border px-3 py-2 text-left transition-colors ${
                    isActive
                      ? 'border-[#e09b4b] text-[#f5f2eb]'
                      : 'border-white/10 bg-[#121412] text-[#9da399] hover:border-white/25 hover:text-[#f5f2eb]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="sticky-cap-tab"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-[7px] bg-[#e09b4b]/12"
                    />
                  )}
                  <span className="relative z-10 font-mono text-[10px] text-[#e09b4b]">
                    {cap.num}
                  </span>
                  <span className="relative z-10 text-xs font-medium whitespace-nowrap">
                    {cap.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 items-stretch gap-5 md:mt-6 md:gap-7 lg:grid-cols-12">
          {/* Left Narrative + Scrubbed Progress Line */}
          <div className="relative flex flex-col justify-between pl-3.5 md:pl-4 lg:col-span-5">
            {/* Desktop vertical movie progress bar */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-0 top-1 hidden w-[2px] overflow-hidden rounded-full bg-white/[0.08] lg:block"
            >
              <motion.div
                style={{ height: progressHeight }}
                className="w-full rounded-full bg-gradient-to-b from-[#52a384] via-[#e09b4b] to-[#ebb774]"
              />
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: directionRef.current * -36 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: directionRef.current * 24 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="font-mono text-[11px] tracking-[0.14em] text-[#e09b4b] uppercase">
                  {current.num} · {current.subtitle}
                </p>
                <h3
                  className="mt-1.5 text-xl font-semibold tracking-tight text-[#f5f2eb] sm:mt-2 sm:text-3xl"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {current.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#a8aea4] md:mt-3 md:text-sm">
                  {current.summary}
                </p>

                <ul className="mt-3 space-y-1.5 border-l border-white/12 pl-3.5 md:mt-4 md:space-y-2 md:pl-4">
                  {current.bullets.map((b, idx) => (
                    <motion.li
                      key={b}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.24, delay: idx * 0.05 }}
                      className={`text-xs leading-relaxed text-[#d6d4cc] ${
                        idx >= 2 ? 'hidden md:list-item' : ''
                      }`}
                    >
                      {b}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            <div className="mt-4 flex items-center gap-3 md:mt-6">{actionButton}</div>
          </div>

          {/* Right Pinned Interactive Canvas (Content Morphs Right-to-Left / Left-to-Right) */}
          <div className="lg:col-span-7">
            <div className="flex h-full min-h-0 flex-col overflow-hidden rounded-xl border border-white/10 bg-[#101210] shadow-[0_24px_60px_rgba(0,0,0,0.45)] lg:min-h-[430px]">
              <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-3">
                <span className="font-mono text-[11px] text-[#9da399]">
                  {current.tag}
                </span>
                <div className="flex items-center gap-3">
                  <span className="hidden font-mono text-[10px] text-[#7b8278] lg:inline">
                    Scroll to cycle scenes
                  </span>
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#52a384] opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#52a384]" />
                  </span>
                </div>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: directionRef.current * 44 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: directionRef.current * -32 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-1 flex-col"
                >
                  {renderStage(current.id, directionRef.current)}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
