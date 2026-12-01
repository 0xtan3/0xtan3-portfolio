import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { buildWhatsAppUrl, PROFILE } from '../data/portfolio';
import { WhatsAppIcon } from './TechIcons';

const QUICK_TOPICS = [
  'Security Architecture / Graphs',
  'DevSecOps & SIEM Engineering',
  'Tenazity Product Sprint',
] as const;

interface WhatsAppWidgetProps {
  open?: boolean;
  onOpenChange?: (next: boolean) => void;
}

export function WhatsAppWidget({
  open: controlledOpen,
  onOpenChange,
}: WhatsAppWidgetProps = {}) {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen ?? internalOpen;
  const setOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    const resolved = typeof next === 'function' ? next(open) : next;
    onOpenChange?.(resolved);
    if (controlledOpen === undefined) setInternalOpen(resolved);
  };
  const [topic, setTopic] = useState<string>(QUICK_TOPICS[0]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const text = `Hi Akilesh, I came across your portfolio and would like to connect about building a solution (${topic}).${
    message.trim() ? `\n\n${message.trim()}` : ''
  }`;
  const href = buildWhatsAppUrl(text);

  return (
    <div className="fixed bottom-[4.5rem] right-4 z-50 flex flex-col items-end gap-3 md:bottom-5 md:right-5">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label="WhatsApp quick chat"
            className="w-[calc(100vw-2rem)] max-w-[310px] overflow-hidden rounded-xl border border-white/15 bg-[#101210]/95 shadow-[0_24px_60px_rgba(0,0,0,0.75)] backdrop-blur-xl"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#141714] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#52a384]/15 text-[#52a384]">
                  <WhatsAppIcon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#f5f2eb]">
                    Chat on WhatsApp
                  </p>
                  <p className="font-mono text-[10px] text-[#9da399]">
                    {PROFILE.whatsappDisplay}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp widget"
                className="flex h-7 w-7 items-center justify-center rounded-md text-[#8b9187] transition-colors hover:bg-white/5 hover:text-[#f5f2eb]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="space-y-3 p-4">
              <div>
                <p className="font-mono text-[10px] tracking-[0.12em] text-[#8b9187] uppercase">
                  Topic
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {QUICK_TOPICS.map((item) => {
                    const selected = topic === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTopic(item)}
                        className={`rounded-md border px-2 py-1 font-mono text-[10px] transition-colors ${
                          selected
                            ? 'border-[#52a384] bg-[#52a384]/15 text-[#8ad1b6]'
                            : 'border-white/10 bg-[#0b0c0b] text-[#9da399] hover:border-white/25'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="wa-widget-note"
                  className="block font-mono text-[10px] tracking-[0.12em] text-[#8b9187] uppercase"
                >
                  Quick note (optional)
                </label>
                <textarea
                  id="wa-widget-note"
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share context or preferred time..."
                  className="mt-1.5 w-full resize-none rounded-lg border border-white/10 bg-[#0b0c0b] px-3 py-2 text-xs text-[#f5f2eb] placeholder-[#686e65] transition-colors focus:border-[#52a384] focus:outline-none"
                />
              </div>

              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#52a384] px-4 py-2.5 font-mono text-xs font-semibold text-[#0b0c0b] transition-colors hover:bg-[#66b898]"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                <span>Start WhatsApp chat</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        whileHover={{ y: -2, scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
        aria-expanded={open}
        aria-label="Open WhatsApp chat widget"
        className="group hidden items-center gap-2.5 rounded-full border border-[#52a384]/45 bg-[#101210]/95 px-3.5 py-2.5 text-[#f5f2eb] shadow-[0_12px_36px_rgba(0,0,0,0.65)] backdrop-blur-xl transition-colors hover:border-[#52a384] md:flex"
      >
        <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-[#52a384] text-[#0b0c0b]">
          <WhatsAppIcon className="h-3.5 w-3.5" />
          <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[#e09b4b] ring-2 ring-[#101210]" />
        </span>
        <span className="hidden font-mono text-xs font-medium text-[#d6d4cc] transition-colors group-hover:text-[#f5f2eb] sm:inline">
          WhatsApp
        </span>
      </motion.button>
    </div>
  );
}
