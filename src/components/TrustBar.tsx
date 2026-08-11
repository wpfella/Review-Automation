import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { trackEvent } from '../lib/analytics';

export const TrustBar: React.FC = () => {
  const brandLogos = [
    {
      name: 'Xero',
      url: 'https://storage.googleapis.com/crown_money/Personal/Review%20Automation/Brand%20Logos/Xero_software_logo.svg.webp',
      heightClass: 'h-8 sm:h-9'
    },
    {
      name: 'ServiceM8',
      url: 'https://storage.googleapis.com/crown_money/Personal/Review%20Automation/Brand%20Logos/57d7ef8c3d16a9a554f0383c_ServiceM8_Logo_Vertical.webp',
      heightClass: 'h-8 sm:h-9'
    },
    {
      name: 'MYOB',
      url: 'https://storage.googleapis.com/crown_money/Personal/Review%20Automation/Brand%20Logos/692483dfd2dbc16d0323097e_4220921e79c02d8bdb9e5f51390d7540_myob-logo.png',
      heightClass: 'h-8 sm:h-9'
    },
    {
      name: 'QuickBooks',
      url: 'https://storage.googleapis.com/crown_money/Personal/Review%20Automation/Brand%20Logos/Intuit_QuickBooks_logo.svg.webp',
      heightClass: 'h-8 sm:h-9'
    },
    {
      name: 'Zapier',
      url: 'https://upload.wikimedia.org/wikipedia/commons/b/bb/Zapier_logo.svg',
      heightClass: 'h-7 sm:h-8'
    },
    {
      name: 'Simpro',
      url: 'https://storage.googleapis.com/crown_money/Personal/Review%20Automation/Brand%20Logos/simpro-wordmark_full-colour.svg',
      heightClass: 'h-7 sm:h-8'
    },
    {
      name: 'Jobber',
      url: 'https://storage.googleapis.com/crown_money/Personal/Review%20Automation/Brand%20Logos/Jobber-logo.png',
      heightClass: 'h-8 sm:h-9'
    },
    {
      name: 'Stripe',
      url: 'https://storage.googleapis.com/crown_money/Personal/Review%20Automation/Brand%20Logos/Stripe_Logo%2C_revised_2016.svg.webp',
      heightClass: 'h-7 sm:h-8'
    },
    {
      name: 'Google Reviews',
      url: 'https://storage.googleapis.com/crown_money/Personal/Review%20Automation/Brand%20Logos/Google-Review-Logo.png',
      heightClass: 'h-9 sm:h-10'
    },
    {
      name: 'HubSpot',
      url: 'https://upload.wikimedia.org/wikipedia/commons/3/3f/HubSpot_Logo.svg',
      heightClass: 'h-7 sm:h-8'
    },
    {
      name: 'ActiveCampaign',
      url: 'https://upload.wikimedia.org/wikipedia/commons/a/ae/ActiveCampaign_logo.svg',
      heightClass: 'h-6 sm:h-7'
    }
  ];

  // Double array to ensure seamless infinite sliding loop
  const marqueeList = [...brandLogos, ...brandLogos];

  const scrollToCheckSoftware = () => {
    trackEvent('CTA_Click', 'trust_bar_check_software', 'Check My Software CTA');
    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="integrations" className="bg-[#fffdf8] py-8 sm:py-10 border-y border-amber-200/60 overflow-hidden relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-5 text-center">
        {/* Eyebrow / Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-950 text-xs font-extrabold uppercase tracking-widest mb-2 border border-amber-300">
          <CheckCircle2 className="w-3.5 h-3.5 text-amber-700" />
          <span>Already using business software?</span>
        </div>

        {/* Headline */}
        <h3 className="text-xl sm:text-2xl font-black text-[#404040] mb-2 leading-tight">
          Already using Xero, ServiceM8, MYOB, HubSpot, Tradify or Jobber?
        </h3>
        <p className="text-sm sm:text-base text-gray-700 font-medium max-w-2xl mx-auto">
          You're probably already compatible. We connect your existing workflow to Review Automation without interrupting your daily operations.
        </p>
      </div>

      {/* Infinite Sliding Marquee Track */}
      <div className="relative w-full overflow-hidden py-4 mb-4">
        
        {/* Gradient Fades on Edges for Smooth Visual Transition */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[#fffdf8] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-[#fffdf8] to-transparent z-10 pointer-events-none" />

        <div className="animate-marquee flex items-center gap-10 sm:gap-14">
          {marqueeList.map((brand, idx) => (
            <div
              key={`${brand.name}-${idx}`}
              className="flex items-center justify-center shrink-0 px-2 group cursor-pointer"
              title={brand.name}
            >
              <img
                src={brand.url}
                alt={`${brand.name} Logo`}
                className={`${brand.heightClass} w-auto object-contain max-w-[140px] filter grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-200`}
                loading="lazy"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent) {
                    const span = parent.querySelector('.fallback-text');
                    if (span) span.classList.remove('hidden');
                  }
                }}
              />
              <span className="fallback-text hidden font-extrabold text-gray-800 text-sm">
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Line */}
      <div className="text-center">
        <button
          onClick={scrollToCheckSoftware}
          aria-label="Check if my software is compatible with Review Automation"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-amber-50 text-gray-900 border-2 border-amber-300 text-xs sm:text-sm font-extrabold cursor-pointer transition-colors shadow-2xs group"
        >
          <span>Don't see your software? We'll check compatibility for you</span>
          <ArrowRight className="w-4 h-4 text-amber-700 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </section>
  );
};

