import { useState } from 'react';
import { ArrowUpRight, Check, Copy, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { buildWhatsAppUrl, PROFILE } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from './TechIcons';
import { DirectionalSlide } from './ui/DirectionalSlide';

const FOCUS_OPTIONS = [
  'Security AI & Agentic RAG',
  'Security Graphs & Attack Paths',
  'DevSecOps & SIEM Engineering',
  'Tenazity Product Build',
] as const;

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [focus, setFocus] = useState<string>(FOCUS_OPTIONS[0]);
  const [details, setDetails] = useState('');
  const [mobileNote, setMobileNote] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const subject = `[${focus}] Inquiry from ${name || 'Visitor'}`;
  const body = [
    'Hi Akilesh,',
    '',
    details || 'Would like to connect regarding the scope below.',
    '',
    '---',
    `Name: ${name || 'N/A'}`,
    `Email: ${email || 'N/A'}`,
    `Focus: ${focus}`,
  ].join('\n');

  const whatsappUrl = buildWhatsAppUrl(
    `Hi Akilesh, I came across your portfolio and would like to connect about building a solution (${focus}).\n\n${
      details || 'Would love to discuss how we can work together.'
    }${name ? `\n— ${name}` : ''}`,
  );

  const mobileWhatsappUrl = buildWhatsAppUrl(
    `Hi Akilesh, I came across your portfolio and would like to connect about building a solution (${focus}).${
      mobileNote.trim() ? `\n\n${mobileNote.trim()}` : ''
    }`,
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${PROFILE.email}\nSubject: ${subject}\n\n${body}`,
      );
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <section
      id="contact"
      className="order-5 overflow-x-clip border-t border-white/[0.08] py-10 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Mobile (< 768px): Exclusive WhatsApp-Only Connect Experience (Zero Email) */}
        <div className="md:hidden">
          <DirectionalSlide direction="up" distance={24}>
            <div className="overflow-hidden rounded-2xl border border-[#52a384]/35 bg-gradient-to-b from-[#131814] to-[#0e100e] p-5 shadow-[0_24px_64px_rgba(0,0,0,0.65)]">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#52a384]/30 bg-[#52a384]/10 px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.12em] text-[#8ad1b6] uppercase">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#52a384] opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#52a384]" />
                </span>
                <span>WhatsApp · {PROFILE.whatsappDisplay}</span>
              </div>

              <h2
                className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.03em] text-[#f5f2eb]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Ready to build or scale securely?
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#9da399]">
                Pick a topic and message me directly — fastest way to start a conversation.
              </p>

              <div className="mt-4">
                <p className="font-mono text-[10px] tracking-[0.14em] text-[#8b9187] uppercase">
                  Select Service Topic
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {FOCUS_OPTIONS.map((opt) => {
                    const active = focus === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setFocus(opt)}
                        className={`relative rounded-lg border px-2.5 py-1.5 font-mono text-[11px] transition-colors ${
                          active
                            ? 'border-[#52a384] text-[#8ad1b6]'
                            : 'border-white/10 bg-[#0b0c0b] text-[#9da399]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="mobile-wa-topic"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 rounded-[7px] bg-[#52a384]/15"
                          />
                        )}
                        <span className="relative z-10">{opt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-3.5">
                <label htmlFor="mob-wa-note" className="sr-only">
                  Quick note
                </label>
                <input
                  id="mob-wa-note"
                  type="text"
                  value={mobileNote}
                  onChange={(e) => setMobileNote(e.target.value)}
                  placeholder="Quick context or timeline (optional)..."
                  className="w-full rounded-lg border border-white/10 bg-[#0b0c0b] px-3.5 py-2.5 text-xs text-[#f5f2eb] placeholder-[#686e65] transition-colors focus:border-[#52a384] focus:outline-none"
                />
              </div>

              <motion.a
                whileTap={{ scale: 0.97 }}
                href={mobileWhatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#52a384] px-4 py-3.5 font-mono text-xs font-semibold whitespace-nowrap text-[#0b0c0b] shadow-[0_12px_32px_rgba(82,163,132,0.28)] transition-colors active:bg-[#66b898]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>Start WhatsApp Chat</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </motion.a>

              <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/[0.08] pt-3.5 font-mono text-[11px] text-[#9da399]">
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#f5f2eb]"
                >
                  <LinkedInIcon className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#f5f2eb]"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.socials.tenazity}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#8ad1b6]"
                >
                  <span>tenazity.com</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </DirectionalSlide>
        </div>

        {/* Desktop (>= 768px): Full Email + WhatsApp + Brief Form */}
        <div className="hidden grid-cols-1 overflow-hidden rounded-xl border border-white/10 bg-[#101210] md:grid lg:grid-cols-12">
          {/* Left Panel Enters Left -> Right */}
          <DirectionalSlide
            direction="left"
            distance={52}
            className="flex flex-col justify-between border-b border-white/[0.08] bg-[#0e100e] p-4 sm:p-9 lg:col-span-5 lg:border-b-0 lg:border-r"
          >
            <div>
              <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#e09b4b] uppercase">
                Contact
              </p>
              <h2
                className="mt-1.5 text-2xl font-semibold leading-tight tracking-[-0.03em] text-[#f5f2eb] sm:mt-2 sm:text-3xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Start a technical conversation.
              </h2>
              <p className="mt-2 hidden text-sm leading-relaxed text-[#9da399] sm:mt-3 sm:block">
                Reach out for cybersecurity graph and detection architecture, DevSecOps engineering, or software builds through Tenazity.
              </p>

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:mt-7 sm:gap-4">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[#8b9187] uppercase">
                    WhatsApp
                  </p>
                  <a
                    href={PROFILE.socials.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1.5 flex w-full items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#141614] px-3.5 py-2.5 text-left transition-colors hover:border-[#52a384]/60 sm:mt-2"
                  >
                    <span className="truncate font-mono text-xs text-[#f5f2eb]">
                      {PROFILE.whatsappDisplay}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] font-medium text-[#52a384]">
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                      Chat
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </a>
                </div>

                <div>
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[#8b9187] uppercase">
                    LinkedIn
                  </p>
                  <a
                    href={PROFILE.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1.5 flex w-full items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#141614] px-3.5 py-2.5 text-left transition-colors hover:border-[#e09b4b]/55 sm:mt-2"
                  >
                    <span className="truncate font-mono text-xs text-[#f5f2eb]">
                      in/akilesh-jayaraman
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] text-[#d6d4cc]">
                      <LinkedInIcon className="h-3.5 w-3.5" />
                      Connect
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </a>
                </div>

                <div>
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[#8b9187] uppercase">
                    Direct Email
                  </p>
                  <motion.button
                    whileTap={{ scale: 0.99 }}
                    type="button"
                    onClick={handleCopyEmail}
                    className="mt-1.5 flex w-full items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#141614] px-3.5 py-2.5 text-left transition-colors hover:border-[#e09b4b]/55 sm:mt-2"
                  >
                    <span className="truncate font-mono text-xs text-[#f5f2eb]">
                      {PROFILE.email}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-[#e09b4b]">
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy
                        </>
                      )}
                    </span>
                  </motion.button>
                </div>
              </div>
            </div>

            <div className="mt-5 hidden border-t border-white/[0.06] pt-4 font-mono text-xs text-[#8b9187] sm:block lg:mt-8 lg:pt-5">
              <p>{PROFILE.location} · Remote worldwide</p>
            </div>
          </DirectionalSlide>

          {/* Right Panel Enters Right -> Left & Locks Still for Form Typing */}
          <DirectionalSlide
            direction="right"
            distance={52}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="space-y-3.5 p-4 sm:space-y-5 sm:p-9"
            >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="inq-name"
                  className="block font-mono text-[11px] text-[#d6d4cc]"
                >
                  Name
                </label>
                <input
                  id="inq-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#0b0c0b] px-3.5 py-2.5 text-sm text-[#f5f2eb] placeholder-[#686e65] transition-colors focus:border-[#e09b4b] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="inq-email"
                  className="block font-mono text-[11px] text-[#d6d4cc]"
                >
                  Email
                </label>
                <input
                  id="inq-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#0b0c0b] px-3.5 py-2.5 text-sm text-[#f5f2eb] placeholder-[#686e65] transition-colors focus:border-[#e09b4b] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <span className="block font-mono text-[11px] text-[#d6d4cc]">
                Focus Area
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {FOCUS_OPTIONS.map((opt) => {
                  const active = focus === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setFocus(opt)}
                      className={`relative rounded-lg border px-3 py-1.5 font-mono text-[11px] transition-colors ${
                        active
                          ? 'border-[#e09b4b] text-[#e09b4b]'
                          : 'border-white/10 bg-[#0b0c0b] text-[#9da399] hover:border-white/25 hover:text-[#f5f2eb]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="contact-focus-pill"
                          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                          className="absolute inset-0 rounded-[7px] bg-[#e09b4b]/15"
                        />
                      )}
                      <span className="relative z-10">{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="inq-details"
                className="block font-mono text-[11px] text-[#d6d4cc]"
              >
                Scope &amp; Context
              </label>
              <textarea
                id="inq-details"
                rows={4}
                required
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Outline your security architecture goals, graph/SIEM engineering scope, or Tenazity product timeline..."
                className="mt-1.5 w-full resize-none rounded-lg border border-white/10 bg-[#0b0c0b] px-3.5 py-2.5 text-sm text-[#f5f2eb] placeholder-[#686e65] transition-colors focus:border-[#e09b4b] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-[#e09b4b] px-5 py-2.5 font-mono text-xs font-semibold text-[#0b0c0b] transition-colors hover:bg-[#ebb774]"
              >
                <span>Open email draft</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </motion.button>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#52a384]/45 bg-[#52a384]/12 px-4 py-2.5 font-mono text-xs font-medium text-[#8ad1b6] transition-colors hover:bg-[#52a384] hover:text-[#0b0c0b]"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </motion.a>

              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={handleCopyBrief}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-[#141614] px-4 py-2.5 font-mono text-xs text-[#d6d4cc] transition-colors hover:border-[#e09b4b]/50 hover:text-[#f5f2eb]"
              >
                {copiedBrief ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#52a384]" />
                    <span>Brief copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy formatted brief</span>
                  </>
                )}
              </motion.button>
            </div>
            </form>
          </DirectionalSlide>
        </div>
      </div>
    </section>
  );
}
