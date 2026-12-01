import { useRef } from 'react';
import { ArrowDownRight, Mail } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PROFILE } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon, MediumIcon, WhatsAppIcon } from './TechIcons';
import { Spotlight } from './ui/Spotlight';
import { TextGenerateEffect } from './ui/TextGenerateEffect';
import { HoverBorderGradient } from './ui/HoverBorderGradient';

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.09]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.82, 1], [1, 0.94, 0.3]);

  return (
    <section
      ref={heroRef}
      id="home"
      className="order-1 relative flex min-h-[88svh] w-full flex-col justify-between overflow-hidden bg-[#0b0c0b] md:min-h-[100svh]"
    >
      {/* Subtle Neutral Spotlight Ambient Highlight */}
      <Spotlight fill="rgba(245, 242, 235, 0.045)" />

      {/* Full-Bleed Right-Anchored Portrait Extending Flush Edge-to-Edge */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          style={{ y: portraitY, scale: portraitScale }}
          className="h-full w-full will-change-transform sm:ml-auto sm:w-[76%] lg:w-[68%]"
        >
          <motion.img
            src="/akilesh-hero.jpg"
            alt="Akilesh Jayaraman (0xtan3)"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.95, ease: EASE_OUT_EXPO }}
            className="h-full w-full object-cover object-[70%_18%] sm:object-[62%_16%]"
          />
        </motion.div>

        {/* Desktop horizontal dark gradient melting seamlessly into #0b0c0b */}
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden sm:block"
          style={{
            background:
              'linear-gradient(90deg, #0b0c0b 0%, #0b0c0b 25%, rgba(11,12,11,0.88) 43%, rgba(11,12,11,0.34) 68%, rgba(11,12,11,0.08) 100%)',
          }}
        />

        {/* Mobile bottom-up dark fade */}
        <div
          aria-hidden="true"
          className="absolute inset-0 sm:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(11,12,11,0.22) 0%, rgba(11,12,11,0.42) 44%, rgba(11,12,11,0.92) 76%, #0b0c0b 100%)',
          }}
        />

        {/* Seamless bottom floor melt directly into the page */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0b0c0b] via-[#0b0c0b]/55 to-transparent"
        />

        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.03, 0.07, 0.03] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-0 top-1/4 h-[280px] w-[280px] rounded-full blur-[130px] sm:h-[360px] sm:w-[360px]"
          style={{
            background:
              'radial-gradient(circle, rgba(224,155,75,0.28) 0%, transparent 72%)',
          }}
        />
      </div>

      {/* Top Brand Logo & Status Micro-Bar */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1, ease: EASE_OUT_EXPO }}
        className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 pt-5 md:px-8 md:pt-7"
      >
        <div className="flex items-center gap-3.5">
          <a
            href="#home"
            aria-label="0xtan3 — Akilesh Jayaraman"
            className="shrink-0 transition-transform duration-200 hover:scale-[1.03]"
          >
            <img
              src="/0xtan3-tag.png"
              alt="0xtan3 graffiti logo"
              width={1024}
              height={766}
              className="h-10 w-auto object-contain drop-shadow-[0_2px_12px_rgba(135,250,2,0.18)] md:h-11"
            />
          </a>

          <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-[#0b0c0b]/75 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-[#d6d4cc] backdrop-blur-md uppercase md:inline-flex">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e09b4b] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#e09b4b]" />
            </span>
            <span className="truncate">{PROFILE.location} · Tenazity</span>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-full border border-[#52a384]/35 bg-[#0b0c0b]/80 px-2.5 py-1 font-mono text-[9px] tracking-[0.14em] text-[#d6d4cc] backdrop-blur-md uppercase md:hidden">
          <span className="relative flex h-1.5 w-1.5 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#52a384] opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#52a384]" />
          </span>
          <span>Available · Tenazity</span>
        </div>

        <span className="hidden font-mono text-[10px] tracking-[0.16em] text-[#b4b7ae] uppercase md:inline-block">
          DevSecOps · Security Graphs · Tenazity
        </span>
      </motion.div>

      {/* Bottom Anchor Row With Parallax Lift & HoverBorderGradient CTA */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-20 mx-auto flex w-full max-w-6xl flex-col justify-between gap-5 px-4 pb-24 pt-20 will-change-transform md:flex-row md:items-end md:gap-6 md:px-8 md:pb-24 md:pt-20"
      >
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.04, ease: EASE_OUT_EXPO }}
            className="mb-2 font-mono text-xs font-medium tracking-[0.16em] text-[#e09b4b] uppercase"
          >
            &gt;_ {PROFILE.handle} · Security AI &amp; Systems
            <span className="animate-cursor ml-1 inline-block h-3 w-1.5 bg-[#e09b4b] align-middle" />
          </motion.p>

          <h1
            className="text-[2.85rem] leading-[0.9] tracking-[-0.01em] text-[#f5f2eb] uppercase sm:text-[5.2rem] lg:text-[6.2rem]"
            style={{ fontFamily: 'var(--font-condensed)' }}
          >
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT_EXPO }}
              >
                {PROFILE.firstName}
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.14, ease: EASE_OUT_EXPO }}
              >
                {PROFILE.lastName}
              </motion.span>
            </span>
          </h1>

          <TextGenerateEffect
            words="Architecting cybersecurity graphs, Security AI & detection tooling — DevSecOps Engineer and Founder of Tenazity."
            className="mt-3.5 max-w-lg text-sm leading-relaxed text-[#b4b7ae]"
            delay={0.2}
          />
        </div>

        {/* Bottom-Right Aceternity HoverBorderGradient CTA & Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.24, ease: EASE_OUT_EXPO }}
          className="flex flex-col gap-3 sm:items-end"
        >
          {/* Mobile: Services + WhatsApp Only First-Impression Action Bar */}
          <div className="flex flex-wrap items-center gap-2.5 md:hidden">
            <motion.a
              whileTap={{ scale: 0.96 }}
              href={PROFILE.socials.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#52a384] px-4 py-2.5 font-mono text-xs font-semibold text-[#0b0c0b] shadow-[0_8px_24px_rgba(82,163,132,0.28)] transition-transform active:scale-95"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
              <span>WhatsApp Me</span>
            </motion.a>

            <HoverBorderGradient href="#services" className="px-3.5 py-2">
              <span>What I Build</span>
              <ArrowDownRight className="h-3.5 w-3.5 text-[#e09b4b]" />
            </HoverBorderGradient>
          </div>

          <div className="hidden md:block">
            <HoverBorderGradient href="#overview">
              <span>Explore my work</span>
              <ArrowDownRight className="h-3.5 w-3.5 text-[#e09b4b]" />
            </HoverBorderGradient>
          </div>

          <div className="flex items-center gap-2">
            {[
              { href: PROFILE.socials.linkedin, label: 'LinkedIn', Icon: LinkedInIcon, ext: true, desktopOnly: false },
              { href: PROFILE.socials.github, label: 'GitHub', Icon: GitHubIcon, ext: true, desktopOnly: false },
              { href: PROFILE.socials.medium, label: 'Medium', Icon: MediumIcon, ext: true, desktopOnly: true },
              { href: PROFILE.socials.email, label: 'Email', Icon: Mail, ext: false, desktopOnly: true },
            ].map(({ href, label, Icon, ext, desktopOnly }) => (
              <motion.a
                key={label}
                whileHover={{ y: -3, scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                href={href}
                target={ext ? '_blank' : undefined}
                rel={ext ? 'noreferrer' : undefined}
                aria-label={label}
                className={`${desktopOnly ? 'hidden md:flex' : 'flex'} h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#0b0c0b]/80 text-[#f5f2eb] backdrop-blur-md transition-colors hover:border-[#e09b4b] hover:bg-[#e09b4b] hover:text-[#0b0c0b] md:h-10 md:w-10`}
              >
                <Icon className="h-4 w-4" />
              </motion.a>
            ))}
            <span className="ml-1 font-mono text-[10px] tracking-[0.12em] text-[#8b9187] uppercase md:hidden">
              · Proof &amp; Code
            </span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
