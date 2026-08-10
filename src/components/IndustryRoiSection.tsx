import React, { useState } from 'react';
import { EyeOff, TrendingUp, Search, Award, Sparkles, ArrowRight, Calculator } from 'lucide-react';
import { motion } from 'motion/react';
import { trackEvent } from '../lib/analytics';
import { BrushHighlight } from './BrushHighlight';

export const IndustryRoiSection: React.FC = () => {
  const [ticketPrice, setTicketPrice] = useState<number>(1100);
  const [extraClientsPerMonth, setExtraClientsPerMonth] = useState<number>(3);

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
            ROI Calculator
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#404040] tracking-tight mb-5 leading-tight">
            Calculate Your <BrushHighlight variant="underline" color="#ffd700">Business ROI</BrushHighlight>
          </h2>
          <p className="text-base sm:text-lg text-gray-700 font-normal leading-relaxed">
            Whether you run a trade, clinic, professional service, or local store — high 5-star Google review volume builds instant search authority and drives high-converting inbound leads. Adjust the figures below to calculate your return.
          </p>
        </div>

        {/* The "Money Left On Table" Warning Banner */}
        <div className="mb-12 bg-gradient-to-r from-slate-900 via-gray-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white border border-gray-800 shadow-xl relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-400/40 text-amber-400 flex items-center justify-center shrink-0">
              <EyeOff className="w-8 h-8" />
            </div>
            <div className="flex-1">
              <span className="text-amber-400 font-black text-xs sm:text-sm uppercase tracking-wider block mb-1">
                ⚠️ The Invisible Revenue Leak
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-2">
                You never see the clients who DIDN'T call you.
              </h3>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                When a local client searches for your service and picks a competitor because of review count, they don't email you to explain. They just quietly spend their money with someone else. Automating 5-star reviews plugs this hidden leak instantly.
              </p>
            </div>
          </div>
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
                    Interactive ROI Estimator
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 font-medium">
                    Adjust ticket price and new clients captured via 5-star Google & AI search rankings.
                  </p>
                </div>
              </div>

              {/* Slider 1: Average Ticket Value */}
              <div className="space-y-3 bg-gray-50/80 p-4 sm:p-5 rounded-2xl border border-gray-200">
                <div className="flex flex-wrap justify-between items-center gap-2 text-sm sm:text-base font-bold text-[#404040]">
                  <label htmlFor="ticket-price-slider" className="cursor-pointer flex items-center gap-2">
                    <span>Average Client Ticket / Invoice Value</span>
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
                    max="15000"
                    step="50"
                    value={ticketPrice}
                    onChange={(e) => setTicketPrice(Number(e.target.value))}
                    aria-label="Average Client Ticket or Invoice Value in AUD"
                    style={{
                      background: `linear-gradient(to right, #f59e0b 0%, #d97706 ${((ticketPrice - 100) / (15000 - 100)) * 100}%, #e5e7eb ${((ticketPrice - 100) / (15000 - 100)) * 100}%, #e5e7eb 100%)`
                    }}
                    className="w-full h-3 rounded-lg appearance-none cursor-pointer accent-amber-600 focus:outline-none"
                  />
                  <div className="flex justify-between text-[11px] sm:text-xs text-gray-500 mt-1.5 font-semibold">
                    <span>$100 (Routine Job)</span>
                    <span>$7,500</span>
                    <span>$15,000+ (Major Project)</span>
                  </div>
                </div>

                {/* Quick Presets for Ticket Value */}
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-gray-500 mr-1">Quick Select:</span>
                  {[350, 1100, 2500, 5000, 10000].map((preset) => (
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
                    <span>Extra Monthly Clients Closed (5-star Google SEO)</span>
                  </label>
                  <span className="text-amber-900 font-black text-base sm:text-lg bg-[#ffd700] px-3.5 py-1 rounded-xl shadow-2xs border border-amber-300">
                    +{extraClientsPerMonth} clients/mo
                  </span>
                </div>

                <div className="relative pt-1">
                  <input
                    id="extra-clients-slider"
                    type="range"
                    min="1"
                    max="20"
                    step="1"
                    value={extraClientsPerMonth}
                    onChange={(e) => setExtraClientsPerMonth(Number(e.target.value))}
                    aria-label="Extra Clients Closed Per Month via 5-star Local SEO"
                    style={{
                      background: `linear-gradient(to right, #f59e0b 0%, #d97706 ${((extraClientsPerMonth - 1) / (20 - 1)) * 100}%, #e5e7eb ${((extraClientsPerMonth - 1) / (20 - 1)) * 100}%, #e5e7eb 100%)`
                    }}
                    className="w-full h-3 rounded-lg appearance-none cursor-pointer accent-amber-600 focus:outline-none"
                  />
                  <div className="flex justify-between text-[11px] sm:text-xs text-gray-500 mt-1.5 font-semibold">
                    <span>+1 client/mo</span>
                    <span>+10 clients/mo</span>
                    <span>+20 clients/mo</span>
                  </div>
                </div>

                {/* Quick Presets for Monthly Clients */}
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-gray-500 mr-1">Quick Select:</span>
                  {[1, 3, 5, 10, 15].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setExtraClientsPerMonth(preset)}
                      aria-label={`Select extra monthly clients preset of +${preset} ${preset === 1 ? 'client' : 'clients'} per month`}
                      className={`text-xs font-black px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                        extraClientsPerMonth === preset
                          ? 'bg-[#1a1a1a] text-[#ffd700] border border-[#1a1a1a] shadow-xs scale-105'
                          : 'bg-white text-gray-700 hover:bg-amber-100/80 border border-gray-300'
                      }`}
                    >
                      +{preset} {preset === 1 ? 'client' : 'clients'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Industry Insight Callout */}
              <div className="bg-amber-50/80 p-4 rounded-2xl border border-amber-200 text-xs sm:text-sm text-gray-800 leading-relaxed">
                <strong className="text-amber-900 block mb-1">💡 Suburb Dominance Insight:</strong>
                93% of Australian consumers check Google reviews before making a buying decision. Capturing just 3 extra high-value clients a month generates tens of thousands in net annual profit.
              </div>

            </div>

            {/* Right: Revenue & ROI Results Card */}
            <div className="lg:col-span-5 bg-gradient-to-br from-[#1a1a1a] to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col justify-between border border-gray-800">
              <div>
                <span className="text-amber-400 font-extrabold text-xs uppercase tracking-wider block mb-1">
                  Projected Annual Revenue Unlock
                </span>
                
                <div className="text-4xl sm:text-5xl font-black text-[#ffd700] mb-2">
                  +${extraAnnualRevenue.toLocaleString()} <span className="text-sm font-bold text-gray-300">AUD/yr</span>
                </div>

                <p className="text-xs sm:text-sm text-emerald-400 font-bold mb-6 flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 shrink-0" />
                  <span>Adds +${extraMonthlyRevenue.toLocaleString()}/mo in gross revenue</span>
                </p>

                <div className="space-y-3 pt-4 border-t border-gray-800 text-xs sm:text-sm text-gray-200 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">System Investment:</span>
                    <span className="font-extrabold text-white">$110 / week</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Net Profit Generated:</span>
                    <span className="font-extrabold text-emerald-400">+${netAnnualProfit.toLocaleString()} AUD</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Calculated ROI Return:</span>
                    <span className="font-black text-[#ffd700] bg-amber-400/20 px-2.5 py-0.5 rounded-full border border-amber-400/40">
                      {roiMultiplier}x Return
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={scrollToBooking}
                aria-label="Book a free 15-minute setup call to claim your suburb dominance"
                className="cta-gold-btn w-full py-4 px-6 rounded-xl font-black text-sm sm:text-base uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <span>Claim Your Suburb Dominance</span>
                <ArrowRight className="w-5 h-5 text-black" />
              </button>

            </div>

          </div>

        </motion.div>

        {/* SEO + AEO + Google Maps Dominance Grid */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.15 }
            }
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <motion.div 
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
            }}
            className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm text-left"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold mb-4">
              <Search className="w-5 h-5" />
            </div>
            <h4 className="text-lg font-extrabold text-[#404040] mb-2">
              Google Maps Pack SEO
            </h4>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Google ranks the top 3 local businesses based on review velocity and 5-star volume. Higher rankings directly increase inbound phone calls.
            </p>
          </motion.div>

          <motion.div 
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
            }}
            className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm text-left"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold mb-4">
              <Sparkles className="w-5 h-5" />
            </div>
            <h4 className="text-lg font-extrabold text-[#404040] mb-2">
              AEO (AI Engine Optimisation)
            </h4>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Next-gen AI tools (ChatGPT, Siri, Gemini, Apple Intelligence) scan online review sentiment when answering voice and chat queries for local recommendations.
            </p>
          </motion.div>

          <motion.div 
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
            }}
            className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm text-left"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold mb-4">
              <Award className="w-5 h-5" />
            </div>
            <h4 className="text-lg font-extrabold text-[#404040] mb-2">
              Well-Known Suburb Authority
            </h4>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Transform from a "hidden secret" into the undisputed #1 recommended business in your geographical area.
            </p>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};
