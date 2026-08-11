import React from 'react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { useSeo } from '../lib/useSeo';

export const PrivacyPolicy: React.FC = () => {
  useSeo({
    title: 'Privacy Policy & Data Handling | Review Automation Australia',
    description: 'Learn how Review Automation protects Australian business data, CRM integrations, and client privacy in accordance with Australian privacy laws while delivering Google Review Management.',
    keywords: 'Automate Reviews, Google Review Management, Privacy Policy Australia, Data Security, CRM Integration Privacy, Xero Integration Security, ServiceM8 Data Protection',
    canonicalUrl: 'https://reviewautomation.com.au/privacy-policy',
    ogTitle: 'Privacy Policy & Data Protection | Review Automation Australia',
    ogDescription: 'Read how Review Automation protects Australian small business data, Xero & ServiceM8 integrations, and client phone numbers under Australian Privacy Principles.',
    noindex: false,
  });

  return (
    <div className="min-h-screen bg-[#fffefb] text-[#404040] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <a 
          href="/" 
          className="inline-flex items-center gap-2 text-sm font-bold text-amber-900 hover:text-black mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </a>

        <div className="bg-white rounded-2xl p-8 sm:p-12 border border-gray-200 shadow-sm space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-black">
              <ShieldCheck className="w-6 h-6 text-amber-700" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#404040]">Privacy Policy & Data Handling</h1>
              <p className="text-xs text-gray-500 font-semibold">Last Updated: August 2026 • Review Automation Australia (Dictate Digital Pty Ltd ABN 98 665 807 705)</p>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-lg font-extrabold text-[#404040]">Introduction</h2>
            <p className="text-sm sm:text-base leading-relaxed text-gray-700">
              Review Automation Australia ("we", "us", "our") is a venture operated by Dictate Digital Pty Ltd (ABN 98 665 807 705). We respect your privacy and are committed to protecting your personal data in accordance with Australian Privacy Principles. This policy outlines how we collect, use, and safeguard the information you provide to us, including the third-party customer data you process through our platform.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-extrabold text-[#404040]">1. The Data We Collect</h2>
            <p className="text-sm leading-relaxed text-gray-700">
              We collect two primary categories of data:
            </p>
            <ul className="list-disc pl-5 text-sm leading-relaxed text-gray-700 space-y-1 font-medium">
              <li>
                <strong>Account Data:</strong> Information about you and your business, including your name, email address, direct mobile number, billing information, and software integration credentials.
              </li>
              <li>
                <strong>Campaign Data (Third-Party PII):</strong> Customer lists (including names, email addresses, and mobile numbers) that you upload for campaign reactivation, or data that passes through our system via your CRM integrations (such as Xero, MYOB, or ServiceM8).
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-extrabold text-[#404040]">2. How We Handle Third-Party Customer Data</h2>
            <p className="text-sm leading-relaxed text-gray-700">
              When you upload past client lists for campaigns or connect your invoicing software to our Autopilot Loop, you are acting as the Data Controller, and Review Automation acts as the Data Processor.
            </p>
            <ul className="list-disc pl-5 text-sm leading-relaxed text-gray-700 space-y-1 font-medium">
              <li>We use this data strictly and exclusively for the purpose of executing the agreed-upon SMS and email review requests on your behalf.</li>
              <li><strong>We will never sell, rent, lease, or use your customer lists for our own marketing purposes.</strong></li>
              <li>Once a campaign is fully completed and the reporting is finalised, bulk upload lists can be purged from our active databases upon request.</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-extrabold text-[#404040]">3. Data Storage, Transit, and Security</h2>
            <p className="text-sm leading-relaxed text-gray-700">
              We employ robust digital security measures to ensure your data remains safe.
            </p>
            <ul className="list-disc pl-5 text-sm leading-relaxed text-gray-700 space-y-1 font-medium">
              <li>Information that passes through our system is routed securely via industry-leading cloud automation partners and enterprise-grade communication gateways (such as Twilio).</li>
              <li>All data transfers between your CRM and our review architecture are encrypted in transit using 256-bit SSL technology.</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-extrabold text-[#404040]">4. Your Responsibilities</h2>
            <p className="text-sm leading-relaxed text-gray-700">
              By using Review Automation, you confirm that you have the lawful right and necessary permissions to contact the customers whose details you provide to us. You are responsible for ensuring that your own privacy policy adequately informs your customers that their data may be shared with third-party processors for the purpose of operational feedback and review generation.
            </p>
          </div>

          <div className="space-y-2 pt-4 border-t border-gray-100">
            <h2 className="text-lg font-extrabold text-[#404040]">5. Contact Us</h2>
            <p className="text-sm leading-relaxed text-gray-700">
              If you have any questions regarding how your data is handled or wish to update your account information, please contact our privacy team directly at{' '}
              <a href="mailto:info@reviewautomation.com.au" className="text-amber-800 font-extrabold underline">
                info@reviewautomation.com.au
              </a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

