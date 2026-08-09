import React, { useState, useEffect } from 'react';
import { Clock, CheckCircle2, ShieldCheck, ExternalLink } from 'lucide-react';
import { BookingSkeleton } from './Skeleton';

export const BookingSection: React.FC = () => {
  const [isWidgetLoading, setIsWidgetLoading] = useState<boolean>(true);

  useEffect(() => {
    // Load Calendly external widget script if not present
    if (!document.querySelector('script[src="https://assets.calendly.com/assets/external/widget.js"]')) {
      const script = document.createElement('script');
      script.src = 'https://assets.calendly.com/assets/external/widget.js';
      script.async = true;
      document.body.appendChild(script);
    }

    // Safety fallback timeout to hide skeleton loader even if onLoad is delayed
    const timer = setTimeout(() => setIsWidgetLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="booking" className="py-16 md:py-24 bg-[#404040] text-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ffd700]/15 border border-[#ffd700]/30 text-[#ffd700] text-xs font-extrabold uppercase tracking-widest mb-4">
            <span className="w-2 h-2 rounded-full bg-[#ffd700] animate-pulse"></span>
            15-Minute Free Setup Session
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
            Ready to dominate your local market?
          </h2>
          <p className="text-base sm:text-lg text-gray-300 font-medium leading-relaxed">
            15 minutes meeting to get your business on track to collect more 5-star reviews and dominate your local area.
          </p>
        </div>

        {/* CALENDLY MEETING WIDGET CONTAINER */}
        <div className="bg-white text-[#404040] rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
          
          {/* Top Bar inside widget */}
          <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#ffd700] text-[#1a1a1a] flex items-center justify-center overflow-hidden shadow-xs shrink-0">
                <img
                  src="https://storage.googleapis.com/crown_money/Personal/Review%20Automation/Logos%20%26%20Favicons/review-automation-favicon.png"
                  alt="Review Automation Icon"
                  className="w-full h-full object-cover p-1"
                />
              </div>
              <div>
                <h3 className="font-extrabold text-[#404040] text-base leading-tight">
                  15-Min Free System Strategy Call
                </h3>
                <p className="text-xs text-gray-500 font-semibold flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-gray-400" /> 15 Mins • 
                  <span className="text-emerald-700 font-bold">100% Free Setup Call • Week-to-Week Plans</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-200">
                ⚡ Live Calendar Booking
              </span>
            </div>
          </div>

          {/* Calendly Interactive Frame */}
          <div className="relative min-h-[700px] w-full bg-white">
            {isWidgetLoading && (
              <div className="absolute inset-0 z-10 bg-white p-4">
                <BookingSkeleton />
              </div>
            )}
            
            <iframe
              src="https://calendly.com/reviewautomation/setup-meeting?hide_event_type_details=1&hide_gdpr_banner=1&text_color=404040"
              width="100%"
              height="700"
              frameBorder="0"
              title="Schedule a 15-Minute Free Setup Call with Review Automation Australia"
              aria-label="Calendly interactive booking calendar for 15-minute setup call"
              onLoad={() => setIsWidgetLoading(false)}
              className="w-full h-[700px] rounded-b-2xl border-0 relative z-0"
            />
          </div>

        </div>

        {/* Fallback Direct Link */}
        <div className="text-center mt-3">
          <a
            href="https://calendly.com/reviewautomation/setup-meeting"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-gray-300 hover:text-white underline font-medium transition-colors"
          >
            <span>Having trouble loading the calendar? Open direct booking link in new tab</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* High Contrast Compliance Section on dark background */}
        <div className="mt-8 max-w-3xl mx-auto text-center space-y-4">
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm font-extrabold">
            <span className="flex items-center gap-2 text-emerald-300 bg-emerald-950/60 px-3.5 py-2 rounded-lg border border-emerald-500/40">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>ACCC Guidelines Compliant</span>
            </span>

            <span className="flex items-center gap-2 text-amber-300 bg-amber-950/60 px-3.5 py-2 rounded-lg border border-amber-500/40">
              <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Google TOS Compliant</span>
            </span>
          </div>

          <p className="text-sm text-gray-200 font-medium leading-relaxed max-w-2xl mx-auto">
            Fully compliant with ACCC guidelines regarding online customer reviews. Zero review gating or mechanical filtering. 100% Australian based support team.
          </p>
        </div>

      </div>
    </section>
  );
};

