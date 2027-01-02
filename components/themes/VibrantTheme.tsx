'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PortfolioData } from '@/lib/data';
import { ABOUT_URL, projectUrl, scrollToId } from '@/lib/project-url';
import RibbonField from '@/components/motion/RibbonField';
import ContactForm from './ContactForm';
import SwitchVibe, { type SwitchHandler } from './SwitchVibe';

interface VibrantThemeProps {
  data: PortfolioData;
  onSwitchVibe: SwitchHandler;
}

const SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'projects-section', label: 'Work' },
  { id: 'contact', label: 'Contact' },
];

const ABOUT = [
  "Hey there! I'm Jenny, a wife & a mother of two boys, I love hiking and traveling, and I love coffee(!). I'm also an optimist, a thinker, and a dreamer. I'm passionate about art and design and inspired by simple and beautiful experiences.",
  'My career has been a diverse journey through both the casual gaming and medical device industries, which is a rather unique combination.',
  'This background made me versatile, flexible, and open-minded.',
  'I also had the privilege of co-founding and developing a mobile game.',
  'It was a wild journey that taught me a lot about myself and my abilities.',
  "I try not to take myself too seriously, I'm a fast learner and genuinely care about what I do.",
];

// The pictures were made on these exact colours
const PICTURES: Record<string, { color: string; image: string }> = {
  kemtai: { color: '#008B66', image: '/images/kemtai_project_vibrant.png' },
  philips: { color: '#372167', image: '/images/philips_project_vibrant.png' },
  'adaptive-portfolio': { color: '#F07C63', image: '/images/adaptive_portfolio_vibrant.png' },
  'selected-work': { color: '#2A7B80', image: '/images/selected_work_vibrant.png' },
};

const MotionLink = motion.create(Link);

// What each title turns into when you point at it
const ROW_COLORS = ['#c9401f', '#7a3fd6', '#c22d78', '#4450e0'];

const ease = [0.16, 1, 0.3, 1] as const;
const big = 'font-bold uppercase leading-[0.86] tracking-[-0.02em]';

// Text slides up from behind an edge
function Rise({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.span className="block overflow-hidden" initial="hidden" whileInView="shown" viewport={{ once: true }}>
      <motion.span className="block pt-[0.06em]" variants={{ hidden: { y: '105%' }, shown: { y: 0 } }} transition={{ duration: 1, delay, ease }}>
        {children}
      </motion.span>
    </motion.span>
  );
}

function Nav({ label, onSwitchVibe }: { label: string; onSwitchVibe: SwitchHandler }) {
  const [active, setActive] = useState('');

  useEffect(() => {
    // The page scrolls inside <body>, so the listener has to catch every scroll
    const onScroll = () => {
      const line = window.innerHeight * 0.45;
      const passed = SECTIONS.filter(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < line);
      setActive(passed.at(-1)?.id ?? '');
    };
    onScroll();
    document.addEventListener('scroll', onScroll, true);
    return () => document.removeEventListener('scroll', onScroll, true);
  }, []);

  return (
    <header className="fixed z-30 top-[12px] lg:top-[24px] inset-x-[12px] flex justify-center pointer-events-none">
      <div className="pointer-events-auto flex items-center p-[4px] rounded-full bg-[#0f0d2e]/90 backdrop-blur-md text-[#f4f1fb]">
        <nav className="flex" aria-label="Main">
          {SECTIONS.map(({ id, label: name }) => (
            <button
              key={id}
              type="button"
              onClick={() => scrollToId(id)}
              aria-current={active === id ? 'true' : undefined}
              className={`h-[44px] px-[9px] sm:px-[18px] rounded-full text-[16px] sm:text-[18px] cursor-pointer transition-colors duration-300 ${active === id ? 'bg-white/15' : 'hover:text-[#ff9c7d]'}`}
            >
              {name}
            </button>
          ))}
        </nav>
        <SwitchVibe theme="vibrant" label={label} onSwitchVibe={onSwitchVibe} className="ml-[4px] hover:text-[#ff9c7d] max-[400px]:px-[12px] max-[400px]:[&>span]:hidden" />
      </div>
    </header>
  );
}

function ProjectRow({ project, index }: { project: PortfolioData['projects'][0]; index: number }) {
  const picture = PICTURES[project.id] ?? { color: project.imageBackgroundColor, image: project.image };
  return (
    <MotionLink
      href={projectUrl(project.id)}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.25 }}
      className="vibe-row group grid lg:grid-cols-[1fr_auto] lg:items-center gap-[20px] lg:gap-[48px] py-[28px] lg:py-[36px] border-t border-[#17153f]/20"
    >
      <span className="max-lg:order-2 block">
        <h3 className={`vibe-row-title ${big} text-[clamp(32px,5.2vw,80px)]`} style={{ '--row': ROW_COLORS[index % ROW_COLORS.length] } as React.CSSProperties}>{project.title}</h3>
        <span className="mt-[10px] lg:mt-[16px] flex items-center gap-[14px] text-[18px] lg:text-[22px] leading-[1.25] text-[#45417a]">
          {project.description}
          <ArrowUpRight size={24} aria-hidden="true" className="shrink-0 transition-transform duration-500 group-hover:translate-x-[4px] group-hover:-translate-y-[4px]" />
        </span>
      </span>
      <motion.span
        variants={{ hidden: { clipPath: 'inset(0 0 0 100% round 6px)' }, shown: { clipPath: 'inset(0 0 0 0% round 6px)' } }}
        transition={{ duration: 1.1, ease }}
        className="grid place-items-center overflow-hidden h-[240px] lg:w-[420px] lg:h-[264px]"
        style={{ backgroundColor: picture.color }}
      >
        <img src={picture.image} alt="" className="vibe-row-picture block w-[300px] lg:w-[316px] h-auto" />
      </motion.span>
    </MotionLink>
  );
}

export default function VibrantTheme({ data, onSwitchVibe }: VibrantThemeProps) {
  const wrap = 'max-w-[1320px] mx-auto px-[22px] lg:px-[60px]';
  const heading = `${big} text-[clamp(60px,9vw,136px)]`;
  return (
    <div data-name="Vibrant" className="relative w-full overflow-x-clip bg-[#f4f1fb] text-[#17153f]" style={{ fontFamily: 'var(--font-vibrant)' }}>
      <Nav label={data.navigation.switchVibeButton.label} onSwitchVibe={onSwitchVibe} />

      <section id="home" className="relative h-[100svh] min-h-[560px] max-h-[1100px] overflow-hidden vibe-night text-[#f4f1fb]">
        <RibbonField className="ribbon-hero" />
        <h1 className={`vibe-title ${big} absolute left-[18px] lg:left-[52px] bottom-[32px] lg:bottom-[40px] pointer-events-none`}>
          <Rise delay={0.25}>Product</Rise>
          <Rise delay={0.35}>Designer</Rise>
        </h1>
      </section>

      <section id="about">
        <div className={`${wrap} py-[88px] lg:py-[160px] grid lg:grid-cols-[1fr_1.6fr] gap-[28px] lg:gap-[64px]`}>
          <div className="flex flex-col gap-[28px] lg:gap-[48px]">
            <h2 className={heading}><Rise>About</Rise></h2>
            <div className="relative h-[170px] lg:h-auto lg:flex-1 overflow-hidden rounded-[6px] bg-[#ff7d5c]">
              <RibbonField look="coral" />
            </div>
          </div>
          <div>
            {ABOUT.map((text, i) => (
              <p key={text} className={i === 0 ? 'text-[26px] lg:text-[42px] leading-[1.24] mb-[28px] lg:mb-[44px]' : 'text-[20px] lg:text-[24px] leading-[1.45] mb-[12px] text-[#45417a]'}>
                {text}
              </p>
            ))}
            <Link href={ABOUT_URL} className="mt-[16px] h-[44px] inline-flex items-center text-[20px] lg:text-[24px] underline underline-offset-[6px] decoration-[#e2502f] decoration-2 transition-colors hover:text-[#c9401f]">
              Read more
            </Link>
          </div>
        </div>
      </section>

      <section id="projects-section" className={`${wrap} pt-[96px] lg:pt-[120px] pb-[88px] lg:pb-[160px]`}>
        <h2 className={`${heading} mb-[36px] lg:mb-[72px]`}><Rise>Work</Rise></h2>
        <div className="border-b border-[#17153f]/20">
          {data.projects.map((project, i) => (
            <ProjectRow key={project.id} project={project} index={i} />
          ))}
        </div>
      </section>

      <section id="contact" className="vibe-night text-[#f4f1fb]">
        <div className={`${wrap} pt-[96px] lg:pt-[160px] pb-[64px] lg:pb-[120px] grid lg:grid-cols-[1fr_1.1fr] gap-[40px] lg:gap-[80px]`}>
          <div>
            <h2 className={heading}><Rise>{"Let's"}</Rise><Rise delay={0.08}>connect</Rise></h2>
            <p className="mt-[20px] lg:mt-[32px] max-w-[24em] text-[20px] lg:text-[24px] leading-[1.4] text-[#cdc8ee]">
              I&apos;m excited to explore new opportunities and collaborate on innovative projects. Let&apos;s talk :)
            </p>
            <a
              href={data.social.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-[20px] h-[44px] inline-flex items-center gap-[8px] text-[20px] lg:text-[24px] transition-colors hover:text-[#ff9c7d]"
            >
              LinkedIn <ArrowUpRight size={22} aria-hidden="true" />
            </a>
          </div>
          <ContactForm />
        </div>
        <div className="relative h-[150px] lg:h-[260px] overflow-hidden">
          <RibbonField className="ribbon-end" />
        </div>
      </section>
    </div>
  );
}
