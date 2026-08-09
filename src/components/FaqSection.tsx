import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Mail } from 'lucide-react';
import { FaqItem } from '../types';
import { trackEvent } from '../lib/analytics';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FaqItem[] = [
    {
      question: 'Will my team have to learn new software?',
      answer: 'Absolutely not. The system runs invisibly in the background. You and your team continue completing jobs and marking invoices paid in Xero, ServiceM8, MYOB, HubSpot, Jobber, Tradify, or your existing software as usual.',
    },
    {
      question: 'Is this compliant with Google Business Profile policies and ACCC guidelines?',
      answer: 'Yes. We strictly adhere to ACCC guidelines and Google Business Profile review policies. We do not use mechanical review gating, sentiment filtering, or selective branching. Every client receives the exact same direct opportunity to leave public feedback, along with a direct private communication option.',
    },
    {
      question: 'Am I locked into a contract?',
      answer: 'No. We operate strictly week-to-week. You can cancel anytime with just 7 days\' written notice prior to your next weekly billing cycle.',
    },
    {
      question: 'How fast will my system go live after the 15-minute setup call?',
      answer: 'In the 15-minute free setup call, we collect all your details and map out the automation with you. Once you sign up for the agreed package, we configure and set up your workflow within 3–5 working days in most cases for thorough testing. Once tested, it goes live almost immediately.',
    },
    {
      question: 'How does private customer feedback work alongside public review requests?',
      answer: 'Every customer receives the direct Google review link, alongside an option to send private feedback directly to your team. If a customer chooses to share private comments, it is delivered straight to your inbox so you can address any issues immediately.',
    },
    {
      question: 'Can review requests be sent via Email or SMS?',
      answer: 'Yes! You can choose whether to send review requests via SMS, Email, or a combination of both based on what works best for your client base.',
    },
    {
      question: 'How does this boost my Google Maps ranking, SEO & AEO?',
      answer: 'Google Maps and AI Search engines (like ChatGPT, Perplexity, and SearchGPT) prioritise businesses with high review velocity, fresh review frequency, high star ratings, and detailed keyword responses. Generating steady 5-star reviews directly pushes your business to the top of local search results.',
    },
  ];

  const toggleFaq = (index: number) => {
    const isOpening = openIndex !== index;
    if (isOpening) {
      trackEvent('Engagement', 'faq_toggle', faqs[index].question);
    }
    setOpenIndex(openIndex === index ? null : index);
  };

  // Build JSON-LD FAQ Schema for AI SEO & AEO
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqs.map((faq) => ({
      '@type': 'Question',
      'name': faq.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.answer,
      },
    })),
  };

  return (
    <section id="faqs" className="py-16 md:py-24 bg-[#fffefb] border-t border-gray-200/80">
      
      {/* Inject FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#404040] tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-base text-gray-600 font-medium">
            Everything you need to know about our fully managed Australian review automation infrastructure.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'border-amber-400 shadow-xs ring-1 ring-amber-300'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <button
                  id={`faq-btn-${index}`}
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left p-5 sm:p-6 min-h-[52px] flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  aria-label={`Toggle answer for: ${faq.question}`}
                >
                  <span className="text-base sm:text-lg font-extrabold text-[#404040] flex items-center gap-3">
                    <HelpCircle className={`w-5 h-5 shrink-0 transition-colors ${isOpen ? 'text-amber-600' : 'text-gray-400'}`} />
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180 bg-amber-100 text-amber-900' : 'bg-gray-100 text-gray-600'}`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>

                {isOpen && (
                  <div
                    id={`faq-answer-${index}`}
                    role="region"
                    aria-labelledby={`faq-btn-${index}`}
                    className="px-5 pb-6 sm:px-6 pt-0 text-sm sm:text-base text-[#404040] leading-relaxed border-t border-gray-100/80 mt-1 font-medium"
                  >
                    <p className="pt-3">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Support Callout */}
        <div className="mt-10 p-5 bg-amber-50/90 border border-amber-200/80 rounded-2xl text-center flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-[#404040]">
          <Mail className="w-5 h-5 text-amber-600 shrink-0" />
          <span>
            Have another question or specific software setup? Send us an email at{' '}
            <a
              href="mailto:info@reviewautomation.com.au"
              className="text-amber-900 font-extrabold underline hover:text-amber-700 transition-colors"
              aria-label="Send email to info@reviewautomation.com.au"
            >
              info@reviewautomation.com.au
            </a>
          </span>
        </div>

      </div>
    </section>
  );
};

