'use client';

import { useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQAccordion = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: 'What is the difference between FUE and FUT hair transplant?',
      answer: 'FUE (Follicular Unit Extraction) involves extracting individual hair follicles from the donor area and transplanting them to the recipient area. FUT (Follicular Unit Transplantation) involves removing a strip of scalp from the donor area and dissecting it into individual grafts. FUE tends to leave less visible scarring but may take longer to perform.',
    },
    {
      question: 'How long does a hair transplant procedure take?',
      answer: 'The duration of a hair transplant procedure varies depending on the technique used and the number of grafts needed. FUE procedures typically take 4-8 hours, while FUT procedures usually take 4-6 hours. Some larger cases may require multiple sessions.',
    },
    {
      question: 'When will I see results after a hair transplant?',
      answer: 'Initial growth typically begins 3-4 months after the procedure, with significant results visible around 6-8 months. Final results are usually seen 12-18 months post-procedure. The transplanted hair grows gradually and naturally.',
    },
    {
      question: 'Is the procedure painful?',
      answer: 'The procedure is performed under local anesthesia, so you won\'t feel pain during the treatment. Some patients may experience mild discomfort during the recovery period, which can be managed with prescribed pain medication.',
    },
    {
      question: 'How long is the recovery period?',
      answer: 'Most patients can return to work within 3-7 days after the procedure. The donor area typically heals within 1-2 weeks. Strenuous activities and direct sun exposure should be avoided for at least 2 weeks.',
    },
  ];

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {faqs.map((faq, index) => (
        <div key={index} className="border rounded-lg">
          <button
            className="w-full px-6 py-4 text-left flex justify-between items-center focus:outline-none"
            onClick={() => toggleAccordion(index)}
          >
            <span className="font-medium text-lg">{faq.question}</span>
            <svg
              className={`w-6 h-6 transform transition-transform ${
                openIndex === index ? 'rotate-180' : ''
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          <div
            className={`px-6 pb-4 ${
              openIndex === index ? 'block' : 'hidden'
            }`}
          >
            <p className="text-gray-600">{faq.answer}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FAQAccordion;