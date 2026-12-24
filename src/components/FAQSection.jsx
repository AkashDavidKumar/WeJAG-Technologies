import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/siteData';
import { Reveal } from './Reveal';

export function FAQSection({ className = '' }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className={`section-padding bg-[#F8F9FA] ${className}`} aria-labelledby="faq-heading">
      <div className="container-page">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="badge-pill">FAQ</span>
          <h2 id="faq-heading" className="mt-4 text-3xl font-bold text-[#1A1E24] sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-base text-[#64748B]">
            Clear answers about WeJAG Technologies, our services, and how we work with businesses.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-10 max-w-3xl space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-2xl border border-[#1B3B52]/10 bg-white shadow-sm transition-colors hover:border-[#1B3B52]/25"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${idx}`}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-base font-semibold text-[#1A1E24]">{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#F5A623] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${idx}`}
                    className="border-t border-[#1B3B52]/10 px-6 pb-5 pt-4 text-sm leading-relaxed text-[#64748B]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
