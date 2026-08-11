import React, { useState } from 'react';
import { 
  DollarSign, 
  TrendingUp, 
  Sparkles, 
  Users, 
  CheckCircle2, 
  ArrowRight, 
  Mail, 
  Calculator, 
  Zap, 
  ShieldCheck, 
  Building2, 
  Award, 
  Clock, 
  HelpCircle,
  Briefcase,
  Share2,
  Lock,
  Gift,
  GraduationCap,
  HeartHandshake
} from 'lucide-react';
import { Header } from '../components/Header';
import { useSeo } from '../lib/useSeo';
import { showToast } from '../components/Toast';
import { trackEvent } from '../lib/analytics';

export const ReferralProgram: React.FC = () => {
  useSeo({
    title: 'Referral Partner Program | Earn 20% Recurring Commission | Review Automation Australia',
    description: 'Join the Review Automation Partner Program. Earn 20% recurring weekly commission for 52 weeks on every Australian business you refer. Perfect for web agencies, accountants, students, stay-at-home parents, and freelancers.',
    keywords: 'Referral Partner Program, Automate Reviews, Google Review Management, Earn Recurring Commission, Affiliate Program Australia, Google Review Software, Local Business Marketing, 5 Star Reviews, Smart Reviews, Automate Google Reviews',
    canonicalUrl: 'https://reviewautomation.com.au/referral-program',
    ogTitle: 'Earn 20% Recurring Commission with Review Automation Partner Program',
    ogDescription: 'Help local Australian businesses dominate Google Maps & AI Search with Google Review Management. Earn 20% weekly commission for 12 months with zero ongoing work.',
    noindex: false,
  });

  // Interactive Earnings Estimator State
  const [clientCount, setClientCount] = useState<number>(10);
  const [packageType, setPackageType] = useState<'starter' | 'growth' | 'mixed'>('growth');

  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    website: '',
    partnerType: 'Web Designer / Marketing Agency',
    otherPartnerType: '',
    howDidYouHear: 'Google Search',
    otherHowDidYouHear: '',
    referralStrategy: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Earning Calculation Math
  const getWeeklyEarnings = () => {
    if (packageType === 'starter') return clientCount * 22; // 20% of $110
    if (packageType === 'growth') return clientCount * 33; // 20% of $165
    return clientCount * 27.5; // Average mixed
  };

  const weeklyIncome = getWeeklyEarnings();
  const monthlyIncome = weeklyIncome * 4.33;
  const yearlyIncome = weeklyIncome * 52;

  // Helper function to extract maximum client device, IP, OS, and environmental telemetry
  const getEnhancedTelemetry = async () => {
    let ipInfo = {
      ipAddress: 'Unknown (AdBlock / Network Proxy)',
      ipCity: 'N/A',
      ipRegion: 'N/A',
      ipCountry: 'N/A',
      ipIsp: 'N/A',
    };

    try {
      const res = await fetch('https://ipapi.co/json/', { signal: AbortSignal.timeout(2500) });
      if (res.ok) {
        const data = await res.json();
        ipInfo = {
          ipAddress: data.ip || 'Unknown',
          ipCity: data.city || 'N/A',
          ipRegion: data.region || 'N/A',
          ipCountry: data.country_name || data.country || 'N/A',
          ipIsp: data.org || data.asn || 'N/A',
        };
      }
    } catch {
      try {
        const res2 = await fetch('https://api.ipify.org?format=json', { signal: AbortSignal.timeout(2000) });
        if (res2.ok) {
          const data2 = await res2.json();
          ipInfo.ipAddress = data2.ip || 'Unknown';
        }
      } catch {
        // Fallback silently if offline or blocked
      }
    }

    const ua = navigator.userAgent || '';
    
    // Operating System Detection
    let os = 'Unknown OS';
    if (ua.includes('Win')) os = 'Windows';
    else if (ua.includes('Mac') && !ua.includes('iPhone') && !ua.includes('iPad')) os = 'macOS';
    else if (ua.includes('iPhone')) os = 'iOS (iPhone)';
    else if (ua.includes('iPad')) os = 'iOS (iPad)';
    else if (ua.includes('Android')) os = 'Android';
    else if (ua.includes('Linux')) os = 'Linux';
    else if (ua.includes('CrOS')) os = 'Chrome OS';

    // Device Type Detection
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
    const isTablet = /(ipad|tablet|(android(?!.*mobile))|(windows(?!.*phone)(.*touch)))/i.test(ua);
    const deviceType = isTablet ? 'Tablet' : isMobile ? 'Mobile' : 'Desktop';

    // Browser Detection
    let browser = 'Unknown Browser';
    if (ua.includes('Edg/')) browser = 'Microsoft Edge';
    else if (ua.includes('Chrome/') && !ua.includes('Edg/')) browser = 'Google Chrome';
    else if (ua.includes('Safari/') && !ua.includes('Chrome/')) browser = 'Apple Safari';
    else if (ua.includes('Firefox/')) browser = 'Mozilla Firefox';

    // URL Query Parameters / UTM tags
    const urlParams = new URLSearchParams(window.location.search);

    return {
      // IP & Geolocation Metadata
      ...ipInfo,

      // Device & OS Hardware Specs
      operatingSystem: os,
      deviceType: deviceType,
      browserName: browser,
      userAgent: ua,
      userLanguage: navigator.language || (navigator.languages ? navigator.languages.join(',') : 'N/A'),
      platform: navigator.platform || 'N/A',
      maxTouchPoints: navigator.maxTouchPoints || 0,
      hasTouchSupport: (navigator.maxTouchPoints > 0 || 'ontouchstart' in window) ? 'Yes' : 'No',

      // Display & Viewport Geometry
      screenResolution: `${window.screen.width}x${window.screen.height}`,
      availableScreenResolution: `${window.screen.availWidth}x${window.screen.availHeight}`,
      viewportSize: `${window.innerWidth}x${window.innerHeight}`,
      screenColorDepth: `${window.screen.colorDepth}-bit`,
      devicePixelRatio: window.devicePixelRatio || 1,
      orientation: screen.orientation?.type || (window.innerWidth > window.innerHeight ? 'landscape' : 'portrait'),

      // Hardware Capabilities
      hardwareCpuCores: (navigator as any).hardwareConcurrency || 'N/A',
      deviceMemoryEstimate: (navigator as any).deviceMemory ? `${(navigator as any).deviceMemory} GB` : 'N/A',
      connectionType: (navigator as any).connection?.effectiveType || 'N/A',
      onlineStatus: navigator.onLine ? 'Online' : 'Offline',
      cookiesEnabled: navigator.cookieEnabled ? 'Yes' : 'No',

      // Date, Time & Timezone Context
      submittedAtIso: new Date().toISOString(),
      submittedAtLocal: new Date().toLocaleString('en-AU', { timeZoneName: 'short' }),
      timestampMs: Date.now(),
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'N/A',
      timezoneOffsetMinutes: new Date().getTimezoneOffset(),

      // Web Analytics & Referrer Context
      sourcePage: 'Referral Partner Program Page',
      pageUrl: window.location.href,
      pagePath: window.location.pathname,
      pageTitle: document.title,
      referrerUrl: document.referrer || 'Direct / Bookmark',
      utmSource: urlParams.get('utm_source') || 'N/A',
      utmMedium: urlParams.get('utm_medium') || 'N/A',
      utmCampaign: urlParams.get('utm_campaign') || 'N/A',
      utmTerm: urlParams.get('utm_term') || 'N/A',
      utmContent: urlParams.get('utm_content') || 'N/A',
      gclid: urlParams.get('gclid') || 'N/A',
      fbclid: urlParams.get('fbclid') || 'N/A',
    };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone) {
      showToast('Please fill in all required fields marked with *', 'error');
      return;
    }

    if (formData.partnerType === 'Other' && !formData.otherPartnerType.trim()) {
      showToast('Please specify your role / industry', 'error');
      return;
    }

    if (formData.howDidYouHear === 'Other' && !formData.otherHowDidYouHear.trim()) {
      showToast('Please specify how you heard about us', 'error');
      return;
    }

    setIsSubmitting(true);
    trackEvent('Form_Interaction', 'submit_attempt', formData.partnerType);

    // Capture maximum enriched telemetry
    const telemetry = await getEnhancedTelemetry();

    const payload = {
      // User Form Fields
      fullName: formData.fullName,
      companyName: formData.companyName || 'N/A',
      email: formData.email,
      phone: formData.phone,
      website: formData.website || 'N/A',
      primaryRole: formData.partnerType === 'Other' ? `Other: ${formData.otherPartnerType}` : formData.partnerType,
      howDidYouHearAboutUs: formData.howDidYouHear === 'Other' ? `Other: ${formData.otherHowDidYouHear}` : formData.howDidYouHear,
      referralStrategy: formData.referralStrategy || 'N/A',

      // Full Client System & Network Telemetry
      ...telemetry
    };

    try {
      // Send enriched JSON payload to Zapier Webhook
      await fetch('https://hooks.zapier.com/hooks/catch/15787738/460so83/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        mode: 'no-cors', // handle cross-origin webhook gracefully
        body: JSON.stringify(payload),
      });

      setIsSubmitting(false);
      setIsSubmitted(true);
      showToast('Partner Application Submitted! Welcome aboard.', 'success');
      trackEvent('Form_Interaction', 'submit_success', formData.email);
    } catch (error) {
      console.error('Webhook error:', error);
      // Even if network CORS blocks reading response, mark as submitted cleanly
      setIsSubmitting(false);
      setIsSubmitted(true);
      showToast('Partner Application Received!', 'success');
    }
  };

  return (
    <div className="min-h-screen bg-[#fffefb] text-[#404040] font-sans flex flex-col">
      <Header />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative pt-12 pb-16 sm:pt-16 sm:pb-20 bg-gradient-to-b from-amber-50/60 via-[#fffefb] to-[#fffefb] border-b border-gray-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100/80 border border-amber-300 text-amber-900 text-xs sm:text-sm font-extrabold mb-6 shadow-xs">
              <Gift className="w-4 h-4 text-amber-700 shrink-0" />
              <span>Review Automation Partner Program</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#404040] tracking-tight leading-[1.12] max-w-4xl mx-auto mb-6">
              Earn <span className="underline decoration-amber-400 decoration-wavy decoration-2 underline-offset-4">20% Recurring Revenue</span> for 12 Months on Every Client Referral
            </h1>

            <p className="text-base sm:text-xl text-gray-700 font-medium max-w-3xl mx-auto mb-10 leading-relaxed">
              Anyone can become a referral partner—whether you run a web agency, work as an accountant, study at university, care for family at home, or simply want to build a hands-off passive income stream by helping Australian local businesses grow!
            </p>

            {/* Key Value Pill Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto text-left">
              <div className="bg-white p-4 rounded-2xl border border-gray-200/80 shadow-xs flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center shrink-0">
                  <DollarSign className="w-5 h-5 text-amber-800" />
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-500 uppercase tracking-wide">20% Weekly Payouts</div>
                  <div className="text-sm font-extrabold text-[#404040]">For 52 Weeks (12 Months)</div>
                </div>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-gray-200/80 shadow-xs flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center shrink-0">
                  <TrendingUp className="w-5 h-5 text-emerald-700" />
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-500 uppercase tracking-wide">Full Add-on Coverage</div>
                  <div className="text-sm font-extrabold text-[#404040]">20% on Upgrades & Extras</div>
                </div>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-gray-200/80 shadow-xs flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-blue-700" />
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-500 uppercase tracking-wide">100% Hands-Off</div>
                  <div className="text-sm font-extrabold text-[#404040]">We Manage Tech & Support</div>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <a
                href="#partner-form"
                className="cta-gold-btn inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-black text-sm uppercase tracking-wider text-black shadow-md hover:shadow-lg transition-all"
              >
                <span>Apply to Become a Partner</span>
                <ArrowRight className="w-4 h-4 text-black" />
              </a>
            </div>

          </div>
        </section>

        {/* WHO CAN BE A PARTNER SECTION */}
        <section className="py-14 sm:py-18 bg-white border-b border-gray-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-black uppercase tracking-wider mb-3">
                <Users className="w-3.5 h-3.5 text-amber-700" />
                <span>Open To Everyone</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-[#404040]">
                Who Can Become a Referral Partner?
              </h2>
              <p className="text-gray-600 font-medium text-sm sm:text-base mt-2 max-w-2xl mx-auto">
                No technical experience required. If you know local business owners or know how to search Google Maps, you can generate ongoing commissions!
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-[#fffefb] p-6 rounded-2xl border border-gray-200/80 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-black">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <h3 className="font-extrabold text-base text-[#404040]">Students & Graduates</h3>
                <p className="text-xs text-gray-600 font-medium leading-relaxed">
                  Earn flexible recurring income while studying. Connect local cafes, mechanics, or tutors with Review Automation and build a passive cash flow.
                </p>
              </div>

              <div className="bg-[#fffefb] p-6 rounded-2xl border border-gray-200/80 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-black">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <h3 className="font-extrabold text-base text-[#404040]">Stay-at-Home Parents</h3>
                <p className="text-xs text-gray-600 font-medium leading-relaxed">
                  Generate steady income from home with minimal hours. Recommend our Google Review Management to neighborhood services or community businesses.
                </p>
              </div>

              <div className="bg-[#fffefb] p-6 rounded-2xl border border-gray-200/80 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center font-black">
                  <Briefcase className="w-5 h-5" />
                </div>
                <h3 className="font-extrabold text-base text-[#404040]">Agencies & Freelancers</h3>
                <p className="text-xs text-gray-600 font-medium leading-relaxed">
                  Add a high-margin $110-$165/wk upsell to your client web builds, SEO audits, or marketing packages with 0 maintenance work.
                </p>
              </div>

              <div className="bg-[#fffefb] p-6 rounded-2xl border border-gray-200/80 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center font-black">
                  <Building2 className="w-5 h-5" />
                </div>
                <h3 className="font-extrabold text-base text-[#404040]">Accountants & Coaches</h3>
                <p className="text-xs text-gray-600 font-medium leading-relaxed">
                  Help your advisory clients grow revenue faster by recommending automated 5-star review collection that turns client trust into new jobs.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* EARNING POTENTIAL CALCULATOR */}
        <section className="py-16 sm:py-20 bg-white border-b border-gray-100">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-black uppercase tracking-wider mb-3">
                <Calculator className="w-3.5 h-3.5 text-amber-700" />
                <span>Partner Income Calculator</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-[#404040]">
                See How Fast Your Passive Income Compounds
              </h2>
              <p className="text-gray-600 font-medium text-sm sm:text-base mt-2 max-w-2xl mx-auto">
                Use the interactive controls below to estimate your annual recurring revenue based on 20% commission across 52 weeks.
              </p>
            </div>

            <div className="bg-[#fffefb] rounded-3xl border border-gray-200 p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Controls */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <label className="block text-sm font-extrabold text-[#404040] mb-2 flex justify-between items-center">
                    <span>Number of Referred Clients:</span>
                    <span className="text-xl font-black text-amber-800 bg-amber-100 px-3 py-1 rounded-lg">
                      {clientCount} Clients
                    </span>
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="50"
                    value={clientCount}
                    onChange={(e) => setClientCount(parseInt(e.target.value))}
                    className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  />
                  <div className="flex justify-between text-xs text-gray-400 font-semibold mt-1">
                    <span>1 client</span>
                    <span>25 clients</span>
                    <span>50 clients</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-extrabold text-[#404040] mb-2">
                    Average Referred Package Type:
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setPackageType('starter')}
                      className={`py-2.5 px-3 rounded-xl text-xs font-extrabold transition-all border cursor-pointer ${
                        packageType === 'starter'
                          ? 'bg-[#404040] text-[#ffd700] border-gray-800 shadow-xs'
                          : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      Starter ($110/wk)
                    </button>
                    <button
                      type="button"
                      onClick={() => setPackageType('growth')}
                      className={`py-2.5 px-3 rounded-xl text-xs font-extrabold transition-all border cursor-pointer ${
                        packageType === 'growth'
                          ? 'bg-[#404040] text-[#ffd700] border-gray-800 shadow-xs'
                          : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      Growth ($165/wk)
                    </button>
                    <button
                      type="button"
                      onClick={() => setPackageType('mixed')}
                      className={`py-2.5 px-3 rounded-xl text-xs font-extrabold transition-all border cursor-pointer ${
                        packageType === 'mixed'
                          ? 'bg-[#404040] text-[#ffd700] border-gray-800 shadow-xs'
                          : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      Mixed Average
                    </button>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 text-xs text-amber-950 font-medium space-y-1">
                  <div className="font-bold flex items-center gap-1.5 text-amber-900">
                    <Sparkles className="w-4 h-4 text-amber-700" />
                    <span>Expansion Income Guarantee</span>
                  </div>
                  <p>
                    If any referred client adds additional services within 12 months (e.g. Auto-Reply AI @ $110/wk or Goldmine Campaign @ $550), you receive an extra 20% commission on those additions automatically!
                  </p>
                </div>
              </div>

              {/* Output Display Card */}
              <div className="lg:col-span-6 bg-[#404040] text-white p-6 sm:p-8 rounded-2xl shadow-md border border-gray-700 text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-amber-400/10 rounded-full blur-2xl"></div>

                <div className="text-xs font-extrabold uppercase tracking-widest text-amber-400 mb-2">
                  Your Estimated Recurring Income
                </div>

                <div className="text-4xl sm:text-5xl font-black text-[#ffd700] tracking-tight mb-2">
                  ${yearlyIncome.toLocaleString('en-AU', { maximumFractionDigits: 0 })} AUD
                  <span className="text-xs font-bold text-gray-300 block text-center mt-1">/ year in passive commissions</span>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-gray-700 text-left">
                  <div className="bg-gray-800/80 p-3 rounded-xl border border-gray-700">
                    <div className="text-[11px] font-bold text-gray-400 uppercase">Weekly Payout</div>
                    <div className="text-lg font-black text-white">${weeklyIncome.toLocaleString('en-AU')} / wk</div>
                  </div>
                  <div className="bg-gray-800/80 p-3 rounded-xl border border-gray-700">
                    <div className="text-[11px] font-bold text-gray-400 uppercase">Monthly Payout</div>
                    <div className="text-lg font-black text-white">${Math.round(monthlyIncome).toLocaleString('en-AU')} / mo</div>
                  </div>
                </div>

                <div className="mt-6 text-xs text-gray-400 font-medium italic">
                  *Based on 52-week client retention on 20% commission rate. Payments deposited on the 15th of each month upon monthly invoice receipt.
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* WHY IT'S AN EASY SELL & THOUSANDS OF LEADS */}
        <section className="py-16 sm:py-20 bg-[#fffefb] border-b border-gray-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-4xl font-black text-[#404040] tracking-tight">
                Why Review Automation is the Easiest Sell in Australia
              </h2>
              <p className="text-gray-600 font-medium text-sm sm:text-base mt-2 max-w-2xl mx-auto">
                Every Australian local business owner knows they need 5-star Google reviews. You are giving them a plug-and-play solution that makes money back in days.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200/80 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-800 mb-6 font-black">
                    <Zap className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-extrabold text-[#404040] mb-3">
                    Thousands of Warm Leads on Google Maps
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                    Search any Australian city on Google Maps for plumbers, electricians, dentists, mechanics, or mortgage brokers. Hundreds sit on fewer than 25 reviews with thousands of happy clients. The market is massive and actively searching for help.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-gray-100 text-xs font-bold text-amber-900 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Endless Australian target markets</span>
                </div>
              </div>

              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200/80 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-800 mb-6 font-black">
                    <Award className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-extrabold text-[#404040] mb-3">
                    Instant ROI for Your Clients
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                    A single extra 5-star review can secure a $2,000+ job for a tradie or a $5,000+ client for an accountant. At just $110/wk, Review Automation pays for itself with a fraction of one new client job per month.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-gray-100 text-xs font-bold text-amber-900 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>High retention rate (clients stay for years)</span>
                </div>
              </div>

              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200/80 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-800 mb-6 font-black">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-extrabold text-[#404040] mb-3">
                    Zero Work After the Referral
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                    You never have to manage software, troubleshoot APIs, or answer client support calls. Review Automation handles CRM setup (Xero, ServiceM8, MYOB), mobile SMS routing, and client support 100%.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-gray-100 text-xs font-bold text-amber-900 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Pure hands-off passive income</span>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* WIN-WIN-WIN NARRATIVE & GOOGLE / AI SEARCH ADVANTAGE */}
        <section className="py-16 sm:py-20 bg-amber-50/40 border-b border-amber-200/60">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-amber-300 text-amber-900 text-xs font-black uppercase tracking-wider mb-4 shadow-xs">
              <Users className="w-4 h-4 text-amber-700 shrink-0" />
              <span>A Genuine Win-Win-Win Partnership</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black text-[#404040] mb-6">
              You Help Businesses Earn Thousands More, While Earning Ongoing Revenue Yourself
            </h2>

            <p className="text-sm sm:text-lg text-gray-700 font-medium max-w-3xl mx-auto leading-relaxed mb-10">
              When you introduce a business to Review Automation, you aren’t selling software — you are handing them a competitive moat. In 2026, Google Maps Pack rankings and AI Search engines (like SearchGPT, Perplexity, and ChatGPT) strictly rank local businesses with high review velocity and fresh 5-star customer feedback.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs">
                <div className="text-amber-800 font-black text-xs uppercase tracking-wider mb-2">1. Your Client Wins</div>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-medium">
                  Gets more 5-star reviews on autopilot, ranks #1 on Google Maps, gains AI search visibility, and wins high-value jobs away from competitors.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs">
                <div className="text-emerald-800 font-black text-xs uppercase tracking-wider mb-2">2. You Win</div>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-medium">
                  Earn 20% recurring weekly commission on their subscription for 52 weeks, plus 20% on all future add-ons and campaign upgrades.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs">
                <div className="text-blue-800 font-black text-xs uppercase tracking-wider mb-2">3. Their Customers Win</div>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-medium">
                  Enjoy a seamless, 1-click SMS feedback loop to share positive experiences or communicate private feedback directly to management.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* TIPS & HINTS FOR ONGOING INCOME WITH LITTLE WORK */}
        <section className="py-16 sm:py-20 bg-white border-b border-gray-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-black uppercase tracking-wider mb-3">
                <Briefcase className="w-3.5 h-3.5 text-amber-700" />
                <span>How To Make Ongoing Money Alongside Your Work</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-[#404040]">
                Easy Tips & Strategies for Referral Partners
              </h2>
              <p className="text-gray-600 font-medium text-sm sm:text-base mt-2 max-w-2xl mx-auto">
                Integrating Review Automation into your existing daily routine takes minimal effort and delivers predictable recurring payouts.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              
              <div className="bg-[#fffefb] p-6 rounded-2xl border border-gray-200/80 shadow-xs">
                <div className="text-xs font-black uppercase tracking-wider text-amber-800 mb-2">
                  💻 Web Designers & Agencies
                </div>
                <h3 className="text-base font-extrabold text-[#404040] mb-2">
                  Add to Website Launch Checklists
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                  When launching a new website or performing an SEO audit, recommend Review Automation as the essential reputation engine. Every new site needs reviews to convert traffic.
                </p>
              </div>

              <div className="bg-[#fffefb] p-6 rounded-2xl border border-gray-200/80 shadow-xs">
                <div className="text-xs font-black uppercase tracking-wider text-emerald-800 mb-2">
                  📊 Accountants & Bookkeepers
                </div>
                <h3 className="text-base font-extrabold text-[#404040] mb-2">
                  Suggest During Client BAS / Tax Reviews
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                  Mention Review Automation during quarterly check-ins or Xero setup sessions as an immediate cashflow generator that requires zero extra labor from their team.
                </p>
              </div>

              <div className="bg-[#fffefb] p-6 rounded-2xl border border-gray-200/80 shadow-xs">
                <div className="text-xs font-black uppercase tracking-wider text-blue-800 mb-2">
                  🎓 Students & Stay-At-Home Parents
                </div>
                <h3 className="text-base font-extrabold text-[#404040] mb-2">
                  Contact Local Google Maps Businesses
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                  Open Google Maps in your suburb, search for local plumbers, hairdressers, or dentists with fewer than 30 reviews, and send them a friendly quick text message or email about getting 50+ 5-star reviews on autopilot.
                </p>
              </div>

              <div className="bg-[#fffefb] p-6 rounded-2xl border border-gray-200/80 shadow-xs">
                <div className="text-xs font-black uppercase tracking-wider text-purple-800 mb-2">
                  ⚙️ Software & CRM Implementers
                </div>
                <h3 className="text-base font-extrabold text-[#404040] mb-2">
                  Offer During ServiceM8 / Xero Onboarding
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                  If you help trade businesses set up ServiceM8, MYOB, or Tradify, plug in Review Automation to turn completed job cards into automated 5-star Google review requests.
                </p>
              </div>

              <div className="bg-[#fffefb] p-6 rounded-2xl border border-gray-200/80 shadow-xs">
                <div className="text-xs font-black uppercase tracking-wider text-rose-800 mb-2">
                  🛠️ Community & Network Groups
                </div>
                <h3 className="text-base font-extrabold text-[#404040] mb-2">
                  Share in Industry Email / Social Groups
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                  Share your partner referral recommendation link inside local business networking groups, Facebook small business groups, or trade WhatsApp chats.
                </p>
              </div>

              <div className="bg-[#fffefb] p-6 rounded-2xl border border-gray-200/80 shadow-xs">
                <div className="text-xs font-black uppercase tracking-wider text-amber-800 mb-2">
                  ✉️ The 1-Minute Warm Email Intro
                </div>
                <h3 className="text-base font-extrabold text-[#404040] mb-2">
                  CC Us on a Warm Introduction
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                  Simply send a 2-line warm email connecting a business owner to <span className="font-bold text-gray-800">info@reviewautomation.com.au</span>. We take care of the demonstration, setup, and billing, and credit your account!
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* PAYOUT TERMS & SCHEDULE */}
        <section className="py-16 sm:py-20 bg-[#fffefb] border-b border-gray-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="bg-[#404040] text-white rounded-3xl p-8 sm:p-12 shadow-lg border border-gray-800">
              <div className="text-center max-w-2xl mx-auto mb-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400 text-black text-xs font-black uppercase tracking-wider mb-3">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Partner Terms & Payment Schedule</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-[#ffd700]">
                  Transparent Monthly Payout & GST Guidelines
                </h2>
                <p className="text-gray-300 text-xs sm:text-sm font-medium mt-2">
                  We keep accounting simple, predictable, and fully transparent.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left border-t border-gray-700 pt-8">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-amber-400 font-extrabold text-sm uppercase tracking-wider">
                    <span className="w-6 h-6 rounded-full bg-amber-400 text-black flex items-center justify-center text-xs font-black">1</span>
                    <span>Submit Monthly Invoice</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-medium">
                    At the end of each calendar month, send your invoice (including your Australian bank details or PayPal info) to <strong className="text-white">info@reviewautomation.com.au</strong>.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-amber-400 font-extrabold text-sm uppercase tracking-wider">
                    <span className="w-6 h-6 rounded-full bg-amber-400 text-black flex items-center justify-center text-xs font-black">2</span>
                    <span>Payout Deposited on the 15th</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-medium">
                    Commissions are transferred directly into your nominated account on the <strong className="text-white">15th of the following month</strong>.
                  </p>
                </div>
              </div>

              {/* GST & INVOICE CALCULATION RULES CARD */}
              <div className="mt-8 bg-gray-800/90 rounded-2xl p-6 sm:p-8 border border-gray-700 space-y-4 text-left">
                <div className="flex items-center gap-2 text-[#ffd700] font-black text-sm uppercase tracking-wider">
                  <Calculator className="w-4.5 h-4.5 text-amber-400" />
                  <span>GST & Invoice Calculation Breakdown</span>
                </div>
                <p className="text-xs sm:text-sm text-gray-200 leading-relaxed font-medium">
                  All Review Automation client subscription prices are <strong>inclusive of GST</strong> (e.g. Starter Plan is $110/week incl. GST = $100 ex-GST + $10 GST). How you structure your 20% commission invoice depends on your GST registration status:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  {/* Option A: Not Registered for GST */}
                  <div className="bg-gray-900/90 p-5 rounded-xl border border-gray-700 space-y-2">
                    <div className="text-xs font-black text-amber-400 uppercase tracking-wide flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block"></span>
                      <span>If You Are NOT Registered for GST</span>
                    </div>
                    <p className="text-xs text-gray-300 leading-relaxed font-medium">
                      Take out the GST component from the total price and invoice 20% of the ex-GST base amount.
                    </p>
                    <div className="bg-black/50 p-3 rounded-lg border border-gray-800 font-mono text-[11px] text-amber-200 space-y-1">
                      <div>Client Price: $110 incl. GST ($100 ex-GST)</div>
                      <div>Your Invoice: 20% of $100 = <strong className="text-amber-300">$20.00 Total</strong></div>
                    </div>
                  </div>

                  {/* Option B: Registered for GST */}
                  <div className="bg-gray-900/90 p-5 rounded-xl border border-gray-700 space-y-2">
                    <div className="text-xs font-black text-emerald-400 uppercase tracking-wide flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block"></span>
                      <span>If You ARE Registered for GST</span>
                    </div>
                    <p className="text-xs text-gray-300 leading-relaxed font-medium">
                      Send us an invoice for 20% of the entire price plus 10% GST added on top.
                    </p>
                    <div className="bg-black/50 p-3 rounded-lg border border-gray-800 font-mono text-[11px] text-emerald-200 space-y-1">
                      <div>Client Price: $110 incl. GST</div>
                      <div>Your Invoice: $20 + $2 GST = <strong className="text-emerald-300">$22.00 Total</strong></div>
                    </div>
                  </div>
                </div>

                <div className="text-[12px] text-gray-300 font-medium pt-3 border-t border-gray-700/80 flex items-center gap-2">
                  <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Send all monthly invoices directly to: <strong className="text-white underline">info@reviewautomation.com.au</strong></span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-700/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-300 font-medium">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Commissions guaranteed for up to 12 months (52 weeks) per referred client.</span>
                </div>
                <div className="text-amber-400 font-bold">
                  Questions? info@reviewautomation.com.au
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* PARTNER SIGN-UP FORM */}
        <section id="partner-form" className="py-16 sm:py-24 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-black uppercase tracking-wider mb-3">
                <Share2 className="w-3.5 h-3.5 text-amber-700" />
                <span>Join The Partner Program</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-[#404040]">
                Apply for Your Referral Partner Account
              </h2>
              <p className="text-gray-600 font-medium text-sm sm:text-base mt-2">
                Fill out the quick partner form below. Our team will verify your details and send your partner referral link & intro assets within 24 hours.
              </p>
            </div>

            {isSubmitted ? (
              <div className="bg-emerald-50 border-2 border-emerald-300 rounded-3xl p-8 sm:p-12 text-center shadow-sm space-y-4">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-700">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-black text-emerald-950">
                  Partner Application Submitted Successfully!
                </h3>
                <p className="text-sm text-emerald-900 font-medium max-w-lg mx-auto leading-relaxed">
                  Thank you for joining the Review Automation Partner Program, <strong>{formData.fullName}</strong>! We have received your application. Our team will email your partner tracking code and intro kit shortly.
                </p>
                <div className="pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({
                        fullName: '',
                        companyName: '',
                        email: '',
                        phone: '',
                        website: '',
                        partnerType: 'Web Designer / Marketing Agency',
                        otherPartnerType: '',
                        howDidYouHear: 'Google Search',
                        otherHowDidYouHear: '',
                        referralStrategy: '',
                      });
                    }}
                    className="px-6 py-2.5 rounded-xl bg-[#404040] text-[#ffd700] text-xs font-extrabold uppercase tracking-wider hover:bg-gray-800 cursor-pointer"
                  >
                    Submit Another Application
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-[#fffefb] rounded-3xl border border-gray-200 p-6 sm:p-10 shadow-sm space-y-6">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-extrabold text-[#404040] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sarah Jenkins"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-[#404040] mb-1.5">
                      Company / Business Name (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Apex Digital or Personal"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-extrabold text-[#404040] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="sarah@example.com.au"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-[#404040] mb-1.5">
                      Mobile Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="0400 000 000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-extrabold text-[#404040] mb-1.5">
                      Website / Social Profile (Optional)
                    </label>
                    <input
                      type="url"
                      placeholder="https://apexdigital.com.au"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-[#404040] mb-1.5">
                      Primary Role / Industry *
                    </label>
                    <select
                      value={formData.partnerType}
                      onChange={(e) => setFormData({ ...formData, partnerType: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-amber-400 focus:outline-none bg-white font-medium"
                    >
                      <option value="Web Designer / Marketing Agency">Web Designer / Marketing Agency</option>
                      <option value="Accountant / Bookkeeper">Accountant / Bookkeeper</option>
                      <option value="Business Coach / Consultant">Business Coach / Consultant</option>
                      <option value="Student / University Graduate">Student / University Graduate</option>
                      <option value="Stay-at-Home Parent">Stay-at-Home Parent</option>
                      <option value="Freelancer / Side Hustler">Freelancer / Side Hustler</option>
                      <option value="Trade Owner / Local Business">Trade Owner / Local Business</option>
                      <option value="Other">Other Role</option>
                    </select>
                  </div>
                </div>

                {/* Conditional Text Field for Other Role */}
                {formData.partnerType === 'Other' && (
                  <div className="animate-fade-in">
                    <label className="block text-xs font-extrabold text-[#404040] mb-1.5">
                      Specify Your Role / Industry *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Please specify your role..."
                      value={formData.otherPartnerType}
                      onChange={(e) => setFormData({ ...formData, otherPartnerType: e.target.value })}
                      className="w-full px-4 py-3 border border-amber-300 rounded-xl text-sm focus:ring-2 focus:ring-amber-400 focus:outline-none bg-amber-50/30"
                    />
                  </div>
                )}

                {/* How Did You Hear About Us Field */}
                <div>
                  <label className="block text-xs font-extrabold text-[#404040] mb-1.5">
                    How did you hear about us? *
                  </label>
                  <select
                    value={formData.howDidYouHear}
                    onChange={(e) => setFormData({ ...formData, howDidYouHear: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-amber-400 focus:outline-none bg-white font-medium"
                  >
                    <option value="Google Search">Google Search</option>
                    <option value="Social Media (LinkedIn / Facebook / Instagram)">Social Media (LinkedIn / Facebook / Instagram)</option>
                    <option value="Word of Mouth / Friend Referral">Word of Mouth / Friend Referral</option>
                    <option value="Industry Community / Forum">Industry Community / Forum</option>
                    <option value="Email / Newsletter">Email / Newsletter</option>
                    <option value="Other">Other Source</option>
                  </select>
                </div>

                {/* Conditional Text Field for How Did You Hear About Us */}
                {formData.howDidYouHear === 'Other' && (
                  <div className="animate-fade-in">
                    <label className="block text-xs font-extrabold text-[#404040] mb-1.5">
                      Specify how you heard about us *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Please specify how you heard about us..."
                      value={formData.otherHowDidYouHear}
                      onChange={(e) => setFormData({ ...formData, otherHowDidYouHear: e.target.value })}
                      className="w-full px-4 py-3 border border-amber-300 rounded-xl text-sm focus:ring-2 focus:ring-amber-400 focus:outline-none bg-amber-50/30"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-extrabold text-[#404040] mb-1.5">
                    How do you plan to introduce clients? (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="e.g. Introducing my local business connections or searching local tradies on Google Maps..."
                    value={formData.referralStrategy}
                    onChange={(e) => setFormData({ ...formData, referralStrategy: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-amber-400 focus:outline-none resize-none"
                  ></textarea>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="cta-gold-btn w-full py-4 rounded-xl font-black text-sm uppercase tracking-wider text-black flex items-center justify-center gap-2 cursor-pointer shadow-md hover:shadow-lg transition-all"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                        <span>Submitting Application...</span>
                      </>
                    ) : (
                      <>
                        <span>Apply to Become a Partner Now</span>
                        <ArrowRight className="w-4 h-4 text-black" />
                      </>
                    )}
                  </button>
                </div>

                <div className="p-3.5 bg-amber-50/80 border border-amber-200/80 rounded-xl text-xs text-amber-950 font-medium space-y-1 text-center">
                  <div className="font-bold flex items-center justify-center gap-1.5 text-amber-900">
                    <Calculator className="w-3.5 h-3.5 text-amber-700" />
                    <span>Monthly Invoicing & GST Terms</span>
                  </div>
                  <p className="text-[11px] text-amber-900/90 leading-relaxed">
                    All client prices are inclusive of GST. If registered for GST, invoice 20% on the gross total ($22/wk on $110 plan). If not registered for GST, invoice 20% on the ex-GST base ($20/wk on $110 plan). Send invoices to <strong>info@reviewautomation.com.au</strong> at the end of each month.
                  </p>
                </div>

                <div className="text-center text-xs text-gray-500 font-medium pt-2 flex items-center justify-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-amber-700" />
                  <span>Questions? Email our team anytime at <a href="mailto:info@reviewautomation.com.au" className="font-bold text-gray-800 hover:underline">info@reviewautomation.com.au</a></span>
                </div>

              </form>
            )}

          </div>
        </section>

      </main>
    </div>
  );
};

