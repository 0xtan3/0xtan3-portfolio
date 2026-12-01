import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Mail } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PROFILE } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon, MediumIcon, WhatsAppIcon } from './TechIcons';
import { Spotlight } from './ui/Spotlight';
import { TextGenerateEffect } from './ui/TextGenerateEffect';
import { HoverBorderGradient } from './ui/HoverBorderGradient';

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const [canParallax, setCanParallax] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(hover: hover) and (pointer: fine)').matches
      : false,
  );

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const onChange = () => setCanParallax(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const heroVeilOpacity = useTransform(scrollYProgress, [0, 0.78], [0, 0.68]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65, 0.95], [1, 0.85, 0.15]);

  return (
    <section
      ref={heroRef}
      id="home"
      className="order-1 hero-full-screen relative flex w-full flex-col justify-between overflow-x-clip bg-[#0b0c0b]"
    >
      {/* Subtle Neutral Spotlight Ambient Highlight (Desktop) */}
      <Spotlight className="hidden md:block" fill="rgba(245, 242, 235, 0.045)" />

      {/* Full-Bleed Portrait Extending Cleanly Above Notch / Safe-Area Edge */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden"
        style={{ top: 'calc(env(safe-area-inset-top, 0px) * -1)' }}
      >
        <motion.div
          style={canParallax ? { y: portraitY, scale: portraitScale } : undefined}
          className="h-full w-full sm:ml-auto sm:w-[76%] lg:w-[68%] md:will-change-transform"
        >
          <motion.img
            src="/akilesh-hero.jpg"
            alt="Akilesh Jayaraman (0xtan3)"
            initial={canParallax ? { opacity: 0, scale: 1.07 } : false}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.05, ease: EASE_OUT_EXPO }}
            className="h-full w-full object-cover object-[70%_16%] sm:object-[62%_16%]"
          />
        </motion.div>

        {/* Scroll curtain on fine-pointer desktop only */}
        {canParallax && (
          <motion.div
            aria-hidden="true"
            style={{ opacity: heroVeilOpacity }}
            className="pointer-events-none absolute inset-0 bg-[#0b0c0b] will-change-[opacity]"
          />
        )}

        {/* Desktop horizontal dark gradient melting seamlessly into #0b0c0b */}
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden sm:block"
          style={{
            background:
              'linear-gradient(90deg, #0b0c0b 0%, #0b0c0b 25%, rgba(11,12,11,0.88) 43%, rgba(11,12,11,0.34) 68%, rgba(11,12,11,0.08) 100%)',
          }}
        />

        {/* Mobile bottom-up + ultra-soft notch fade so clock/status text melts smoothly */}
        <div
          aria-hidden="true"
          className="absolute inset-0 sm:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(11,12,11,0.52) 0%, rgba(11,12,11,0.16) 14%, rgba(11,12,11,0.14) 44%, rgba(11,12,11,0.86) 76%, #0b0c0b 100%)',
          }}
        />

        {/* Seamless bottom floor melt directly into the page */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0b0c0b] via-[#0b0c0b]/60 to-transparent"
        />

        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.03, 0.07, 0.03] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-0 top-1/4 hidden h-[360px] w-[360px] rounded-full blur-[130px] md:block"
          style={{
            background:
              'radial-gradient(circle, rgba(224,155,75,0.28) 0%, transparent 72%)',
          }}
        />
      </div>

      {/* Top Micro-Bar (Desktop Only — Keeps Mobile Portrait Clean & Unobstructed) */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1, ease: EASE_OUT_EXPO }}
        className="relative z-20 mx-auto hidden w-full max-w-6xl items-center justify-between gap-3 px-8 pt-7 md:flex"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0b0c0b]/75 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-[#d6d4cc] backdrop-blur-md uppercase">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e09b4b] opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#e09b4b]" />
          </span>
          <span className="truncate">{PROFILE.location} · Tenazity</span>
        </div>

        <span className="font-mono text-[10px] tracking-[0.16em] text-[#b4b7ae] uppercase">
          Scalable Solutions · Software &amp; Security · Tenazity
        </span>
      </motion.div>

      {/* Bottom Anchor Row Seated Within 100svh Safe Area on Mobile & Full Frame on Desktop */}
      <div className="relative z-20 flex min-h-[100svh] w-full flex-col justify-end md:min-h-0">
        <motion.div
          initial={canParallax ? undefined : { opacity: 0, y: 12 }}
          animate={canParallax ? undefined : { opacity: 1, y: 0 }}
          transition={canParallax ? undefined : { duration: 0.4, ease: EASE_OUT_EXPO }}
          style={canParallax ? { y: contentY, opacity: contentOpacity } : undefined}
          className="mx-auto flex w-full max-w-6xl flex-col justify-between gap-4 px-5 pb-[calc(5.25rem+env(safe-area-inset-bottom))] pt-12 md:flex-row md:items-end md:gap-6 md:px-8 md:pb-24 md:pt-20"
        >
          <div className="max-w-xl">
            <motion.p
              initial={canParallax ? { opacity: 0, y: 8 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.04, ease: EASE_OUT_EXPO }}
              className="mb-1.5 font-mono text-[11px] font-medium tracking-[0.16em] text-[#e09b4b] uppercase md:mb-2 md:text-xs"
            >
              <span className="md:hidden">Hi, I&apos;m</span>
              <span className="hidden md:inline">Hi, I&apos;m {PROFILE.handle} · Founder @ Tenazity</span>
            </motion.p>

            <h1
              className="text-[2.5rem] leading-[0.92] tracking-[-0.01em] text-[#f5f2eb] uppercase sm:text-[5.2rem] lg:text-[6.2rem]"
              style={{ fontFamily: 'var(--font-condensed)' }}
            >
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={canParallax ? { y: '105%', opacity: 0 } : false}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT_EXPO }}
                >
                  {PROFILE.firstName}
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={canParallax ? { y: '105%', opacity: 0 } : false}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.45, delay: 0.14, ease: EASE_OUT_EXPO }}
                >
                  {PROFILE.lastName}
                </motion.span>
              </span>
            </h1>

            {canParallax ? (
              <TextGenerateEffect
                words="Building scalable software, cloud & digital solutions at Tenazity."
                className="mt-2.5 max-w-md text-sm leading-relaxed text-[#d6d4cc] md:mt-3.5 md:max-w-lg md:text-[#b4b7ae]"
                delay={0.18}
              />
            ) : (
              <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#d6d4cc]">
                Building scalable software, cloud &amp; digital solutions at Tenazity.
              </p>
            )}
          </div>

          {/* Primary CTA (Clean Mobile Single Action / Desktop Work CTA + Socials) */}
          <motion.div
            initial={canParallax ? { opacity: 0, y: 12 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.22, ease: EASE_OUT_EXPO }}
            className="flex flex-col gap-3 sm:items-end"
          >
            <div className="md:hidden">
              <motion.a
                whileTap={{ scale: 0.96 }}
                href={PROFILE.socials.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#52a384]/45 bg-[#101612]/90 px-4 py-2 font-mono text-xs font-medium text-[#8ad1b6] backdrop-blur-md transition-colors active:bg-[#52a384] active:text-[#0b0c0b]"
              >
                <WhatsAppIcon className="h-3.5 w-3.5 text-[#52a384]" />
                <span>Say hi on WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#52a384]" />
              </motion.a>
            </div>

            <div className="hidden md:block">
              <HoverBorderGradient href="#overview">
                <span>Explore my work</span>
                <ArrowDownRight className="h-3.5 w-3.5 text-[#e09b4b]" />
              </HoverBorderGradient>
            </div>

            <div className="hidden items-center gap-2 md:flex">
              {[
                { href: PROFILE.socials.linkedin, label: 'LinkedIn', Icon: LinkedInIcon, ext: true },
                { href: PROFILE.socials.github, label: 'GitHub', Icon: GitHubIcon, ext: true },
                { href: PROFILE.socials.medium, label: 'Medium', Icon: MediumIcon, ext: true },
                { href: PROFILE.socials.email, label: 'Email', Icon: Mail, ext: false },
              ].map(({ href, label, Icon, ext }) => (
                <motion.a
                  key={label}
                  whileHover={{ y: -3, scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  href={href}
                  target={ext ? '_blank' : undefined}
                  rel={ext ? 'noreferrer' : undefined}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#0b0c0b]/80 text-[#f5f2eb] backdrop-blur-md transition-colors hover:border-[#e09b4b] hover:bg-[#e09b4b] hover:text-[#0b0c0b]"
                >
                  <Icon className="h-4 w-4" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
