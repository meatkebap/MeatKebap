
import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext.tsx';

const CookieBanner: React.FC = () => {
    const { t } = useLanguage();
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem('cookie-consent');
        if (!consent) {
            // Small delay for smooth entrance after load
            setTimeout(() => setIsVisible(true), 1500);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem('cookie-consent', 'accepted');
        setIsVisible(false);
    };

    const handleDecline = () => {
        localStorage.setItem('cookie-consent', 'necessary');
        setIsVisible(false);
    };

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-[90] max-w-[calc(100vw-2rem)] w-auto md:max-w-sm animate-fade-in-up">
            <div className="bg-[#1a1816]/90 backdrop-blur-xl border border-[#f5f2ed]/10 p-5 rounded-2xl shadow-2xl flex flex-col gap-4 relative overflow-hidden group">

                {/* Decorative Glow */}
                <div className="absolute -top-10 -right-10 w-20 h-20 bg-[#f97316]/20 blur-[40px] rounded-full group-hover:bg-[#f97316]/30 transition-all duration-700"></div>

                <div className="flex items-start gap-3 relative z-10">
                    <span className="text-2xl">🍪</span>
                    <p className="font-pixel text-xs md:text-sm text-[#f5f2ed] leading-relaxed pt-1">
                        {t.legal.cookie_banner.text}
                    </p>
                </div>

                <div className="flex gap-2 justify-end relative z-10">
                    <button
                        onClick={handleDecline}
                        className="px-3 py-2 rounded-lg text-[10px] md:text-xs font-pixel uppercase tracking-widest text-[#f5f2ed]/60 hover:text-[#f5f2ed] hover:bg-[#f5f2ed]/5 transition-all"
                    >
                        {t.legal.cookie_banner.decline}
                    </button>
                    <button
                        onClick={handleAccept}
                        className="bg-[#f97316] text-[#0d0b0a] px-4 py-2 rounded-lg text-[10px] md:text-xs font-bold font-pixel uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-lg hover:shadow-[#f97316]/20"
                    >
                        {t.legal.cookie_banner.accept}
                    </button>
                </div>

            </div>
        </div>
    );
};

export default CookieBanner;
