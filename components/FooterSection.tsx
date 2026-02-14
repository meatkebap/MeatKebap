
import React from 'react';
import { useLanguage } from '../context/LanguageContext.tsx';
import LegalModal from './LegalModal.tsx';

const FooterSection: React.FC = () => {
   const { t } = useLanguage();
   const [activeModal, setActiveModal] = React.useState<'none' | 'impressum' | 'privacy'>('none');

   return (
      <footer className="relative bg-[#0d0b0a] text-[#f5f2ed] pt-20 pb-40 z-40 border-t border-[#f5f2ed]/10">
         <div className="max-w-7xl mx-auto px-6">

            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-20 mb-24">

               {/* Brand Column */}
               <div className="md:col-span-5 flex flex-col justify-between">
                  <div>
                     <h2 className="font-retro text-[15vw] md:text-9xl font-black uppercase tracking-tighter leading-[0.8] mb-8 text-[#f5f2ed]">
                        MEAT <br /> <span className="text-[#f97316]">KEBAP</span>
                     </h2>
                     <p className="font-pixel text-lg md:text-xl uppercase tracking-widest opacity-60 max-w-sm leading-relaxed mb-12">
                        {t.footer.desc}
                     </p>
                  </div>

                  <div className="flex space-x-4">
                     {["INSTAGRAM", "TIKTOK"].map(social => (
                        <a key={social} href="#" className="px-6 py-3 border border-[#f5f2ed]/20 rounded-full font-pixel text-sm uppercase tracking-widest hover:bg-[#f97316] hover:text-[#0d0b0a] hover:border-[#f97316] transition-all">
                           {social}
                        </a>
                     ))}
                  </div>
               </div>

               {/* Info Columns */}
               <div className="md:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-12 mt-8 md:mt-0">

                  {/* Location */}
                  <div>
                     <span className="font-pixel text-[#f97316] text-sm uppercase tracking-[0.3em] mb-6 block">{t.footer.location}</span>
                     <address className="not-italic font-retro text-3xl md:text-4xl leading-tight mb-8">
                        Rudi-Dutschke-Straße 20<br />
                        10969 Berlin<br />
                        <span className="text-xl md:text-2xl mt-4 block text-[#f5f2ed]/70">Tel: 0163 8034967</span>
                     </address>
                     <a href="https://www.google.com/maps/dir/?api=1&destination=Rudi-Dutschke-Straße+20,+10969+Berlin" target="_blank" rel="noopener noreferrer" className="inline-block border-b-2 border-[#f97316] pb-1 font-pixel text-lg uppercase hover:text-[#f97316] transition-colors">
                        {t.footer.route}
                     </a>
                  </div>

                  {/* Hours */}
                  <div>
                     <span className="font-pixel text-[#f97316] text-sm uppercase tracking-[0.3em] mb-6 block">{t.footer.hours_label}</span>
                     <ul className="space-y-4 font-pixel text-xl md:text-2xl uppercase tracking-widest">
                        <li className="flex justify-between border-b border-[#f5f2ed]/10 pb-3">
                           <span className="opacity-60">SO - DO</span>
                           <span>10:00 - 01:00</span>
                        </li>
                        <li className="flex justify-between border-b border-[#f5f2ed]/10 pb-3 text-[#f97316]">
                           <span className="opacity-80">FR - SA</span>
                           <span>10:00 - 03:00</span>
                        </li>
                     </ul>
                     <div className="mt-6 flex items-center space-x-2 opacity-50">
                        <div className="w-2 h-2 bg-[#f97316] rounded-full animate-pulse"></div>
                        <span className="font-pixel text-xs uppercase tracking-widest">{t.footer.kitchen}</span>
                     </div>
                  </div>
               </div>
            </div>

            {/* Bottom Bar */}
            <div className="pt-8 border-t border-[#f5f2ed]/10 flex flex-col md:flex-row justify-between items-center text-center md:text-left space-y-6 md:space-y-0">
               <p className="font-pixel text-xs text-[#f5f2ed]/30 uppercase tracking-[0.2em]">
                  © 2025 MEAT KEBAP BERLIN GMBH
               </p>
               <div className="flex space-x-8 font-pixel text-xs uppercase tracking-widest text-[#f5f2ed]/50">
                  <button onClick={() => setActiveModal('impressum')} className="hover:text-[#f97316] transition-colors uppercase tracking-widest">{t.footer.impressum}</button>
                  <button onClick={() => setActiveModal('privacy')} className="hover:text-[#f97316] transition-colors uppercase tracking-widest">{t.footer.privacy}</button>
               </div>
               <p className="font-pixel text-xs text-[#f5f2ed]/30 uppercase tracking-[0.2em]">
                  EST. 2025
               </p>
            </div>

         </div>

         {/* Legal Modal */}
         <LegalModal
            isOpen={activeModal !== 'none'}
            onClose={() => setActiveModal('none')}
            type={activeModal === 'none' ? 'impressum' : activeModal}
         />
      </footer>
   );
};

export default FooterSection;
