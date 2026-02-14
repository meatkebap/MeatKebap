
import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext.tsx';

interface LegalModalProps {
    isOpen: boolean;
    onClose: () => void;
    type: 'impressum' | 'privacy';
}

const LegalModal: React.FC<LegalModalProps> = ({ isOpen, onClose, type }) => {
    const { t } = useLanguage();
    const [isRendered, setIsRendered] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setIsRendered(true);
            document.body.style.overflow = 'hidden';
        } else {
            const timer = setTimeout(() => setIsRendered(false), 500);
            document.body.style.overflow = 'unset';
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    if (!isRendered) return null;

    return (
        <>
            {/* Backdrop */}
            <div
                className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
                onClick={onClose}
            />

            {/* Modal - Bottom Sheet Style */}
            <div
                className={`fixed bottom-0 left-0 right-0 z-[101] bg-[#1a1816] border-t border-[#f5f2ed]/10 rounded-t-[2rem] shadow-[0_-10px_40px_rgba(0,0,0,0.5)] transform transition-transform duration-500 ease-out flex flex-col max-h-[85vh] md:max-h-[70vh] ${isOpen ? 'translate-y-0' : 'translate-y-full'}`}
            >
                {/* Handle for resizing indication */}
                <div className="w-full flex justify-center pt-4 pb-2" onClick={onClose}>
                    <div className="w-16 h-1.5 bg-[#f5f2ed]/20 rounded-full"></div>
                </div>

                {/* Content Container */}
                <div className="flex-1 overflow-y-auto px-6 md:px-12 pb-12 pt-4 custom-scrollbar">

                    <div className="flex justify-between items-center mb-10 sticky top-0 bg-[#1a1816]/95 backdrop-blur-md py-4 border-b border-[#f5f2ed]/5">
                        <h2 className="font-retro text-3xl md:text-5xl text-[#f97316]">
                            {type === 'impressum' ? t.legal.modal_title_impressum : t.legal.modal_title_privacy}
                        </h2>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-[#f5f2ed]/10 rounded-full transition-colors"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#f5f2ed]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    <div className="text-[#f5f2ed]/80 font-pixel text-sm md:text-base leading-relaxed space-y-8 max-w-3xl mx-auto">

                        {type === 'impressum' && (
                            <>
                                <div className="space-y-2">
                                    <h3 className="text-[#f97316] text-xs uppercase tracking-widest mb-1">{t.legal.imprint_content.name_label}</h3>
                                    <p className="font-bold text-xl text-[#f5f2ed]">{t.legal.imprint_content.name_value}</p>
                                </div>

                                <div className="space-y-2">
                                    <h3 className="text-[#f97316] text-xs uppercase tracking-widest mb-1">{t.legal.imprint_content.address_label}</h3>
                                    <p>{t.legal.imprint_content.address_value_1}<br />{t.legal.imprint_content.address_value_2}</p>
                                </div>

                                <div className="space-y-2">
                                    <h3 className="text-[#f97316] text-xs uppercase tracking-widest mb-1">{t.legal.imprint_content.contact_label}</h3>
                                    <p>{t.legal.imprint_content.phone_label}: {t.legal.imprint_content.phone_value}</p>
                                    <p>{t.legal.imprint_content.email_label}: {t.legal.imprint_content.email_value}</p>
                                </div>

                                <div className="space-y-2">
                                    <h3 className="text-[#f97316] text-xs uppercase tracking-widest mb-1">{t.legal.imprint_content.vat_label}</h3>
                                    <p>{t.legal.imprint_content.vat_value}</p>
                                </div>

                                <div className="pt-4 border-t border-[#f5f2ed]/10">
                                    <p className="text-xs opacity-50">{t.legal.imprint_content.disclaimer}</p>
                                </div>
                            </>
                        )}

                        {type === 'privacy' && (
                            <>
                                <p>{t.legal.privacy_content.intro}</p>

                                <div className="bg-[#f5f2ed]/5 p-6 rounded-lg border border-[#f5f2ed]/5">
                                    <h3 className="text-[#f97316] font-bold mb-2 uppercase tracking-wide">Datenerfassung</h3>
                                    <p>{t.legal.privacy_content.data_collection}</p>
                                </div>

                                <div className="bg-[#f5f2ed]/5 p-6 rounded-lg border border-[#f5f2ed]/5">
                                    <h3 className="text-[#f97316] font-bold mb-2 uppercase tracking-wide">Analytics & Tools</h3>
                                    <p>{t.legal.privacy_content.analytics}</p>
                                </div>

                                <div className="bg-[#f5f2ed]/5 p-6 rounded-lg border border-[#f5f2ed]/5">
                                    <h3 className="text-[#f97316] font-bold mb-2 uppercase tracking-wide">Kontakt</h3>
                                    <p>{t.legal.privacy_content.contact}</p>
                                </div>
                            </>
                        )}

                    </div>
                </div>
            </div>
        </>
    );
};

export default LegalModal;
