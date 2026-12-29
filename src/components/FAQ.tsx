import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: 'How much does a website cost?',
    answer:
      'Simple, focused business websites start at $100. Service sites with interactive quote builders, booking flows, or CMS control start at $250, while custom e-commerce stores and web applications start at $500. After an initial conversation, I give a fixed upfront quote with no surprise fees.',
  },
  {
    question: 'How long does a typical project take?',
    answer:
      'A Starter website usually takes 1 to 2 weeks. A Professional multi-page site or booking platform takes around 2 to 4 weeks, and larger e-commerce or custom web applications take 4 to 6+ weeks depending on scope. We agree on clear milestones before work begins.',
  },
  {
    question: 'What do you need from me to get started?',
    answer:
      'A brief overview of your business goals, any existing brand assets (logo, colours, or photos), and a rough idea of what you want visitors to do on the site. If your copy or structure is not ready yet, I help organize it during discovery.',
  },
  {
    question: "What if I don't know exactly what I want yet?",
    answer:
      'That is completely fine. Most projects start from a simple problem—like too many repetitive pricing DMs or no clean way to take bookings. We talk through how your business runs, and I recommend a practical structure and budget range.',
  },
  {
    question: 'Will I be able to update the website myself?',
    answer:
      'Yes. If you plan to update products, articles, or service listings regularly, I connect a clean CMS or dashboard so you can edit text, swap photos, and publish updates without touching code.',
  },
  {
    question: 'Can you integrate local payments and WhatsApp workflows?',
    answer:
      'Yes. I integrate Zimbabwean payment gateways like Paynow (EcoCash and Zimswitch), structured WhatsApp quote and booking handoffs, analytics, and third-party APIs tailored to how local businesses close sales.',
  },
  {
    question: 'What happens after my website launches?',
    answer:
      'Every project includes post-launch handover and support to make sure everything runs smoothly in production. If you need ongoing feature additions or updates later, we can handle them per request or on a simple maintenance plan.',
  },
  {
    question: 'Will I own my domain, code, and hosting?',
    answer:
      'Yes, 100%. Upon completion and final payment, you own the site, source code, and domain configuration outright, along with clear handover notes on how to manage everything.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 relative scroll-mt-24">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-12">
          <p className="text-sm font-medium text-slate-500 mb-2">FAQ</p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-3">
            Common <span className="text-sky-600">Questions</span>
          </h2>
          <p className="text-slate-600 max-w-xl mx-auto">
            Pricing, timelines, local integrations, and what to expect once we start.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl shadow-xs divide-y divide-slate-200 overflow-hidden">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleFAQ(index)}
                  className="w-full py-5 px-6 sm:px-7 text-left flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors cursor-pointer focus:outline-none focus-visible:bg-slate-50"
                >
                  <span className="text-[15.5px] sm:text-base font-semibold text-slate-900">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-sky-600' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 sm:px-7 pb-5 text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-3xl">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
