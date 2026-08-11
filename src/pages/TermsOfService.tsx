import React from 'react';
import { ArrowLeft, FileText } from 'lucide-react';
import { useSeo } from '../lib/useSeo';

export const TermsOfService: React.FC = () => {
  useSeo({
    title: 'Terms of Service & Agreement | Review Automation Australia',
    description: 'Review Automation Terms of Service. Clear week-to-week pricing plans, 7 days cancellation notice, flat-rate volume controls, and client agreement for Google Review Management.',
    keywords: 'Automate Reviews, Google Review Management, Terms of Service Australia, Week-to-Week Subscription, No Lock-In Contracts, Review Software Agreement',
    canonicalUrl: 'https://reviewautomation.com.au/terms',
    ogTitle: 'Terms of Service & Week-to-Week Agreement | Review Automation Australia',
    ogDescription: 'Transparent week-to-week service terms, no lock-in contracts, 7 days written cancellation notice, and flat-rate pricing controls.',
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
              <FileText className="w-6 h-6 text-amber-700" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#404040]">Terms of Service</h1>
              <p className="text-xs text-gray-500 font-semibold">Last Updated: August 2026 • Review Automation Australia (Dictate Digital Pty Ltd ABN 98 665 807 705)</p>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-extrabold text-[#404040]">1. Acceptance of Terms</h2>
            <p className="text-sm leading-relaxed text-gray-700">
              By accessing or using the services provided by Review Automation Australia ("we", "us", "our"), a venture of Dictate Digital Pty Ltd (ABN 98 665 807 705), you ("the Client") agree to be bound by these Terms of Service. These terms govern your use of our review generation software, API connections, SMS/Email communication systems, and associated campaigns.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-extrabold text-[#404040]">2. Service Provision and Volume Limits</h2>
            <p className="text-sm leading-relaxed text-gray-700">
              Review Automation operates on a weekly subscription model based on specific usage tiers designed to protect system performance and deliver consistent results.
            </p>
            <ul className="list-disc pl-5 text-sm leading-relaxed text-gray-700 space-y-2 font-medium">
              <li>
                <strong>Subscription Limits:</strong> Your weekly subscription allows for a set number of review requests to be processed (e.g., 110 requests per week on the Starter Package, 165 requests per week on the Growth Package).
              </li>
              <li>
                <strong>Flat-Rate Overage Blocks:</strong> If your business experiences a surge in volume and exceeds the allocated weekly limit, our system will automatically pause additional requests to prevent unexpected billing. You will be notified and given the option to authorise a flat-rate expansion block (e.g., an additional $55) to unlock further request capacity for that period. This ensures your bookkeeping remains completely predictable.
              </li>
              <li>
                <strong>Rollover Credits:</strong> Unused review requests within a billing period expire at the end of that period and do not roll over.
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-extrabold text-[#404040]">3. Payment, Billing, and Renewals</h2>
            <ul className="list-disc pl-5 text-sm leading-relaxed text-gray-700 space-y-2 font-medium">
              <li>
                <strong>Weekly Plans:</strong> Subscription fees are billed automatically on a recurring weekly basis via our nominated payment gateway (Stripe).
              </li>
              <li>
                <strong>Failed Payments:</strong> If a payment fails, access to the automated service will be temporarily suspended until the outstanding balance is cleared.
              </li>
              <li>
                <strong>Authorisation:</strong> By providing your payment information, you authorise us to charge the applicable recurring weekly fees and any agreed-upon upfront implementation fees.
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-extrabold text-[#404040]">4. Refund and Cancellation Policy</h2>
            <ul className="list-disc pl-5 text-sm leading-relaxed text-gray-700 space-y-2 font-medium">
              <li>
                <strong>Upfront Fees:</strong> All one-off setup fees, including the GBP Foundation Makeover and the "Goldmine" Reactivation Campaign, are strictly non-refundable once work has commenced or data has been ingested into our system.
              </li>
              <li>
                <strong>Subscription Cancellation:</strong> You may cancel your weekly subscription at any time. We require a minimum of 7 days' written notice prior to your next billing cycle to ensure no further charges are applied. No pro-rata refunds are provided for partial weeks.
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-extrabold text-[#404040]">5. Client Responsibilities</h2>
            <p className="text-sm leading-relaxed text-gray-700">
              To ensure the successful delivery of our services, you agree to:
            </p>
            <ul className="list-disc pl-5 text-sm leading-relaxed text-gray-700 space-y-2 font-medium">
              <li>Provide accurate and up-to-date business information, including your Google Maps links and internal contact numbers/emails.</li>
              <li>Maintain active authorisations for any third-party software connections (such as Xero, MYOB, or ServiceM8) required for our automations to function.</li>
              <li>Ensure you have the legal right to contact any past clients included in bulk list uploads for reactivation campaigns.</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-extrabold text-[#404040]">6. Limitation of Liability</h2>
            <p className="text-sm leading-relaxed text-gray-700">
              Review Automation provides the communication infrastructure to facilitate customer feedback; we do not control the sentiment of your customers.
            </p>
            <ul className="list-disc pl-5 text-sm leading-relaxed text-gray-700 space-y-2 font-medium">
              <li>
                <strong>Direct Client Channels:</strong> While our platform provides direct private communication options for customer support alongside public review requests, we cannot control customer preferences or prevent public reviews.
              </li>
              <li>
                <strong>No Liability for Reviews:</strong> Review Automation shall not be held liable for any negative reviews, loss of revenue, or damages to reputation resulting from genuine customer feedback posted to Google or any other public platform.
              </li>
              <li>
                Our maximum liability to you for any claim arising out of these terms shall not exceed the total amount paid by you for the service in the four (4) weeks preceding the claim.
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-extrabold text-[#404040]">7. Third-Party Platforms</h2>
            <p className="text-sm leading-relaxed text-gray-700">
              Our service relies on third-party platforms (such as Google, Twilio, and various CRM providers). We are not responsible for changes to their terms of service, algorithm updates, or API disruptions that may temporarily affect the delivery of our automation services.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-extrabold text-[#404040]">8. Governing Law</h2>
            <p className="text-sm leading-relaxed text-gray-700">
              These Terms of Service shall be governed by and construed in accordance with the laws of Queensland, Australia. Any disputes arising under these terms shall be subject to the exclusive jurisdiction of the courts of Queensland.
            </p>
          </div>

          <p className="text-sm text-gray-600 font-semibold pt-4 border-t border-gray-100">
            For support inquiries, reach out to info@reviewautomation.com.au.
          </p>
        </div>
      </div>
    </div>
  );
};

