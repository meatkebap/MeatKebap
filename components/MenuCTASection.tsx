import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext.tsx';

const MenuCTASection: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useLanguage();

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isMenuOpen]);

  return (
    <>
      <section className="relative bg-[#0d0b0a] z-40 overflow-hidden pb-20 md:pb-40">
        {/* Curved transition from previous section */}
        <div className="absolute top-0 left-0 right-0 h-16 md:h-32 bg-[#f5f2ed] rounded-b-[2.5rem] md:rounded-b-[6rem] z-10"></div>

        <div className="h-32 md:h-56"></div>

        <div className="max-w-5xl mx-auto px-4 relative z-20">

          {/* HEADLINE: Iconic Kebab Phrase */}
          <div className="text-center mb-16 md:mb-24">
            <div className="inline-block relative">
              <h2 className="font-retro text-[15vw] md:text-[10rem] font-black uppercase leading-[0.8] text-[#f5f2ed] tracking-tighter drop-shadow-xl transform -rotate-2">
                {t.menu.headline_main} <span className="text-[#f97316]">{t.menu.headline_sub}</span>
              </h2>
              <div className="absolute -bottom-4 right-0 md:-right-12 bg-[#f97316] text-[#0d0b0a] font-pixel font-bold px-4 py-1 text-sm md:text-xl transform rotate-3 shadow-lg">
                {t.menu.sticker}
              </div>
            </div>
            <p className="font-pixel text-xl md:text-2xl text-[#f5f2ed]/60 mt-8 tracking-widest uppercase">
              {t.menu.subline}
            </p>
          </div>

          {/* MENU BOARD - The "Dönerladen Leuchttafel" Look */}
          <div className="relative">
            {/* Background Glow */}
            <div className="absolute -inset-4 bg-[#f97316] opacity-20 blur-2xl rounded-[3rem]"></div>

            <div className="relative bg-[#1a1715] border-4 border-[#2a2725] rounded-[2rem] p-6 md:p-12 shadow-2xl overflow-hidden group">
              {/* Glossy reflection effect */}
              <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-white/5 blur-[80px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/2"></div>

              {/* Header of the Board */}
              <div className="flex justify-between items-end border-b-2 border-[#f5f2ed]/10 pb-6 mb-8">
                <div className="flex flex-col">
                  <span className="font-pixel text-[#f97316] text-xl tracking-[0.2em] uppercase mb-1">Original Berlin</span>
                  <span className="font-retro text-4xl md:text-5xl text-[#f5f2ed] uppercase font-black">{t.menu.board_title}</span>
                </div>
                <div className="hidden md:block">
                  <div className="w-3 h-3 bg-[#f97316] rounded-full animate-pulse shadow-[0_0_10px_#f97316]"></div>
                </div>
              </div>

              {/* Menu Items Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8">

                {/* Left Column */}
                <div className="space-y-6">
                  <MenuItem name={t.menu.items.beef[0].name} desc={t.menu.items.beef[0].desc} price={t.menu.items.beef[0].price} />
                  <MenuItem name={t.menu.items.beef[2].name} desc={t.menu.items.beef[2].desc} price={t.menu.items.beef[2].price} />
                  <MenuItem name={t.menu.items.beef[1].name} desc={t.menu.items.beef[1].desc} price={t.menu.items.beef[1].price} />
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  <MenuItem name={t.menu.items.chicken[0].name} desc={t.menu.items.chicken[0].desc} price={t.menu.items.chicken[0].price} />
                  <MenuItem name={t.menu.items.chicken[1].name} desc={t.menu.items.chicken[1].desc} price={t.menu.items.chicken[1].price} />
                  <MenuItem name={t.menu.items.snacks[0].name} desc={t.menu.items.snacks[0].desc} price={t.menu.items.snacks[0].price} />
                </div>
              </div>

              {/* CTA Button Inside Board */}
              <div className="mt-12 md:mt-16 text-center">
                <button
                  onClick={() => setIsMenuOpen(true)}
                  className="w-full md:w-auto bg-[#f97316] hover:bg-[#ff8c3a] text-[#0d0b0a] font-retro font-black text-xl md:text-2xl py-4 px-12 rounded-xl uppercase tracking-wider transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(249,115,22,0.4)]"
                >
                  {t.menu.cta}
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* FULL MENU OVERLAY */}
      {isMenuOpen && (
        <FullMenuOverlay onClose={() => setIsMenuOpen(false)} />
      )}
    </>
  );
};

// --- Sub-Components ---

const MenuItem = ({ name, desc, price }: { name: string, desc: string, price: string }) => (
  <div className="flex justify-between items-baseline group/item cursor-default">
    <div className="flex flex-col">
      <span className="font-retro text-2xl md:text-3xl text-[#f5f2ed] font-bold uppercase group-hover/item:text-[#f97316] transition-colors">{name}</span>
      <span className="font-pixel text-sm md:text-base text-[#f5f2ed]/40 uppercase tracking-widest">{desc}</span>
    </div>
    <div className="flex-1 border-b-2 border-dotted border-[#f5f2ed]/10 mx-4 relative top-[-6px]"></div>
    <span className="font-pixel text-2xl md:text-3xl text-[#f97316] font-bold">{price}</span>
  </div>
);

const FullMenuOverlay = ({ onClose }: { onClose: () => void }) => {
  const { t } = useLanguage();

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Cinematic Backdrop with Blur */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-xl animate-[fadeIn_0.3s_ease-out]"
        onClick={onClose}
      ></div>

      {/* Styles for animation */}
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { transform: translateY(50px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
      `}</style>

      {/* Menu Card */}
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-[#1a1715] rounded-3xl overflow-hidden border border-[#f5f2ed]/10 shadow-2xl flex flex-col animate-[slideUp_0.4s_ease-out_0.1s_both]">

        {/* Header */}
        <div className="p-8 md:p-10 border-b border-[#f5f2ed]/10 bg-[#0d0b0a] flex justify-between items-start sticky top-0 z-20">
          <div>
            <span className="font-pixel text-[#f97316] tracking-[0.3em] uppercase text-sm block mb-2">Meat Kebap Berlin</span>
            <h2 className="font-retro text-4xl md:text-6xl text-[#f5f2ed] font-black uppercase leading-none">
              SPEISEKARTE
            </h2>
          </div>
          <button
            onClick={onClose}
            className="group p-2 rounded-full hover:bg-[#f5f2ed]/10 transition-colors"
          >
            <div className="relative w-8 h-8 md:w-10 md:h-10">
              <span className="absolute top-1/2 left-0 w-full h-[2px] bg-[#f5f2ed] rotate-45 group-hover:bg-[#f97316] transition-colors"></span>
              <span className="absolute top-1/2 left-0 w-full h-[2px] bg-[#f5f2ed] -rotate-45 group-hover:bg-[#f97316] transition-colors"></span>
            </div>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden p-6 md:p-12 custom-scrollbar">

          {/* Category: BEEF */}
          <MenuCategory title={t.menu.categories.beef}>
            {t.menu.items.beef.map((item, idx) => (
              <MenuRow key={idx} name={item.name} price={item.price} desc={item.desc} />
            ))}
          </MenuCategory>

          {/* Category: CHICKEN */}
          <MenuCategory title={t.menu.categories.chicken}>
            {t.menu.items.chicken.map((item, idx) => (
              <MenuRow key={idx} name={item.name} price={item.price} desc={item.desc} />
            ))}
          </MenuCategory>

          {/* Category: BURGER */}
          <MenuCategory title={t.menu.categories.burger}>
            {t.menu.items.burger.map((item, idx) => (
              <MenuRow key={idx} name={item.name} price={item.price} desc={item.desc} />
            ))}
          </MenuCategory>

          {/* Category: SNACKS */}
          <MenuCategory title={t.menu.categories.snacks}>
            {t.menu.items.snacks.map((item, idx) => (
              <MenuRow key={idx} name={item.name} price={item.price} desc={item.desc} />
            ))}
          </MenuCategory>

          <div className="pt-12 text-center opacity-40">
            <p className="font-pixel text-xs uppercase tracking-widest">{t.menu.vat}</p>
          </div>
        </div>

        {/* Footer Fade Gradient for Scroll */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#1a1715] to-transparent pointer-events-none"></div>
      </div>
    </div>
  );
};

const MenuCategory = ({ title, children }: { title: string, children?: React.ReactNode }) => (
  <div className="mb-12 md:mb-16 last:mb-0">
    <h3 className="font-retro text-2xl md:text-3xl text-[#f97316] mb-8 uppercase font-bold tracking-tight flex items-center">
      {title}
      <div className="h-[2px] bg-[#f5f2ed]/10 flex-1 ml-6"></div>
    </h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
      {children}
    </div>
  </div>
);

const MenuRow = ({ name, price, desc }: { name: string, price: string, desc: string }) => (
  <div className="group/row">
    <div className="flex justify-between items-baseline mb-1">
      <span className="font-retro text-xl md:text-2xl text-[#f5f2ed] font-bold uppercase group-hover/row:text-[#f97316] transition-colors">{name}</span>
      <span className="font-pixel text-xl md:text-2xl text-[#f97316]">{price}</span>
    </div>
    <p className="font-pixel text-sm text-[#f5f2ed]/50 uppercase tracking-wider">{desc}</p>
  </div>
);

export default MenuCTASection;
