
import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext.tsx';

const ValuesSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const totalHeight = rect.height;

      const progress = Math.min(Math.max(-rect.top / (totalHeight - windowHeight), 0), 1);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const items = [
    {
      id: "01",
      title: t.values.items[0].title,
      subtitle: t.values.items[0].subtitle,
      desc: t.values.items[0].desc,
      img: "/media/valuesection1.png",
    },
    {
      id: "02",
      title: t.values.items[1].title,
      subtitle: t.values.items[1].subtitle,
      desc: t.values.items[1].desc,
      img: "/media/valuesection2.png",
    },
    {
      id: "03",
      title: t.values.items[2].title,
      subtitle: t.values.items[2].subtitle,
      desc: t.values.items[2].desc,
      img: "/media/valuesection3.png",
    },
    {
      id: "04",
      title: t.values.items[3].title,
      subtitle: t.values.items[3].subtitle,
      desc: t.values.items[3].desc,
      img: "/media/valuesection4.png",
    }
  ];

  const horizontalLimit = 0.8;
  const horizontalProgress = Math.min(scrollProgress / horizontalLimit, 1);
  const xTranslation = horizontalProgress * -75;

  return (
    <div
      ref={sectionRef}
      className="relative h-[500vh] bg-[#f5f2ed] z-30"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center">

        {/* Progress Bar Background */}
        <div className="absolute top-0 left-0 w-full h-2 bg-[#e5e2dd] z-50">
          <div
            className="h-full bg-[#f97316] shadow-[0_0_20px_#f97316]"
            style={{ width: `${horizontalProgress * 100}%` }}
          ></div>
        </div>

        <div
          className="flex h-full will-change-transform"
          style={{
            width: '400%',
            transform: `translateX(${xTranslation}%)`,
          }}
        >
          {items.map((item, index) => (
            <div key={item.id} className="w-screen h-full relative flex items-center justify-center overflow-hidden bg-[#f5f2ed]">

              {/* Main Content Grid */}
              {/* pb-24 on mobile pushes the content visually higher */}
              <div className="relative w-full max-w-[90vw] md:max-w-7xl grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-24 items-center z-10 px-6 pb-24 md:pb-0">

                {/* Text Block */}
                <div className="order-2 md:order-1 flex flex-col justify-center">
                  <div className="inline-block mb-4">
                    <span className="bg-[#f97316] text-[#0d0b0a] font-pixel font-bold px-3 py-1 text-sm md:text-xl uppercase tracking-widest shadow-[4px_4px_0px_#0d0b0a]">
                      {item.subtitle}
                    </span>
                  </div>
                  <h2 className="font-retro text-6xl md:text-[8rem] font-black uppercase leading-[0.8] text-[#0d0b0a] mb-6 md:mb-10 drop-shadow-sm">
                    {item.title}
                  </h2>
                  <p className="font-pixel text-xl md:text-4xl text-[#0d0b0a]/80 uppercase tracking-widest border-l-4 border-[#f97316] pl-6 py-2">
                    {item.desc}
                  </p>
                </div>

                {/* Image Block */}
                <div className="order-1 md:order-2 relative aspect-square md:aspect-[4/5] max-h-[50vh] md:max-h-[60vh]">
                  {/* Decorative border frame */}
                  <div className="absolute inset-0 border-2 border-[#0d0b0a]/10 translate-x-4 translate-y-4 md:translate-x-8 md:translate-y-8 z-0"></div>

                  <div className="relative w-full h-full overflow-hidden bg-[#e5e2dd] z-10 transition-all duration-700 shadow-2xl group border border-[#0d0b0a]/5">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover transform scale-110 group-hover:scale-100 transition-transform duration-1000"
                    />
                    {/* Sticker Overlay */}
                    <div className="absolute bottom-6 right-6 z-30">
                      <div className="w-20 h-20 md:w-32 md:h-32 bg-[#f97316] rounded-full flex items-center justify-center animate-spin-slow shadow-lg border-2 border-[#0d0b0a]">
                        <svg viewBox="0 0 100 100" width="100%" height="100%">
                          <path id="curve" d="M 50 50 m -37 0 a 37 37 0 1 1 74 0 a 37 37 0 1 1 -74 0" fill="transparent" />
                          <text width="500">
                            <textPath xlinkHref="#curve" className="font-pixel font-bold uppercase text-[12px] fill-[#0d0b0a] tracking-widest">
                              • {t.values.sticker} •
                            </textPath>
                          </text>
                        </svg>
                        <span className="absolute font-retro font-black text-2xl text-[#0d0b0a]">100%</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ValuesSection;
