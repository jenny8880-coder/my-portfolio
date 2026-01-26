'use client';

import { useState, useEffect } from 'react';
// 1. IMPORT THE DATA (The Bread)
import { portfolioData } from '@/lib/data'; 
import { type ThemeId } from '@/lib/context/personalization-context';
import Onboarding from '@/components/Onboarding';
import CalmTheme from '@/components/themes/CalmTheme';
import FocusedTheme from '@/components/themes/FocusedTheme';
import VibrantTheme from '@/components/themes/VibrantTheme';
import AnimatedBackground from '@/components/AnimatedBackground';
import MobileBlock from '@/components/MobileBlock';

export default function Home() {
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [isClient, setIsClient] = useState(false);
  // Initialize theme - always start with 'calm' to avoid hydration mismatch
  // Will be updated from localStorage in useEffect
  const [currentTheme, setCurrentTheme] = useState<ThemeId>('calm');

  // Initialize theme from localStorage and check hash navigation
  useEffect(() => {
    try {
      // Only run on client side
      if (typeof window === 'undefined') return;
      
      setIsClient(true);
      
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
          // Try projects-section first, then work as fallback
          const projectsSection = document.getElementById('projects-section') || document.getElementById('work');
          if (projectsSection) {
            projectsSection.scrollIntoView({ 
              behavior: 'smooth', 
              block: 'center' 
            });
            setTimeout(() => {
              window.scrollBy({
                top: -150,
                behavior: 'smooth'
              });
            }, 100);
          }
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
      console.error('Error in Home useEffect:', err);
      setIsClient(true); // Still show something
    }
  }, []);

  // Cycle through themes: calm -> vibrant -> focused -> calm
  const cycleTheme = () => {
    setCurrentTheme(prev => {
      let nextTheme: ThemeId;
      if (prev === 'calm') nextTheme = 'vibrant';
      else if (prev === 'vibrant') nextTheme = 'focused';
      else nextTheme = 'calm';
      
      // Save to localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('currentTheme', nextTheme);
      }
      
      return nextTheme;
    });
  };

  // Handle onboarding completion with theme selection
  const handleOnboardingComplete = (theme: ThemeId) => {
    setCurrentTheme(theme);
    setShowOnboarding(false);
    // Store completion and theme in localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem('onboardingCompleted', 'true');
      localStorage.setItem('currentTheme', theme);
    }
  };

  // Don't render until client-side hydration is complete
  if (!isClient) {
    return (
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        minHeight: '100vh',
        fontSize: '18px',
        color: '#666'
      }}>
        <div>Loading...</div>
      </div>
    );
  }

  if (showOnboarding) {
    return (
      <>
        <MobileBlock />
        <Onboarding 
          onComplete={handleOnboardingComplete} 
          onSkip={() => handleOnboardingComplete('calm')}
        />
      </>
    );
  }

  return (
    <>
      <MobileBlock />
      <main className="relative min-h-screen transition-colors duration-500">
        <AnimatedBackground theme={currentTheme} />

        <div className="relative z-10">
          {/* 2. FEED THE DATA TO THE THEMES */}
          {currentTheme === 'calm' && <CalmTheme data={portfolioData} onSwitchVibe={cycleTheme} />}
          {currentTheme === 'focused' && <FocusedTheme data={portfolioData} onSwitchVibe={cycleTheme} />}
          {currentTheme === 'vibrant' && <VibrantTheme data={portfolioData} onSwitchVibe={cycleTheme} />}
        </div>
      </main>
    </>
  );
}
