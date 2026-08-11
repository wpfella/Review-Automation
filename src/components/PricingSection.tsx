import React, { useState } from 'react';
import { Check, Zap, ArrowRight, Bot, Search, Share2 } from 'lucide-react';
import { trackEvent } from '../lib/analytics';
import { BrushHighlight } from './BrushHighlight';

export const PricingSection: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState<string>('growth');

  const scrollToBooking = (planName: string) => {
    trackEvent('CTA_Click', 'pricing_plan_select', planName);
    const element = document.getElementById('booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="pricing" className="py-16 md:py-24 bg-[#fffefb] border-t border-gray-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100/90 border border-amber-300 text-amber-950 text-xs sm:text-sm font-extrabold uppercase tracking-widest mb-3">
            <Zap className="w-4 h-4 text-amber-700" />
            <span>Transparent Australian Pricing</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#404040] tracking-tight mb-4">
            Simple, Predictable <BrushHighlight color="#ffd700">Weekly Plans</BrushHighlight>
          </h2>
          <p className="text-base sm:text-lg text-gray-600 font-medium leading-relaxed">
            Choose the review automation package that fits your business volume. 100% tax deductible as an Australian business expense. Week-to-week plans with just 7 days' cancellation notice. All prices are incl. GST.
          </p>
        </div>

        {/* Main 3 Core Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto mb-12">
          
          {/* Package 1: Starter */}
          <div 
            className={`bg-white rounded-2xl p-7 border transition-all duration-200 flex flex-col justify-between relative cursor-pointer ${
              selectedPlan === 'starter' ? 'border-amber-400 shadow-lg ring-2 ring-amber-300' : 'border-gray-200 hover:border-gray-300 shadow-sm'
            }`}
            onClick={() => setSelectedPlan('starter')}
          >
            <div>
              <div className="flex items-center justify-center mb-5">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedPlan('starter');
                    scrollToBooking('Starter Package');
                  }}
                  className="w-full text-center py-3 px-4 rounded-xl bg-[#404040] hover:bg-gray-800 text-[#ffd700] text-base sm:text-lg font-black uppercase tracking-wider border border-gray-700 shadow-xs cursor-pointer transition-colors"
                >
                  Starter Package
                </button>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-[#404040]">$110</span>
                  <span className="text-sm font-bold text-gray-600">/ week (incl. GST)</span>
                </div>
                <p className="text-xs text-gray-500 mt-1 font-medium">
                  Ideal for solo tradies, boutique brokers & local specialists.
                </p>
              </div>

              <div className="space-y-3 mb-8 pt-6 border-t border-gray-100 text-sm text-gray-700 font-medium">
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Up to 110 review requests per week (via SMS)</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Up to 1,100 email requests per week</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Dedicated Aussie Mobile Number (+61) or Email Gateway</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Xero / ServiceM8 / MYOB / CRM Automated Integration</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>100% ACCC & Google Compliant Architecture</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Private Owner Email or SMS Complaint Alerts</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Week-to-week plan with 7 days' cancellation notice</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => scrollToBooking('Starter Package')}
              aria-label="Select Starter Package ($110 AUD per week) and book setup call"
              className="cta-gold-btn w-full py-3.5 px-4 rounded-xl text-[#404040] font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md min-h-[48px]"
            >
              <span>Select Starter Package</span>
              <ArrowRight className="w-4 h-4 text-[#404040]" />
            </button>
          </div>

          {/* Package 2: Growth */}
          <div 
            className={`bg-white rounded-2xl p-7 border-2 transition-all duration-200 flex flex-col justify-between relative shadow-xl cursor-pointer ${
              selectedPlan === 'growth' ? 'border-[#ffd700] ring-4 ring-[#ffd700]/30' : 'border-amber-400'
            }`}
            onClick={() => setSelectedPlan('growth')}
          >
            <div>
              <div className="flex items-center justify-center mb-5">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedPlan('growth');
                    scrollToBooking('Growth Package');
                  }}
                  className="w-full text-center py-3 px-4 rounded-xl bg-[#404040] hover:bg-gray-800 text-[#ffd700] text-base sm:text-lg font-black uppercase tracking-wider border border-gray-700 shadow-xs cursor-pointer transition-colors"
                >
                  Growth Package
                </button>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black text-[#404040]">$165</span>
                  <span className="text-sm font-bold text-gray-600">/ week (incl. GST)</span>
                </div>
                <p className="text-xs text-amber-900 mt-1 font-semibold">
                  For growing teams, clinics & busy trade operations needing maximum volume.
                </p>
              </div>

              <div className="space-y-3 mb-8 pt-6 border-t border-amber-100 text-sm text-gray-800 font-medium">
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Up to 165 review requests per week (via SMS)</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Up to 1,650 email requests per week</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Dedicated Aussie Mobile Number (+61) or Email Gateway</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Multi-Software & Custom API / Webhook Integration</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>AI Sentiment & Review Trend Analytics</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Priority VIP Aussie Support & Quarterly Audits</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Week-to-week plan with 7 days' cancellation notice</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => scrollToBooking('Growth Package')}
              aria-label="Select Growth Package ($165 AUD per week) and book setup call"
              className="cta-gold-btn w-full py-4 px-4 rounded-xl text-[#404040] font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md min-h-[50px]"
            >
              <span>Select Growth Package</span>
              <ArrowRight className="w-4 h-4 text-[#404040]" />
            </button>
          </div>

          {/* Package 3: Goldmine (Database Reactivation Campaign) */}
          <div 
            className={`bg-white rounded-2xl p-7 border transition-all duration-200 flex flex-col justify-between relative cursor-pointer ${
              selectedPlan === 'goldmine' ? 'border-amber-400 shadow-lg ring-2 ring-amber-300' : 'border-gray-200 hover:border-gray-300 shadow-sm'
            }`}
            onClick={() => setSelectedPlan('goldmine')}
          >
            <div>
              <div className="flex items-center justify-center mb-5">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedPlan('goldmine');
                    scrollToBooking('Goldmine Campaign');
                  }}
                  className="w-full text-center py-3 px-4 rounded-xl bg-[#404040] hover:bg-gray-800 text-[#ffd700] text-base sm:text-lg font-black uppercase tracking-wider border border-gray-700 shadow-xs cursor-pointer transition-colors"
                >
                  Goldmine Campaign
                </button>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-[#404040]">$550</span>
                  <span className="text-sm font-bold text-gray-600">(incl. GST) One-Off</span>
                </div>
                <p className="text-xs text-gray-500 mt-1 font-medium">
                  Reactivate past 6–12 month client databases for an immediate surge of 20–50+ Google reviews!
                </p>
              </div>

              <div className="space-y-3 mb-8 pt-6 border-t border-gray-100 text-sm text-gray-700 font-medium">
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Send up to 550 review requests (via SMS)</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Up to 5,500 email requests</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Clean & verify past client contact lists</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Custom blast sequences tailored to your industry</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Generate 20–50+ new 5-star Google reviews in 7 days</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Can be run standalone or combined with weekly plans</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => scrollToBooking('Goldmine Campaign')}
              aria-label="Launch Goldmine Database Reactivation Campaign ($550 AUD one-off)"
              className="cta-gold-btn w-full py-3.5 px-4 rounded-xl text-[#404040] font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md min-h-[48px]"
            >
              <span>Launch Goldmine Campaign</span>
              <ArrowRight className="w-4 h-4 text-[#404040]" />
            </button>
          </div>

        </div>

        {/* Specialized Additional Packages Row (Auto-reply, Social Auto-Posting & GBP Optimisation) */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          
          {/* Package 4: Auto-reply to Google Reviews */}
          <div className="bg-amber-50/60 rounded-2xl p-6 border border-amber-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-center mb-5">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    scrollToBooking('Auto-reply to Google Reviews');
                  }}
                  className="w-full text-center py-3 px-4 rounded-xl bg-[#404040] hover:bg-gray-800 text-[#ffd700] text-sm sm:text-base font-black uppercase tracking-wider border border-gray-700 shadow-xs cursor-pointer transition-colors"
                >
                  Auto-reply to Google Reviews
                </button>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center shrink-0 font-black">
                  <Bot className="w-5 h-5 text-amber-700" />
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber-900 bg-amber-200/80 px-2.5 py-0.5 rounded-md inline-block mb-1">
                    Add-on / Standalone
                  </span>
                  <p className="text-xs text-gray-700 font-medium mt-1 leading-relaxed">
                    Automated, personalised AI responses to every Google review to boost search activity signals & local SEO ranking.
                  </p>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="text-2xl font-black text-[#404040]">$110</span>
                    <span className="text-xs font-bold text-gray-600">/ week (incl. GST)</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => scrollToBooking('Auto-reply to Google Reviews')}
              aria-label="Add Auto-Reply to Google Reviews Package ($110 AUD per week)"
              className="cta-gold-btn mt-4 w-full py-3 px-4 rounded-xl text-[#404040] font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md min-h-[44px]"
            >
              <span>Add Auto-Reply Package</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#404040]" />
            </button>
          </div>

          {/* Package 5: Auto-posting Reviews on Social Media */}
          <div className="bg-sky-50/60 rounded-2xl p-6 border border-sky-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-center mb-5">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    scrollToBooking('Auto-posting Reviews on Social Media');
                  }}
                  className="w-full text-center py-3 px-4 rounded-xl bg-[#404040] hover:bg-gray-800 text-[#ffd700] text-sm sm:text-base font-black uppercase tracking-wider border border-gray-700 shadow-xs cursor-pointer transition-colors"
                >
                  Auto-posting Reviews on Social Media
                </button>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-900 flex items-center justify-center shrink-0 font-black">
                  <Share2 className="w-5 h-5 text-sky-700" />
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-sky-900 bg-sky-200/80 px-2.5 py-0.5 rounded-md inline-block mb-1">
                    Add-on / Standalone
                  </span>
                  <p className="text-xs text-gray-700 font-medium mt-1 leading-relaxed">
                    Automatically convert new 5-star Google reviews into branded social graphics and auto-post on Facebook & Instagram to win more clients.
                  </p>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="text-2xl font-black text-[#404040]">$110</span>
                    <span className="text-xs font-bold text-gray-600">/ week (incl. GST)</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => scrollToBooking('Auto-posting Reviews on Social Media')}
              aria-label="Add Auto-Posting Reviews on Social Media Package ($110 AUD per week)"
              className="cta-gold-btn mt-4 w-full py-3 px-4 rounded-xl text-[#404040] font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md min-h-[44px]"
            >
              <span>Add Social Auto-Post</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#404040]" />
            </button>
          </div>

          {/* Package 6: Google Business Profile Optimisation */}
          <div className="bg-emerald-50/60 rounded-2xl p-6 border border-emerald-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-center mb-5">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    scrollToBooking('GBP Optimisation');
                  }}
                  className="w-full text-center py-3 px-4 rounded-xl bg-[#404040] hover:bg-gray-800 text-[#ffd700] text-sm sm:text-base font-black uppercase tracking-wider border border-gray-700 shadow-xs cursor-pointer transition-colors"
                >
                  Google Business Profile Optimisation
                </button>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-900 flex items-center justify-center shrink-0 font-black">
                  <Search className="w-5 h-5 text-emerald-700" />
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-emerald-900 bg-emerald-200/80 px-2.5 py-0.5 rounded-md inline-block mb-1">
                    One-Off Foundation Setup
                  </span>
                  <p className="text-xs text-gray-700 font-medium mt-1 leading-relaxed">
                    Full GBP Foundation Makeover. Category alignment, keyword enrichment, geo-tagging, photo setup & local citation check.
                  </p>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="text-2xl font-black text-[#404040]">$440</span>
                    <span className="text-xs font-bold text-gray-600">(incl. GST) One-Off</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => scrollToBooking('GBP Optimisation')}
              aria-label="Add Google Business Profile Optimisation Package ($440 AUD one-off)"
              className="cta-gold-btn mt-4 w-full py-3 px-4 rounded-xl text-[#404040] font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md min-h-[44px]"
            >
              <span>Add GBP Optimisation</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#404040]" />
            </button>
          </div>

        </div>

        {/* Tax & Guarantees Row */}
        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-left">
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 font-black text-lg">
              TAX
            </div>
            <div>
              <h4 className="font-extrabold text-gray-900 text-base">
                100% Tax Deductible Business Expense
              </h4>
              <p className="text-xs text-gray-600 font-medium">
                Claim full GST input tax credits and write off 100% of the cost against your Australian business tax return.
              </p>
            </div>
          </div>

          <button
            onClick={() => scrollToBooking('Pricing Bottom CTA')}
            aria-label="Book Free 15-Minute Setup Call with Review Automation Australia"
            className="cta-gold-btn px-6 py-3 rounded-xl font-extrabold text-xs uppercase tracking-wider whitespace-nowrap cursor-pointer shrink-0 shadow-xs"
          >
            Book Free Setup Call
          </button>
        </div>

      </div>
    </section>
  );
};

