import React from 'react';
import { ShieldCheck, Check, X, ArrowRight, Lock } from 'lucide-react';
import { trackEvent } from '../lib/analytics';
import { BrushHighlight } from './BrushHighlight';

export const ComplianceSection: React.FC = () => {
  const scrollToBooking = () => {
    trackEvent('CTA_Click', 'compliance_cta_click', 'Compliance Section CTA');
    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const whatWeDontDo = [
    { title: 'No Fake or Bought Reviews', desc: 'We never generate, buy, or post fake reviews. Every review comes from a real customer who completed a transaction with your business.' },
    { title: 'No Incentivised Reviews', desc: 'We do not offer gifts, discounts, or cash incentives to customers for leaving positive reviews, strictly adhering to ACCC principles.' },
    { title: 'No Review Gating or Hiding', desc: 'We never block or mechanically filter negative feedback. Every genuine customer receives an open, honest way to share their experience.' },
    { title: 'No Artificial Guarantees', desc: 'We do not promise inflated star ratings. We guarantee a consistent, automated review request workflow for every real customer.' },
  ];

  const whatWeDo = [
    { title: 'Consistently Ask Every Customer', desc: 'Automatically send timely, polite review requests via SMS and email after a service is finished so happy clients don\'t forget.' },
    { title: 'Provide 1-Tap Direct Google Links', desc: 'Give your customers a direct link straight to your official Google Business Profile review dialog without confusing steps.' },
    { title: 'Direct Customer Communication Line', desc: 'Provide customers with a direct private communication channel to reach management if they have questions or concerns.' },
    { title: 'Automate Admin Work on Autopilot', desc: 'Save your team hours of manual follow-up work while building a genuine, resilient 5-star reputation in your local market.' },
  ];

  return (
    <section id="compliance" className="py-16 md:py-24 bg-[#fffefb] border-t border-gray-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-950 text-xs font-black uppercase tracking-widest border border-emerald-300 mb-3">
            <ShieldCheck className="w-4 h-4 text-emerald-700" />
            <span>ACCC & GOOGLE POLICY COMPLIANT</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#404040] tracking-tight mb-4 leading-tight">
            Genuine reviews. <BrushHighlight variant="underline" color="#ffd700">No manipulation.</BrushHighlight>
          </h2>

          <p className="text-base sm:text-lg text-gray-700 font-medium leading-relaxed">
            We believe the best reputation comes from real customers sharing real experiences. Review Automation is built to automate the ask — so your happy clients never forget to leave a review.
          </p>
        </div>

        {/* 2 Comparison Columns: What We Don't Do vs What We Do */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          
          {/* Column 1: What We DON'T Do */}
          <div className="bg-red-50/40 rounded-3xl p-6 sm:p-8 border-2 border-red-200/80 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-red-200">
                <div className="w-10 h-10 rounded-xl bg-red-100 text-red-700 flex items-center justify-center font-black shrink-0">
                  <X className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-red-950">
                    What We DON'T Do
                  </h3>
                  <span className="text-xs font-extrabold text-red-700 uppercase tracking-wider">
                    Zero Artificial Shortcuts
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                {whatWeDontDo.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 bg-white/90 p-4 rounded-2xl border border-red-100 shadow-2xs">
                    <div className="w-6 h-6 rounded-full bg-red-100 text-red-700 flex items-center justify-center font-black shrink-0 mt-0.5">
                      <X className="w-3.5 h-3.5 text-red-600" />
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-gray-900 mb-0.5">{item.title}</h4>
                      <p className="text-xs text-gray-600 leading-relaxed font-medium">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-red-200/60 text-xs font-bold text-red-800 flex items-center gap-2">
              <Lock className="w-4 h-4 text-red-600 shrink-0" />
              <span>Protects your Google Business Profile from penalties or removal</span>
            </div>
          </div>

          {/* Column 2: What We DO */}
          <div className="bg-emerald-50/40 rounded-3xl p-6 sm:p-8 border-2 border-emerald-200/80 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-emerald-200">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-black shrink-0">
                  <Check className="w-6 h-6 text-emerald-700" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-emerald-950">
                    What We DO
                  </h3>
                  <span className="text-xs font-extrabold text-emerald-800 uppercase tracking-wider">
                    Pure Authentic Automation
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                {whatWeDo.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 bg-white/90 p-4 rounded-2xl border border-emerald-100 shadow-2xs">
                    <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-black shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-gray-900 mb-0.5">{item.title}</h4>
                      <p className="text-xs text-gray-600 leading-relaxed font-medium">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-emerald-200/60 text-xs font-bold text-emerald-900 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Built for long-term Australian business trust & compliance</span>
            </div>
          </div>

        </div>

        {/* Bottom Trust Banner */}
        <div className="bg-amber-100/80 border-2 border-amber-300 rounded-2xl p-6 text-center max-w-3xl mx-auto space-y-3 shadow-xs">
          <p className="text-base sm:text-lg font-black text-amber-950">
            "We automate the ask — your customers decide what they say."
          </p>
          <p className="text-xs sm:text-sm text-gray-800 font-medium max-w-2xl mx-auto">
            By making review requests an automatic part of your service delivery, you naturally capture more 5-star reviews from happy clients who otherwise would have forgotten.
          </p>
          <div className="pt-2">
            <button
              onClick={scrollToBooking}
              aria-label="Start Automating Review Requests For $0 Setup"
              className="cta-gold-btn px-6 py-3 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer shadow-md group"
            >
              <span>AUTOMATE REVIEW REQUESTS FOR $0</span>
              <ArrowRight className="w-4 h-4 text-black group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
