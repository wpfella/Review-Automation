import React from 'react';
import { CheckSquare, Zap, MessageSquare, Star, TrendingUp, ArrowRight, ChevronRight, ShieldCheck } from 'lucide-react';
import { trackEvent } from '../lib/analytics';

export const HowItWorks: React.FC = () => {
  const scrollToBooking = () => {
    trackEvent('CTA_Click', 'how_it_works_cta_click', 'How It Works Section CTA');
    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const steps = [
    {
      num: '01',
      title: 'Customer Completes Job',
      desc: 'A job is marked complete, an appointment finishes or invoice is paid in your existing software.',
      icon: CheckSquare,
      badge: 'Zero Extra Clicks',
      accent: 'amber',
    },
    {
      num: '02',
      title: 'System Detects Event',
      desc: 'Review Automation automatically triggers the review request sequence in the background.',
      icon: Zap,
      badge: 'Instant & Automatic',
      accent: 'amber',
    },
    {
      num: '03',
      title: 'Customer Receives SMS',
      desc: 'Personalised SMS or email delivered with a direct 1-tap Google review link.',
      icon: MessageSquare,
      badge: 'Dedicated Mobile',
      smsPreview: true,
      accent: 'amber',
    },
    {
      num: '04',
      title: 'Shares Genuine Feedback',
      desc: 'The customer taps the link and easily leaves a genuine review on your Google Business Profile.',
      icon: Star,
      badge: 'ACCC & Google Compliant',
      accent: 'amber',
    },
    {
      num: '05',
      title: 'Your Reputation Grows',
      desc: 'Fresh 5-star Google reviews collect automatically, building search trust and attracting new clients.',
      icon: TrendingUp,
      badge: 'Consistent Growth',
      accent: 'emerald',
    },
  ];

  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-[#fffefb] border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-900 bg-amber-100 px-3 py-1 rounded-full border border-amber-300 inline-block mb-3">
            5-STEP AUTOMATION SEQUENCE
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#404040] tracking-tight mb-4 leading-tight">
            From completed customer to Google review — automatically.
          </h2>
          <p className="text-base sm:text-lg text-gray-700 font-medium leading-relaxed">
            We connect your existing business workflow to an automated review-request engine. Here is how the seamless sequence works:
          </p>
        </div>

        {/* 5 Steps Visual Sequence Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 relative mb-12">
          {steps.map((step, idx) => {
            const IconComponent = step.icon;
            const isLast = idx === steps.length - 1;
            return (
              <div key={step.num} className="relative flex flex-col">
                {/* Step Card */}
                <div className={`bg-white rounded-2xl p-5 border-2 ${isLast ? 'border-emerald-400 bg-emerald-50/20' : 'border-amber-200/90'} shadow-xs flex-1 flex flex-col justify-between hover:border-amber-400 hover:shadow-lg transition-all duration-300 group`}>
                  <div>
                    {/* Top row */}
                    <div className="flex items-center justify-between mb-3">
                      <div className={`w-10 h-10 rounded-xl ${isLast ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-900'} flex items-center justify-center font-black shadow-2xs group-hover:scale-110 transition-transform`}>
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <span className={`text-2xl font-black ${isLast ? 'text-emerald-500' : 'text-amber-400'}`}>
                        {step.num}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-black text-[#404040] mb-2 leading-snug group-hover:text-black">
                      {step.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed mb-3">
                      {step.desc}
                    </p>

                    {/* Optional SMS Preview inside Step 3 */}
                    {step.smsPreview && (
                      <div className="my-2 bg-amber-50/90 p-3 rounded-xl border border-amber-200 text-[11px] font-sans text-gray-800 space-y-1 shadow-2xs">
                        <p className="font-semibold text-amber-950">
                          💬 "Hi Sarah, thanks for choosing ABC Plumbing! We'd love to hear about your experience:"
                        </p>
                        <p className="text-amber-800 font-extrabold underline cursor-pointer">
                          [Leave us a Google Review]
                        </p>
                      </div>
                    )}
                  </div>

                  <div className={`mt-4 pt-2.5 border-t ${isLast ? 'border-emerald-200 text-emerald-800' : 'border-amber-100 text-amber-900'} text-[11px] font-black uppercase tracking-wider flex items-center gap-1.5`}>
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{step.badge}</span>
                  </div>
                </div>

                {/* Arrow indicator between steps for larger screens */}
                {!isLast && (
                  <div className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-20 w-6 h-6 rounded-full bg-amber-400 text-gray-900 items-center justify-center shadow-xs">
                    <ChevronRight className="w-4 h-4 font-black" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Action Button */}
        <div className="text-center">
          <button
            onClick={scrollToBooking}
            aria-label="Start Automating Review Requests For $0 Setup"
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


