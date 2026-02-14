
import React from 'react';
import { useLanguage } from '../context/LanguageContext.tsx';

const ReviewSection: React.FC = () => {
  const { t } = useLanguage();

  const reviews = [
    {
      author: "Mehmet K.",
      title: t.reviews.list[0].title,
      quote: t.reviews.list[0].quote,
      rating: "5.0"
    },
    {
      author: "Anna S.",
      title: t.reviews.list[1].title,
      quote: t.reviews.list[1].quote,
      rating: "5.0"
    },
    {
      author: "Max M.",
      title: t.reviews.list[2].title,
      quote: t.reviews.list[2].quote,
      rating: "4.8"
    }
  ];

  return (
    <section 
      className="relative bg-[#0d0b0a] text-[#f5f2ed] pt-24 pb-40 overflow-hidden z-[50]"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-24 border-b border-[#f5f2ed]/10 pb-12">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between">
            <div>
              <span className="font-pixel text-xl text-[#f97316] uppercase tracking-[0.4em] mb-4 block">{t.reviews.label_top}</span>
              <h2 className="font-retro text-6xl md:text-[8rem] font-black uppercase leading-[0.85] tracking-tighter text-[#f5f2ed] whitespace-pre-line">
                {t.reviews.headline}
              </h2>
            </div>
            <div className="mt-8 md:mt-0 flex items-center space-x-4">
               <div className="bg-[#f97316] text-[#0d0b0a] font-pixel font-bold px-4 py-2 uppercase tracking-widest text-sm rotate-3">
                 {t.reviews.google}
               </div>
               <div className="bg-[#f5f2ed] text-[#0d0b0a] font-pixel font-bold px-4 py-2 uppercase tracking-widest text-sm -rotate-2">
                 {t.reviews.best}
               </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <div 
              key={idx} 
              className="relative p-8 md:p-10 bg-[#1a1715] border border-[#f5f2ed]/5 hover:border-[#f97316]/50 transition-all duration-300 group flex flex-col justify-between min-h-[400px]"
            >
              {/* Tape Effect */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-32 h-8 bg-[#f5f2ed]/10 transform -rotate-1 backdrop-blur-sm z-20"></div>

              <div>
                <div className="flex items-center justify-between mb-8">
                   <div className="flex space-x-1">
                      {[1,2,3,4,5].map(s => <span key={s} className="text-[#f97316] text-xl">★</span>)}
                   </div>
                   <span className="font-pixel text-[#f5f2ed]/30 text-sm uppercase">{rev.title}</span>
                </div>
                <p className="font-retro text-2xl md:text-3xl font-bold leading-tight mb-8 text-[#f5f2ed]">
                  "{rev.quote}"
                </p>
              </div>
              
              <div className="mt-auto border-t border-[#f5f2ed]/10 pt-6 flex items-center justify-between">
                <p className="font-pixel text-xl uppercase text-[#f97316]">{rev.author}</p>
                <div className="w-8 h-8 rounded-full bg-[#f5f2ed]/10 flex items-center justify-center text-[10px] group-hover:bg-[#f97316] group-hover:text-black transition-colors">
                   ✓
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewSection;
