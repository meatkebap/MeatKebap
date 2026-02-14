
import React from 'react';
import Ticker from './components/Ticker.tsx';
import Hero from './components/Hero.tsx';
import GallerySection from './components/GallerySection.tsx';
import MenuCTASection from './components/MenuCTASection.tsx';
import ValuesSection from './components/ValuesSection.tsx';
import ReviewSection from './components/ReviewSection.tsx';
import FooterSection from './components/FooterSection.tsx';
import FloatingNavbar from './components/FloatingNavbar.tsx';
import CookieBanner from './components/CookieBanner.tsx';
import { LanguageProvider } from './context/LanguageContext.tsx';

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <div className="relative min-h-screen bg-[#0d0b0a] selection:bg-[#f97316] selection:text-white">
        <Ticker />
        <div id="home"><Hero /></div>
        <div id="gallery"><GallerySection /></div>
        <div id="menu"><MenuCTASection /></div>
        <div id="values"><ValuesSection /></div>
        <div id="reviews"><ReviewSection /></div>
        <div id="contact"><FooterSection /></div>
        <FloatingNavbar />
        <div className="pointer-events-none fixed inset-0 z-[100] opacity-[0.03] mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <CookieBanner />
      </div>
    </LanguageProvider>
  );
};

export default App;
