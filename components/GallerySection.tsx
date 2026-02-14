
import React, { useRef } from 'react';
import { useLanguage } from '../context/LanguageContext.tsx';

const GallerySection: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  const images = [
    {
      url: "/media/gallery1.jpg", // Meat/BBQ vibe
      label: t.gallery.labels[0]
    },
    {
      url: "/media/Gallery2.png", // Fresh Ingredients
      label: t.gallery.labels[1]
    },
    {
      url: "/media/Gallery3.png", // Street Vibe
      label: t.gallery.labels[2]
    },
    {
      url: "/media/Gallery4.jpg", // Fries/Food
      label: t.gallery.labels[3]
    }
  ];

  return (
    <section className="relative bg-[#f5f2ed] rounded-t-[4rem] md:rounded-t-[6rem] -mt-20 pt-24 pb-32 z-30 shadow-[0_-20px_50px_rgba(0,0,0,0.3)]">
      <div className="max-w-7xl mx-auto px-6 text-center mb-16">
        <h2 className="text-[#0d0b0a] font-retro text-4xl md:text-7xl font-black uppercase tracking-tighter mb-6 leading-[0.9] whitespace-pre-line">
          {t.gallery.title}
        </h2>
        <p className="max-w-2xl mx-auto text-[#0d0b0a]/70 font-medium text-lg md:text-xl leading-relaxed">
          {t.gallery.desc}
        </p>

        <div className="flex justify-center items-center space-x-4 mt-10">
          <button
            onClick={() => scroll('left')}
            className="w-12 h-12 rounded-full border border-[#0d0b0a]/20 flex items-center justify-center text-[#0d0b0a] hover:bg-[#f97316] hover:border-[#f97316] hover:text-[#0d0b0a] transition-all"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
          </button>
          <button
            onClick={() => scroll('right')}
            className="w-12 h-12 rounded-full border border-[#0d0b0a]/20 flex items-center justify-center text-[#0d0b0a] hover:bg-[#f97316] hover:border-[#f97316] hover:text-[#0d0b0a] transition-all"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-6 px-6 md:px-[10vw]"
      >
        {images.map((item, index) => (
          <div
            key={index}
            className="min-w-[85vw] md:min-w-[400px] aspect-[4/5] relative rounded-3xl overflow-hidden snap-center group shadow-2xl cursor-pointer"
          >
            <img
              src={item.url}
              alt={item.label}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>

            <div className="absolute bottom-8 left-8 right-8 flex flex-col items-center">
              <div className="bg-[#f5f2ed] px-6 py-3 rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 border border-[#0d0b0a]/10">
                <span className="font-retro font-black text-[#0d0b0a] uppercase tracking-wider text-sm">{item.label}</span>
              </div>
            </div>

            {/* Wasserzeichen: Clean, Orange, 'M.' */}
            <div className="absolute top-6 left-6 z-10">
              <span className="font-retro font-black text-[#f97316] text-4xl italic tracking-tighter drop-shadow-md">M.</span>
            </div>
          </div>
        ))}
        <div className="min-w-[5vw] shrink-0"></div>
      </div>
    </section>
  );
};

export default GallerySection;
