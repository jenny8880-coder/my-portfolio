'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PortfolioData } from '@/lib/data';
import { ABOUT_URL, projectUrl, scrollToId } from '@/lib/project-url';
import NeedleField from '@/components/motion/NeedleField';
import SwitchVibe, { type SwitchHandler } from './SwitchVibe';

interface FocusedThemeProps {
  data: PortfolioData;
  onSwitchVibe: SwitchHandler;
}

const ease = [0.16, 1, 0.3, 1] as const;
const navLink = 'h-[44px] px-[10px] lg:px-[16px] inline-flex items-center text-[15px] cursor-pointer transition-colors hover:text-[#dba878]';

const MotionLink = motion.create(Link);

// Each line of the headline slides up from behind an edge
function HeadlineLine({ children, order, className = '' }: { children: React.ReactNode; order: number; className?: string }) {
  return (
    <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
      <motion.span
        className={`block ${className}`}
        initial={{ y: '112%' }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, delay: 0.5 + order * 0.1, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function ProjectCard({ project, className }: { project: PortfolioData['projects'][0]; className: string }) {
  return (
    <MotionLink
      href={projectUrl(project.id)}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.15 }}
      className={`focus-card group relative block overflow-hidden bg-[#1a1816] ${className}`}
    >
      <motion.span
        className="absolute inset-0 block"
        variants={{ hidden: { clipPath: 'inset(0 0 100% 0)', scale: 1.12 }, shown: { clipPath: 'inset(0 0 0% 0)', scale: 1 } }}
        transition={{ duration: 1.2, ease }}
      >
        <img src={project.imageFocused || project.image} alt="" className="focus-picture size-full object-cover" />
        <span className="absolute inset-0 bg-linear-to-t from-black/75 via-black/10 to-transparent" />
      </motion.span>
      <span className="focus-corners" aria-hidden="true" />
      <span className="absolute left-[18px] right-[18px] lg:left-[28px] lg:right-[28px] bottom-[16px] lg:bottom-[24px] flex items-end justify-between gap-[16px]">
        <span>
          <h3 className="text-[22px] lg:text-[28px] leading-[1.2] font-medium tracking-[-0.03em]">{project.title}</h3>
          <span className="block mt-[4px] text-[14px] lg:text-[15px] text-white/80">{project.description}</span>
        </span>
        <span className="shrink-0 flex items-center gap-[10px] text-[13px] lg:text-[14px] text-[#eec49d]">
          <span className="max-sm:hidden">{project.badge}</span>
          <ArrowUpRight size={20} aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]" />
        </span>
      </span>
    </MotionLink>
  );
}

// Where each card sits in the desktop grid
const CARD_PLACES = [
  'h-[240px] sm:h-[320px] lg:h-[372px] lg:col-span-12',
  'h-[240px] sm:h-[320px] lg:h-[304px] lg:col-span-7',
  'h-[240px] sm:h-[320px] lg:h-[304px] lg:col-span-7 lg:col-start-1 lg:row-start-3',
  'h-[380px] sm:h-[460px] lg:h-auto lg:col-span-5 lg:col-start-8 lg:row-start-2 lg:row-span-2',
];

export default function FocusedTheme({ data, onSwitchVibe }: FocusedThemeProps) {
  const contactLink = 'group flex items-center justify-between h-[88px] lg:h-[132px] border-t border-white/15 text-[28px] lg:text-[52px] tracking-[-0.04em] transition-colors duration-300 hover:text-[#dba878]';
  return (
    <div data-name="Focused" className="relative w-full overflow-x-clip bg-[#0c0c0c] text-[#f3eee7]" style={{ fontFamily: 'var(--font-inter)' }}>
      <section id="home" className="relative flex flex-col h-[100svh] min-h-[680px] max-h-[1080px]">
        <div className="absolute inset-0 focus-field">
          <NeedleField />
        </div>

        <header className="relative z-10 flex items-center justify-between h-[72px] lg:h-[96px] px-[12px] lg:px-[44px]">
          <nav className="flex" aria-label="Main">
            <Link href={ABOUT_URL} className={navLink}>About</Link>
            <button type="button" className={navLink} onClick={() => scrollToId('projects-section')}>Work</button>
          </nav>
          <SwitchVibe theme="focused" label={data.navigation.switchVibeButton.label} onSwitchVibe={onSwitchVibe} className="hover:text-[#dba878]" />
        </header>

        <div className="relative z-10 flex-1 flex flex-col lg:justify-center px-[22px] lg:px-[60px] pt-[24px] lg:pt-0 lg:pb-[72px]">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.4 }} className="text-[15px] lg:text-[17px] text-[#dba878]">
            {data.hero.name}, product designer
          </motion.p>
          <h1 className="mt-[14px] lg:mt-[22px] text-[clamp(38px,11.7vw,44px)] sm:text-[76px] lg:text-[clamp(68px,6.7vw,112px)] leading-[0.98] font-medium tracking-[-0.06em]">
            <HeadlineLine order={0}>Crafting digital</HeadlineLine>
            <HeadlineLine order={1}>experiences that</HeadlineLine>
            <HeadlineLine order={2} className="text-[#dba878]">matter</HeadlineLine>
          </h1>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 1, ease }}>
            <p className="mt-[20px] lg:mt-[32px] max-w-[26em] text-[16px] lg:text-[20px] leading-[1.5] text-white/80">{data.hero.bio.text}</p>
            <button
              type="button"
              onClick={() => scrollToId('projects-section')}
              className="focus-button group mt-[24px] lg:mt-[40px] h-[52px] lg:h-[60px] px-[24px] lg:px-[28px] inline-flex items-center gap-[14px] text-[16px] lg:text-[17px] font-medium cursor-pointer"
            >
              View work
              <ArrowDown size={18} aria-hidden="true" className="transition-transform duration-500 group-hover:translate-y-[4px]" />
            </button>
          </motion.div>
        </div>
      </section>

      <section id="projects-section" className="relative max-w-[1160px] mx-auto px-[20px] lg:px-[40px] pt-[48px] lg:pt-[96px] scroll-mt-[-8px]">
        <h2 className="sr-only">Work</h2>
        <div className="focus-grid grid lg:grid-cols-12 gap-[14px] lg:gap-[20px]">
          {data.projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} className={CARD_PLACES[i] ?? 'h-[240px] lg:h-[304px] lg:col-span-6'} />
          ))}
        </div>
      </section>

      <footer className="max-w-[1160px] mx-auto px-[20px] lg:px-[40px] pt-[88px] lg:pt-[160px] pb-[40px] lg:pb-[72px]">
        <a href={data.social.email.url} className={contactLink}>
          Email <ArrowUpRight className="size-[28px] lg:size-[44px] transition-transform duration-500 group-hover:translate-x-[4px] group-hover:-translate-y-[4px]" strokeWidth={1.25} aria-hidden="true" />
        </a>
        <a href={data.social.linkedin.url} target="_blank" rel="noopener noreferrer" className={`${contactLink} border-b`}>
          LinkedIn <ArrowUpRight className="size-[28px] lg:size-[44px] transition-transform duration-500 group-hover:translate-x-[4px] group-hover:-translate-y-[4px]" strokeWidth={1.25} aria-hidden="true" />
        </a>
      </footer>
    </div>
  );
}
