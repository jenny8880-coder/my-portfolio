'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PortfolioData } from '@/lib/data';
import { ABOUT_URL, projectUrl, scrollToId } from '@/lib/project-url';
import DawnScene from '@/components/motion/DawnScene';
import SwitchVibe, { type SwitchHandler } from './SwitchVibe';

interface CalmThemeProps {
  data: PortfolioData;
  onSwitchVibe: SwitchHandler;
}

const ease = [0.22, 1, 0.36, 1] as const;
const navLink = 'h-[44px] px-[10px] lg:px-[16px] inline-flex items-center rounded-full text-[15px] cursor-pointer transition-colors hover:bg-white/60';

function Contact({ social, className = '' }: { social: PortfolioData['social']; className?: string }) {
  const link = 'h-[48px] px-[22px] inline-flex items-center gap-[8px] rounded-full bg-white/65 backdrop-blur-sm text-[16px] transition-colors hover:bg-white';
  return (
    <div className={`flex gap-[10px] ${className}`}>
      <a href={social.email.url} className={link}>Email</a>
      <a href={social.linkedin.url} target="_blank" rel="noopener noreferrer" className={link}>
        LinkedIn <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </div>
  );
}

function ProjectCard({ project, index }: { project: PortfolioData['projects'][0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1.1, ease }}
      className={index % 2 ? 'lg:translate-y-[112px]' : ''}
    >
      <Link href={projectUrl(project.id)} className="calm-card group block">
        <div className="relative aspect-[436/330] rounded-[28px] lg:rounded-[36px] overflow-hidden grid place-items-center" style={{ backgroundColor: project.imageBackgroundColor }}>
          {/* Ripples spread behind the picture on hover */}
          <span className="calm-ripple" aria-hidden="true" />
          <span className="calm-ripple" aria-hidden="true" />
          <span className="calm-ripple" aria-hidden="true" />
          <img src={project.image} alt="" className="calm-picture relative w-[92%] h-auto" />
        </div>
        <div className="flex items-baseline justify-between gap-[16px] mt-[20px] px-[6px]">
          <h3 className="text-[26px] lg:text-[30px] leading-[1.15] tracking-[-0.025em]">{project.title}</h3>
          <span className="shrink-0 text-[14px] text-[#5b6697]">{project.badge}</span>
        </div>
        <p className="mt-[6px] px-[6px] text-[16px] text-[#4f5a8a]" style={{ fontFamily: 'var(--font-inter)' }}>{project.description}</p>
      </Link>
    </motion.div>
  );
}

export default function CalmTheme({ data, onSwitchVibe }: CalmThemeProps) {
  const highlight = 'text-[#8a3fd1]';
  return (
    <div data-name="Calm" className="relative w-full overflow-x-clip bg-[#f7f7fc] text-[#27325f]" style={{ fontFamily: 'var(--font-heading)' }}>
      <section id="home" className="relative h-[100svh] min-h-[640px] max-h-[1100px]">
        <div className="calm-sky absolute inset-0" />
        <div className="absolute inset-0">
          <DawnScene />
        </div>

        <header className="relative z-10 flex items-center justify-between h-[72px] lg:h-[96px] px-[12px] lg:px-[44px]">
          <nav className="flex" aria-label="Main">
            <Link href={ABOUT_URL} className={navLink}>About</Link>
            <button type="button" className={navLink} onClick={() => scrollToId('projects-section')}>Work</button>
          </nav>
          <SwitchVibe theme="calm" label={data.navigation.switchVibeButton.label} onSwitchVibe={onSwitchVibe} className="bg-white/50 hover:bg-white/85" />
        </header>

        <div className="relative z-10 px-[22px] lg:px-[60px] pt-[4svh] lg:pt-[9svh] max-w-[1440px] mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.3, delay: 0.25, ease }}
            className="text-[33px] sm:text-[42px] lg:text-[clamp(38px,3.76vw,54px)] leading-[1.13] font-light tracking-[-0.035em] max-w-[12.6em] text-pretty"
          >
            I&apos;m {data.hero.name}. I <span className={highlight}>love</span> crafting products with a focus on{' '}
            <span className={highlight}>people</span> and <span className={highlight}>usability</span>
          </motion.h1>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.3, delay: 0.45, ease }}>
            <Contact social={data.social} className="mt-[28px] lg:mt-[40px]" />
          </motion.div>
        </div>
      </section>

      <section id="projects-section" className="relative max-w-[1160px] mx-auto px-[20px] lg:px-[40px] pt-[72px] lg:pt-[120px] scroll-mt-[-24px]">
        <h2 className="sr-only">Work</h2>
        <div className="grid lg:grid-cols-2 gap-x-[56px] gap-y-[52px] lg:gap-y-[80px]">
          {data.projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </section>

      <footer className="relative mt-[72px] lg:mt-[200px] h-[440px] lg:h-[600px]">
        <div className="calm-dusk absolute inset-0" />
        <div className="absolute inset-0">
          <DawnScene sunHeight={0.62} />
        </div>
        <Contact social={data.social} className="relative z-10 justify-center pt-[32px] lg:pt-[72px]" />
      </footer>
    </div>
  );
}
