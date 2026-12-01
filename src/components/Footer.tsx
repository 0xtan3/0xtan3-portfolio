import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#090a09] pb-20 pt-8 md:pb-24 md:pt-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-7 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-6">
            <a
              href="#home"
              aria-label="Back to top — 0xtan3"
              className="group inline-flex flex-col items-start gap-2.5 sm:flex-row sm:items-center sm:gap-4"
            >
              <img
                src="/0xtan3-tag.png"
                alt="0xtan3 graffiti tag"
                width={1024}
                height={766}
                className="h-16 w-auto object-contain drop-shadow-[0_6px_18px_rgba(135,250,2,0.16)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:drop-shadow-[0_8px_24px_rgba(135,250,2,0.32)] sm:h-20"
              />
              <div className="sm:border-l sm:border-white/10 sm:pl-4">
                <p className="font-mono text-xs font-semibold tracking-wide text-[#f5f2eb]">
                  {PROFILE.handle} · {PROFILE.name}
                </p>
                <p className="mt-0.5 font-mono text-[10px] tracking-[0.12em] text-[#52a384] uppercase">
                  Security Graphs · Systems · Tenazity
                </p>
              </div>
            </a>
            <p className="mt-4 max-w-md text-xs leading-relaxed text-[#8b9187]">
              Security AI systems, graph engines, ClickHouse SIEM compilers, and Tenazity cloud engineering.
            </p>
            <a
              href={PROFILE.socials.email}
              className="mt-4 hidden font-mono text-xs text-[#e09b4b] hover:underline md:inline-block"
            >
              {PROFILE.email}
            </a>
          </div>

          <div className="grid grid-cols-1 gap-6 md:col-span-6 md:grid-cols-2 md:gap-8">
            <div className="hidden md:block">
              <p className="font-mono text-[10px] tracking-[0.14em] text-[#8b9187] uppercase">
                Navigation
              </p>
              <ul className="mt-3 space-y-2 text-xs text-[#b4b7ae]">
                <li>
                  <a href="#overview" className="transition-colors hover:text-[#e09b4b]">
                    Overview
                  </a>
                </li>
                <li>
                  <a href="#services" className="transition-colors hover:text-[#e09b4b]">
                    Systems Lab
                  </a>
                </li>
                <li>
                  <a href="#projects" className="transition-colors hover:text-[#e09b4b]">
                    Work
                  </a>
                </li>
                <li>
                  <a href="#blogs" className="transition-colors hover:text-[#e09b4b]">
                    Blogs
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[10px] tracking-[0.14em] text-[#8b9187] uppercase">
                Elsewhere
              </p>
              <ul className="mt-3 space-y-2 text-xs text-[#b4b7ae]">
                <li>
                  <a
                    href={PROFILE.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-[#e09b4b]"
                  >
                    GitHub (@0xtan3)
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-[#e09b4b]"
                  >
                    LinkedIn
                  </a>
                </li>
                <li className="hidden md:list-item">
                  <a
                    href={PROFILE.socials.medium}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-[#e09b4b]"
                  >
                    Medium
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.socials.tenazity}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-[#e09b4b]"
                  >
                    Tenazity (tenazity.com)
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.socials.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-[#52a384] transition-colors hover:text-[#8ad1b6]"
                  >
                    WhatsApp ({PROFILE.whatsappDisplay})
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-6 font-mono text-[11px] text-[#7b8278]">
          <span>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
          </span>
          <a
            href="#home"
            className="inline-flex items-center gap-1 text-[#9da399] transition-colors hover:text-[#e09b4b]"
          >
            <span>Top</span>
            <ArrowUp className="h-3 w-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
