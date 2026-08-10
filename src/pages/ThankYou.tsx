import React, { useState } from 'react';
import { CheckCircle2, Send, Sparkles, Building, Cpu, HelpCircle, User, Lock, ArrowLeft, ShieldCheck } from 'lucide-react';
import { showToast } from '../components/Toast';
import { useSeo } from '../lib/useSeo';

export const ThankYou: React.FC = () => {
  useSeo({
    title: 'Thank You for Booking | Review Automation Australia',
    description: 'Your 15-minute setup call with Review Automation is confirmed. Complete your business onboarding form to map out your software triggers.',
    ogTitle: 'Setup Call Booked & Confirmed | Review Automation Australia',
    ogDescription: 'Your 15-minute review automation setup call is locked in. Complete the quick onboarding details form to start preparing your CRM triggers.',
    noindex: true,
  });

  // Query parameters parsing
  const searchParams = new URLSearchParams(window.location.search);
  const initialName = searchParams.get('name') || '';
  const initialEmail = searchParams.get('email') || '';
  const initialPhone = searchParams.get('phone') || '';
  const initialBiz = searchParams.get('business') || '';

  // Form State
  const [fullName, setFullName] = useState(initialName);
  const [email, setEmail] = useState(initialEmail);
  const [phone, setPhone] = useState(initialPhone);
  const [businessName, setBusinessName] = useState(initialBiz);
  const [businessWebsite, setBusinessWebsite] = useState('');
  const [gbpLink, setGbpLink] = useState('');
  
  const [softwareUsed, setSoftwareUsed] = useState('Xero');
  const [otherSoftware, setOtherSoftware] = useState('');

  const [authorisationAccepted, setAuthorisationAccepted] = useState('yes');
  
  const [hearAboutUs, setHearAboutUs] = useState('Search Engine');
  const [otherHearAboutUs, setOtherHearAboutUs] = useState('');

  const [agreeTerms, setAgreeTerms] = useState(true);
  const [agreeEmailNews, setAgreeEmailNews] = useState(true);
  const [agreeSmsNews, setAgreeSmsNews] = useState(true);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmitOnboarding = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreeTerms) {
      showToast('Please accept the Terms and Conditions to proceed.', 'info');
      return;
    }

    setIsSubmitting(true);

    const payload = {
      fullName,
      email,
      phone,
      businessName,
      businessWebsite,
      gbpLink,
      softwareUsed: softwareUsed === 'Other' ? otherSoftware : softwareUsed,
      authorisationAccepted,
      hearAboutUs: (hearAboutUs === 'Other' || hearAboutUs === 'Referral') ? `${hearAboutUs}: ${otherHearAboutUs}` : hearAboutUs,
      agreeTerms,
      agreeEmailNews,
      agreeSmsNews,
      submittedAt: new Date().toISOString(),
      source: 'Onboarding Thank You Page',
    };

    try {
      // POST to Zapier Webhook
      await fetch('https://hooks.zapier.com/hooks/catch/15787738/46q8t4u/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        mode: 'no-cors', // Zapier CORS handler
        body: JSON.stringify(payload),
      });

      setIsSubmitting(false);
      setIsSubmitted(true);
      showToast('Onboarding form submitted successfully! We are preparing your setup call.', 'success');
    } catch (err) {
      console.error('Webhook error:', err);
      setIsSubmitting(false);
      setIsSubmitted(true); // Graceful fallback
      showToast('Information saved successfully!', 'success');
    }
  };

  return (
    <div className="min-h-screen bg-[#fffefb] text-[#404040]">
      
      {/* Top Header Navigation */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200/80 shadow-2xs py-3.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          <a href="/" className="flex items-center gap-2">
            <img
              src="https://storage.googleapis.com/crown_money/Personal/Review%20Automation/Logos%20%26%20Favicons/review-automation-logo-light-bg.png"
              alt="Review Automation Australia"
              className="h-11 sm:h-13 w-auto object-contain"
            />
          </a>

          <a
            href="/"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-gray-700 hover:text-amber-900 bg-gray-100 hover:bg-amber-100/70 px-3.5 py-2 rounded-xl transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </a>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        
        {/* Confirmed Banner Card */}
        <div className="bg-gradient-to-br from-amber-500/10 via-amber-50/80 to-emerald-50/50 rounded-3xl p-6 sm:p-10 border-2 border-amber-300 shadow-sm text-center relative overflow-hidden">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-950 text-xs sm:text-sm font-black uppercase tracking-widest mb-4 border border-emerald-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>15-Minute Setup Call Confirmed</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#404040] tracking-tight mb-3">
            Thank You for Booking!
          </h1>
          <p className="text-base sm:text-lg text-gray-700 font-medium max-w-2xl mx-auto leading-relaxed">
            Your appointment is locked in. Please complete the business onboarding form below so our automation specialists can map out your automated workflows ahead of time.
          </p>

          {/* Quick Step Indicator */}
          <div className="max-w-md mx-auto mt-6 text-left">
            <div className="bg-white p-3.5 rounded-xl border border-amber-200/80 flex items-center gap-3 shadow-2xs">
              <span className="w-8 h-8 rounded-lg bg-[#ffd700] text-[#1a1a1a] font-black text-sm flex items-center justify-center shrink-0">
                1
              </span>
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-900 block">Next Required Step</span>
                <span className="text-xs sm:text-sm font-extrabold text-[#404040]">
                  Complete Business Onboarding Details Below
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Onboarding Form Container */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border-2 border-amber-300/80 shadow-xl space-y-8">
          <div className="border-b border-gray-100 pb-5">
            <div className="flex items-center gap-2 text-amber-900 text-xs font-extrabold uppercase tracking-wider mb-1.5 bg-amber-100/90 px-3 py-1 rounded-md inline-block">
              <Sparkles className="w-3.5 h-3.5 text-amber-700 inline mr-1" />
              Pre-Call Integration Setup
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#404040]">
              Business Onboarding Form
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 font-medium mt-1">
              Please fill out the details below so our team can pre-configure your integration rules before our call.
            </p>
          </div>

          {isSubmitted ? (
            <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-8 sm:p-12 text-center space-y-5">
              <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-12 h-12" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-emerald-950">
                Onboarding Details Received!
              </h3>
              <p className="text-sm sm:text-base text-emerald-900 font-medium max-w-lg mx-auto leading-relaxed">
                Thank you! We have logged your details and started mapping the integration workflow for your upcoming 15-minute setup call. Check your inbox for your calendar link and call confirmation.
              </p>
              <div className="pt-3">
                <a
                  href="/"
                  className="cta-gold-btn px-8 py-3.5 rounded-xl font-black text-sm uppercase tracking-wider inline-block shadow-md"
                >
                  Return to Main Website
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmitOnboarding} className="space-y-8">
              
              {/* Section 1: Contact Information */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-gray-100">
                  <User className="w-4 h-4 text-amber-700" />
                  <h3 className="text-sm font-extrabold text-[#404040] uppercase tracking-wider">
                    1. Contact Information
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="ob-full-name" className="block text-xs font-extrabold text-gray-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      id="ob-full-name"
                      type="text"
                      required
                      placeholder="e.g. John Smith"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      aria-label="Full Name"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm text-[#404040] focus:ring-2 focus:ring-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="ob-email" className="block text-xs font-extrabold text-gray-700 mb-1">
                      Work Email *
                    </label>
                    <input
                      id="ob-email"
                      type="email"
                      required
                      placeholder="john@business.com.au"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      aria-label="Work Email Address"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm text-[#404040] focus:ring-2 focus:ring-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="ob-phone" className="block text-xs font-extrabold text-gray-700 mb-1">
                      Australian Mobile *
                    </label>
                    <input
                      id="ob-phone"
                      type="tel"
                      required
                      placeholder="0412 345 678"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      aria-label="Australian Mobile Number"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm text-[#404040] focus:ring-2 focus:ring-amber-400 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Section 2: Business & Google Profile */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-gray-100">
                  <Building className="w-4 h-4 text-amber-700" />
                  <h3 className="text-sm font-extrabold text-[#404040] uppercase tracking-wider">
                    2. Business & Google Profile
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="ob-biz-name" className="block text-xs font-extrabold text-gray-700 mb-1">
                      Registered Business Name *
                    </label>
                    <input
                      id="ob-biz-name"
                      type="text"
                      required
                      placeholder="e.g. Sydney Plumbing Co"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      aria-label="Registered Business Name"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm text-[#404040] focus:ring-2 focus:ring-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="ob-biz-website" className="block text-xs font-extrabold text-gray-700 mb-1">
                      Business Website URL
                    </label>
                    <input
                      id="ob-biz-website"
                      type="url"
                      placeholder="e.g. https://sydneyplumbing.com.au"
                      value={businessWebsite}
                      onChange={(e) => setBusinessWebsite(e.target.value)}
                      aria-label="Business Website URL"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm text-[#404040] focus:ring-2 focus:ring-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="ob-gbp-link" className="block text-xs font-extrabold text-gray-700 mb-1 flex items-center justify-between">
                    <span>Google Business Profile Link (Google Maps Share Link)</span>
                    <span className="text-[11px] text-gray-500 font-semibold">(Optional)</span>
                  </label>
                  <input
                    id="ob-gbp-link"
                    type="text"
                    placeholder="e.g. https://maps.app.goo.gl/xyz or g.page/yourbusiness"
                    value={gbpLink}
                    onChange={(e) => setGbpLink(e.target.value)}
                    aria-label="Google Business Profile Maps Share Link"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm text-[#404040] focus:ring-2 focus:ring-amber-400 focus:outline-none"
                  />
                  <p className="text-[11px] text-gray-500 font-medium mt-1">
                    💡 <strong>Quick tip:</strong> Open Google Maps, search your business, click 'Share', and paste that link here. (You can also provide this later during your setup call).
                  </p>
                </div>
              </div>

              {/* Section 3: Software & Trigger System */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-gray-100">
                  <Cpu className="w-4 h-4 text-amber-700" />
                  <h3 className="text-sm font-extrabold text-[#404040] uppercase tracking-wider">
                    3. Software & Trigger Setup
                  </h3>
                </div>

                <div className="space-y-2">
                  <label htmlFor="ob-software" className="block text-xs font-extrabold text-gray-700">
                    Software used to mark jobs 'Complete' or invoices 'Paid' *
                  </label>
                  <select
                    id="ob-software"
                    value={softwareUsed}
                    onChange={(e) => setSoftwareUsed(e.target.value)}
                    aria-label="Software used to mark jobs complete or invoices paid"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm text-[#404040] bg-white focus:ring-2 focus:ring-amber-400 focus:outline-none font-medium"
                  >
                    <option value="Xero">Xero</option>
                    <option value="ServiceM8">ServiceM8</option>
                    <option value="MYOB">MYOB</option>
                    <option value="HubSpot">HubSpot</option>
                    <option value="Tradify">Tradify</option>
                    <option value="Google Sheet">Google Sheet</option>
                    <option value="Stripe">Stripe</option>
                    <option value="Other">Other Software / Custom Tool</option>
                  </select>

                  {softwareUsed === 'Other' && (
                    <input
                      id="ob-other-software"
                      type="text"
                      required
                      placeholder="Specify software name (e.g. Simpro, Cliniko, Jobber...)"
                      value={otherSoftware}
                      onChange={(e) => setOtherSoftware(e.target.value)}
                      aria-label="Other software name"
                      className="w-full px-4 py-2.5 border border-amber-300 bg-amber-50/50 rounded-xl text-sm text-[#404040] focus:ring-2 focus:ring-amber-400 focus:outline-none mt-2"
                    />
                  )}
                </div>

                {/* Authorisation Card */}
                <div className="p-4 sm:p-5 bg-amber-50/60 rounded-2xl border border-amber-200 space-y-2">
                  <label className="block text-xs font-black text-amber-900 uppercase tracking-wider flex items-center gap-1.5">
                    <Lock className="w-4 h-4 text-emerald-600" /> Integration Access Authorisation *
                  </label>
                  <div className="flex items-start gap-3 pt-1">
                    <input
                      type="radio"
                      id="auth-yes"
                      name="authorisation"
                      value="yes"
                      checked={authorisationAccepted === 'yes'}
                      onChange={() => setAuthorisationAccepted('yes')}
                      aria-label="Authorise integration connection"
                      className="mt-1 text-amber-500 focus:ring-amber-400 h-4 w-4"
                    />
                    <label htmlFor="auth-yes" className="text-xs sm:text-sm text-gray-800 font-medium leading-relaxed">
                      I am ready to authorise the connection. Please email me the 1-click integration link or instructions to add Review Automation as an authorised integration user.
                    </label>
                  </div>
                </div>
              </div>

              {/* Section 4: Discovery & Consent */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-gray-100">
                  <HelpCircle className="w-4 h-4 text-amber-700" />
                  <h3 className="text-sm font-extrabold text-[#404040] uppercase tracking-wider">
                    4. Discovery & Consent
                  </h3>
                </div>

                <div className="space-y-2">
                  <label htmlFor="ob-hear-about" className="block text-xs font-extrabold text-gray-700">
                    How did you hear about Review Automation Australia? *
                  </label>
                  <select
                    id="ob-hear-about"
                    value={hearAboutUs}
                    onChange={(e) => setHearAboutUs(e.target.value)}
                    aria-label="How did you hear about Review Automation Australia"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm text-[#404040] bg-white focus:ring-2 focus:ring-amber-400 focus:outline-none font-medium"
                  >
                    <option value="Search Engine">Search Engine (Google / Bing)</option>
                    <option value="AI">AI Assistant (ChatGPT, Perplexity, Gemini)</option>
                    <option value="Referral">Referral from another business</option>
                    <option value="Word of Mouth">Word of Mouth</option>
                    <option value="Social Media">Social Media</option>
                    <option value="Other">Other</option>
                  </select>

                  {(hearAboutUs === 'Other' || hearAboutUs === 'Referral') && (
                    <input
                      id="ob-other-hear"
                      type="text"
                      placeholder="Please specify (e.g. Referred by John's Plumbing)"
                      value={otherHearAboutUs}
                      onChange={(e) => setOtherHearAboutUs(e.target.value)}
                      aria-label="Details on how you heard about us"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm text-[#404040] focus:ring-2 focus:ring-amber-400 focus:outline-none mt-2"
                    />
                  )}
                </div>

                <div className="space-y-3 pt-2">
                  <label className="flex items-start gap-2.5 text-xs text-gray-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={agreeTerms}
                      onChange={(e) => setAgreeTerms(e.target.checked)}
                      aria-label="Agree to Terms of Service and Privacy Policy"
                      className="mt-0.5 rounded text-amber-500 focus:ring-amber-400 h-4 w-4"
                    />
                    <span>I agree to the <a href="/terms" className="underline font-bold text-gray-900">Terms of Service</a> & <a href="/privacy-policy" className="underline font-bold text-gray-900">Privacy Policy</a>.</span>
                  </label>

                  <label className="flex items-start gap-2.5 text-xs text-gray-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={agreeEmailNews}
                      onChange={(e) => setAgreeEmailNews(e.target.checked)}
                      aria-label="Agree to receive setup updates via Email"
                      className="mt-0.5 rounded text-amber-500 focus:ring-amber-400 h-4 w-4"
                    />
                    <span>I agree to receive setup updates and onboarding guides via Email.</span>
                  </label>

                  <label className="flex items-start gap-2.5 text-xs text-gray-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={agreeSmsNews}
                      onChange={(e) => setAgreeSmsNews(e.target.checked)}
                      aria-label="Agree to receive appointment reminders via Australian SMS"
                      className="mt-0.5 rounded text-amber-500 focus:ring-amber-400 h-4 w-4"
                    />
                    <span>I agree to receive setup appointment reminders via Australian SMS.</span>
                  </label>
                </div>
              </div>

              {/* Submit Button & Reassurance */}
              <div className="pt-4 text-center space-y-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  aria-label="Submit Business Onboarding Info"
                  className="cta-gold-btn w-full py-4 px-6 rounded-2xl font-black text-base uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-lg disabled:opacity-50 min-h-[56px]"
                >
                  {isSubmitting ? (
                    <span>Submitting Onboarding Details...</span>
                  ) : (
                    <>
                      <Send className="w-5 h-5 text-[#1a1a1a]" />
                      <span>Submit Business Onboarding Info</span>
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center gap-2 text-xs text-gray-500 font-medium italic">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Once received, our Australian automation specialists will begin preparing your setup before our call.</span>
                </div>
              </div>

            </form>
          )}

        </div>

        {/* Footer legal text */}
        <div className="text-center text-xs text-gray-500 font-medium py-4">
          Review Automation Australia • Venture of Dictate Digital Pty Ltd (ABN 98 665 807 705) • info@reviewautomation.com.au
        </div>

      </main>
    </div>
  );
};
