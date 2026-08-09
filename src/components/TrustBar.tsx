import React from 'react';
import { Cpu } from 'lucide-react';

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

  return (
    <section className="bg-[#fffdf8] py-8 sm:py-10 border-y border-amber-200/60 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-5 text-center">
        
        {/* Highlight Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100/90 border border-amber-300 text-amber-950 text-xs sm:text-sm font-extrabold uppercase tracking-widest mb-2.5">
          <Cpu className="w-4 h-4 text-amber-700" />
          <span>9,000+ Software Integrations Supported</span>
        </div>

        {/* Headline */}
        <h3 className="text-base sm:text-lg md:text-xl font-extrabold text-[#404040]">
          Integrates seamlessly with the tools Australian businesses use every day:
        </h3>
      </div>

      {/* Infinite Sliding Marquee Track */}
      <div className="relative w-full overflow-hidden py-4">
        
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
    </section>
  );
};
