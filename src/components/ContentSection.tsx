import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { Product, ModalType } from '../types';

interface ContentSectionProps {
  onOpenModal: (modal: ModalType) => void;
}

const PRODUCTS: Product[] = [
  {
    id: 'sourdough',
    name: 'Sourdough',
    category: 'Signature Loaf',
    description: 'Slow-made bread with a crisp crust and naturally developed flavour.',
    details: 'Wild yeast starter cultivated in London since inception. 36-hour slow ambient fermentation using UK organic stoneground flour.',
    flourNote: '100% Organic UK Stoneground Wheat & Rye',
    image: 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&q=85&w=1200',
    alt: 'Golden crusty sourdough loaf sliced showing porous crumb structure',
    priceEstimate: 'Fresh Daily 07:30'
  },
  {
    id: 'croissant',
    name: 'Butter Croissant',
    category: 'French Viennoiserie',
    description: 'Light, flaky layers with a rich buttery finish.',
    details: 'Laminated by hand with French PDO Charentes-Poitou butter, achieving 27 paper-thin layers and a fragrant golden honeycomb crumb.',
    flourNote: 'PDO Charentes-Poitou Butter',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=85&w=1000',
    alt: 'Flaky golden butter croissants on a stone surface',
    priceEstimate: 'Baked Fresh 08:00'
  },
  {
    id: 'seasonal-pastry',
    name: 'Seasonal Pastry',
    category: 'Rotating Special',
    description: 'A rotating pastry inspired by the season.',
    details: 'Crafted each week using seasonal English orchard fruits, roasted nuts, or house-made fruit preserves encased in delicate pastry.',
    flourNote: 'Seasonal Fruit & English Butter Crust',
    image: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&q=85&w=1000',
    alt: 'Artisan seasonal fruit galette with delicate crisp crust',
    badge: 'Current Special',
    priceEstimate: 'Limited Morning Batch'
  }
];

export const ContentSection: React.FC<ContentSectionProps> = ({ onOpenModal }) => {
  const [activeProductId, setActiveProductId] = useState<string>('sourdough');
  const activeProduct = PRODUCTS.find((p) => p.id === activeProductId) || PRODUCTS[0];

  return (
    <section id="content-section" className="py-24 md:py-36 bg-[#EFEAE1]/50 dark:bg-[#24201B]/40 transition-colors duration-500 border-y border-[#1D1D1B]/10 dark:border-[#F3EEE5]/10 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header (Editorial Reveal on Scroll) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 pb-8 border-b border-[#1D1D1B]/10 dark:border-[#F3EEE5]/10 gap-6"
        >
          <div className="space-y-3">
            <span className="text-xs uppercase tracking-widest text-[#8A6952] dark:text-[#B89268] font-medium block">
              Curated Selection • 01
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif-editorial font-normal tracking-tight text-[#1D1D1B] dark:text-[#F3EEE5]">
              Made for the everyday.
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#5E5B56] dark:text-[#A8A29A] max-w-md leading-relaxed font-light">
            We focus on three staple bakes executed with unwavering standards. No shortcuts, no unnecessary additions.
          </p>
        </motion.div>

        {/* Editorial Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Asymmetric Large Focus Visual with Scroll Reveal */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-4"
          >
            <div className="relative aspect-[4/3] md:aspect-[16/11] overflow-hidden bg-[#F7F4EE] dark:bg-[#171512] border border-[#1D1D1B]/10 dark:border-[#F3EEE5]/10">
              <motion.img
                key={activeProduct.id}
                initial={{ opacity: 0.5, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                src={activeProduct.image}
                alt={activeProduct.alt}
                className="w-full h-full object-cover object-center"
              />

              {/* Minimal Overlaid Tag */}
              <div className="absolute top-4 left-4 bg-[#F7F4EE]/90 dark:bg-[#171512]/90 backdrop-blur-xs px-3 py-1.5 text-[10px] uppercase tracking-widest text-[#1D1D1B] dark:text-[#F3EEE5] border border-[#1D1D1B]/10 dark:border-[#F3EEE5]/10">
                {activeProduct.category}
              </div>

              {activeProduct.badge && (
                <div className="absolute top-4 right-4 bg-[#8A6952] dark:bg-[#B89268] text-[#F7F4EE] px-3 py-1 text-[10px] uppercase tracking-widest flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3" />
                  <span>{activeProduct.badge}</span>
                </div>
              )}
            </div>

            {/* Active Item Extended Note */}
            <div className="p-6 bg-[#F7F4EE] dark:bg-[#171512] border border-[#1D1D1B]/10 dark:border-[#F3EEE5]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#7B806B] dark:text-[#8A9279] block">
                  Ingredient Note
                </span>
                <p className="text-xs text-[#1D1D1B] dark:text-[#F3EEE5] font-medium mt-0.5">
                  {activeProduct.flourNote}
                </p>
              </div>
              <button
                onClick={() => onOpenModal('order')}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#8A6952] dark:text-[#B89268] font-semibold hover:opacity-80 transition-opacity cursor-pointer shrink-0"
              >
                <span>Reserve for morning</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          {/* Right Column: Editorial Product List (5 Cols) */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-8 flex flex-col justify-between h-full"
          >
            <div className="divide-y divide-[#1D1D1B]/10 dark:divide-[#F3EEE5]/10">
              {PRODUCTS.map((product) => {
                const isSelected = product.id === activeProductId;
                return (
                  <div
                    key={product.id}
                    onClick={() => setActiveProductId(product.id)}
                    className={`py-6 cursor-pointer group transition-all duration-300 ${
                      isSelected ? 'opacity-100' : 'opacity-60 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4 mb-2">
                      <div className="flex items-center gap-3">
                        <span className={`text-[10px] font-mono transition-colors ${isSelected ? 'text-[#8A6952] dark:text-[#B89268] font-bold' : 'text-[#5E5B56] dark:text-[#A8A29A]'}`}>
                          0{PRODUCTS.indexOf(product) + 1}
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-serif-editorial font-normal tracking-tight text-[#1D1D1B] dark:text-[#F3EEE5] group-hover:text-[#8A6952] dark:group-hover:text-[#B89268] transition-colors">
                          {product.name}
                        </h3>
                      </div>
                      <span className="text-[11px] font-mono text-[#8A6952] dark:text-[#B89268] whitespace-nowrap">
                        {product.priceEstimate}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#5E5B56] dark:text-[#A8A29A] leading-relaxed font-light pl-7">
                      {product.description}
                    </p>

                    {isSelected && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="pl-7 pt-3 text-xs text-[#1D1D1B]/80 dark:text-[#F3EEE5]/80 font-light space-y-2"
                      >
                        <p className="italic border-l border-[#8A6952] dark:border-[#B89268] pl-3 py-0.5">
                          {product.details}
                        </p>
                      </motion.div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Bottom Call to Full Menu */}
            <div className="pt-8 border-t border-[#1D1D1B]/10 dark:border-[#F3EEE5]/10 flex items-center justify-between">
              <span className="text-xs text-[#5E5B56] dark:text-[#A8A29A] font-light">
                Full list includes coffee & daily specials
              </span>
              <button
                onClick={() => onOpenModal('menu')}
                className="text-xs uppercase tracking-widest text-[#1D1D1B] dark:text-[#F3EEE5] hover:text-[#8A6952] dark:hover:text-[#B89268] underline underline-offset-4 transition-colors cursor-pointer"
              >
                View Full Menu
              </button>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};
