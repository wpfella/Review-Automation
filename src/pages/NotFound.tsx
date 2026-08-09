import React from 'react';
import { useSeo } from '../lib/useSeo';
import { ShieldAlert, ArrowLeft } from 'lucide-react';

export const NotFound: React.FC = () => {
  useSeo({
    title: '404 - Page Not Found | Review Automation Australia',
    description: 'The requested page could not be found. Return to Review Automation Australia homepage.',
    canonicalUrl: 'https://reviewautomation.com.au/404',
    noindex: true,
  });

  return (
    <div className="min-h-screen bg-[#fffefb] text-[#404040] flex flex-col justify-between font-sans">
      <header className="p-6 border-b border-gray-100 flex items-center justify-between max-w-5xl mx-auto w-full">
        <a href="/" className="flex items-center gap-2">
          <span className="font-extrabold text-lg text-gray-900">Review Automation</span>
        </a>
      </header>

      <main className="max-w-xl mx-auto px-6 py-20 text-center flex-1 flex flex-col items-center justify-center">
        <div className="w-16 h-16 bg-amber-100 text-amber-800 rounded-2xl flex items-center justify-center mb-6">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">
          404 - Page Not Found
        </h1>
        <p className="text-gray-600 text-base leading-relaxed mb-8">
          The page you are looking for does not exist or has been moved. Return to our homepage to learn more about our 5-star Google review engine.
        </p>
        <a
          href="/"
          className="cta-gold-btn px-6 py-3.5 rounded-xl font-black text-sm uppercase tracking-wider inline-flex items-center gap-2 shadow-md"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Homepage</span>
        </a>
      </main>

      <footer className="p-6 border-t border-gray-100 text-center text-xs text-gray-500">
        &copy; {new Date().getFullYear()} Review Automation Australia (Dictate Digital Pty Ltd)
      </footer>
    </div>
  );
};

export default NotFound;
