
import React from 'react';
import { useLanguage } from '../context/LanguageContext.tsx';

const Ticker: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="w-full bg-[#f5f2ed] border-b border-[#dcd7cc] py-3 mt-0 overflow-hidden relative shadow-sm z-20">
      <div className="animate-marquee flex whitespace-nowrap items-center">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-center space-x-16 px-8 font-pixel text-xl md:text-2xl tracking-normal text-[#1a1715] uppercase">
            <span>{t.ticker.original}</span>
            <div className="flex items-center space-x-2 text-[#f97316]">
              <span>{t.ticker.meat}</span>
              <span>▲ {t.ticker.standard}</span>
            </div>
            <div className="flex items-center space-x-2 text-[#0d0b0a]">
              <span>BERLIN</span>
              <span>EST. 2025</span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="bg-[#f97316] text-[#0d0b0a] px-3 py-1 text-sm font-black italic rounded-full leading-none">TASTY</span>
              <span className="text-[#1a1715] font-bold">{t.ticker.craft}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Ticker;
