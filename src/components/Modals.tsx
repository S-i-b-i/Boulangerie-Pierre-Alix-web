import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MapPin, Clock, Phone, Mail, Check, Navigation as NavigationIcon, ExternalLink } from 'lucide-react';
import { ModalType } from '../types';

interface ModalsProps {
  activeModal: ModalType;
  onClose: () => void;
  onSelectProduct?: (productId: string) => void;
}

export const Modals: React.FC<ModalsProps> = ({ activeModal, onClose }) => {
  const [orderSubmitted, setOrderSubmitted] = useState(false);
  const [orderForm, setOrderForm] = useState({
    name: '',
    email: '',
    date: 'Today',
    time: '08:30',
    item: 'Country Sourdough + Croissants',
    notes: ''
  });

  if (!activeModal) return null;

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderSubmitted(true);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-end bg-[#171512]/60 backdrop-blur-xs transition-opacity">
        {/* Backdrop click to dismiss */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0"
          onClick={onClose}
        />

        {/* Modal Drawer Surface */}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          className="relative z-10 w-full max-w-xl h-full bg-[#F7F4EE] dark:bg-[#171512] text-[#1D1D1B] dark:text-[#F3EEE5] shadow-2xl flex flex-col overflow-y-auto border-l border-[#1D1D1B]/10 dark:border-[#F3EEE5]/10"
        >
          {/* Header */}
          <div className="p-6 md:p-8 flex items-center justify-between border-b border-[#1D1D1B]/10 dark:border-[#F3EEE5]/10 shrink-0">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#8A6952] dark:text-[#B89268] font-medium block mb-1">
                Boulangerie Pierre Alix
              </span>
              <h2 className="text-2xl md:text-3xl font-serif-editorial italic font-normal">
                {activeModal === 'menu' && 'Daily Bakery Menu'}
                {activeModal === 'story' && 'Our Heritage & Philosophy'}
                {activeModal === 'visit' && 'Visit the London Bakery'}
                {activeModal === 'order' && 'Order for Pickup'}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-[#1D1D1B]/5 dark:hover:bg-[#F3EEE5]/10 text-[#1D1D1B] dark:text-[#F3EEE5] transition-colors focus-visible:outline-none cursor-pointer"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Content */}
          <div className="p-6 md:p-8 flex-1 overflow-y-auto space-y-8">
            
            {/* MENU MODAL */}
            {activeModal === 'menu' && (
              <div className="space-y-8">
                <p className="text-sm text-[#5E5B56] dark:text-[#A8A29A] leading-relaxed">
                  Baked fresh every morning in Chiltern Street using UK stoneground organic flour, PDO Charentes-Poitou butter, and natural 36-hour slow fermentation.
                </p>

                {/* Section 1: Honest Breads */}
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-[#8A6952] dark:text-[#B89268] border-b border-[#1D1D1B]/10 dark:border-[#F3EEE5]/10 pb-2 mb-4 font-semibold">
                    Honest Breads
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-baseline">
                      <div>
                        <h4 className="font-serif-editorial text-xl text-[#1D1D1B] dark:text-[#F3EEE5]">Country Sourdough (800g)</h4>
                        <p className="text-xs text-[#5E5B56] dark:text-[#A8A29A]">Stoneground wild wheat, rye sourdough starter, sea salt. 36-hour fermentation.</p>
                      </div>
                      <span className="text-sm font-mono text-[#8A6952] dark:text-[#B89268] pl-4">£5.80</span>
                    </div>

                    <div className="flex justify-between items-baseline">
                      <div>
                        <h4 className="font-serif-editorial text-xl text-[#1D1D1B] dark:text-[#F3EEE5]">Heritage Grain Rye</h4>
                        <p className="text-xs text-[#5E5B56] dark:text-[#A8A29A]">Whole grain dark rye with toasted sunflower & linseed, moist elastic crumb.</p>
                      </div>
                      <span className="text-sm font-mono text-[#8A6952] dark:text-[#B89268] pl-4">£6.20</span>
                    </div>

                    <div className="flex justify-between items-baseline">
                      <div>
                        <h4 className="font-serif-editorial text-xl text-[#1D1D1B] dark:text-[#F3EEE5]">Classic London Baguette</h4>
                        <p className="text-xs text-[#5E5B56] dark:text-[#A8A29A]">Crisp blistered crust, airy interior, subtle nuttiness.</p>
                      </div>
                      <span className="text-sm font-mono text-[#8A6952] dark:text-[#B89268] pl-4">£2.90</span>
                    </div>
                  </div>
                </div>

                {/* Section 2: Delicate Pastries */}
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-[#8A6952] dark:text-[#B89268] border-b border-[#1D1D1B]/10 dark:border-[#F3EEE5]/10 pb-2 mb-4 font-semibold">
                    Delicate Pastries
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-baseline">
                      <div>
                        <h4 className="font-serif-editorial text-xl text-[#1D1D1B] dark:text-[#F3EEE5]">Butter Croissant</h4>
                        <p className="text-xs text-[#5E5B56] dark:text-[#A8A29A]">Hand-laminated PDO butter, 27 delicate layers, gold honeycomb interior.</p>
                      </div>
                      <span className="text-sm font-mono text-[#8A6952] dark:text-[#B89268] pl-4">£3.20</span>
                    </div>

                    <div className="flex justify-between items-baseline">
                      <div>
                        <h4 className="font-serif-editorial text-xl text-[#1D1D1B] dark:text-[#F3EEE5]">Pain au Chocolat</h4>
                        <p className="text-xs text-[#5E5B56] dark:text-[#A8A29A]">Double bar Valrhona dark chocolate (66%), flaky butter pastry.</p>
                      </div>
                      <span className="text-sm font-mono text-[#8A6952] dark:text-[#B89268] pl-4">£3.60</span>
                    </div>

                    <div className="flex justify-between items-baseline">
                      <div>
                        <h4 className="font-serif-editorial text-xl text-[#1D1D1B] dark:text-[#F3EEE5]">Cardamom & Cinnamon Knot</h4>
                        <p className="text-xs text-[#5E5B56] dark:text-[#A8A29A]">Fresh ground cardamom, organic Ceylon cinnamon, pearl sugar finish.</p>
                      </div>
                      <span className="text-sm font-mono text-[#8A6952] dark:text-[#B89268] pl-4">£3.80</span>
                    </div>

                    <div className="flex justify-between items-baseline">
                      <div>
                        <h4 className="font-serif-editorial text-xl text-[#1D1D1B] dark:text-[#F3EEE5]">Seasonal Pastry (Fruit Galette)</h4>
                        <p className="text-xs text-[#5E5B56] dark:text-[#A8A29A]">English orchard stone fruits, almond frangipane, hand-crimped butter pastry crust.</p>
                      </div>
                      <span className="text-sm font-mono text-[#8A6952] dark:text-[#B89268] pl-4">£4.50</span>
                    </div>
                  </div>
                </div>

                {/* Section 3: Coffee & Provisions */}
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-[#8A6952] dark:text-[#B89268] border-b border-[#1D1D1B]/10 dark:border-[#F3EEE5]/10 pb-2 mb-4 font-semibold">
                    Morning Coffee
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-baseline">
                      <div>
                        <h4 className="font-serif-editorial text-xl text-[#1D1D1B] dark:text-[#F3EEE5]">Single Origin Filter / Espresso</h4>
                        <p className="text-xs text-[#5E5B56] dark:text-[#A8A29A]">Roasted in East London by Assembly Coffee.</p>
                      </div>
                      <span className="text-sm font-mono text-[#8A6952] dark:text-[#B89268] pl-4">£3.40</span>
                    </div>

                    <div className="flex justify-between items-baseline">
                      <div>
                        <h4 className="font-serif-editorial text-xl text-[#1D1D1B] dark:text-[#F3EEE5]">Oat Milk Flat White</h4>
                        <p className="text-xs text-[#5E5B56] dark:text-[#A8A29A]">Estate espresso with velvety microfoam.</p>
                      </div>
                      <span className="text-sm font-mono text-[#8A6952] dark:text-[#B89268] pl-4">£3.90</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STORY MODAL */}
            {activeModal === 'story' && (
              <div className="space-y-6 text-[#1D1D1B] dark:text-[#F3EEE5] leading-relaxed">
                <div className="border-l-2 border-[#8A6952] dark:border-[#B89268] pl-4 py-1 italic font-serif-editorial text-xl text-[#5E5B56] dark:text-[#A8A29A]">
                  "Good bread requires only four ingredients: flour, water, salt, and time. Nothing is hidden, nothing is rushed."
                </div>

                <p className="text-sm text-[#5E5B56] dark:text-[#A8A29A]">
                  Founded by Pierre and his family, Boulangerie Pierre Alix is rooted in the quiet rhythm of traditional French baking adjusted thoughtfully to London's vibrant food heritage.
                </p>

                <div className="space-y-3">
                  <h4 className="text-sm uppercase tracking-wider font-medium text-[#8A6952] dark:text-[#B89268]">
                    1. Stoneground Grains & Patience
                  </h4>
                  <p className="text-xs text-[#5E5B56] dark:text-[#A8A29A]">
                    We source organic heritage wheat directly from regenerative UK farms and millers. Our sourdough levain is nurtured daily, resting for over 36 hours to yield rich flavor and superior digestibility.
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-sm uppercase tracking-wider font-medium text-[#8A6952] dark:text-[#B89268]">
                    2. Lamination by Hand
                  </h4>
                  <p className="text-xs text-[#5E5B56] dark:text-[#A8A29A]">
                    Every croissant is laminated carefully in small batches. We use raw Charentes-Poitou butter, creating delicate flaky exterior layers that surround a light, fragrant interior.
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-sm uppercase tracking-wider font-medium text-[#8A6952] dark:text-[#B89268]">
                    3. A Neighborhood Ritual
                  </h4>
                  <p className="text-xs text-[#5E5B56] dark:text-[#A8A29A]">
                    We believe the daily trip to the bakery is a human moment worth preserving. Simple conversations over warm bread and hot filter coffee.
                  </p>
                </div>
              </div>
            )}

            {/* VISIT MODAL */}
            {activeModal === 'visit' && (
              <div className="space-y-6">
                {/* Location Card with Google Maps Direct Button */}
                <div className="p-5 bg-[#EFEAE1] dark:bg-[#24201B] border border-[#1D1D1B]/10 dark:border-[#F3EEE5]/10 rounded-xs space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-[#8A6952] dark:text-[#B89268] shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-sm text-[#1D1D1B] dark:text-[#F3EEE5]">Bakery Location</h4>
                        <p className="text-xs text-[#5E5B56] dark:text-[#A8A29A]">42 Chiltern Street, Marylebone, London W1U 7QN</p>
                        <p className="text-[11px] text-[#7B806B] dark:text-[#8A9279] mt-0.5">3 mins walk from Baker Street Station</p>
                      </div>
                    </div>
                  </div>

                  {/* Google Maps Redirect CTA */}
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=42+Chiltern+Street+Marylebone+London+W1U+7QN"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 bg-[#1D1D1B] text-[#F7F4EE] dark:bg-[#F3EEE5] dark:text-[#171512] text-xs uppercase tracking-widest font-medium hover:bg-[#8A6952] dark:hover:bg-[#B89268] dark:hover:text-[#F3EEE5] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-2xs group"
                  >
                    <NavigationIcon className="w-3.5 h-3.5 text-[#8A6952] dark:text-[#B89268] group-hover:text-[#F7F4EE] dark:group-hover:text-[#F3EEE5] transition-colors" />
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3 h-3 opacity-70" />
                  </a>

                  {/* Google Maps Embed Preview */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#1D1D1B]/10 dark:border-[#F3EEE5]/10 rounded-xs">
                    <iframe
                      title="Boulangerie Pierre Alix Google Maps Location"
                      src="https://maps.google.com/maps?q=42%20Chiltern%20Street,%20Marylebone,%20London%20W1U%207QN&t=&z=15&ie=UTF8&iwloc=&output=embed"
                      className="w-full h-full border-0 grayscale dark:invert-[0.9] dark:hue-rotate-180 opacity-90 transition-opacity hover:opacity-100"
                      loading="lazy"
                      allowFullScreen
                    />
                  </div>

                  <div className="flex items-start gap-3 pt-3 border-t border-[#1D1D1B]/10 dark:border-[#F3EEE5]/10">
                    <Clock className="w-5 h-5 text-[#8A6952] dark:text-[#B89268] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-sm text-[#1D1D1B] dark:text-[#F3EEE5]">Opening Hours</h4>
                      <p className="text-xs text-[#5E5B56] dark:text-[#A8A29A]">Monday – Sunday: 07:30 – 16:00</p>
                      <p className="text-[11px] text-[#8A6952] dark:text-[#B89268] mt-1 font-medium">Fresh sourdough loaves ready at 07:30 sharp.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-2 border-t border-[#1D1D1B]/10 dark:border-[#F3EEE5]/10">
                    <Phone className="w-5 h-5 text-[#8A6952] dark:text-[#B89268] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-sm text-[#1D1D1B] dark:text-[#F3EEE5]">Contact & Direct Line</h4>
                      <a href="tel:+442079460912" className="text-xs text-[#5E5B56] dark:text-[#A8A29A] hover:underline font-mono">+44 20 7946 0912</a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-2 border-t border-[#1D1D1B]/10 dark:border-[#F3EEE5]/10">
                    <Mail className="w-5 h-5 text-[#8A6952] dark:text-[#B89268] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-sm text-[#1D1D1B] dark:text-[#F3EEE5]">Inquiries</h4>
                      <a href="mailto:hello@pierre-alix.co.uk" className="text-xs text-[#5E5B56] dark:text-[#A8A29A] hover:underline">hello@pierre-alix.co.uk</a>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs uppercase tracking-widest text-[#8A6952] dark:text-[#B89268] mb-3 font-semibold">
                    Morning Schedule
                  </h4>
                  <ul className="text-xs space-y-2 text-[#5E5B56] dark:text-[#A8A29A]">
                    <li className="flex justify-between py-1 border-b border-[#1D1D1B]/10 dark:border-[#F3EEE5]/10">
                      <span>07:30</span>
                      <span className="text-[#1D1D1B] dark:text-[#F3EEE5]">Doors open & Sourdoughs out of oven</span>
                    </li>
                    <li className="flex justify-between py-1 border-b border-[#1D1D1B]/10 dark:border-[#F3EEE5]/10">
                      <span>08:00</span>
                      <span className="text-[#1D1D1B] dark:text-[#F3EEE5]">Warm Croissants & Viennoiserie</span>
                    </li>
                    <li className="flex justify-between py-1 border-b border-[#1D1D1B]/10 dark:border-[#F3EEE5]/10">
                      <span>10:30</span>
                      <span className="text-[#1D1D1B] dark:text-[#F3EEE5]">Seasonal Tartlets & Galettes</span>
                    </li>
                  </ul>
                </div>
              </div>
            )}

            {/* ORDER / PRE-ORDER MODAL */}
            {activeModal === 'order' && (
              <div>
                {orderSubmitted ? (
                  <div className="text-center py-12 space-y-4">
                    <div className="w-12 h-12 bg-[#8A6952]/10 dark:bg-[#B89268]/20 rounded-full flex items-center justify-center mx-auto text-[#8A6952] dark:text-[#B89268]">
                      <Check className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-serif-editorial text-[#1D1D1B] dark:text-[#F3EEE5]">Pickup Reservation Recorded</h3>
                    <p className="text-xs text-[#5E5B56] dark:text-[#A8A29A] max-w-sm mx-auto leading-relaxed">
                      Thank you, {orderForm.name || 'Friend'}. We will set aside your artisan bake for pickup at {orderForm.time} on {orderForm.date}.
                    </p>
                    <button
                      onClick={() => setOrderSubmitted(false)}
                      className="text-xs underline text-[#8A6952] dark:text-[#B89268] hover:opacity-80 pt-4 cursor-pointer"
                    >
                      Reserve another item
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleOrderSubmit} className="space-y-4">
                    <p className="text-xs text-[#5E5B56] dark:text-[#A8A29A] mb-4">
                      Reserve your loaves or pastries for same-day or next-day morning collection at our Marylebone counter.
                    </p>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#5E5B56] dark:text-[#A8A29A] mb-1">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={orderForm.name}
                        onChange={(e) => setOrderForm({ ...orderForm, name: e.target.value })}
                        placeholder="e.g. Claire Bennett"
                        className="w-full px-3 py-2 text-sm bg-transparent text-[#1D1D1B] dark:text-[#F3EEE5] border border-[#1D1D1B]/20 dark:border-[#F3EEE5]/20 focus:border-[#8A6952] dark:focus:border-[#B89268] outline-none rounded-none transition-colors placeholder:text-[#5E5B56]/60 dark:placeholder:text-[#A8A29A]/60"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#5E5B56] dark:text-[#A8A29A] mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={orderForm.email}
                        onChange={(e) => setOrderForm({ ...orderForm, email: e.target.value })}
                        placeholder="claire@example.co.uk"
                        className="w-full px-3 py-2 text-sm bg-transparent text-[#1D1D1B] dark:text-[#F3EEE5] border border-[#1D1D1B]/20 dark:border-[#F3EEE5]/20 focus:border-[#8A6952] dark:focus:border-[#B89268] outline-none rounded-none transition-colors placeholder:text-[#5E5B56]/60 dark:placeholder:text-[#A8A29A]/60"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-[#5E5B56] dark:text-[#A8A29A] mb-1">
                          Collection Date
                        </label>
                        <select
                          value={orderForm.date}
                          onChange={(e) => setOrderForm({ ...orderForm, date: e.target.value })}
                          className="w-full px-3 py-2 text-sm bg-[#F7F4EE] dark:bg-[#171512] text-[#1D1D1B] dark:text-[#F3EEE5] border border-[#1D1D1B]/20 dark:border-[#F3EEE5]/20 focus:border-[#8A6952] dark:focus:border-[#B89268] outline-none rounded-none transition-colors"
                        >
                          <option value="Today" className="bg-[#F7F4EE] dark:bg-[#171512] text-[#1D1D1B] dark:text-[#F3EEE5]">Today</option>
                          <option value="Tomorrow" className="bg-[#F7F4EE] dark:bg-[#171512] text-[#1D1D1B] dark:text-[#F3EEE5]">Tomorrow</option>
                          <option value="This Weekend" className="bg-[#F7F4EE] dark:bg-[#171512] text-[#1D1D1B] dark:text-[#F3EEE5]">This Weekend</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs uppercase tracking-wider text-[#5E5B56] dark:text-[#A8A29A] mb-1">
                          Pickup Time
                        </label>
                        <select
                          value={orderForm.time}
                          onChange={(e) => setOrderForm({ ...orderForm, time: e.target.value })}
                          className="w-full px-3 py-2 text-sm bg-[#F7F4EE] dark:bg-[#171512] text-[#1D1D1B] dark:text-[#F3EEE5] border border-[#1D1D1B]/20 dark:border-[#F3EEE5]/20 focus:border-[#8A6952] dark:focus:border-[#B89268] outline-none rounded-none transition-colors"
                        >
                          <option value="08:00" className="bg-[#F7F4EE] dark:bg-[#171512] text-[#1D1D1B] dark:text-[#F3EEE5]">08:00 AM</option>
                          <option value="09:30" className="bg-[#F7F4EE] dark:bg-[#171512] text-[#1D1D1B] dark:text-[#F3EEE5]">09:30 AM</option>
                          <option value="11:00" className="bg-[#F7F4EE] dark:bg-[#171512] text-[#1D1D1B] dark:text-[#F3EEE5]">11:00 AM</option>
                          <option value="13:30" className="bg-[#F7F4EE] dark:bg-[#171512] text-[#1D1D1B] dark:text-[#F3EEE5]">01:30 PM</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#5E5B56] dark:text-[#A8A29A] mb-1">
                        Selection
                      </label>
                      <select
                        value={orderForm.item}
                        onChange={(e) => setOrderForm({ ...orderForm, item: e.target.value })}
                        className="w-full px-3 py-2 text-sm bg-[#F7F4EE] dark:bg-[#171512] text-[#1D1D1B] dark:text-[#F3EEE5] border border-[#1D1D1B]/20 dark:border-[#F3EEE5]/20 focus:border-[#8A6952] dark:focus:border-[#B89268] outline-none rounded-none transition-colors"
                      >
                        <option value="Country Sourdough + Croissants" className="bg-[#F7F4EE] dark:bg-[#171512] text-[#1D1D1B] dark:text-[#F3EEE5]">1x Country Sourdough + 2x Butter Croissants (£12.20)</option>
                        <option value="Sourdough Loaf Only" className="bg-[#F7F4EE] dark:bg-[#171512] text-[#1D1D1B] dark:text-[#F3EEE5]">Country Sourdough Loaf (£5.80)</option>
                        <option value="Viennoiserie Box" className="bg-[#F7F4EE] dark:bg-[#171512] text-[#1D1D1B] dark:text-[#F3EEE5]">Morning Viennoiserie Selection Box (£14.00)</option>
                        <option value="Seasonal Fruit Galette" className="bg-[#F7F4EE] dark:bg-[#171512] text-[#1D1D1B] dark:text-[#F3EEE5]">Seasonal Fruit Galette (£4.50)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#5E5B56] dark:text-[#A8A29A] mb-1">
                        Notes (Optional)
                      </label>
                      <textarea
                        rows={2}
                        value={orderForm.notes}
                        onChange={(e) => setOrderForm({ ...orderForm, notes: e.target.value })}
                        placeholder="Dietary requirements or whole loaf un-sliced preference..."
                        className="w-full px-3 py-2 text-sm bg-transparent text-[#1D1D1B] dark:text-[#F3EEE5] border border-[#1D1D1B]/20 dark:border-[#F3EEE5]/20 focus:border-[#8A6952] dark:focus:border-[#B89268] outline-none rounded-none transition-colors placeholder:text-[#5E5B56]/60 dark:placeholder:text-[#A8A29A]/60"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 px-6 bg-[#1D1D1B] dark:bg-[#F3EEE5] text-[#F7F4EE] dark:text-[#171512] text-xs uppercase tracking-widest font-medium hover:bg-[#8A6952] dark:hover:bg-[#B89268] transition-colors cursor-pointer"
                    >
                      Confirm Pickup Reservation
                    </button>
                  </form>
                )}
              </div>
            )}

          </div>

          {/* Modal Footer */}
          <div className="p-6 border-t border-[#1D1D1B]/10 dark:border-[#F3EEE5]/10 shrink-0 text-center">
            <span className="text-[11px] text-[#5E5B56] dark:text-[#A8A29A]">
              Boulangerie Pierre Alix • 42 Chiltern St, London
            </span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
