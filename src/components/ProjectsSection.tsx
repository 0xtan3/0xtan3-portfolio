import { ArrowUpRight } from 'lucide-react';
import { ARTICLES, PROFILE, PROJECTS, type ProjectItem } from '../data/portfolio';
import { CardBody, CardContainer, CardItem } from './ui/3dCard';
import { DirectionalSlide } from './ui/DirectionalSlide';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="order-3 overflow-x-clip border-t border-white/[0.08] py-10 sm:py-20 md:order-4"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <DirectionalSlide direction="left" distance={64}>
          <div className="flex flex-col justify-between gap-2.5 sm:flex-row sm:items-end sm:gap-4">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#e09b4b] uppercase">
                Selected Systems
              </p>
              <h2
                className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-[#f5f2eb] sm:mt-1.5 sm:text-4xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Open-source compilers, encryption tooling &amp; Tenazity.
              </h2>
            </div>

            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs text-[#d6d4cc] transition-colors hover:text-[#e09b4b]"
            >
              <span>All 17 repos on GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </DirectionalSlide>

        {/* 3-Up 3D Cards Converging From Left, Center-Rise & Right */}
        <div className="mt-5 grid grid-cols-1 gap-3.5 md:mt-8 md:gap-5 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => {
            const dir = idx === 0 ? 'left' : idx === 1 ? 'up' : 'right';
            return (
              <DirectionalSlide
                key={project.id}
                direction={dir}
                distance={78}
                delay={idx * 0.06}
              >
                <CardContainer className="h-full" containerClassName="h-full">
                  <CardBody
                    onClick={() => onSelectProject(project)}
                    className="group flex cursor-pointer flex-col justify-between rounded-xl border border-white/10 bg-[#101210] p-4 transition-colors hover:border-[#e09b4b]/55 md:p-5"
                  >
                    <div>
                      <CardItem translateZ={18} className="w-full">
                        <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                          <span className="rounded border border-white/10 bg-[#151815] px-2 py-0.5 text-[#d6d4cc]">
                            {project.badge}
                          </span>
                          <div className="flex items-center gap-2">
                            {project.year === 'Live' && (
                              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#52a384]" />
                            )}
                            <span className="text-[#8b9187]">{project.year}</span>
                            <ArrowUpRight className="h-4 w-4 text-[#8b9187] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#e09b4b]" />
                          </div>
                        </div>
                      </CardItem>

                      <CardItem translateZ={28} className="mt-3 md:mt-4">
                        <h3
                          className="text-xl font-semibold tracking-tight text-[#f5f2eb] transition-colors group-hover:text-[#e09b4b] sm:text-2xl"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {project.name}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#a8aea4]">
                          {project.tagline}
                        </p>
                      </CardItem>

                      <CardItem translateZ={22} className="mt-3 hidden w-full md:mt-4 md:block">
                        <div className="rounded-lg border border-white/[0.07] bg-[#0b0c0b] px-3 py-2 font-mono text-[11px] leading-relaxed text-[#9da399] md:px-3.5 md:py-3">
                          {project.cardPreview.map((line, lineIdx) => (
                            <div
                              key={line}
                              className={`truncate ${
                                lineIdx === 0 ? 'text-[#52a384]' : ''
                              }`}
                            >
                              {line}
                              {lineIdx === project.cardPreview.length - 1 && (
                                <span className="animate-cursor ml-1 inline-block h-2.5 w-1 bg-[#e09b4b] align-middle opacity-70" />
                              )}
                            </div>
                          ))}
                        </div>
                      </CardItem>
                    </div>

                    <CardItem translateZ={16} className="mt-3.5 w-full md:mt-5">
                      <div className="flex items-center justify-between gap-2 border-t border-white/[0.06] pt-3 md:pt-4">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="rounded border border-white/[0.08] bg-[#141614] px-2 py-0.5 font-mono text-[10px] text-[#9da399]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <span className="shrink-0 font-mono text-[11px] text-[#e09b4b]">
                          Inspect →
                        </span>
                      </div>
                    </CardItem>
                  </CardBody>
                </CardContainer>
              </DirectionalSlide>
            );
          })}
        </div>

        {/* Medium Blogs Sweeping Smoothly Right-to-Left (Desktop & Tablet) */}
        <div
          id="blogs"
          className="mt-8 hidden border-t border-white/[0.08] pt-7 md:mt-12 md:block md:pt-10"
        >
          <DirectionalSlide direction="left" distance={56}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#e09b4b] uppercase">
                  Published Blogs
                </p>
                <h3
                  className="mt-1 text-xl font-semibold tracking-tight text-[#f5f2eb] sm:text-2xl"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Blogs on Sigma compilers, Agentic RAG &amp; LUKS
                </h3>
              </div>
              <a
                href={PROFILE.socials.medium}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#d6d4cc] transition-colors hover:text-[#e09b4b]"
              >
                <span>Medium (@0xtan3)</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </DirectionalSlide>

          <div className="mt-4 grid grid-cols-1 gap-3 md:mt-5 md:grid-cols-3 md:gap-4">
            {ARTICLES.map((article, idx) => (
              <DirectionalSlide
                key={article.url}
                direction="right"
                distance={76}
                delay={idx * 0.08}
                className="h-full"
              >
                <a
                  href={article.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex h-full flex-col justify-between rounded-xl border border-white/[0.08] bg-[#101210] p-4 transition-all hover:-translate-y-0.5 hover:border-[#e09b4b]/50"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase">
                      <span className="text-[#e09b4b]">{article.topic}</span>
                      <span className="text-[#8b9187]">{article.date}</span>
                    </div>
                    <h4
                      className="mt-2 text-base font-semibold leading-snug text-[#f5f2eb] transition-colors group-hover:text-[#e09b4b]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {article.title}
                    </h4>
                  </div>
                  <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-[#8b9187]">
                    <span>{article.readTime}</span>
                    <span className="inline-flex items-center gap-1 text-[#d6d4cc] group-hover:text-[#e09b4b]">
                      Read <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </div>
                </a>
              </DirectionalSlide>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
