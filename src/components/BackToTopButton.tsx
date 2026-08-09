import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export const BackToTopButton: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // Appear after scrolling past the hero section (~500px)
      if (window.scrollY > 480) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    toggleVisibility();
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-40 bg-[#1a1a1a] hover:bg-black text-[#ffd700] p-3.5 rounded-full shadow-2xl border border-amber-400/40 cursor-pointer transition-all duration-300 hover:scale-110 active:scale-95 group flex items-center justify-center gap-1.5 font-bold text-xs"
    >
      <ArrowUp className="w-5 h-5 text-[#ffd700] group-hover:-translate-y-0.5 transition-transform" />
      <span className="hidden sm:inline-block pr-1 font-bold tracking-tight text-white">Top</span>
    </button>
  );
};
