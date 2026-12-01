import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { BookOpen, Cpu, FolderGit2, Home, LayoutGrid, MessageSquare } from 'lucide-react';
import { PROFILE, type ProjectItem } from './data/portfolio';
import { Hero } from './components/Hero';
import { EngineeringBentoSection } from './components/EngineeringBentoSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { FloatingDock, type DockItem } from './components/ui/FloatingDock';
import { GitHubIcon, MediumIcon, WhatsAppIcon } from './components/TechIcons';

const SECTION_IDS = [
  'home',
  'overview',
  'services',
  'projects',
  'blogs',
  'contact',
];

const DOCK_ITEMS: DockItem[] = [
  { title: 'Home', href: '#home', icon: <Home className="h-4 w-4" />, orderClass: 'order-1' },
  {
    title: 'Profile',
    href: '#overview',
    icon: <LayoutGrid className="h-4 w-4" />,
    orderClass: 'order-4 md:order-2',
  },
  {
    title: 'Services',
    href: '#services',
    icon: <Cpu className="h-4 w-4" />,
    orderClass: 'order-2 md:order-3',
  },
  {
    title: 'Work',
    href: '#projects',
    icon: <FolderGit2 className="h-4 w-4" />,
    orderClass: 'order-3 md:order-4',
  },
  {
    title: 'Blogs',
    href: '#blogs',
    icon: <BookOpen className="h-4 w-4" />,
    mobileHidden: true,
    orderClass: 'md:order-5',
  },
  { title: 'Contact', href: '#contact', icon: <MessageSquare className="h-4 w-4" />, orderClass: 'order-5 md:order-6' },
  {
    title: 'GitHub (@0xtan3)',
    href: PROFILE.socials.github,
    icon: <GitHubIcon className="h-4 w-4" />,
    external: true,
    dividerBefore: true,
    orderClass: 'md:order-7',
  },
  {
    title: 'Medium',
    href: PROFILE.socials.medium,
    icon: <MediumIcon className="h-4 w-4" />,
    external: true,
    orderClass: 'md:order-8',
  },
];

export function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [waOpen, setWaOpen] = useState(false);
  const [typingOnMobile, setTypingOnMobile] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  // Hide bottom mobile dock while visitor focuses form inputs so it never blocks typing
  useEffect(() => {
    let blurTimer: number | undefined;
    const onFocusIn = (e: FocusEvent) => {
      if (window.innerWidth >= 768) return;
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') &&
        target.id !== 'wa-widget-note'
      ) {
        window.clearTimeout(blurTimer);
        setTypingOnMobile(true);
      }
    };
    const onFocusOut = () => {
      blurTimer = window.setTimeout(() => {
        const active = document.activeElement as HTMLElement | null;
        if (
          !active ||
          (active.tagName !== 'INPUT' && active.tagName !== 'TEXTAREA')
        ) {
          setTypingOnMobile(false);
        }
      }, 90);
    };
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', onFocusOut);
    return () => {
      window.clearTimeout(blurTimer);
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', onFocusOut);
    };
  }, []);

  // Desktop Lenis smooth wheel scrolling; native touch smooth anchor jumps on mobile
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const isFineDesktop = window.matchMedia(
      '(hover: hover) and (pointer: fine)',
    ).matches;

    const lenis =
      !prefersReduced && isFineDesktop
        ? new Lenis({
            lerp: 0.085,
            smoothWheel: true,
          })
        : null;

    let rafId = 0;
    if (lenis) {
      const raf = (time: number) => {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    }

    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('a[href^="#"]');
      if (!target) return;
      const href = target.getAttribute('href');
      if (!href || href === '#') return;
      const dest = document.querySelector(href);
      if (dest) {
        e.preventDefault();
        if (lenis) {
          lenis.scrollTo(dest as HTMLElement, { offset: 0 });
        } else {
          dest.scrollIntoView({
            behavior: prefersReduced ? 'auto' : 'smooth',
            block: 'start',
          });
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      cancelAnimationFrame(rafId);
      lenis?.destroy();
    };
  }, []);

  // Deterministic scroll-position spy across both pinned tracks and flowing sections
  useEffect(() => {
    const updateActive = () => {
      if (window.scrollY < 80) {
        setActiveSection('home');
        return;
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveSection('contact');
        return;
      }

      let current = 'home';
      let highestMatchedTop = -Infinity;
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.height === 0) continue;
        if (rect.top <= 160 && rect.top >= highestMatchedTop) {
          highestMatchedTop = rect.top;
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    return () => window.removeEventListener('scroll', updateActive);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="engineering-grid-bg min-h-screen overflow-x-clip bg-[#0b0c0b] text-[#f5f2eb]">
        <main className="flex flex-col">
          <Hero />
          <EngineeringBentoSection onSelectProject={setSelectedProject} />
          <CapabilitiesSection onSelectProject={setSelectedProject} />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <ContactSection />
        </main>
        <Footer />
        <FloatingDock
          items={DOCK_ITEMS}
          activeSection={activeSection}
          visible={!typingOnMobile}
          mobileAction={{
            label: 'Chat on WhatsApp',
            icon: <WhatsAppIcon className="h-3.5 w-3.5" />,
            active: waOpen,
            onClick: () => setWaOpen((prev) => !prev),
          }}
        />
        <WhatsAppWidget open={waOpen} onOpenChange={setWaOpen} />
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
