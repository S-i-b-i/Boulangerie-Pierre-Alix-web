import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu as MenuIcon, X, UtensilsCrossed, Compass, MapPin, ShoppingBag, Wheat } from 'lucide-react';
import { Theme, ModalType } from '../types';

interface NavigationProps {
  theme: Theme;
  onToggleTheme: () => void;
  onOpenModal: (modal: ModalType) => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  theme,
  onToggleTheme,
  onOpenModal,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (modal: ModalType) => {
    setMobileMenuOpen(false);
    onOpenModal(modal);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-[#F7F4EE]/90 dark:bg-[#171512]/90 backdrop-blur-md border-b border-[#1D1D1B]/10 dark:border-[#F3EEE5]/10 py-3.5 shadow-xs'
          : 'bg-transparent py-5 md:py-7'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Zone 1: Brand Title with Artisan Symbol */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="group flex items-center gap-2.5 text-left font-serif-editorial text-xl md:text-2xl tracking-tight text-[#1D1D1B] dark:text-[#F3EEE5] hover:opacity-85 transition-opacity cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none"
        >
          <div className="w-8 h-8 rounded-full bg-[#8A6952]/10 dark:bg-[#B89268]/20 flex items-center justify-center text-[#8A6952] dark:text-[#B89268] group-hover:scale-105 transition-transform">
            <Wheat className="w-4 h-4" />
          </div>
          <span>Boulangerie Pierre Alix</span>
        </button>

        {/* Zone 2: Navigation Links with Modern Symbols (Desktop) */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-10">
          <button
            onClick={() => handleNavClick('menu')}
            className="flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#1D1D1B] dark:text-[#F3EEE5] hover:text-[#8A6952] dark:hover:text-[#B89268] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none py-1 group"
          >
            <UtensilsCrossed className="w-3.5 h-3.5 text-[#8A6952] dark:text-[#B89268] group-hover:rotate-12 transition-transform" />
            <span>Menu</span>
          </button>
          
          <button
            onClick={() => handleNavClick('story')}
            className="flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#1D1D1B] dark:text-[#F3EEE5] hover:text-[#8A6952] dark:hover:text-[#B89268] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none py-1 group"
          >
            <Compass className="w-3.5 h-3.5 text-[#8A6952] dark:text-[#B89268] group-hover:rotate-45 transition-transform" />
            <span>Story</span>
          </button>
          
          <button
            onClick={() => handleNavClick('visit')}
            className="flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#1D1D1B] dark:text-[#F3EEE5] hover:text-[#8A6952] dark:hover:text-[#B89268] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none py-1 group"
          >
            <MapPin className="w-3.5 h-3.5 text-[#8A6952] dark:text-[#B89268] group-hover:-translate-y-0.5 transition-transform" />
            <span>Visit</span>
          </button>
        </nav>

        {/* Zone 3: Primary CTA & Theme Toggle */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={() => handleNavClick('order')}
            className="group inline-flex items-center gap-2 px-5 py-2.5 text-xs uppercase tracking-widest text-[#1D1D1B] dark:text-[#F3EEE5] border border-[#1D1D1B]/30 dark:border-[#F3EEE5]/30 hover:bg-[#1D1D1B] hover:text-[#F7F4EE] dark:hover:bg-[#F3EEE5] dark:hover:text-[#171512] transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none shadow-2xs"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#8A6952] dark:text-[#B89268] group-hover:text-[#F7F4EE] dark:group-hover:text-[#171512] transition-colors" />
            <span>Order / Visit</span>
          </button>

          {/* Theme Toggle Icon Button */}
          <button
            onClick={onToggleTheme}
            className="p-2.5 rounded-full border border-[#1D1D1B]/15 dark:border-[#F3EEE5]/15 text-[#1D1D1B] dark:text-[#F3EEE5] hover:bg-[#1D1D1B]/5 dark:hover:bg-[#F3EEE5]/10 transition-colors cursor-pointer focus-visible:outline-none shrink-0"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            {theme === 'light' ? (
              <Moon className="w-4 h-4 text-[#1D1D1B]" />
            ) : (
              <Sun className="w-4 h-4 text-[#B89268]" />
            )}
          </button>
        </div>

        {/* Mobile controls */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-full border border-[#1D1D1B]/15 dark:border-[#F3EEE5]/15 text-[#1D1D1B] dark:text-[#F3EEE5]"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-[#B89268]" />}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#1D1D1B] dark:text-[#F3EEE5] focus-visible:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#F7F4EE] dark:bg-[#171512] border-b border-[#1D1D1B]/10 dark:border-[#F3EEE5]/10 px-6 py-6 space-y-3">
          <button
            onClick={() => handleNavClick('menu')}
            className="flex items-center gap-3 w-full text-left text-xs uppercase tracking-widest py-2.5 text-[#1D1D1B] dark:text-[#F3EEE5] border-b border-[#1D1D1B]/5 dark:border-[#F3EEE5]/5"
          >
            <UtensilsCrossed className="w-4 h-4 text-[#8A6952] dark:text-[#B89268]" />
            <span>Menu</span>
          </button>
          
          <button
            onClick={() => handleNavClick('story')}
            className="flex items-center gap-3 w-full text-left text-xs uppercase tracking-widest py-2.5 text-[#1D1D1B] dark:text-[#F3EEE5] border-b border-[#1D1D1B]/5 dark:border-[#F3EEE5]/5"
          >
            <Compass className="w-4 h-4 text-[#8A6952] dark:text-[#B89268]" />
            <span>Story</span>
          </button>
          
          <button
            onClick={() => handleNavClick('visit')}
            className="flex items-center gap-3 w-full text-left text-xs uppercase tracking-widest py-2.5 text-[#1D1D1B] dark:text-[#F3EEE5] border-b border-[#1D1D1B]/5 dark:border-[#F3EEE5]/5"
          >
            <MapPin className="w-4 h-4 text-[#8A6952] dark:text-[#B89268]" />
            <span>Visit</span>
          </button>
          
          <button
            onClick={() => handleNavClick('order')}
            className="flex items-center justify-center gap-2 w-full py-3.5 text-xs uppercase tracking-widest text-[#F7F4EE] bg-[#1D1D1B] dark:bg-[#F3EEE5] dark:text-[#171512] mt-4 font-medium"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Order / Visit</span>
          </button>
        </div>
      )}
    </header>
  );
};
