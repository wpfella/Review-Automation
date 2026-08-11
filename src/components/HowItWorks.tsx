import React from 'react';
import { CheckSquare, MessageSquareText, Star, TrendingUp, ShieldCheck, ArrowRight } from 'lucide-react';
import { trackEvent } from '../lib/analytics';

export const HowItWorks: React.FC = () => {
  const scrollToBooking = () => {
    trackEvent('CTA_Click', 'how_it_works_cta_click', 'How It Works Section CTA');
    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-[#fffefb] border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-900 bg-amber-100 px-3 py-1 rounded-full border border-amber-300 inline-block mb-3">
            HOW IT WORKS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#404040] tracking-tight mb-4 leading-tight">
            From completed customer to Google review — automatically.
          </h2>
          <p className="text-base sm:text-lg text-gray-700 font-medium leading-relaxed">
            We connect your existing business workflow to an automated review-request system. No chasing. No spreadsheets. No remembering.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative mb-12">
          
          {/* Step 1 */}
          <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs relative flex flex-col justify-between hover:border-amber-300 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group cursor-default">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-[#404040] font-extrabold group-hover:scale-110 transition-all duration-300 shadow-xs">
                  <CheckSquare className="w-5 h-5 text-amber-900" />
                </div>
                <span className="text-2xl font-black text-gray-300 group-hover:text-amber-500 transition-colors">01</span>
              </div>
              <h3 className="text-lg font-extrabold text-[#404040] mb-2 group-hover:text-black transition-colors">
                Customer completes their service
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed font-medium">
                A job is completed, an appointment finishes or a customer makes a purchase in your existing software.
              </p>
            </div>
            <div className="mt-6 pt-3 border-t border-gray-100 text-xs font-semibold text-gray-500">
              Zero extra admin work
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs relative flex flex-col justify-between hover:border-amber-300 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group cursor-default">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-900 font-extrabold group-hover:scale-110 transition-all duration-300 shadow-xs">
                  <MessageSquareText className="w-5 h-5 text-amber-900" />
                </div>
                <span className="text-2xl font-black text-gray-300 group-hover:text-amber-500 transition-colors">02</span>
              </div>
              <h3 className="text-lg font-extrabold text-[#404040] mb-2 group-hover:text-black transition-colors">
                Review request is sent
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed font-medium">
                Your customer receives a personalised SMS or email with a simple link to leave a Google review.
              </p>
            </div>
            <div className="mt-6 pt-3 border-t border-gray-100 text-xs font-semibold text-amber-800">
              Personalised & timely
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-white rounded-2xl p-6 border-2 border-[#ffd700] shadow-sm relative flex flex-col justify-between hover:shadow-2xl hover:-translate-y-1.5 hover:border-amber-400 transition-all duration-300 group cursor-default">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-900 font-extrabold group-hover:scale-110 transition-all duration-300 shadow-xs">
                  <Star className="w-5 h-5 text-amber-900" />
                </div>
                <span className="text-2xl font-black text-[#ffd700] group-hover:text-amber-500 transition-colors">03</span>
              </div>

              <h3 className="text-lg font-extrabold text-[#404040] mb-2 group-hover:text-black transition-colors">
                Customer shares their experience
              </h3>

              <p className="text-sm text-gray-600 leading-relaxed font-medium">
                The customer decides whether to leave a review and what to say with a direct 1-tap Google path.
              </p>
            </div>
            <div className="mt-6 pt-3 border-t border-amber-200/80 text-xs font-extrabold text-emerald-800 flex items-center justify-between">
              <span>Genuine feedback</span>
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
            </div>
          </div>

          {/* Step 4 */}
          <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs relative flex flex-col justify-between hover:border-amber-300 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group cursor-default">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-gray-800 font-extrabold group-hover:scale-110 transition-all duration-300 shadow-xs">
                  <TrendingUp className="w-5 h-5 text-amber-900" />
                </div>
                <span className="text-2xl font-black text-gray-300 group-hover:text-amber-500 transition-colors">04</span>
              </div>
              <h3 className="text-lg font-extrabold text-[#404040] mb-2 group-hover:text-black transition-colors">
                Your reputation grows
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed font-medium">
                New genuine customer reviews appear on your Google Business Profile, helping future clients trust your service.
              </p>
            </div>
            <div className="mt-6 pt-3 border-t border-gray-100 text-xs font-semibold text-emerald-800">
              Consistent 5-star momentum
            </div>
          </div>

        </div>

        {/* Action Button */}
        <div className="text-center">
          <button
            onClick={scrollToBooking}
            aria-label="Start Automating Review Requests"
            className="cta-gold-btn px-8 py-4 rounded-xl text-base font-black uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer shadow-md group"
          >
            <span>START AUTOMATING REVIEW REQUESTS FOR $0</span>
            <ArrowRight className="w-5 h-5 text-black group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
};

