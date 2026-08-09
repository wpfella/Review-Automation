import React from 'react';
import { CheckSquare, MessageSquareText, ShieldCheck, Clock, ArrowRight } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-[#fffefb] border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200/80 inline-block mb-3">
            Simple 4-Step Infrastructure
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#404040] tracking-tight mb-4">
            We do the heavy lifting. You just collect the stars.
          </h2>
          <p className="text-base sm:text-lg text-[#404040]/90 font-normal leading-relaxed">
            We build, host, and manage the entire infrastructure for you. You don't change a single thing about how you run your business.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          
          {/* Step 1 */}
          <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs relative flex flex-col justify-between hover:border-amber-300 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group cursor-default">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-[#404040] font-extrabold group-hover:bg-amber-100/80 group-hover:scale-110 transition-all duration-300 shadow-xs animate-icon-entrance">
                  <CheckSquare className="w-5 h-5 text-gray-800 group-hover:text-amber-900 transition-colors" />
                </div>
                <span className="text-2xl font-black text-gray-300 group-hover:text-amber-400/80 transition-colors">01</span>
              </div>
              <h3 className="text-lg font-extrabold text-[#404040] mb-2 group-hover:text-black transition-colors">
                Step 1: You Finish the Job.
              </h3>
              <p className="text-sm text-[#404040]/90 leading-relaxed">
                Mark the job complete or the invoice paid in your existing software. That’s it.
              </p>
            </div>
            <div className="mt-6 pt-3 border-t border-gray-100 text-xs sm:text-sm font-semibold text-gray-600 group-hover:text-amber-800 transition-colors">
              Zero extra clicks or new apps to learn
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs relative flex flex-col justify-between hover:border-amber-300 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group cursor-default">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-900 font-extrabold group-hover:bg-amber-200 group-hover:scale-110 transition-all duration-300 shadow-xs animate-icon-entrance" style={{ animationDelay: '150ms' }}>
                  <MessageSquareText className="w-5 h-5 text-amber-800 group-hover:text-amber-950 transition-colors" />
                </div>
                <span className="text-2xl font-black text-gray-300 group-hover:text-amber-400/80 transition-colors">02</span>
              </div>
              <h3 className="text-lg font-extrabold text-[#404040] mb-2 group-hover:text-black transition-colors">
                Step 2: The Smart Request.
              </h3>
              <p className="text-sm text-[#404040]/90 leading-relaxed">
                Our automated engine instantly reaches out to your client via SMS with a polite request.
              </p>
            </div>
            <div className="mt-6 pt-3 border-t border-gray-100 text-xs sm:text-sm font-semibold text-amber-900">
              Sent from dedicated Aussie mobile (+61)
            </div>
          </div>

          {/* Step 3 (Featured Step with Google Maps Logo & Google My Business Logo) */}
          <div className="bg-white rounded-2xl p-6 border-2 border-[#ffd700] shadow-sm relative flex flex-col justify-between hover:shadow-2xl hover:-translate-y-1.5 hover:border-amber-400 transition-all duration-300 group cursor-default">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 group-hover:scale-105 transition-transform duration-300 animate-icon-entrance" style={{ animationDelay: '300ms' }}>
                  <img
                    src="https://storage.googleapis.com/crown_money/Personal/Review%20Automation/Brand%20Logos/Google_Maps_Logo_2020.svg.webp"
                    alt="Google Maps"
                    className="h-8 w-auto object-contain drop-shadow-xs"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                    }}
                  />
                  <img
                    src="https://storage.googleapis.com/crown_money/Personal/Review%20Automation/Brand%20Logos/google-my-business.svg"
                    alt="Google My Business"
                    className="h-7 w-auto object-contain drop-shadow-xs"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                    }}
                  />
                </div>
                <span className="text-2xl font-black text-[#ffd700] group-hover:text-amber-500 transition-colors">03</span>
              </div>

              <h3 className="text-lg font-extrabold text-[#404040] mb-2 flex items-center gap-1.5 group-hover:text-black transition-colors">
                <span>Step 3: The Support Funnel.</span>
              </h3>

              <p className="text-sm text-[#404040]/90 leading-relaxed">
                Every text contains two paths. Thrilled clients go straight to your Google page. Unhappy clients tap a private Support Link to text you directly—giving you the chance to fix it instantly. 100% ACCC & Google Compliant.
              </p>
            </div>
            <div className="mt-6 pt-3 border-t border-amber-200/80 text-xs sm:text-sm font-extrabold text-emerald-900 flex items-center justify-between">
              <span>ACCC & Google Compliant</span>
              <ShieldCheck className="w-4 h-4 text-emerald-600 group-hover:scale-125 transition-transform" />
            </div>
          </div>

          {/* Step 4 */}
          <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs relative flex flex-col justify-between hover:border-amber-300 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group cursor-default">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-gray-800 font-extrabold group-hover:bg-amber-100/80 group-hover:scale-110 transition-all duration-300 shadow-xs animate-icon-entrance" style={{ animationDelay: '450ms' }}>
                  <Clock className="w-5 h-5 text-gray-700 group-hover:text-amber-900 transition-colors" />
                </div>
                <span className="text-2xl font-black text-gray-300 group-hover:text-amber-400/80 transition-colors">04</span>
              </div>
              <h3 className="text-lg font-extrabold text-[#404040] mb-2 group-hover:text-black transition-colors">
                Step 4: The Polite Follow-Up.
              </h3>
              <p className="text-sm text-[#404040]/90 leading-relaxed">
                If a happy client forgets, our system sends a gentle, automated reminder a few days later.
              </p>
            </div>
            <div className="mt-6 pt-3 border-t border-gray-100 text-xs sm:text-sm font-semibold text-gray-600 group-hover:text-amber-800 transition-colors">
              Recovers 35%+ of busy client reviews
            </div>
          </div>

        </div>

        {/* Visual summary callout */}
        <div className="mt-12 bg-amber-50/70 border border-amber-200/90 rounded-2xl p-6 sm:p-8 text-center max-w-3xl mx-auto">
          <p className="text-lg font-bold text-[#404040] mb-3">
            Result: 5x More 5-Star Public Google Reviews & Zero Public Complaints
          </p>
          <p className="text-sm text-gray-600">
            You build an insurmountable review lead over your local competitors while keeping complete control of your customer satisfaction.
          </p>
        </div>

      </div>
    </section>
  );
};
