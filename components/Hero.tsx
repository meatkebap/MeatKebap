
import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext.tsx';

const Hero: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    // Passive listener for better performance
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    // Removed overflow-hidden from main container to allow cards to float over next section
    // Added overflow-clip to keep background contained if needed, or rely on inner wrapper
    <div className="relative h-[85vh] md:h-[90vh] w-full flex flex-col items-center justify-center z-10 bg-[#0d0b0a]">

      {/* Background Video Wrapper */}
      <div className="absolute inset-0 overflow-hidden">
        <video
          className="absolute inset-0 w-full h-full object-cover scale-105"
          autoPlay
          muted
          loop
          playsInline
          poster="/media/valuesection1.png"
        >
          <source src="/media/hero.mp4" type="video/mp4" />
        </video>

        {/* Overlays */}
        <div className="absolute inset-0 bg-[#0d0b0a]/40 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0b0a] via-transparent to-[#0d0b0a]/40 pointer-events-none" />
      </div>

      {/* --- DESKTOP LAYOUT --- */}
      <div className="hidden md:flex relative z-10 w-full flex-col items-center text-[#f5f2ed] -mt-10">

        {/* Top Badge */}
        <div className="mb-12 border border-[#f97316]/50 bg-[#f97316]/10 backdrop-blur-md px-6 py-2 rounded-full">
          <span className="font-pixel text-[#f97316] tracking-[0.3em] uppercase text-sm">
            {t.hero.badge}
          </span>
        </div>

        {/* Main Typography */}
        <div className="relative flex flex-col items-center leading-[0.8]">
          {/* MEAT - Größer und wuchtiger */}
          <h1 className="text-giant md:text-[16rem] font-retro text-[#f5f2ed] drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)] z-20 relative tracking-tight">
            MEAT
          </h1>

          {/* KEBAP - Mehr Abstand (mt-2 statt overlap) und größer */}
          <div className="flex items-center space-x-12 z-20 mt-2">
            <div className="h-[3px] w-32 bg-[#f97316] shadow-[0_0_15px_#f97316]"></div>
            <h1 className="text-[8rem] md:text-[11rem] font-retro font-black italic text-[#f97316] tracking-tighter drop-shadow-2xl">
              KEBAP
            </h1>
            <div className="h-[3px] w-32 bg-[#f97316] shadow-[0_0_15px_#f97316]"></div>
          </div>
        </div>

        {/* Floating cards removed here as requested */}
      </div>

      {/* --- MOBILE LAYOUT --- */}
      <div className="flex md:hidden relative z-10 w-full flex-col items-center text-[#f5f2ed] px-4 justify-center h-full">

        <div className="absolute top-12 left-0 right-0 flex justify-center">
          <div className="bg-[#f97316] text-[#0d0b0a] font-black font-pixel px-4 py-1 rounded text-xs uppercase tracking-widest rotate-[-2deg] shadow-lg">
            {t.hero.mobile_open}
          </div>
        </div>

        <div className="flex flex-col items-center text-center relative mt-6">
          <h1 className="font-retro text-[25vw] font-black leading-[0.8] uppercase tracking-tighter text-[#f5f2ed] drop-shadow-xl">
            MEAT
          </h1>
          <h1 className="font-retro text-[25vw] font-black leading-[0.8] uppercase tracking-tighter text-[#f97316] relative z-10 -mt-3 transform -rotate-2 drop-shadow-xl">
            KEBAP
          </h1>
          <h1 className="font-retro text-[10vw] font-bold leading-[1] uppercase tracking-[0.5em] text-[#f5f2ed] mt-6 opacity-80 drop-shadow-md">
            BERLIN
          </h1>
        </div>

        <div className="mt-12 w-full flex justify-between px-4">
          <div className="flex flex-col">
            <span className="font-pixel text-[#f97316] text-xs uppercase mb-1 tracking-widest">{t.hero.meat_label}</span>
            <span className="font-retro text-xl tracking-tight">{t.hero.card1_title}</span>
          </div>
          <div className="h-10 w-[1px] bg-[#f5f2ed]/20"></div>
          <div className="flex flex-col text-right">
            <span className="font-pixel text-[#f97316] text-xs uppercase mb-1 tracking-widest">{t.hero.bread_label}</span>
            <span className="font-retro text-xl tracking-tight">{t.hero.bread_desc}</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-4 opacity-60 mix-blend-screen">
        <div className="w-[2px] h-12 bg-[#f97316] animate-pulse shadow-[0_0_10px_#f97316]"></div>
      </div>
    </div>
  );
};

export default Hero;
