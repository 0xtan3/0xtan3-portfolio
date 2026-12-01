import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Globe, Terminal, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { GitHubIcon } from './TechIcons';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  const handleCopySnippet = async () => {
    if (!project) return;
    try {
      await navigator.clipboard.writeText(project.codeSnippet);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-white/15 bg-[#101210] shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-white/[0.08] bg-[#121412]/95 px-6 py-4 backdrop-blur-md">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="rounded border border-[#e09b4b]/35 bg-[#e09b4b]/12 px-2 py-0.5 font-mono text-[10px] font-medium text-[#e09b4b]">
                    {project.badge}
                  </span>
                  <span className="font-mono text-[11px] text-[#8b9187]">
                    {project.category === 'ai'
                      ? 'Enterprise Security AI'
                      : project.category === 'security'
                        ? 'Security & Systems'
                        : 'My Company · Tenazity'}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 text-2xl font-semibold tracking-tight text-[#f5f2eb]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {project.name}
                </h3>
                <p className="font-mono text-xs text-[#9da399]">
                  {project.tagline}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/12 text-[#b4b7ae] transition-colors hover:border-[#e09b4b] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-6 p-6">
              <div className="space-y-3">
                <p className="text-sm leading-relaxed text-[#d6d4cc]">
                  {project.description}
                </p>
                <div className="rounded-lg border border-white/10 bg-[#0b0c0b] p-4">
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[#e09b4b] uppercase">
                    Architecture Note
                  </p>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#a8aea4]">
                    {project.architectureNote}
                  </p>
                </div>
              </div>

              <div className="overflow-hidden rounded-lg border border-white/10 bg-[#080908]">
                <div className="flex items-center justify-between border-b border-white/[0.06] bg-[#121412] px-4 py-2">
                  <div className="flex items-center gap-2 font-mono text-[11px] text-[#b4b7ae]">
                    <Terminal className="h-3.5 w-3.5 text-[#e09b4b]" />
                    <span>{project.codeTitle}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopySnippet}
                    className="inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[10px] text-[#b4b7ae] transition-colors hover:bg-white/5 hover:text-[#e09b4b]"
                  >
                    {copiedCode ? (
                      <>
                        <Check className="h-3 w-3 text-[#52a384]" />
                        <span className="text-[#52a384]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#d6d4cc]">
                  <code>{project.codeSnippet}</code>
                </pre>
              </div>

              <div>
                <p className="font-mono text-[10px] tracking-[0.14em] text-[#8b9187] uppercase">
                  Key Capabilities
                </p>
                <ul className="mt-2.5 space-y-2">
                  {project.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-sm text-[#d6d4cc]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e09b4b]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-white/10 bg-[#141614] px-2.5 py-1 font-mono text-[11px] text-[#9da399]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {project.articleUrl && (
                    <a
                      href={project.articleUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#141614] px-3.5 py-2 text-xs font-medium text-[#f5f2eb] transition-colors hover:border-[#e09b4b]/50 hover:text-[#e09b4b]"
                    >
                      Read Blog
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#141614] px-3.5 py-2 text-xs font-medium text-[#f5f2eb] transition-colors hover:border-[#e09b4b]/50 hover:text-[#e09b4b]"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      Live Site
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#e09b4b] px-3.5 py-2 text-xs font-semibold text-[#0b0c0b] transition-colors hover:bg-[#ebb774]"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      View Source
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
