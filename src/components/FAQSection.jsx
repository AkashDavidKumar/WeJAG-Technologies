import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/siteData';

export function FAQSection({ className = '' }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className={`section-padding bg-[#EAF1F5]/45 ${className}`} aria-labelledby="faq-heading">
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center">
          <span className="badge-pill">FAQ</span>
          <h2 id="faq-heading" className="mt-4 text-3xl font-bold text-[#163A50] sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-base text-[#53758A]">
            Clear answers about WeJAG Technologies, our services, and how we work with businesses.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-3xl space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-2xl border border-[#163A50]/10 bg-white shadow-sm transition-colors hover:border-[#163A50]/25"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${idx}`}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-base font-semibold text-[#163A50]">{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#FFA51F] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${idx}`}
                    className="border-t border-[#163A50]/10 px-6 pb-5 pt-4 text-sm leading-relaxed text-[#53758A]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
