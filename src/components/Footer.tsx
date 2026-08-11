import React from 'react';
import { Mail, ShieldCheck, Calendar } from 'lucide-react';
import { trackEvent } from '../lib/analytics';

export const Footer: React.FC = () => {
  const scrollToSection = (id: string, label: string) => {
    trackEvent('Navigation', 'footer_nav_click', label);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = `/#${id}`;
    }
  };

  return (
    <footer className="bg-[#fffefb] border-t border-gray-200/80 py-12 text-[#404040]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-10 border-b border-gray-200/80">
          
          {/* Column 1: Brand & Contact Info */}
          <div className="sm:col-span-2 lg:col-span-5 space-y-4">
            <a href="/" className="inline-block focus:outline-none">
              <img
                src="https://storage.googleapis.com/crown_money/Personal/Review%20Automation/Logos%20%26%20Favicons/review-automation-logo-light-bg.png"
                alt="Review Automation"
                className="h-11 sm:h-12 w-auto object-contain"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const fallback = target.nextElementSibling as HTMLElement;
                  if (fallback) fallback.style.display = 'inline-block';
                }}
              />
              <span className="hidden font-black text-xl text-[#404040]">Review Automation</span>
            </a>

            <p className="text-sm text-gray-600 leading-relaxed max-w-md font-medium">
              The fully managed, 100% hands-off 5-star Google review infrastructure for Australian tradies, clinics, mortgage brokers, and service businesses.
            </p>

            <div className="space-y-1.5 pt-1">
              <a 
                href="mailto:info@reviewautomation.com.au" 
                className="inline-flex items-center gap-2 text-xs font-bold text-gray-700 hover:text-amber-800 transition-colors"
              >
                <Mail className="w-4 h-4 text-amber-600" />
                <span>info@reviewautomation.com.au</span>
              </a>
              <div className="text-xs text-gray-500 font-semibold">
                Designed & Managed in Australia 🇦🇺
              </div>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="sm:col-span-1 lg:col-span-3 space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-gray-400">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-sm font-semibold text-gray-700">
              <li>
                <button
                  onClick={() => scrollToSection('pricing', 'Pricing')}
                  aria-label="Navigate to Packages and Pricing section"
                  className="hover:text-black transition-colors cursor-pointer py-1 min-h-[32px] flex items-center text-left"
                >
                  Packages & Pricing
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('roi-calculator', 'ROI Calculator')}
                  aria-label="Navigate to ROI Calculator section"
                  className="hover:text-black transition-colors cursor-pointer py-1 min-h-[32px] flex items-center text-left"
                >
                  ROI Calculator
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('faqs', 'FAQs')}
                  aria-label="Navigate to Frequently Asked Questions section"
                  className="hover:text-black transition-colors cursor-pointer py-1 min-h-[32px] flex items-center text-left leading-snug"
                >
                  Frequently Asked Questions
                </button>
              </li>
              <li>
                <a
                  href="/referral-program"
                  className="hover:text-amber-900 transition-colors py-1 min-h-[32px] flex items-center text-left font-extrabold text-amber-800"
                >
                  🎁 Referral Partner Program
                </a>
              </li>
              <li className="pt-2">
                <button
                  type="button"
                  onClick={() => scrollToSection('booking', 'Book Call')}
                  aria-label="Book Free Setup Call"
                  className="cta-gold-btn px-4 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-sm w-full sm:w-auto text-black"
                >
                  <Calendar className="w-4 h-4 text-black shrink-0" />
                  <span>Book Free Setup Call</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Compliance & Legal Links */}
          <div className="sm:col-span-1 lg:col-span-4 space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-gray-400 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Compliance & Legal</span>
            </h4>
            <p className="text-xs text-gray-500 leading-relaxed font-medium">
              Designed to comply with ACCC guidelines regarding online customer reviews and Google Business Profile review policies. Zero mechanical review gating.
            </p>
            <div className="pt-2 text-xs text-gray-600 font-bold flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <a href="/privacy-policy" className="hover:text-black hover:underline py-1">Privacy Policy</a>
              <span>•</span>
              <a href="/terms" className="hover:text-black hover:underline py-1">Terms of Service</a>
              <span>•</span>
              <a href="/accc-compliance" className="hover:text-black hover:underline py-1">ACCC Compliance Statement</a>
              <span>•</span>
              <a href="/referral-program" className="hover:text-amber-800 hover:underline py-1 text-amber-900 font-extrabold">Referral Program</a>
            </div>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500 font-medium">
          <p>
            © {new Date().getFullYear()} Review Automation Australia. A venture of Dictate Digital Pty Ltd (ABN 98 665 807 705).
          </p>
          <p className="text-gray-400">
            All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};
