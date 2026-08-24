import React from 'react';
import { motion } from 'motion/react';
import { Clock, MapPin, Phone, Mail, Instagram, UtensilsCrossed, Compass, ArrowUpRight, Wheat, Calendar } from 'lucide-react';
import { ModalType } from '../types';

interface FooterProps {
  onOpenModal: (modal: ModalType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenModal }) => {
  return (
    <footer className="bg-[#F7F4EE] dark:bg-[#171512] text-[#1D1D1B] dark:text-[#F3EEE5] py-16 md:py-24 border-t border-[#1D1D1B]/10 dark:border-[#F3EEE5]/10">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-6 md:px-12 space-y-12"
      >
        
        {/* Modern Top Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Brand Column (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#8A6952]/10 dark:bg-[#B89268]/20 flex items-center justify-center text-[#8A6952] dark:text-[#B89268]">
                <Wheat className="w-4 h-4" />
              </div>
              <h3 className="font-serif-editorial text-2xl md:text-3xl tracking-tight font-normal">
                Boulangerie Pierre Alix
              </h3>
            </div>
            
            <p className="text-xs uppercase tracking-widest text-[#8A6952] dark:text-[#B89268] font-medium">
              Family-Run Artisan Bakery • London
            </p>
            
            <p className="text-xs text-[#5E5B56] dark:text-[#A8A29A] leading-relaxed max-w-sm">
              Honest bread, delicate pastries and everyday morning rituals crafted with wild stoneground wheat and time in Marylebone.
            </p>

            <div className="pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 text-xs uppercase tracking-widest border border-[#1D1D1B]/15 dark:border-[#F3EEE5]/15 hover:border-[#8A6952] text-[#1D1D1B] dark:text-[#F3EEE5] hover:text-[#8A6952] dark:hover:text-[#B89268] transition-colors cursor-pointer"
              >
                <Instagram className="w-3.5 h-3.5 text-[#8A6952] dark:text-[#B89268]" />
                <span>@pierre_alix_bakery</span>
                <ArrowUpRight className="w-3 h-3 opacity-60" />
              </a>
            </div>
          </div>

          {/* Hours & Contact Card (5 cols) */}
          <div className="lg:col-span-5 p-6 bg-[#EFEAE1]/60 dark:bg-[#24201B]/60 border border-[#1D1D1B]/10 dark:border-[#F3EEE5]/10 rounded-xs space-y-5">
            <div className="flex items-center justify-between border-b border-[#1D1D1B]/10 dark:border-[#F3EEE5]/10 pb-3">
              <span className="text-xs uppercase tracking-widest text-[#8A6952] dark:text-[#B89268] font-semibold flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>Hours & Location</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#7B806B]/15 text-[#7B806B] dark:text-[#8A9279] font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#7B806B] dark:bg-[#8A9279] animate-pulse" />
                Open Daily
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              
              {/* Opening Hours */}
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[#8A6952] dark:text-[#B89268] font-medium">
                  <Calendar className="w-3.5 h-3.5 shrink-0" />
                  <span>Opening Hours</span>
                </div>
                <p className="text-[#1D1D1B] dark:text-[#F3EEE5] font-semibold pl-5">
                  Mon – Sun: 07:30 – 16:00
                </p>
                <p className="text-[11px] text-[#5E5B56] dark:text-[#A8A29A] pl-5">
                  First batch Sourdough ready at 07:30
                </p>
              </div>

              {/* Address with Google Maps link */}
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[#8A6952] dark:text-[#B89268] font-medium">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span>Bakery Address</span>
                </div>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=42+Chiltern+Street+Marylebone+London+W1U+7QN"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block group pl-5"
                >
                  <p className="text-[#1D1D1B] dark:text-[#F3EEE5] font-medium group-hover:underline flex items-center gap-1">
                    <span>42 Chiltern Street</span>
                    <ArrowUpRight className="w-3 h-3 opacity-60 group-hover:translate-x-0.5 transition-transform" />
                  </p>
                  <p className="text-[11px] text-[#5E5B56] dark:text-[#A8A29A]">
                    Marylebone, London W1U 7QN
                  </p>
                </a>
              </div>

              {/* Phone */}
              <div className="space-y-1 sm:pt-2 border-t sm:border-t-0 border-[#1D1D1B]/5 dark:border-[#F3EEE5]/5">
                <div className="flex items-center gap-2 text-[#8A6952] dark:text-[#B89268] font-medium">
                  <Phone className="w-3.5 h-3.5 shrink-0" />
                  <span>Direct Line</span>
                </div>
                <a href="tel:+442079460912" className="text-[#1D1D1B] dark:text-[#F3EEE5] pl-5 hover:underline font-mono text-[11px]">
                  +44 20 7946 0912
                </a>
              </div>

              {/* Email */}
              <div className="space-y-1 sm:pt-2 border-t sm:border-t-0 border-[#1D1D1B]/5 dark:border-[#F3EEE5]/5">
                <div className="flex items-center gap-2 text-[#8A6952] dark:text-[#B89268] font-medium">
                  <Mail className="w-3.5 h-3.5 shrink-0" />
                  <span>Email Inquiries</span>
                </div>
                <a href="mailto:hello@pierre-alix.co.uk" className="text-[#1D1D1B] dark:text-[#F3EEE5] pl-5 hover:underline text-[11px]">
                  hello@pierre-alix.co.uk
                </a>
              </div>

            </div>
          </div>

          {/* Navigation Links (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <span className="text-xs uppercase tracking-widest text-[#7B806B] dark:text-[#8A9279] block font-semibold">
              Explore Bakery
            </span>
            <ul className="space-y-2.5 text-xs uppercase tracking-wider">
              <li>
                <button
                  onClick={() => onOpenModal('menu')}
                  className="flex items-center gap-2 text-[#1D1D1B] dark:text-[#F3EEE5] hover:text-[#8A6952] dark:hover:text-[#B89268] transition-colors cursor-pointer group"
                >
                  <UtensilsCrossed className="w-3.5 h-3.5 text-[#8A6952] dark:text-[#B89268] group-hover:scale-110 transition-transform" />
                  <span>Daily Menu & Coffee</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenModal('story')}
                  className="flex items-center gap-2 text-[#1D1D1B] dark:text-[#F3EEE5] hover:text-[#8A6952] dark:hover:text-[#B89268] transition-colors cursor-pointer group"
                >
                  <Compass className="w-3.5 h-3.5 text-[#8A6952] dark:text-[#B89268] group-hover:scale-110 transition-transform" />
                  <span>Family Heritage</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenModal('visit')}
                  className="flex items-center gap-2 text-[#1D1D1B] dark:text-[#F3EEE5] hover:text-[#8A6952] dark:hover:text-[#B89268] transition-colors cursor-pointer group"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#8A6952] dark:text-[#B89268] group-hover:scale-110 transition-transform" />
                  <span>Visit Marylebone</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenModal('order')}
                  className="flex items-center gap-2 text-[#8A6952] dark:text-[#B89268] font-semibold hover:opacity-80 transition-opacity cursor-pointer pt-1"
                >
                  <ArrowUpRight className="w-3.5 h-3.5" />
                  <span>Pre-Order Pickup</span>
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-[#1D1D1B]/10 dark:border-[#F3EEE5]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#5E5B56] dark:text-[#A8A29A]">
          <div className="flex items-center gap-2">
            <Wheat className="w-3.5 h-3.5 text-[#8A6952] dark:text-[#B89268]" />
            <span>© {new Date().getFullYear()} Boulangerie Pierre Alix. All rights reserved.</span>
          </div>
          <span className="font-serif-editorial italic text-xs text-[#8A6952] dark:text-[#B89268]">
            Crafted simply • London, UK
          </span>
        </div>

      </motion.div>
    </footer>
  );
};
