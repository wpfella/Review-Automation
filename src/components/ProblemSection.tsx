import React from 'react';
import { UserCheck, MessageSquare, ShieldCheck, ArrowRight } from 'lucide-react';
import { BrushHighlight } from './BrushHighlight';
import { trackEvent } from '../lib/analytics';

export const ProblemSection: React.FC = () => {
  const scrollToBooking = () => {
    trackEvent('CTA_Click', 'problem_cta_click', 'Automate My Review Requests CTA');
    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-16 md:py-24 bg-[#fffefb]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-amber-900 bg-amber-100 px-3.5 py-1.5 rounded-full inline-block mb-4 border border-amber-300">
            The Review Request Gap
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#404040] tracking-tight leading-tight mb-5">
            Your customers might be happy. <BrushHighlight variant="underline" color="#ffd700">But are they leaving reviews?</BrushHighlight>
          </h2>
          <p className="text-lg sm:text-xl font-bold text-gray-900 leading-relaxed mb-4">
            Most businesses don't have a review problem. They have a <span className="text-amber-800 bg-amber-100 px-2 py-0.5 rounded-md underline decoration-2">review-request problem</span>.
          </p>
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed max-w-2xl mx-auto">
            Your team is busy serving customers. Nobody remembers to ask every customer for a Google review — and even when they do, customers often forget. That means valuable opportunities to build your online reputation are being missed every week.
          </p>
        </div>

        {/* Highlighted Solution Box */}
        <div className="bg-gradient-to-br from-amber-500/10 via-amber-100/50 to-emerald-500/10 border-2 border-amber-300 rounded-3xl p-6 sm:p-10 shadow-md max-w-4xl mx-auto text-center relative overflow-hidden mb-12">
          <div className="w-14 h-14 rounded-2xl bg-[#ffd700] text-gray-900 flex items-center justify-center font-black mx-auto mb-4 shadow-sm">
            <UserCheck className="w-7 h-7 text-gray-900" />
          </div>

          <h3 className="text-2xl sm:text-3xl font-black text-[#404040] mb-3">
            Ask Every Customer. Automatically.
          </h3>

          <p className="text-base sm:text-lg text-gray-800 font-medium leading-relaxed max-w-2xl mx-auto mb-6">
            Review Automation connects your existing business workflow to an automated review-request system. When a customer completes a job, appointment or purchase, they automatically receive a personalised SMS or email asking them to share their experience on Google.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center max-w-2xl mx-auto mb-8 font-black text-xs sm:text-sm text-gray-800">
            <div className="bg-white/90 p-3.5 rounded-xl border border-amber-200 shadow-2xs">
              <span className="text-amber-700 block text-lg mb-0.5">✕</span>
              <span>No Chasing</span>
            </div>
            <div className="bg-white/90 p-3.5 rounded-xl border border-amber-200 shadow-2xs">
              <span className="text-amber-700 block text-lg mb-0.5">✕</span>
              <span>No Spreadsheets</span>
            </div>
            <div className="bg-white/90 p-3.5 rounded-xl border border-amber-200 shadow-2xs">
              <span className="text-amber-700 block text-lg mb-0.5">✕</span>
              <span>No Remembering</span>
            </div>
          </div>

          <button
            onClick={scrollToBooking}
            aria-label="Automate My Review Requests"
            className="cta-gold-btn px-8 py-4 rounded-xl text-base font-black uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer shadow-md group"
          >
            <span>AUTOMATE MY REVIEW REQUESTS</span>
            <ArrowRight className="w-5 h-5 text-black group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
};


