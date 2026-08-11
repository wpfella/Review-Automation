import React from 'react';
import { ArrowLeft, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useSeo } from '../lib/useSeo';
import { GoogleText } from '../components/GoogleText';

export const AcccCompliance: React.FC = () => {
  useSeo({
    title: 'ACCC & Google Compliance Statement | Review Automation Australia',
    description: 'Read Review Automation\'s official ACCC and Google Business Profile compliance statement. Zero review gating, 100% authentic customer reviews, and full Google Review Management compliance.',
    keywords: 'Automate Reviews, Google Review Management, ACCC Review Guidelines, Google Review Policy Australia, Genuine Customer Reviews, Zero Review Gating, Google Business Profile Compliance',
    canonicalUrl: 'https://reviewautomation.com.au/accc-compliance',
    ogTitle: 'ACCC & Google Review Compliance Statement | Review Automation Australia',
    ogDescription: 'Official ACCC & Google Business Profile compliance statement. Review Automation delivers zero review gating, authentic customer feedback, and strict Australian regulatory compliance.',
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
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-black">
              <ShieldCheck className="w-6 h-6 text-emerald-700" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#404040]">ACCC & <GoogleText /> Compliance Statement</h1>
              <p className="text-xs text-gray-500 font-semibold">Review Automation Australia • A venture of Dictate Digital Pty Ltd (ABN 98 665 807 705)</p>
            </div>
          </div>

          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 text-sm font-medium text-emerald-950 space-y-2">
            <p className="font-extrabold text-base flex items-center gap-2 text-emerald-900">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              100% Genuine Customer Feedback Policy
            </p>
            <p>
              At Review Automation, we believe that a 5-star reputation must be earned, not manipulated. Our software and communication frameworks are designed in strict accordance with the Australian Competition and Consumer Commission (ACCC) guidelines for online reviews and testimonials, as well as the Google Business Profile Terms of Service.
            </p>
          </div>

          <h2 className="text-xl font-extrabold text-[#404040]">Zero Tolerance for Review Gating</h2>
          <p className="text-sm sm:text-base leading-relaxed text-gray-700">
            The ACCC strictly prohibits the practice of "review gating"—the act of selectively asking for public reviews only from customers you know had a positive experience, while actively preventing unhappy customers from leaving public feedback. Review Automation does not engage in, support, or facilitate review gating.
          </p>

          <h2 className="text-xl font-extrabold text-[#404040]">How Our Direct Feedback Architecture Works</h2>
          <p className="text-sm leading-relaxed text-gray-700">
            Our platform provides direct customer communication channels alongside public review requests.
          </p>
          
          <ul className="list-disc pl-5 text-sm leading-relaxed text-gray-700 space-y-2 font-medium">
            <li>
              When a job or service is completed, an automated message (via SMS or Email) is sent containing a direct link to leave a public Google review.
            </li>
            <li>
              Every single customer receives the exact same direct opportunity to leave public feedback. No sentiment filtering or forced branching is performed.
            </li>
            <li>
              Customers are also provided with a direct private contact channel to reach management if they have questions or need customer service support.
            </li>
          </ul>

          <h2 className="text-xl font-extrabold text-[#404040]">Authenticity of Reviews</h2>
          <p className="text-sm sm:text-base leading-relaxed text-gray-700">
            We do not offer incentives (financial or otherwise) in exchange for positive reviews, nor do we permit our clients to use our platform to do so. All reviews generated through our Autopilot Loop and Reactivation campaigns reflect the genuine, unedited experiences of real customers.
          </p>

          <div className="pt-4 border-t border-gray-100 text-xs text-gray-500 font-semibold">
            For questions regarding compliance or legal standards, contact{' '}
            <a href="mailto:info@reviewautomation.com.au" className="text-amber-800 underline font-bold">
              info@reviewautomation.com.au
            </a>.
          </div>
        </div>
      </div>
    </div>
  );
};

