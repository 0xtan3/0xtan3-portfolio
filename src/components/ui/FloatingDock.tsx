import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';

export interface DockItem {
  title: string;
  href: string;
  icon: ReactNode;
  external?: boolean;
  mobileHidden?: boolean;
  dividerBefore?: boolean;
  orderClass?: string;
}

function DockIcon({
  mouseX,
  item,
  active,
  canHover,
  onNavigate,
}: {
  mouseX: MotionValue<number>;
  item: DockItem;
  active?: boolean;
  canHover: boolean;
  onNavigate?: () => void;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const rawScale = useTransform(distance, [-110, 0, 110], [1, 1.32, 1]);
  const rawY = useTransform(distance, [-110, 0, 110], [0, -6, 0]);

  const scale = useSpring(rawScale, { mass: 0.12, stiffness: 260, damping: 18 });
  const y = useSpring(rawY, { mass: 0.12, stiffness: 260, damping: 18 });

  return (
    <motion.a
      ref={ref}
      href={item.href}
      target={item.external ? '_blank' : undefined}
      rel={item.external ? 'noreferrer' : undefined}
      aria-label={item.title}
      style={canHover ? { scale, y } : undefined}
      whileTap={{ scale: 0.88 }}
      onMouseEnter={() => {
        if (canHover) setHovered(true);
      }}
      onMouseLeave={() => setHovered(false)}
      onClick={() => {
        setHovered(false);
        mouseX.set(Infinity);
        onNavigate?.();
      }}
      className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors md:h-9 md:w-9 ${
        active
          ? 'border-[#e09b4b]/80 text-[#e09b4b]'
          : 'border-white/10 bg-[#151815] text-[#b4b7ae] md:hover:border-white/30 md:hover:text-[#f5f2eb]'
      }`}
    >
      {active && (
        <motion.span
          layoutId="dock-active-halo"
          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#e09b4b]/20"
        />
      )}

      <AnimatePresence>
        {canHover && hovered && (
          <motion.div
            initial={{ opacity: 0, y: 6, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 4, x: '-50%' }}
            className="pointer-events-none absolute -top-9 left-1/2 whitespace-nowrap rounded-md border border-white/15 bg-[#101210] px-2 py-0.5 font-mono text-[10px] text-[#f5f2eb] shadow-lg"
          >
            {item.title}
          </motion.div>
        )}
      </AnimatePresence>

      <span className="relative z-10 flex items-center justify-center">{item.icon}</span>

      {active && (
        <span
          aria-hidden="true"
          className="absolute -bottom-1.5 hidden h-1 w-1 rounded-full bg-[#e09b4b] md:block"
        />
      )}
    </motion.a>
  );
}

export interface DockMobileAction {
  label: string;
  icon: ReactNode;
  onClick: () => void;
  active?: boolean;
}

export function FloatingDock({
  items,
  activeSection,
  visible,
  mobileAction,
}: {
  items: DockItem[];
  activeSection: string;
  visible: boolean;
  mobileAction?: DockMobileAction;
}) {
  const mouseX = useMotionValue(Infinity);
  const [canHover, setCanHover] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(hover: hover) and (pointer: fine)').matches
      : true,
  );

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const onChange = () => {
      setCanHover(mq.matches);
      if (!mq.matches) mouseX.set(Infinity);
    };
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [mouseX]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          aria-label="Quick dock"
          onMouseMove={(e) => {
            if (canHover) mouseX.set(e.clientX);
          }}
          onMouseLeave={() => mouseX.set(Infinity)}
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-1/2 z-40 flex h-11 -translate-x-1/2 items-center gap-1 rounded-full border border-white/14 bg-[#0e100e]/94 px-2 shadow-[0_18px_48px_rgba(0,0,0,0.75)] backdrop-blur-xl md:bottom-4 md:h-13 md:gap-1.5 md:px-2.5"
        >
          {items.map((item) => {
            const isActive =
              !item.external && item.href === `#${activeSection}`;
            const isHiddenOnMobile = item.external || item.mobileHidden;
            return (
              <div
                key={item.title}
                className={`${
                  isHiddenOnMobile
                    ? 'hidden items-center gap-1.5 md:flex'
                    : 'flex items-center gap-1 md:gap-1.5'
                } ${item.orderClass ?? ''}`}
              >
                {item.dividerBefore && (
                  <span
                    className="mx-1 hidden h-5 w-px bg-white/12 md:inline-block"
                    aria-hidden="true"
                  />
                )}
                <DockIcon
                  mouseX={mouseX}
                  item={item}
                  active={isActive}
                  canHover={canHover}
                />
              </div>
            );
          })}

          {mobileAction && (
            <div className="order-last flex items-center gap-1 md:hidden">
              <span
                className="mx-0.5 h-4 w-px bg-white/14"
                aria-hidden="true"
              />
              <motion.button
                type="button"
                whileTap={{ scale: 0.88 }}
                onClick={mobileAction.onClick}
                aria-label={mobileAction.label}
                aria-pressed={mobileAction.active}
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  mobileAction.active
                    ? 'border-[#52a384] bg-[#52a384] text-[#0b0c0b]'
                    : 'border-[#52a384]/50 bg-[#52a384]/15 text-[#52a384]'
                }`}
              >
                {mobileAction.icon}
              </motion.button>
            </div>
          )}
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
