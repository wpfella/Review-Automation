import React, { useState, useEffect } from 'react';
import { ArrowRight, Check } from 'lucide-react';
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
    trackEvent('CTA_Click', 'hero_cta_click', 'Hero Primary CTA (Get Started for $0)');
    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToHowItWorks = () => {
    trackEvent('CTA_Click', 'hero_secondary_cta_click', 'Hero Secondary CTA (See How It Works)');
    const el = document.getElementById('how-it-works');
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
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50/90 border border-amber-200/90 mb-6 shadow-2xs">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse"></span>
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-amber-950">
            AUSTRALIAN BUSINESSES • AUTOMATED REVIEW REQUESTS
          </span>
        </div>

        {/* H1 Headline */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#404040] leading-tight mb-6" style={{ letterSpacing: '-0.02em' }}>
          Get More Genuine <GoogleText /> Reviews — <BrushHighlight variant="swipe" color="#ffd700">Without Chasing Customers</BrushHighlight>
        </h1>

        {/* Subheadline */}
        <p className="text-base sm:text-xl text-gray-700 font-medium max-w-3xl mx-auto leading-relaxed mb-6">
          Turn completed jobs, appointments and purchases into automated Google review requests — so your team doesn't have to remember to ask.
        </p>

        {/* Highlighted Pricing Strip Above Fold */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-4 px-5 py-2.5 rounded-2xl bg-amber-100/90 border border-amber-300 text-amber-950 text-xs sm:text-base font-extrabold mb-8 shadow-xs">
          <span className="text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-lg border border-emerald-300 font-black">$0 Setup</span>
          <span className="text-amber-300 font-bold">•</span>
          <span>$110/week incl. GST</span>
          <span className="text-amber-300 font-bold">•</span>
          <span className="text-amber-900 font-bold">Cancel Anytime</span>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <button
            id="hero-cta-btn"
            onClick={scrollToBooking}
            aria-label="Get Started For $0 Setup"
            className="cta-gold-btn px-8 py-4 min-h-[56px] rounded-xl text-base sm:text-lg font-black uppercase tracking-wide flex items-center justify-center gap-3 w-full sm:w-auto min-w-[280px] shadow-lg cursor-pointer group"
          >
            <span>GET STARTED FOR $0</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform text-[#1a1a1a]" />
          </button>

          <button
            onClick={scrollToHowItWorks}
            aria-label="See how Review Automation works"
            className="px-8 py-4 min-h-[56px] rounded-xl text-base sm:text-lg font-bold bg-white text-gray-800 hover:bg-gray-50 border-2 border-gray-300 hover:border-gray-400 flex items-center justify-center gap-2 w-full sm:w-auto min-w-[220px] transition-all cursor-pointer shadow-2xs"
          >
            <span>See How It Works</span>
          </button>
        </div>

        {/* Trust bullet line underneath */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-extrabold text-gray-700">
          <span className="flex items-center gap-1.5">
            <Check className="w-4 h-4 text-emerald-600 shrink-0" /> Automated SMS & email
          </span>
          <span className="flex items-center gap-1.5">
            <Check className="w-4 h-4 text-emerald-600 shrink-0" /> Direct Google review link
          </span>
          <span className="flex items-center gap-1.5">
            <Check className="w-4 h-4 text-emerald-600 shrink-0" /> Works with your software
          </span>
          <span className="flex items-center gap-1.5">
            <Check className="w-4 h-4 text-emerald-600 shrink-0" /> No long-term contract
          </span>
        </div>

      </div>
    </section>
  );
};


