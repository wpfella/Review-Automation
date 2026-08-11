import React, { useState } from 'react';
import { TrendingUp, Award, ArrowRight, Calculator } from 'lucide-react';
import { motion } from 'motion/react';
import { trackEvent } from '../lib/analytics';
import { BrushHighlight } from './BrushHighlight';

export const IndustryRoiSection: React.FC = () => {
  const [ticketPrice, setTicketPrice] = useState<number>(500);
  const [extraClientsPerMonth, setExtraClientsPerMonth] = useState<number>(2);

  // Math Calculations
  const extraMonthlyRevenue = ticketPrice * extraClientsPerMonth;
  const extraAnnualRevenue = extraMonthlyRevenue * 12;
  const systemAnnualCost = 110 * 52; // $5,720 AUD
  const netAnnualProfit = Math.max(0, extraAnnualRevenue - systemAnnualCost);
  const roiMultiplier = Math.round((extraAnnualRevenue / systemAnnualCost) * 10) / 10;

  const scrollToBooking = () => {
    trackEvent('CTA_Click', 'roi_calculator_cta_click', 'ROI Calculator Section');
    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="roi-calculator" className="py-16 sm:py-24 bg-[#fffefb] relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-amber-900 bg-amber-100 px-4 py-1.5 rounded-full inline-block mb-4 border border-amber-300">
            THE ECONOMICS OF REPUTATION
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#404040] tracking-tight mb-5 leading-tight">
            What is <BrushHighlight variant="underline" color="#ffd700">one new customer</BrushHighlight> worth to your business?
          </h2>
          <p className="text-base sm:text-lg text-gray-700 font-normal leading-relaxed mb-4">
            If your average new customer is worth <strong>$500</strong>, and better Google reviews help you win just one additional customer, that alone covers several weeks of Review Automation. If a customer is worth <strong>$1,000+</strong>, the economics become even more compelling.
          </p>
          <p className="text-sm sm:text-base text-gray-600 font-medium max-w-2xl mx-auto">
            The point isn't collecting reviews for the sake of collecting reviews. It's making it easy for potential clients searching Google to see that real people have already trusted your business.
          </p>
        </div>

        {/* Interactive ROI Calculator Box */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="bg-white rounded-3xl border-2 border-amber-300/80 p-6 sm:p-10 shadow-lg mb-12"
        >
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left: Interactive Controls */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center font-black shrink-0">
                  <Calculator className="w-5 h-5 text-amber-800" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#404040]">
                    Interactive Reputation Calculator
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 font-medium">
                    Adjust customer value and see how quickly $110/week pays for itself.
                  </p>
                </div>
              </div>

              {/* Slider 1: Average Customer Value */}
              <div className="space-y-3 bg-gray-50/80 p-4 sm:p-5 rounded-2xl border border-gray-200">
                <div className="flex flex-wrap justify-between items-center gap-2 text-sm sm:text-base font-bold text-[#404040]">
                  <label htmlFor="ticket-price-slider" className="cursor-pointer flex items-center gap-2">
                    <span>Average New Customer / Job Value</span>
                  </label>
                  <span className="text-amber-900 font-black text-base sm:text-lg bg-[#ffd700] px-3.5 py-1 rounded-xl shadow-2xs border border-amber-300">
                    ${ticketPrice.toLocaleString()} AUD
                  </span>
                </div>

                <div className="relative pt-1">
                  <input
                    id="ticket-price-slider"
                    type="range"
                    min="100"
                    max="10000"
                    step="50"
                    value={ticketPrice}
                    onChange={(e) => setTicketPrice(Number(e.target.value))}
                    aria-label="Average Client Ticket or Invoice Value in AUD"
                    style={{
                      background: `linear-gradient(to right, #f59e0b 0%, #d97706 ${((ticketPrice - 100) / (10000 - 100)) * 100}%, #e5e7eb ${((ticketPrice - 100) / (10000 - 100)) * 100}%, #e5e7eb 100%)`
                    }}
                    className="w-full h-3 rounded-lg appearance-none cursor-pointer accent-amber-600 focus:outline-none"
                  />
                  <div className="flex justify-between text-[11px] sm:text-xs text-gray-500 mt-1.5 font-semibold">
                    <span>$100</span>
                    <span>$500</span>
                    <span>$1,000</span>
                    <span>$10,000+</span>
                  </div>
                </div>

                {/* Quick Presets for Ticket Value */}
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-gray-500 mr-1">Quick Select:</span>
                  {[250, 500, 1000, 2500, 5000].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setTicketPrice(preset)}
                      aria-label={`Select ticket price preset of $${preset.toLocaleString()} AUD`}
                      className={`text-xs font-black px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                        ticketPrice === preset
                          ? 'bg-[#1a1a1a] text-[#ffd700] border border-[#1a1a1a] shadow-xs scale-105'
                          : 'bg-white text-gray-700 hover:bg-amber-100/80 border border-gray-300'
                      }`}
                    >
                      ${preset >= 1000 ? `${preset / 1000}k` : preset}
                    </button>
                  ))}
                </div>
              </div>

              {/* Slider 2: Extra Clients Per Month */}
              <div className="space-y-3 bg-gray-50/80 p-4 sm:p-5 rounded-2xl border border-gray-200">
                <div className="flex flex-wrap justify-between items-center gap-2 text-sm sm:text-base font-bold text-[#404040]">
                  <label htmlFor="extra-clients-slider" className="cursor-pointer flex items-center gap-2">
                    <span>Extra Monthly Customers Won via Google Trust</span>
                  </label>
                  <span className="text-amber-900 font-black text-base sm:text-lg bg-[#ffd700] px-3.5 py-1 rounded-xl shadow-2xs border border-amber-300">
                    +{extraClientsPerMonth} {extraClientsPerMonth === 1 ? 'customer/mo' : 'customers/mo'}
                  </span>
                </div>

                <div className="relative pt-1">
                  <input
                    id="extra-clients-slider"
                    type="range"
                    min="1"
                    max="15"
                    step="1"
                    value={extraClientsPerMonth}
                    onChange={(e) => setExtraClientsPerMonth(Number(e.target.value))}
                    aria-label="Extra Clients Closed Per Month via 5-star Local SEO"
                    style={{
                      background: `linear-gradient(to right, #f59e0b 0%, #d97706 ${((extraClientsPerMonth - 1) / (15 - 1)) * 100}%, #e5e7eb ${((extraClientsPerMonth - 1) / (15 - 1)) * 100}%, #e5e7eb 100%)`
                    }}
                    className="w-full h-3 rounded-lg appearance-none cursor-pointer accent-amber-600 focus:outline-none"
                  />
                  <div className="flex justify-between text-[11px] sm:text-xs text-gray-500 mt-1.5 font-semibold">
                    <span>+1 customer/mo</span>
                    <span>+5 customers/mo</span>
                    <span>+15 customers/mo</span>
                  </div>
                </div>
              </div>

              {/* Callout */}
              <div className="bg-amber-50/80 p-4 rounded-2xl border border-amber-200 text-xs sm:text-sm text-gray-800 leading-relaxed font-medium">
                <strong className="text-amber-900 block mb-1">💡 The $110/week Reality:</strong>
                Generating just 1 additional customer per month at $500 value pays back almost your entire $110/week subscription.
              </div>

            </div>

            {/* Right: Revenue & ROI Results Card */}
            <div className="lg:col-span-5 bg-gradient-to-br from-[#1a1a1a] to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col justify-between border border-gray-800">
              <div>
                <span className="text-amber-400 font-extrabold text-xs uppercase tracking-wider block mb-1">
                  Potential Revenue Return
                </span>
                
                <div className="text-4xl sm:text-5xl font-black text-[#ffd700] mb-2">
                  +${extraAnnualRevenue.toLocaleString()} <span className="text-sm font-bold text-gray-300">AUD/yr</span>
                </div>

                <p className="text-xs sm:text-sm text-emerald-400 font-bold mb-6 flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 shrink-0" />
                  <span>Adds +${extraMonthlyRevenue.toLocaleString()}/mo in potential revenue</span>
                </p>

                <div className="space-y-3 pt-4 border-t border-gray-800 text-xs sm:text-sm text-gray-200 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Review Automation Investment:</span>
                    <span className="font-extrabold text-white">$110 / week</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Setup Fee:</span>
                    <span className="font-extrabold text-emerald-400">$0 Setup</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Contract Lock-in:</span>
                    <span className="font-bold text-gray-300">None (Cancel anytime)</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={scrollToBooking}
                aria-label="Start For $0 Setup"
                className="cta-gold-btn w-full py-4 px-6 rounded-xl font-black text-sm sm:text-base uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <span>START FOR $0</span>
                <ArrowRight className="w-5 h-5 text-black" />
              </button>

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
};

