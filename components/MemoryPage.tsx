
import React, { useMemo } from 'react';
import { MemoryItem } from '../types';
import { ArrowRight, ArrowLeft, PenLine } from 'lucide-react';

interface MemoryPageProps {
  data: MemoryItem;
  onNext: () => void;
  onPrev: () => void;
  onSkip: () => void;
  isFirst: boolean;
  isLast: boolean;
  direction: 'next' | 'prev' | null;
}

const MemoryPage: React.FC<MemoryPageProps> = ({ data, onNext, onPrev, onSkip, isFirst, isLast, direction }) => {
  
  // Determine visual theme based on age (Subtle shifts, not drastic changes)
  const theme = useMemo(() => {
    if (data.age <= 7) return 'childhood'; 
    if (data.age <= 14) return 'adolescence'; 
    return 'youth'; 
  }, [data.age]);

  // Refined colors - lighter, more pastel, more "paper-like"
  const styles = {
    childhood: {
      bg: "bg-[#f4f9f4]", // Very pale mint paper
      accent: "text-emerald-900/5",
      blobColor: "bg-emerald-200/30",
      textColor: "text-stone-800",
      lineColor: "bg-emerald-900/20"
    },
    adolescence: {
      bg: "bg-[#f4f7fa]", // Very pale blue paper
      accent: "text-blue-900/5",
      blobColor: "bg-blue-200/30",
      textColor: "text-stone-800",
      lineColor: "bg-blue-900/20"
    },
    youth: {
      bg: "bg-[#faf5f3]", // Very pale warm paper
      accent: "text-rose-900/5",
      blobColor: "bg-orange-200/30",
      textColor: "text-stone-800",
      lineColor: "bg-rose-900/20"
    }
  }[theme];

  // Animation Logic
  const animationClass = useMemo(() => {
    if (direction === 'next') return 'animate-page-settle-next';
    if (direction === 'prev') return 'animate-page-settle-prev';
    return 'animate-fade-in';
  }, [direction]);

  return (
    <div className="h-screen w-full bg-[#e5e2dd] relative overflow-hidden flex items-center justify-center p-0 md:p-4 lg:p-8">
      
      {/* The Page Container - Adds depth to the book */}
      <div className={`w-full h-full max-w-[1600px] relative flex shadow-2xl ${animationClass} origin-center overflow-hidden bg-white rounded-sm md:rounded-md`}>
        
        {/* --- Decorative Binding/Stitch (The "Book" Feel) --- */}
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-24 bg-[#f0efeb] border-r border-stone-200/60 z-20 flex flex-col items-center justify-center gap-32 hidden md:flex shadow-inner">
            {/* Stitch Marks */}
            <div className="w-px h-full border-r border-dashed border-stone-300 absolute left-1/2 -translate-x-1/2" />
            <div className="w-3 h-3 rounded-full border border-stone-400 bg-[#e5e2dd] z-10" />
            <div className="w-3 h-3 rounded-full border border-stone-400 bg-[#e5e2dd] z-10" />
            <div className="w-3 h-3 rounded-full border border-stone-400 bg-[#e5e2dd] z-10" />
        </div>

        {/* --- The Actual Paper Page --- */}
        <div className={`flex-1 relative overflow-hidden ${styles.bg} transition-colors duration-1000`}>
          
            {/* Glossy Sheen (The light sweeping across the page) */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent z-30 pointer-events-none animate-sheen-soft" />

            {/* Ambient Blobs - Softer and larger */}
            <div className={`absolute top-[-10%] right-[-10%] w-[80vh] h-[80vh] rounded-full blur-[120px] opacity-60 animate-float ${styles.blobColor}`} />
            <div className={`absolute bottom-[-10%] left-[0%] w-[60vh] h-[60vh] rounded-full blur-[100px] opacity-50 animate-float-fast ${styles.blobColor}`} style={{ animationDelay: '3s' }} />

            {/* Skip Button */}
            <button 
                onClick={onSkip}
                className="absolute top-8 right-8 z-40 opacity-80 hover:opacity-100 transition-opacity duration-500 flex items-center gap-2 text-stone-500 hover:text-gold"
            >
                <span className="font-serif text-xs tracking-widest">GUESTBOOK</span>
                <PenLine size={16} />
            </button>

            {/* --- Content Layer --- */}
            <div className="relative z-10 w-full h-full flex flex-col md:pl-32 pt-16 pb-16 px-8 md:pr-16">
                
                {/* Header: Age & Title */}
                <div className={`flex justify-between items-start ${direction ? 'animate-content-reveal' : ''}`}>
                    <div className="flex flex-col">
                        <div className="flex items-baseline gap-3">
                             {data.isToday ? (
                                <span className="font-serif text-6xl text-stone-800 font-bold tracking-widest">
                                    今天
                                </span>
                             ) : (
                                <span className="font-display font-bold text-8xl md:text-9xl text-stone-900/80 leading-[0.8]">
                                    {data.age}
                                </span>
                             )}
                             {!data.isToday && <span className="font-serif text-stone-400 italic text-lg">岁 / years old</span>}
                        </div>
                        <div className={`h-1 w-24 mt-6 ${styles.lineColor}`} />
                    </div>
                    
                    {/* Background Big Number for visuals */}
                    <div className="absolute right-0 top-20 text-[400px] leading-none font-display font-black text-stone-900/5 select-none pointer-events-none -z-10 hidden lg:block">
                        {data.age}
                    </div>
                </div>

                {/* Middle: The Memory Text */}
                <div className={`flex-1 flex flex-col justify-center max-w-5xl ${direction ? 'animate-content-reveal' : ''}`} style={{ animationDelay: '0.1s' }}>
                     <div className="relative">
                        {/* Left Quote Decoration */}
                        <span className="absolute -left-8 -top-8 text-6xl font-serif text-stone-300 select-none">“</span>
                        
                        <h2 className={`font-serif text-3xl md:text-5xl leading-relaxed md:leading-relaxed tracking-wide text-stone-800 font-light`}>
                            {data.text}
                        </h2>
                        
                        {data.isToday && (
                            <div className="mt-8 font-calligraphy text-3xl text-gold/80">
                                —— 王小波《黄金时代》
                            </div>
                        )}
                     </div>
                </div>

                {/* Footer: Navigation */}
                <div className={`flex items-center justify-between mt-auto ${direction ? 'animate-content-reveal' : ''}`} style={{ animationDelay: '0.2s' }}>
                    
                    {/* Progress Line */}
                    <div className="hidden md:flex flex-1 max-w-xs items-center gap-1 h-1">
                        <div className="h-px bg-stone-300 flex-1 transition-all duration-1000 origin-left" style={{ transform: `scaleX(${data.age / 21})`}} />
                        <span className="text-xs font-sans text-stone-400 tabular-nums">
                             {data.age} / 21
                        </span>
                    </div>

                    <div className="flex items-center gap-4 md:gap-8 ml-auto">
                        <button 
                            onClick={onPrev}
                            disabled={isFirst}
                            className={`group relative px-6 py-3 rounded-full overflow-hidden transition-all duration-500
                                ${isFirst ? 'opacity-0 pointer-events-none' : 'hover:bg-stone-200/50'}
                            `}
                        >
                            <div className="flex items-center gap-3 text-stone-500 group-hover:text-stone-800">
                                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                                <span className="font-sans text-xs tracking-[0.2em] uppercase">Prev</span>
                            </div>
                        </button>

                        <button 
                            onClick={onNext}
                            className="group relative px-8 py-4 bg-stone-900 text-white rounded-full overflow-hidden shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-500"
                        >
                             <div className="absolute inset-0 bg-stone-800 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                             <div className="relative flex items-center gap-4">
                                <span className="font-sans text-xs tracking-[0.2em] uppercase font-bold">
                                    {isLast ? 'Write Message' : 'Next Chapter'}
                                </span>
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-gold" />
                             </div>
                        </button>
                    </div>
                </div>

            </div>
        </div>
      </div>
    </div>
  );
};

export default MemoryPage;
