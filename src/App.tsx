import React, { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { ContentSection } from './components/ContentSection';
import { Footer } from './components/Footer';
import { Modals } from './components/Modals';
import { Theme, ModalType } from './types';

export default function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('pierre_alix_theme');
      if (saved === 'dark' || saved === 'light') return saved;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  });

  const [activeModal, setActiveModal] = useState<ModalType>(null);

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    if (theme === 'dark') {
      root.classList.add('dark');
      body.classList.add('dark');
    } else {
      root.classList.remove('dark');
      body.classList.remove('dark');
    }
    localStorage.setItem('pierre_alix_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const scrollToContent = () => {
    const contentEl = document.getElementById('content-section');
    if (contentEl) {
      contentEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F4EE] dark:bg-[#171512] text-[#1D1D1B] dark:text-[#F3EEE5] transition-colors duration-500 font-sans selection:bg-[#8A6952]/20 dark:selection:bg-[#B89268]/30">
      
      {/* 1. NAVIGATION */}
      <Navigation
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenModal={setActiveModal}
      />

      {/* MAIN CONTAINER FOR THE 3 SECTIONS */}
      <main>
        {/* 1. HERO SECTION */}
        <Hero
          onOpenModal={setActiveModal}
          onExploreClick={scrollToContent}
        />

        {/* 2. ONE CONTENT SECTION ("Made for the everyday.") */}
        <ContentSection
          onOpenModal={setActiveModal}
        />
      </main>

      {/* 3. FOOTER */}
      <Footer
        onOpenModal={setActiveModal}
      />

      {/* INTERACTIVE MODALS & DRAWERS */}
      <Modals
        activeModal={activeModal}
        onClose={() => setActiveModal(null)}
      />

    </div>
  );
}
