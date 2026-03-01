import React from 'react';
import { LANDING_TITLE } from '../constants';
import { ArrowRight } from 'lucide-react';

interface LandingProps {
  onStart: () => void;
}

const Landing: React.FC<LandingProps> = ({ onStart }) => {
  return (
    <div className="h-screen w-full relative overflow-hidden flex flex-col items-center justify-center bg-paper">
      
      {/* Dynamic Mesh Gradient Background */}
      <div className="absolute inset-0 w-full h-full opacity-30 animate-gradient-x bg-gradient-to-r from-rose-100 via-orange-100 to-indigo-100 scale-150 blur-3xl" />
      
      {/* Large Abstract Shapes */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-200/40 rounded-full blur-[128px] animate-float mix-blend-multiply" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-200/40 rounded-full blur-[128px] animate-float-fast mix-blend-multiply" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-3xl max-h-3xl bg-gradient-to-t from-transparent via-white/50 to-transparent opacity-50 pointer-events-none" />

      <main className="z-10 relative w-full h-full flex flex-col items-center justify-center px-6">
        
        {/* Massive Typography Layout */}
        <div className="relative text-center mb-16 md:mb-24">
          <div className="flex flex-col items-center leading-[0.85]">
            <h1 className="font-serif font-black text-[15vw] md:text-[12vw] text-transparent bg-clip-text bg-gradient-to-b from-ink to-ink/70 animate-slide-up tracking-tighter select-none">
              黄金
            </h1>
            <h1 className="font-serif font-black text-[15vw] md:text-[12vw] text-transparent bg-clip-text bg-gradient-to-b from-ink/90 to-ink/60 animate-slide-up tracking-tighter select-none" style={{ animationDelay: '0.1s' }}>
              时代
            </h1>
          </div>
          
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full pointer-events-none mix-blend-overlay">
             <span className="font-display italic text-[18vw] md:text-[14vw] text-gold/20 font-light animate-pulse-slow tracking-tighter">
               Golden Age
             </span>
          </div>
        </div>

        {/* Quote */}
        <p className="font-serif text-lg md:text-xl lg:text-2xl text-ink/60 max-w-md md:max-w-xl text-center leading-loose animate-slide-up-delayed tracking-widest mix-blend-multiply">
          <span className="block mb-2 text-gold">“</span>
          {LANDING_TITLE}
        </p>

        {/* CTA Button */}
        <div className="absolute bottom-12 md:bottom-16 animate-fade-in opacity-0" style={{ animationDelay: '1.2s', animationFillMode: 'forwards' }}>
          <button 
            onClick={onStart}
            className="group relative overflow-hidden rounded-full px-10 py-5 bg-ink text-paper shadow-2xl hover:shadow-xl transition-all duration-500 hover:scale-105"
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
            <span className="relative z-10 font-sans tracking-[0.3em] text-xs uppercase font-bold flex items-center gap-4">
              Start Journey
              <ArrowRight className="w-4 h-4 text-gold group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </div>
      </main>

      {/* Decorative Vertical Line */}
      <div className="absolute left-8 md:left-16 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-ink/10 to-transparent" />
      <div className="absolute right-8 md:right-16 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-ink/10 to-transparent" />
    </div>
  );
};

export default Landing;