
import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext.tsx';

const FloatingNavbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const { language, setLanguage, t } = useLanguage();

  const navItems = [
    { id: 'home', label: t.nav.home },
    { id: 'gallery', label: t.nav.gallery },
    { id: 'menu', label: t.nav.menu },
    { id: 'values', label: t.nav.values },
    { id: 'reviews', label: t.nav.reviews },
    { id: 'contact', label: t.nav.contact }
  ];

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px',
      threshold: 0
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);

    navItems.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [navItems]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'de' ? 'en' : 'de');
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pb-6 px-4 md:pb-8 md:px-6">

      {/* MOBILE NAVBAR */}
      <div className="flex lg:hidden items-center justify-between w-full max-w-sm">

        {/* Left Pill: Brand */}
        <div className="bg-[#f5f2ed] px-6 py-5 rounded-[2rem] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] flex flex-col items-start border border-black/5 min-w-[120px]">
          <span className="font-retro font-black text-xl leading-[0.8] tracking-tighter uppercase text-[#0d0b0a]">
            MEAT<br />KEBAP
          </span>
          <div className="w-8 h-[3px] bg-[#f97316] mt-2 rounded-full"></div>
        </div>

        {/* Right Pill: Control & Menu */}
        <div className="bg-[#1a1715] p-2 rounded-full shadow-2xl flex items-center space-x-2 ml-2 border border-white/10">

          {/* Language Toggle Mobile */}
          <button
            onClick={toggleLanguage}
            className="w-10 h-10 rounded-full bg-[#f5f2ed]/10 flex items-center justify-center font-pixel text-xs text-[#f5f2ed] hover:bg-[#f97316] hover:text-[#0d0b0a] transition-colors uppercase font-bold"
          >
            {language}
          </button>

          {/* Menu Button */}
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=Rudi-Dutschke-Straße+20,+10969+Berlin"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#f97316] text-[#0d0b0a] px-5 py-3.5 rounded-full text-[12px] font-black uppercase tracking-widest shadow-lg active:scale-95 transition-transform hover:bg-[#fff] hover:text-[#f97316] flex items-center justify-center"
          >
            {t.nav.order}
          </a>
        </div>
      </div>

      {/* DESKTOP NAVBAR */}
      <div className="hidden lg:flex items-end space-x-4 max-w-6xl w-full">
        {/* Brand Pill */}
        <div className="bg-[#f5f2ed] text-[#0d0b0a] px-8 py-5 rounded-[2.5rem] shadow-2xl flex flex-col justify-center shrink-0 border border-white/50 relative overflow-hidden group cursor-pointer" onClick={() => scrollToSection('home')}>
          <div className="absolute top-0 right-0 w-8 h-8 bg-[#f97316] rounded-bl-2xl transition-all group-hover:w-full group-hover:h-full group-hover:rounded-none duration-500 -z-0 opacity-10"></div>
          <span className="font-retro font-black text-2xl leading-[0.85] tracking-tighter uppercase whitespace-nowrap z-10 relative">
            Meat<br />Kebap
          </span>
          <div className="w-6 h-[3px] bg-[#f97316] mt-2 rounded-full z-10 relative"></div>
        </div>

        {/* Main Nav Bar */}
        <nav className="flex-grow bg-[#1a1715]/80 nav-blur border border-white/10 rounded-[3rem] py-3 px-6 flex items-center justify-between shadow-2xl overflow-hidden backdrop-blur-2xl">

          {/* Section Links */}
          <div className="flex items-center space-x-8 xl:space-x-12 text-[11px] font-black tracking-[0.25em] uppercase pl-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`transition-all duration-300 relative group py-2 ${activeSection === item.id ? 'text-[#f97316]' : 'text-[#f5f2ed]/60 hover:text-[#f5f2ed]'
                  }`}
              >
                {item.label}
                {/* Active Indicator */}
                {activeSection === item.id && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#f97316] rounded-full"></span>
                )}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-3">
            {/* Language Toggle Desktop */}
            <div className="flex bg-[#f5f2ed]/10 rounded-full p-1">
              <button
                onClick={() => setLanguage('de')}
                className={`px-3 py-1 rounded-full text-[10px] font-pixel font-bold uppercase transition-all ${language === 'de' ? 'bg-[#f97316] text-[#0d0b0a]' : 'text-[#f5f2ed]/50 hover:text-[#f5f2ed]'}`}
              >
                DE
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 rounded-full text-[10px] font-pixel font-bold uppercase transition-all ${language === 'en' ? 'bg-[#f97316] text-[#0d0b0a]' : 'text-[#f5f2ed]/50 hover:text-[#f5f2ed]'}`}
              >
                EN
              </button>
            </div>

            {/* Route Button Desktop */}
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Rudi-Dutschke-Straße+20,+10969+Berlin"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#f97316] text-[#0d0b0a] px-8 py-4 rounded-full text-[12px] font-black uppercase tracking-[0.2em] hover:bg-[#fff] hover:scale-[1.03] active:scale-95 transition-all shadow-[0_0_20px_rgba(249,115,22,0.4)]"
            >
              {t.nav.order}
            </a>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default FloatingNavbar;
