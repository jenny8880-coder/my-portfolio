'use client';

import { useState, useEffect } from 'react';
import { flushSync } from 'react-dom';
import { MotionConfig } from 'framer-motion';
// 1. IMPORT THE DATA (The Bread)
import { portfolioData } from '@/lib/data'; 
import { type ThemeId } from '@/lib/context/personalization-context';
import Onboarding from '@/components/Onboarding';
import CalmTheme from '@/components/themes/CalmTheme';
import FocusedTheme from '@/components/themes/FocusedTheme';
import VibrantTheme from '@/components/themes/VibrantTheme';
import PageLoader from '@/components/motion/PageLoader';

export default function Home() {
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [isClient, setIsClient] = useState(false);
  // Initialize theme - always start with 'calm' to avoid hydration mismatch
  // Will be updated from localStorage in useEffect
  const [currentTheme, setCurrentTheme] = useState<ThemeId>('calm');

  // Initialize theme from localStorage and check hash navigation
  useEffect(() => {
    try {
      // Set isClient immediately
      setIsClient(true);
      
      // Only run client-side code if window is available
      if (typeof window === 'undefined') return;
      
      // Check if URL has hash (coming from project detail page)
      const hash = window.location.hash;
      const hasProjectsHash = hash === '#projects-section' || hash === '#work';
      
      // If there's a hash, skip onboarding and show the theme
      if (hasProjectsHash) {
        setShowOnboarding(false);
        
        // Restore theme from localStorage if available
        const savedTheme = localStorage.getItem('currentTheme') as ThemeId;
        if (savedTheme && ['calm', 'focused', 'vibrant'].includes(savedTheme)) {
          setCurrentTheme(savedTheme);
        }
        
        // Scroll to projects section after a brief delay
        setTimeout(() => {
          document.getElementById('projects-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      } else {
        // No hash = root URL visit = always show onboarding
        // Don't check localStorage for onboardingCompleted
        setShowOnboarding(true);
        
        // Still restore theme for after onboarding completes
        const savedTheme = localStorage.getItem('currentTheme') as ThemeId;
        if (savedTheme && ['calm', 'focused', 'vibrant'].includes(savedTheme)) {
          setCurrentTheme(savedTheme);
        }
      }
    } catch (err) {
      // For example when the browser blocks saved settings. The page still works without them.
      console.error('Error in Home useEffect:', err);
      setIsClient(true);
    }
  }, []);

  const showTheme = (theme: ThemeId) => {
    setCurrentTheme(theme);
    setShowOnboarding(false);
    try {
      localStorage.setItem('currentTheme', theme);
    } catch {
      // The browser blocks saved settings. The theme still changes.
    }
  };

  // The new theme opens as a growing circle from the given point, where the browser supports it
  const openTheme = (theme: ThemeId, x: number, y: number) => {
    const change = () => {
      flushSync(() => showTheme(theme));
      document.body.scrollTo({ top: 0, behavior: 'instant' });
    };
    if (!document.startViewTransition) {
      change();
      return;
    }
    document.documentElement.style.setProperty('--vibe-x', `${x}px`);
    document.documentElement.style.setProperty('--vibe-y', `${y}px`);
    document.startViewTransition(change);
  };

  // Cycle through themes: calm -> vibrant -> focused -> calm
  const cycleTheme = (event: React.MouseEvent<HTMLElement>) => {
    const next: Record<ThemeId, ThemeId> = { calm: 'vibrant', vibrant: 'focused', focused: 'calm' };
    const box = event.currentTarget.getBoundingClientRect();
    openTheme(next[currentTheme], box.left + box.width / 2, box.top + box.height / 2);
  };

  if (!isClient) return <PageLoader />;

  if (showOnboarding) {
    return (
      <MotionConfig reducedMotion="user">
        <Onboarding onComplete={(theme) => openTheme(theme, window.innerWidth / 2, window.innerHeight / 2)} />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative min-h-screen">
        {/* 2. FEED THE DATA TO THE THEMES */}
        {currentTheme === 'calm' && <CalmTheme data={portfolioData} onSwitchVibe={cycleTheme} />}
        {currentTheme === 'focused' && <FocusedTheme data={portfolioData} onSwitchVibe={cycleTheme} />}
        {currentTheme === 'vibrant' && <VibrantTheme data={portfolioData} onSwitchVibe={cycleTheme} />}
      </main>
    </MotionConfig>
  );
}
