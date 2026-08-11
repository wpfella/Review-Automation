import React, { useEffect, useState, lazy, Suspense } from 'react';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { BackToTopButton } from './components/BackToTopButton';
import { ScrollReveal } from './components/ScrollReveal';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrustBar } from './components/TrustBar';
import { Footer } from './components/Footer';
import { ToastContainer } from './components/Toast';
import { PwaInstallPrompt } from './components/PwaInstallPrompt';
import { initScrollDepthTracking } from './lib/analytics';
import { useSeo } from './lib/useSeo';

// Lazy-loaded pages & sections for bundle splitting
const ProblemSection = lazy(() => import('./components/ProblemSection').then(m => ({ default: m.ProblemSection })));
const HowItWorks = lazy(() => import('./components/HowItWorks').then(m => ({ default: m.HowItWorks })));
const ComplianceSection = lazy(() => import('./components/ComplianceSection').then(m => ({ default: m.ComplianceSection })));
const IndustryRoiSection = lazy(() => import('./components/IndustryRoiSection').then(m => ({ default: m.IndustryRoiSection })));
const PricingSection = lazy(() => import('./components/PricingSection').then(m => ({ default: m.PricingSection })));
const FaqSection = lazy(() => import('./components/FaqSection').then(m => ({ default: m.FaqSection })));
const BookingSection = lazy(() => import('./components/BookingSection').then(m => ({ default: m.BookingSection })));

// Pages
const ThankYou = lazy(() => import('./pages/ThankYou').then(m => ({ default: m.ThankYou })));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy').then(m => ({ default: m.PrivacyPolicy })));
const TermsOfService = lazy(() => import('./pages/TermsOfService').then(m => ({ default: m.TermsOfService })));
const AcccCompliance = lazy(() => import('./pages/AcccCompliance').then(m => ({ default: m.AcccCompliance })));
const ReferralProgram = lazy(() => import('./pages/ReferralProgram').then(m => ({ default: m.ReferralProgram })));
const NotFound = lazy(() => import('./pages/NotFound').then(m => ({ default: m.NotFound })));

const SectionFallback: React.FC = () => (
  <div className="w-full py-16 flex items-center justify-center">
    <div className="w-8 h-8 border-3 border-amber-400 border-t-transparent rounded-full animate-spin"></div>
  </div>
);

export default function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useSeo({
    title: 'Review Automation Australia | 5-Star Google Review Engine for Local Businesses',
    description: 'Turn Australian clients into public 5-star Google reviews on autopilot with automated SMS and email review requests. Built to comply with Google Business Profile review policies and ACCC guidelines.',
    canonicalUrl: 'https://reviewautomation.com.au/',
    ogTitle: 'Review Automation Australia | 5-Star Google Review Engine',
    ogDescription: 'Build a 5-star Google reputation on autopilot. Automated review requests sent directly via Australian mobile SMS, with direct feedback options for every customer.',
    ogImage: 'https://storage.googleapis.com/crown_money/Personal/Review%20Automation/Logos%20%26%20Favicons/review-automation-logo-light-bg.png',
    noindex: false,
  });

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);

    const cleanup = initScrollDepthTracking();
    return () => {
      window.removeEventListener('popstate', handlePopState);
      cleanup();
    };
  }, []);

  // Route matching
  if (currentPath === '/thank-you' || currentPath === '/thank-you/') {
    return (
      <Suspense fallback={<SectionFallback />}>
        <ToastContainer />
        <PwaInstallPrompt />
        <ThankYou />
      </Suspense>
    );
  }

  if (currentPath === '/privacy-policy' || currentPath === '/privacy-policy/') {
    return (
      <Suspense fallback={<SectionFallback />}>
        <ToastContainer />
        <PwaInstallPrompt />
        <PrivacyPolicy />
        <Footer />
      </Suspense>
    );
  }

  if (currentPath === '/terms' || currentPath === '/terms/') {
    return (
      <Suspense fallback={<SectionFallback />}>
        <ToastContainer />
        <PwaInstallPrompt />
        <TermsOfService />
        <Footer />
      </Suspense>
    );
  }

  if (currentPath === '/accc-compliance' || currentPath === '/accc-compliance/') {
    return (
      <Suspense fallback={<SectionFallback />}>
        <ToastContainer />
        <PwaInstallPrompt />
        <AcccCompliance />
        <Footer />
      </Suspense>
    );
  }

  if (currentPath === '/referral-program' || currentPath === '/referral-program/' || currentPath === '/referral-partner' || currentPath === '/referral-partner/') {
    return (
      <Suspense fallback={<SectionFallback />}>
        <ToastContainer />
        <PwaInstallPrompt />
        <ReferralProgram />
        <Footer />
      </Suspense>
    );
  }

  // Root homepage
  if (currentPath === '/' || currentPath === '') {
    return (
      <div className="min-h-screen bg-[#fffefb] text-[#404040] flex flex-col font-sans relative">
        {/* Toast Notification Listener & PWA Install Manager */}
        <ToastContainer />
        <PwaInstallPrompt />

        {/* Scroll progress bar */}
        <ScrollProgressBar />

        {/* Sticky Centered Logo Header */}
        <Header />

        {/* Main Landing Page Content */}
        <main className="flex-1">
          {/* Hero Section */}
          <ScrollReveal>
            <Hero />
          </ScrollReveal>

          {/* 9000+ Software Integration Marquee */}
          <ScrollReveal delayMs={100}>
            <TrustBar />
          </ScrollReveal>

          {/* Lazy Loaded Sections wrapped in Suspense */}
          <Suspense fallback={<SectionFallback />}>
            {/* Problem / Review Request Gap Section */}
            <ScrollReveal delayMs={100}>
              <ProblemSection />
            </ScrollReveal>

            {/* 5-Step How It Works Visual Sequence */}
            <ScrollReveal delayMs={100}>
              <HowItWorks />
            </ScrollReveal>

            {/* Compliance & Trust Section */}
            <ScrollReveal delayMs={100}>
              <ComplianceSection />
            </ScrollReveal>

            {/* Industry Specific ROI & Benefit Engine */}
            <ScrollReveal delayMs={100}>
              <IndustryRoiSection />
            </ScrollReveal>

            {/* Transparent Australian Pricing Packages */}
            <ScrollReveal delayMs={100}>
              <PricingSection />
            </ScrollReveal>

            {/* Frequently Asked Questions */}
            <ScrollReveal delayMs={100}>
              <FaqSection />
            </ScrollReveal>

            {/* Free 15-Minute Setup Session Booking Section */}
            <ScrollReveal delayMs={100}>
              <BookingSection />
            </ScrollReveal>
          </Suspense>
        </main>

        {/* Floating Back To Top button */}
        <BackToTopButton />

        {/* Footer */}
        <Footer />
      </div>
    );
  }

  // 404 Not Found for any other path
  return (
    <Suspense fallback={<SectionFallback />}>
      <NotFound />
    </Suspense>
  );
}
