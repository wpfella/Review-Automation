import React, { useState, useEffect } from 'react';
import { Calendar, ArrowRight } from 'lucide-react';
import { trackEvent } from '../lib/analytics';
import { BrushHighlight } from './BrushHighlight';
import { GoogleText } from './GoogleText';

export const Hero: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToBooking = () => {
    trackEvent('CTA_Click', 'hero_cta_click', 'Hero Main CTA (Book Free Setup Call)');
    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative pt-8 pb-12 md:pt-14 md:pb-16 bg-[#fffefb] overflow-hidden">
      {/* Background subtle grid graphic */}
      <div 
        className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none transition-transform duration-75 ease-out"
        style={{ transform: `translateY(${scrollY * 0.15}px)` }}
      />

      {/* Decorative ambient background glows */}
      <div 
        className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-amber-200/20 blur-3xl rounded-full pointer-events-none -z-10 transition-transform duration-75 ease-out"
        style={{ transform: `translate(-50%, ${scrollY * 0.25}px)` }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50/90 border border-amber-200 mb-6">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse"></span>
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-gray-700">
            FOR AUSTRALIAN SERVICE BUSINESSES
          </span>
        </div>

        {/* H1 Headline */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#404040] leading-tight mb-6" style={{ letterSpacing: '-0.02em' }}>
          Build a 5-Star <GoogleText /> Reputation—<BrushHighlight variant="swipe" color="#ffd700">On Autopilot.</BrushHighlight>
        </h1>

        {/* Subheadline */}
        <p className="text-base sm:text-xl text-gray-700 font-medium max-w-3xl mx-auto leading-relaxed mb-8">
          The fully managed, 100% hands-off review infrastructure. Automatically invite satisfied clients to leave 5-star Google reviews while giving every client a direct line to private support.
        </p>

        {/* CTA Area */}
        <div className="flex flex-col items-center justify-center gap-3">
          <button
            id="hero-cta-btn"
            onClick={scrollToBooking}
            aria-label="Book your free 15-minute setup call with Review Automation Australia"
            className="cta-gold-btn px-8 py-4 min-h-[56px] rounded-md text-base sm:text-lg font-black uppercase tracking-wide flex items-center justify-center gap-3 w-full sm:w-auto min-w-[320px] shadow-lg cursor-pointer group"
          >
            <Calendar className="w-5 h-5 text-[#1a1a1a]" />
            <span>Book Your <strong className="font-extrabold text-black underline decoration-2 underline-offset-2">Free</strong> 15-Minute Setup Call</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform text-[#1a1a1a]" />
          </button>

          {/* Micro-copy */}
          <p className="text-sm sm:text-base text-[#404040] font-black max-w-lg text-center leading-snug tracking-wide">
            ACCC & Google Compliant | No Lock-Ins | Cancel Anytime
          </p>
        </div>

      </div>
    </section>
  );
};

