import React, { useState } from 'react';
import { Smartphone, ExternalLink, MessageCircle, ShieldCheck, CheckCircle2, Shield } from 'lucide-react';
import { trackEvent } from '../lib/analytics';
import { showToast } from './Toast';

export const SmsDemoSection: React.FC = () => {
  const [selectedIndustry, setSelectedIndustry] = useState<'plumber' | 'dental' | 'sparky' | 'auto'>('plumber');
  const [activePath, setActivePath] = useState<'google' | 'support' | null>(null);

  const iphoneImageUrl = 'https://storage.googleapis.com/crown_money/Personal/Review%20Automation/Other%20Images/apple-iphone13-blue-portrait.png';

  const industryMap = {
    plumber: {
      name: 'Apex Plumbing Sydney',
      customer: 'Sarah',
      tag: 'Trade & Services',
    },
    dental: {
      name: 'Brisbane City Dental',
      customer: 'Michael',
      tag: 'Medical & Dental',
    },
    sparky: {
      name: 'Melb Metro Electrical',
      customer: 'David',
      tag: 'Electrical & Solar',
    },
    auto: {
      name: 'Perth Prestige Auto',
      customer: 'Emma',
      tag: 'Automotive',
    },
  };

  const current = industryMap[selectedIndustry];

  const handleIndustryChange = (ind: 'plumber' | 'dental' | 'sparky' | 'auto') => {
    setSelectedIndustry(ind);
    trackEvent('Engagement', 'sms_demo_industry_change', ind);
    showToast(`Switched SMS Demo to ${industryMap[ind].name}`, 'info');
  };

  const handlePathClick = (path: 'google' | 'support') => {
    setActivePath(path);
    trackEvent('Engagement', 'sms_demo_path_tap', path);
    if (path === 'google') {
      showToast('Redirected to Google Maps 5-Star Review form!', 'success');
    } else {
      showToast('Opened private SMS chat directly with business owner!', 'info');
    }
  };

  return (
    <section id="how-it-works-demo" className="py-16 sm:py-20 bg-gradient-to-b from-white via-amber-50/30 to-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-950 text-xs font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full mb-3 border border-emerald-300">
            <ShieldCheck className="w-4 h-4 text-emerald-700" />
            <span>100% ACCC & Google TOS Compliant</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#404040] tracking-tight mb-4">
            The Two-Path SMS System: <br />
            <span className="text-amber-900">Intercept Complaints Without Review Gating.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#404040]/90 leading-relaxed font-normal">
            Google's algorithm and Australian ACCC regulators strictly prohibit mechanically hiding review links from customers. Our system gives <strong>100% of customers</strong> the exact same public link—while using human psychology to guide complaints into private resolution.
          </p>

          {/* Industry Switcher Buttons */}
          <div className="mt-6 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Select business industry demo">
            {(Object.keys(industryMap) as Array<keyof typeof industryMap>).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => handleIndustryChange(key)}
                aria-label={`View demo for ${industryMap[key].name} (${industryMap[key].tag})`}
                aria-selected={selectedIndustry === key}
                role="tab"
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer min-h-[40px] flex items-center gap-1.5 ${
                  selectedIndustry === key
                    ? 'bg-[#1a1a1a] text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                <span>{industryMap[key].name}</span>
                <span className="text-[10px] opacity-70">({industryMap[key].tag})</span>
              </button>
            ))}
          </div>
        </div>

        {/* High-Fidelity iPhone Mockup + Feature Callouts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-5xl mx-auto">
          
          {/* Left Feature Callout */}
          <div className="lg:col-span-4 space-y-4 text-left order-2 lg:order-1">
            <div className="bg-white p-5 rounded-2xl border border-emerald-200 shadow-xs hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold mb-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-[#404040] mb-1">
                Path 1: Public 5-Star Link
              </h3>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-medium">
                Satisfied clients tap the Google Link, opening directly to your Google Business Profile with 5 stars pre-selected to post in seconds.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-amber-200 shadow-xs hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold mb-3">
                <Shield className="w-5 h-5 text-amber-700" />
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-[#404040] mb-1">
                Path 2: Private Support Intercept
              </h3>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-medium">
                Unhappy clients tap the Private Support Link to text the owner directly. They get their issue resolved instantly instead of venting on Google.
              </p>
            </div>
          </div>

          {/* Center iPhone Visual Mockup Frame */}
          <div className="lg:col-span-4 flex justify-center order-1 lg:order-2">
            <div className="relative w-full max-w-[320px] aspect-[9/18.5] flex items-center justify-center filter drop-shadow-2xl">
              {/* iPhone 13 Image Frame */}
              <img
                src={iphoneImageUrl}
                alt="iPhone 13 Blue Mockup"
                className="absolute inset-0 w-full h-full object-contain pointer-events-none z-20"
                referrerPolicy="no-referrer"
              />

              {/* iPhone Screen Content Overlay inside the device display bounds */}
              <div className="absolute inset-x-[11%] top-[12.5%] bottom-[12%] bg-slate-50 rounded-[28px] p-3 flex flex-col justify-between z-10 overflow-hidden font-sans text-gray-900 border border-gray-300/40">
                
                {/* iOS Header */}
                <div className="text-center pt-1 pb-2 border-b border-gray-200">
                  <div className="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest">
                    Messages
                  </div>
                  <div className="text-[11px] font-black text-gray-900 flex items-center justify-center gap-1">
                    <Smartphone className="w-3 h-3 text-emerald-600" />
                    <span>+61 400 123 456</span>
                  </div>
                  <div className="text-[9px] text-gray-400 font-semibold mt-0.5">
                    Today 2:15 PM
                  </div>
                </div>

                {/* SMS Text Message Bubble */}
                <div className="my-auto space-y-2">
                  <div className="bg-white rounded-2xl p-3 shadow-xs border border-gray-200 text-left text-xs space-y-2">
                    <p className="font-medium text-gray-900 leading-snug text-[10.5px]">
                      Hi {current.customer}, thanks for choosing <strong className="text-black">{current.name}</strong>! We'd love your feedback today.
                    </p>

                    {/* Path 1 Button in Message */}
                    <button
                      type="button"
                      onClick={() => handlePathClick('google')}
                      aria-label="Simulate tapping Path 1: Leave a public 5-star Google review link"
                      className={`w-full text-left p-2 rounded-xl border transition-all cursor-pointer ${
                        activePath === 'google'
                          ? 'bg-emerald-50 border-emerald-400 ring-2 ring-emerald-300'
                          : 'bg-amber-50/60 hover:bg-amber-100/80 border-amber-200'
                      }`}
                    >
                      <div className="flex items-start gap-1.5">
                        <span className="text-xs">⭐</span>
                        <div className="text-[9.5px] leading-tight">
                          <span className="font-bold text-gray-900 block">Leave a public 5-star review:</span>
                          <span className="text-blue-600 underline font-extrabold flex items-center gap-0.5 mt-0.5">
                            [Google Review Link]
                            <ExternalLink className="w-2.5 h-2.5 inline" />
                          </span>
                        </div>
                      </div>
                    </button>

                    {/* Path 2 Button in Message */}
                    <button
                      type="button"
                      onClick={() => handlePathClick('support')}
                      aria-label="Simulate tapping Path 2: Send private support feedback to business owner"
                      className={`w-full text-left p-2 rounded-xl border transition-all cursor-pointer ${
                        activePath === 'support'
                          ? 'bg-amber-100 border-amber-400 ring-2 ring-amber-300'
                          : 'bg-gray-50 hover:bg-gray-100 border-gray-200'
                      }`}
                    >
                      <div className="flex items-start gap-1.5">
                        <span className="text-xs">🛠️</span>
                        <div className="text-[9.5px] leading-tight">
                          <span className="font-bold text-gray-900 block">Issues or concerns?</span>
                          <span className="text-amber-900 underline font-extrabold flex items-center gap-0.5 mt-0.5">
                            [Private Support Link]
                            <MessageCircle className="w-2.5 h-2.5 inline text-amber-700" />
                          </span>
                        </div>
                      </div>
                    </button>
                  </div>

                  {/* Active Path Tap Feedback Toast inside Screen */}
                  {activePath === 'google' && (
                    <div className="bg-emerald-600 text-white p-1.5 rounded-xl text-[9px] text-center font-extrabold animate-in fade-in">
                      ✓ Redirects to Google 5-Star Form
                    </div>
                  )}
                  {activePath === 'support' && (
                    <div className="bg-amber-900 text-white p-1.5 rounded-xl text-[9px] text-center font-extrabold animate-in fade-in">
                      ✓ Opens Direct SMS to Business Owner
                    </div>
                  )}
                </div>

                {/* iPhone Home Bar */}
                <div className="pb-1 text-center">
                  <div className="w-20 h-1 bg-gray-400 rounded-full mx-auto"></div>
                </div>

              </div>
            </div>
          </div>

          {/* Right Feature Callout */}
          <div className="lg:col-span-4 space-y-4 text-left order-3">
            <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs">
              <span className="text-xs font-black uppercase tracking-wider text-amber-800 bg-amber-100 px-2.5 py-1 rounded-md mb-2 inline-block border border-amber-200">
                Psychology vs Gating
              </span>
              <h3 className="text-base sm:text-lg font-extrabold text-[#404040] mb-1">
                Why Unhappy Clients Don't Click Google
              </h3>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-medium">
                When an upset client gets a direct text option to the owner, human nature compels them to vent directly to get their problem fixed immediately—saving your Google listing.
              </p>
            </div>

            <div className="bg-[#1a1a1a] text-white p-5 rounded-2xl border border-gray-800 shadow-md">
              <span className="text-xs font-black uppercase tracking-wider text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded-md mb-2 inline-block border border-emerald-800">
                Guaranteed Compliance
              </span>
              <h3 className="text-base sm:text-lg font-extrabold text-white mb-1">
                Zero Risk of Suspension
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                Because every client receives the exact same SMS message containing the Google link, your profile remains 100% compliant with Google Business Profile TOS and ACCC guidelines.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

