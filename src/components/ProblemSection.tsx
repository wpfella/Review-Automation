import React from 'react';
import { UserCheck, AlertTriangle, TrendingDown, ShieldCheck, Mail, MessageSquare } from 'lucide-react';
import { BrushHighlight } from './BrushHighlight';
import { GoogleText } from './GoogleText';

export const ProblemSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-[#fffefb]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#404040] tracking-tight leading-tight mb-4">
            You do <BrushHighlight variant="underline" color="#ffd700">incredible work</BrushHighlight>. Does your <GoogleText /> page actually reflect it?
          </h2>
          <p className="text-base sm:text-lg text-[#404040]/90 font-normal leading-relaxed">
            Most local businesses lose tens of thousands of dollars each year to competitors with inferior service, simply because those competitors have more fresh 5-star reviews. Here is why:
          </p>
        </div>

        {/* 2 Clean Columns / Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          
          {/* Card 1: Happy Clients Forget To Review */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border-2 border-emerald-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden flex flex-col justify-between group">
            <div className="absolute top-0 right-0 w-28 h-28 bg-emerald-50 rounded-bl-full -mr-8 -mt-8 pointer-events-none group-hover:bg-emerald-100/60 transition-colors" />
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-900 flex items-center justify-center mb-5 font-bold shadow-xs">
                <UserCheck className="w-6 h-6 text-emerald-700" />
              </div>
              <div className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-950 text-xs font-black uppercase tracking-wider mb-3">
                95% of satisfied customers
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-[#404040] mb-3">
                1. Happy Clients Forget To Review
              </h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-medium mb-4">
                Thrilled customers pay their invoice and move on. They genuinely want to leave a 5-star review, but without a quick SMS nudge, <strong>95% simply forget</strong>.
              </p>

              {/* Skimmable Bullet Points for Mobile */}
              <div className="space-y-2.5 text-xs sm:text-sm font-semibold text-gray-800 bg-emerald-50/70 p-4 rounded-xl border border-emerald-200/80">
                <div className="flex items-start gap-2.5">
                  <span className="text-emerald-600 font-black text-base leading-none">✓</span>
                  <span><strong>Automated SMS Nudge:</strong> Sent automatically right after job or invoice completion.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="text-emerald-600 font-black text-base leading-none">✓</span>
                  <span><strong>1-Tap Google Link:</strong> Opens your official Google review form in 1 click.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="text-emerald-600 font-black text-base leading-none">✓</span>
                  <span><strong>Consistent 5-Stars:</strong> Turns happy customers into public Google stars on total autopilot.</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-emerald-100 text-xs font-extrabold text-emerald-800 uppercase tracking-wider flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              <span>Automated 5-Star Google Review Engine</span>
            </div>
          </div>

          {/* Card 2: Private Support Line For Customers */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border-2 border-amber-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden flex flex-col justify-between group">
            <div className="absolute top-0 right-0 w-28 h-28 bg-amber-50 rounded-bl-full -mr-8 -mt-8 pointer-events-none group-hover:bg-amber-100/60 transition-colors" />
            <div>
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center mb-5 font-bold shadow-xs">
                <AlertTriangle className="w-6 h-6 text-amber-700" />
              </div>
              <div className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-950 text-xs font-black uppercase tracking-wider mb-3">
                Direct Owner Line
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-[#404040] mb-3">
                2. Private Line For Customer Support
              </h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-medium mb-4">
                When a customer has a question or issue, giving them a direct private line to management ensures quick support and protects long-term client trust.
              </p>

              {/* Skimmable Bullet Points for Mobile */}
              <div className="space-y-2.5 text-xs sm:text-sm font-semibold text-gray-800 bg-amber-50/70 p-4 rounded-xl border border-amber-200/80">
                <div className="flex items-start gap-2.5">
                  <span className="text-amber-700 font-black text-base leading-none">💬</span>
                  <span><strong>Direct Private Channel:</strong> Customers text management directly with any concern.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="text-amber-700 font-black text-base leading-none">⚡</span>
                  <span><strong>Instant Owner Alert:</strong> Immediate notification delivered straight to your phone & email.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="text-amber-700 font-black text-base leading-none">🤝</span>
                  <span><strong>Fast Resolution:</strong> Resolve concerns privately before anything ever gets posted online.</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-amber-100 text-xs font-extrabold text-amber-900 uppercase tracking-wider flex items-center gap-2">
              <Mail className="w-4 h-4 text-amber-700" />
              <span>Direct Customer Communication Channel</span>
            </div>
          </div>

        </div>

        {/* Summary Text Box */}
        <div className="bg-amber-50 border border-amber-300 rounded-2xl p-6 text-center max-w-3xl mx-auto space-y-3">
          <div className="flex items-center justify-center gap-2 text-red-700 font-extrabold text-base sm:text-lg">
            <TrendingDown className="w-6 h-6 text-red-600 shrink-0" />
            <span>Don't Let Happy Customers Forget to Review You!</span>
          </div>
          <p className="text-sm sm:text-base text-gray-800 font-medium leading-relaxed">
            Without automated review requests, your happy clients forget to leave reviews while competitors collect more Google stars. Review Automation handles the follow-ups for you—getting you more 5-star Google reviews while providing a direct private feedback line for customer support.
          </p>
          <div className="pt-2 flex items-center justify-center gap-2 text-xs font-black text-emerald-800">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Built to Comply with ACCC Guidelines & Google Business Profile Review Policies</span>
          </div>
        </div>

      </div>
    </section>
  );
};

