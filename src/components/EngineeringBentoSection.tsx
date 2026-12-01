import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Layers, Network, Terminal } from 'lucide-react';
import {
  EXPERIENCE_STEPS,
  PROJECTS,
  STACK_MATRIX,
  TOOLCHAIN,
  type ProjectItem,
} from '../data/portfolio';
import { BentoGrid, BentoGridItem } from './ui/BentoGrid';
import { CardSpotlight } from './ui/CardSpotlight';
import { EvervaultCard } from './ui/EvervaultCard';
import { DirectionalSlide } from './ui/DirectionalSlide';

interface EngineeringBentoSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

type OverviewTab = 'timeline' | 'bio' | 'stack';

export function EngineeringBentoSection({
  onSelectProject,
}: EngineeringBentoSectionProps) {
  const [tab, setTab] = useState<OverviewTab>('timeline');

  const lockdownProject = PROJECTS.find((p) => p.id === 'lockdown');
  const tenazityProject = PROJECTS.find((p) => p.id === 'tenazity');

  return (
    <section
      id="overview"
      className="order-4 overflow-x-clip border-t border-white/[0.08] pb-10 pt-8 md:order-2 md:pb-24 md:pt-8"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <DirectionalSlide direction="left" distance={56} className="mb-4 max-w-5xl">
          <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#e09b4b] uppercase">
            <span className="md:hidden">Background &amp; Studio</span>
            <span className="hidden md:inline">Engineering Profile</span>
          </p>
          <h2
            className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[#f5f2eb] sm:text-[1.85rem]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            From SOC threat operations to{' '}
            <span className="text-[#e09b4b]">Security</span>{' '}
            <span className="text-[#52a384]">Graphs</span> &amp; cloud systems.
          </h2>
        </DirectionalSlide>

        {/* Focused Mobile Credibility Cards */}
        <div className="space-y-3 md:hidden">
          <DirectionalSlide direction="left" distance={24}>
            <div className="rounded-xl border border-white/10 bg-[#101210] p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-[#e09b4b] uppercase">
                  <Layers className="h-3.5 w-3.5" />
                  Tenazity · Founder
                </span>
                <a
                  href="https://tenazity.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-[#52a384] hover:underline"
                >
                  <span>tenazity.com</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <h3
                className="mt-2 text-base font-semibold tracking-tight text-[#f5f2eb]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Product &amp; Cloud Engineering Company
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#9da399]">
                Building SaaS applications, full-stack web platforms, and resilient AWS backends across India &amp; New Zealand.
              </p>
            </div>
          </DirectionalSlide>

          <DirectionalSlide direction="right" distance={24} delay={0.06}>
            <div className="rounded-xl border border-white/10 bg-[#101210] p-4">
              <p className="mb-3 font-mono text-[10px] tracking-[0.14em] text-[#52a384] uppercase">
                Experience Snapshot
              </p>
              <div className="relative space-y-2.5 pl-4 before:absolute before:bottom-1.5 before:left-[5px] before:top-1.5 before:w-px before:bg-white/12">
                {EXPERIENCE_STEPS.map((step) => (
                  <div key={step.num} className="relative">
                    <span
                      className={`absolute -left-4 top-1.5 flex h-2.5 w-2.5 items-center justify-center rounded-full border ${
                        step.current
                          ? 'border-[#e09b4b] bg-[#e09b4b]/30'
                          : 'border-white/25 bg-[#101210]'
                      }`}
                    />
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-xs font-medium text-[#f5f2eb]">
                        {step.role}{' '}
                        <span className="font-mono text-[11px] text-[#e09b4b]">
                          · {step.scope}
                        </span>
                      </p>
                      <span className="shrink-0 font-mono text-[10px] text-[#8b9187]">
                        {step.period}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </DirectionalSlide>
        </div>

        <div className="hidden md:block">
        <BentoGrid className="gap-3 md:gap-4">
          {/* Left Tile (7 Cols): Sweeps in from LEFT -> RIGHT */}
          <DirectionalSlide direction="left" distance={78} className="lg:col-span-7">
            <CardSpotlight className="h-full">
                <div className="flex h-full flex-col justify-between p-4 sm:p-5">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-3">
                      <div className="flex items-center gap-2 font-mono text-xs text-[#f5f2eb]">
                        <Terminal className="h-3.5 w-3.5 text-[#e09b4b]" />
                        <span>0xtan3 :: profile</span>
                      </div>

                      <div className="flex gap-1 rounded-lg border border-white/10 bg-[#0b0c0b] p-1">
                        {(
                          [
                            { id: 'timeline', label: 'Career Path' },
                            { id: 'bio', label: 'Background' },
                            { id: 'stack', label: 'Toolchain' },
                          ] as const
                        ).map((item) => {
                          const active = tab === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setTab(item.id)}
                              className={`relative rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${active
                                  ? 'text-[#0b0c0b]'
                                  : 'text-[#9da399] hover:text-[#f5f2eb]'
                                }`}
                            >
                              {active && (
                                <motion.span
                                  layoutId="bento-profile-tab"
                                  transition={{
                                    type: 'spring',
                                    stiffness: 420,
                                    damping: 32,
                                  }}
                                  className="absolute inset-0 rounded-md bg-[#e09b4b]"
                                />
                              )}
                              <span
                                className={`relative z-10 ${active ? 'font-semibold' : ''
                                  }`}
                              >
                                {item.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-3 min-h-0 md:min-h-[168px]">
                      <AnimatePresence mode="wait">
                        {tab === 'timeline' && (
                          <motion.div
                            key="timeline"
                            initial={{ opacity: 0, x: -16 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 16 }}
                            transition={{ duration: 0.22 }}
                            className="relative space-y-2.5 pl-5 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-px before:bg-white/12 md:space-y-2"
                          >
                            {EXPERIENCE_STEPS.map((step) => (
                              <div key={step.num} className="relative">
                                <span
                                  className={`absolute -left-5 top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border ${step.current
                                      ? 'border-[#e09b4b] bg-[#e09b4b]/25'
                                      : 'border-white/25 bg-[#101210]'
                                    }`}
                                >
                                  {step.current && (
                                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#e09b4b]" />
                                  )}
                                </span>
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <p className="text-xs font-medium text-[#f5f2eb] md:text-sm">
                                    {step.role}{' '}
                                    <span className="font-mono text-[11px] text-[#e09b4b] md:text-xs">
                                      · {step.scope}
                                    </span>
                                  </p>
                                  <span className="font-mono text-[10px] text-[#8b9187] uppercase">
                                    {step.period}
                                  </span>
                                </div>
                                <p className="mt-0.5 hidden text-xs text-[#9da399] md:line-clamp-1 md:block">
                                  {step.description}
                                </p>
                              </div>
                            ))}
                          </motion.div>
                        )}

                        {tab === 'bio' && (
                          <motion.div
                            key="bio"
                            initial={{ opacity: 0, x: -16 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 16 }}
                            transition={{ duration: 0.22 }}
                            className="grid grid-cols-1 items-center gap-5 sm:grid-cols-12"
                          >
                            <div className="overflow-hidden rounded-lg border border-white/10 bg-[#0b0c0b] sm:col-span-5">
                              <img
                                src="/desk-coding.jpg"
                                alt="Akilesh Jayaraman working on security tooling"
                                className="aspect-[4/3] w-full object-cover contrast-[1.05]"
                              />
                            </div>
                            <div className="space-y-3 text-xs leading-relaxed text-[#a8aea4] sm:col-span-7 sm:text-[13px]">
                              <p>
                                I started hands-on in security operations as a{' '}
                                <span className="font-medium text-[#f5f2eb]">
                                  SOC Analyst
                                </span>{' '}
                                and transitioned into{' '}
                                <span className="font-medium text-[#f5f2eb]">
                                  DevSecOps Engineering
                                </span>{' '}
                                — automating CI/CD hardening and SIEM detection
                                pipelines.
                              </p>
                              <p>
                                My work focuses deeply on cybersecurity graphs,
                                traversal algorithms, and{' '}
                                <span className="font-medium text-[#f5f2eb]">
                                  Agentic RAG
                                </span>
                                , alongside leading software builds at{' '}
                                <span className="font-medium text-[#e09b4b]">
                                  Tenazity
                                </span>
                                .
                              </p>
                            </div>
                          </motion.div>
                        )}

                        {tab === 'stack' && (
                          <motion.div
                            key="stack"
                            initial={{ opacity: 0, x: -16 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 16 }}
                            transition={{ duration: 0.22 }}
                            className="space-y-3"
                          >
                            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                              {STACK_MATRIX.map((row) => (
                                <div
                                  key={row.layer}
                                  className="rounded-lg border border-white/[0.08] bg-[#0b0c0b] p-3"
                                >
                                  <p className="font-mono text-[10px] tracking-[0.12em] text-[#e09b4b] uppercase">
                                    {row.layer}
                                  </p>
                                  <p className="mt-1 text-xs leading-relaxed text-[#d6d4cc]">
                                    {row.items}
                                  </p>
                                </div>
                              ))}
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {TOOLCHAIN.map((tool) => (
                                <span
                                  key={tool}
                                  className="rounded border border-white/10 bg-[#141614] px-2 py-0.5 font-mono text-[10px] text-[#b4b7ae]"
                                >
                                  {tool}
                                </span>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </CardSpotlight>
          </DirectionalSlide>

          {/* Right Tile (5 Cols): Sweeps in from RIGHT -> LEFT */}
          <DirectionalSlide
            direction="right"
            distance={78}
            className="lg:col-span-5"
          >
            <BentoGridItem className="flex h-full flex-col justify-between">
              <EvervaultCard
                badge="OCaml · LUKS DARE"
                label="Lockdown v2"
                sublabel="Linux LUKS volume & database data-at-rest encryption utility written in OCaml."
                onClick={() => lockdownProject && onSelectProject(lockdownProject)}
              />
            </BentoGridItem>
          </DirectionalSlide>

          {/* Bottom-Left Tile (5 Cols): Sweeps in from LEFT -> RIGHT */}
          <DirectionalSlide
            direction="left"
            distance={78}
            delay={0.06}
            className="lg:col-span-5"
          >
            <CardSpotlight className="h-full">
                <div className="flex h-full flex-col justify-between p-4 sm:p-5">
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11px] text-[#52a384]">
                      <span className="inline-flex items-center gap-1.5">
                        <Network className="h-3.5 w-3.5" />
                        GRAPH TOPOLOGY R&amp;D
                      </span>
                      <span className="text-[#e09b4b]">Core R&amp;D</span>
                    </div>
                    <h3
                      className="mt-2.5 text-lg font-semibold tracking-tight text-[#f5f2eb] sm:text-xl"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      Cybersecurity Graphs &amp; Traversal Algorithms
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#9da399]">
                      Attack-path shortest hops, entity resolution across IAM &amp; cloud edges, and subgraph blast-radius scoring.
                    </p>
                  </div>

                  <a
                    href="#services"
                    className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-[#e09b4b] transition-colors hover:text-[#ebb774]"
                  >
                    <span>Open graph architecture</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </CardSpotlight>
          </DirectionalSlide>

          {/* Bottom-Right Tile (7 Cols): Sweeps in from RIGHT -> LEFT */}
          <DirectionalSlide
            direction="right"
            distance={78}
            delay={0.06}
            className="lg:col-span-7"
          >
            <CardSpotlight className="h-full">
                <div className="flex h-full flex-col justify-between p-4 sm:p-5">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 font-mono text-[11px] text-[#e09b4b]">
                        <Layers className="h-3.5 w-3.5" />
                        <span>MY COMPANY · TENAZITY</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => tenazityProject && onSelectProject(tenazityProject)}
                          className="font-mono text-[11px] text-[#d6d4cc] hover:text-[#e09b4b]"
                        >
                          Company note →
                        </button>
                        <a
                          href="https://tenazity.com"
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[11px] text-[#52a384] hover:underline"
                        >
                          tenazity.com
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>

                    <h3
                      className="mt-2.5 text-lg font-semibold tracking-tight text-[#f5f2eb] sm:text-xl"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      Digital Product &amp; Cloud Engineering Company
                    </h3>
                    <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-[#9da399]">
                      I founded Tenazity to build SaaS applications, full-stack web platforms, and resilient AWS backends across India &amp; New Zealand. Case studies live at tenazity.com.
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-3">
                    <div className="flex flex-wrap gap-1.5 font-mono text-[10px] text-[#b4b7ae]">
                      <span className="rounded border border-white/10 bg-[#0b0c0b] px-2.5 py-1">
                        Full-Stack Web &amp; SaaS
                      </span>
                      <span className="rounded border border-white/10 bg-[#0b0c0b] px-2.5 py-1">
                        AWS &amp; PostgreSQL
                      </span>
                      <span className="rounded border border-white/10 bg-[#0b0c0b] px-2.5 py-1">
                        India ↔ New Zealand
                      </span>
                    </div>

                    <a
                      href="https://tenazity.com"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#52a384]/40 bg-[#52a384]/10 px-3 py-1.5 font-mono text-[11px] text-[#8ad1b6] transition-colors hover:bg-[#52a384] hover:text-[#0b0c0b]"
                    >
                      <span>Visit tenazity.com</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </CardSpotlight>
          </DirectionalSlide>
            </BentoGrid>
        </div>
      </div>
    </section>
  );
}
