'use client';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { portfolioData } from '@/lib/data';
import PortfolioCase from '@/components/work/PortfolioCase';
import { useEffect } from 'react';

export default function AdaptivePortfolioShowcase() {
  // Get projects that have detail pages
  const projectsWithDetailPages = portfolioData.projects.filter(p => p.hasDetailPage);
  const currentIndex = projectsWithDetailPages.findIndex(p => p.id === 'adaptive-portfolio');
  const previousProject = currentIndex > 0 ? projectsWithDetailPages[currentIndex - 1] : null;
  const nextProject = currentIndex < projectsWithDetailPages.length - 1 ? projectsWithDetailPages[currentIndex + 1] : null;
  
  // Get URL for a project
  const getProjectUrl = (projectId: string) => {
    if (projectId === 'kemtai') return '/work/kemtai';
    if (projectId === 'philips') return '/work/medical';
    if (projectId === 'adaptive-portfolio') return '/work/adaptive-portfolio';
    if (projectId === 'selected-work') return '/work/selected-work';
    return '#';
  };

  // The About link opens this page at the designer section
  useEffect(() => {
    const scrollToSection = () => {
      if (window.location.hash === '#designer-section') {
        document.getElementById('designer-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    // Short wait so the page is in place first
    const timer = setTimeout(scrollToSection, 300);
    window.addEventListener('hashchange', scrollToSection);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('hashchange', scrollToSection);
    };
  }, []);

  return (
    <main className="min-h-screen bg-white flex flex-col items-center w-full pb-20">
      
      {/* Back to Projects Navigation */}
      <nav className="w-full max-w-[1440px] px-[20px] lg:px-[120px] py-5 lg:py-8 border-b border-gray-200">
        <Link 
          href="/#projects-section"
          className="inline-flex items-center gap-2 text-gray-700 hover:text-black transition-colors group"
        >
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="text-base font-medium group-hover:underline">Back</span>
        </Link>
      </nav>

      <PortfolioCase />

      {/* Project Navigation */}
      <nav className="w-full max-w-[1440px] px-[20px] lg:px-[120px] py-8 lg:py-12 mt-8 lg:mt-16 border-t border-gray-200">
        <div className="flex justify-between items-center">
          {/* Previous Project Button */}
          {previousProject ? (
            <Link 
              href={getProjectUrl(previousProject.id)}
              className="flex items-center gap-2 text-gray-700 hover:text-black transition-colors group"
            >
              <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <div className="flex flex-col items-start">
                <span className="text-xs text-gray-500 uppercase tracking-wide">Previous Project</span>
                <span className="text-base font-medium group-hover:underline">{previousProject.title}</span>
              </div>
            </Link>
          ) : (
            <div className="flex items-center gap-2 text-gray-400 opacity-50 cursor-not-allowed">
              <ChevronLeft className="w-5 h-5" />
              <div className="flex flex-col items-start">
                <span className="text-xs uppercase tracking-wide">Previous Project</span>
                <span className="text-base font-medium">—</span>
              </div>
            </div>
          )}
          
          {/* Next Project Button */}
          {nextProject ? (
            <Link 
              href={getProjectUrl(nextProject.id)}
              className="flex items-center gap-2 text-gray-700 hover:text-black transition-colors group ml-auto"
            >
              <div className="flex flex-col items-end">
                <span className="text-xs text-gray-500 uppercase tracking-wide">Next Project</span>
                <span className="text-base font-medium group-hover:underline">{nextProject.title}</span>
              </div>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          ) : (
            <div className="flex items-center gap-2 text-gray-400 opacity-50 cursor-not-allowed ml-auto">
              <div className="flex flex-col items-end">
                <span className="text-xs uppercase tracking-wide">Next Project</span>
                <span className="text-base font-medium">—</span>
              </div>
              <ChevronRight className="w-5 h-5" />
            </div>
          )}
        </div>
      </nav>

    </main>
  );
}
