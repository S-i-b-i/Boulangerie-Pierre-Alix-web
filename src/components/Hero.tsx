import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { ModalType } from '../types';

interface HeroProps {
  onOpenModal: (modal: ModalType) => void;
  onExploreClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenModal, onExploreClick }) => {
  const { scrollY } = useScroll();
  const imageY = useTransform(scrollY, [0, 600], [0, 40]);
  const imageScale = useTransform(scrollY, [0, 600], [1, 1.05]);
  const textOpacity = useTransform(scrollY, [0, 400], [1, 0.85]);

  return (
    <section className="relative min-h-screen pt-28 pb-16 md:pt-36 md:pb-24 flex flex-col justify-between max-w-7xl mx-auto px-6 md:px-12">
      {/* Top Meta Line / Editorial Header */}
      <motion.div 
        style={{ opacity: textOpacity }}
        className="flex flex-col sm:flex-row sm:items-center justify-between text-xs tracking-widest uppercase text-[#8A6952] dark:text-[#B89268] gap-2 border-b border-[#1D1D1B]/10 dark:border-[#F3EEE5]/10 pb-4 mb-8 md:mb-12"
      >
        <span>London • Marylebone</span>
        <span className="hidden sm:inline">•</span>
        <span>Independent Family Bakery</span>
        <span className="hidden sm:inline">•</span>
        <span>Daily Bake 07:30 – 16:00</span>
      </motion.div>

      {/* Main Asymmetric Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center my-auto">
        
        {/* Left Column: Editorial Headline & Copy (7 cols) */}
        <motion.div 
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 space-y-6 md:space-y-8 pr-0 lg:pr-6"
        >
          <div className="inline-block">
            <span className="text-[11px] uppercase tracking-[0.25em] font-medium text-[#7B806B] dark:text-[#8A9279] block mb-3">
              Artisan Craft • Slow Fermentation
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-serif-editorial font-normal leading-[0.95] tracking-tight text-[#1D1D1B] dark:text-[#F3EEE5]">
            Baked simply.<br />
            <span className="italic font-light">Made with care.</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-[#5E5B56] dark:text-[#A8A29A] font-light max-w-xl leading-relaxed">
            A family-run London bakery creating honest bread, delicate pastries and everyday moments worth slowing down for.
          </p>

          {/* Understated CTAs */}
          <div className="pt-4 flex flex-wrap items-center gap-6 sm:gap-8">
            <button
              onClick={() => onOpenModal('visit')}
              className="px-7 py-3.5 bg-[#1D1D1B] text-[#F7F4EE] dark:bg-[#F3EEE5] dark:text-[#171512] text-xs uppercase tracking-widest font-medium hover:bg-[#8A6952] dark:hover:bg-[#B89268] dark:hover:text-[#F3EEE5] transition-all cursor-pointer shadow-xs focus-visible:outline-none"
            >
              Visit the bakery
            </button>

            <button
              onClick={onExploreClick}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#1D1D1B] dark:text-[#F3EEE5] hover:text-[#8A6952] dark:hover:text-[#B89268] transition-colors cursor-pointer group focus-visible:outline-none py-2"
            >
              <span>Explore what’s fresh</span>
              <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-1 transition-transform" />
            </button>
          </div>
        </motion.div>

        {/* Right Column: Dominant Hero Image with Smooth Parallax Scroll */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          style={{ y: imageY }}
          className="lg:col-span-5 relative group"
        >
          {/* Subtle Frame Accent */}
          <div className="relative aspect-[4/5] overflow-hidden bg-[#EFEAE1] dark:bg-[#24201B] border border-[#1D1D1B]/10 dark:border-[#F3EEE5]/10 shadow-sm">
            <motion.img
              style={{ scale: imageScale }}
              src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=85&w=1200"
              alt="Freshly baked artisan sourdough loaf dusted with organic stoneground flour"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-1000 ease-out"
              loading="eager"
            />
            {/* Subtle Gradient Vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#171512]/40 via-transparent to-transparent opacity-70" />

            {/* Inset Label */}
            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end text-[10px] uppercase tracking-widest text-[#F7F4EE] opacity-90 drop-shadow-sm font-mono">
              <span>Batch 01 • Country Sourdough</span>
              <span>Marylebone Oven</span>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Bottom Quiet Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="pt-12 flex justify-between items-center text-[11px] tracking-widest uppercase text-[#5E5B56] dark:text-[#A8A29A] border-t border-[#1D1D1B]/10 dark:border-[#F3EEE5]/10"
      >
        <span className="font-serif-editorial italic text-sm text-[#8A6952] dark:text-[#B89268]">
          "Fresh flour, water, salt & 36 hours"
        </span>
        <button
          onClick={onExploreClick}
          className="group flex items-center gap-1.5 hover:text-[#1D1D1B] dark:hover:text-[#F3EEE5] transition-colors cursor-pointer hidden sm:flex"
        >
          <span>Scroll to offerings</span>
          <ArrowDown className="w-3.5 h-3.5 text-[#8A6952] dark:text-[#B89268] group-hover:translate-y-1 transition-transform" />
        </button>
      </motion.div>
    </section>
  );
};
