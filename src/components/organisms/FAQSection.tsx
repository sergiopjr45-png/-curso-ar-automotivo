import React, { useState } from 'react';
import { Heading } from '../atoms/Heading';
import { Text } from '../atoms/Text';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

interface FAQSectionProps {
  title: string;
  items: FAQItem[];
}

export const FAQSection: React.FC<FAQSectionProps> = ({ title, items }) => {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 md:px-0">
        <Heading level="h2" className="text-center mb-12">
          {title}
        </Heading>

        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
            >
              <button
                onClick={() => toggleAccordion(item.id)}
                className="w-full px-6 py-4 flex items-center justify-between bg-white hover:bg-gray-50 cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-500"
                aria-expanded={openId === item.id}
                aria-controls={`faq-${item.id}`}
              >
                <Text size="lg" className="font-medium text-left">
                  {item.question}
                </Text>
                <span
                  className={`flex-shrink-0 ml-4 text-blue-600 font-bold transition-transform duration-300 ${
                    openId === item.id ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                >
                  ▼
                </span>
              </button>

              {openId === item.id && (
                <div
                  id={`faq-${item.id}`}
                  className="px-6 py-4 bg-gray-50 border-t border-gray-200 animate-in fade-in"
                >
                  <Text size="base" color="secondary" className="whitespace-pre-wrap">
                    {item.answer}
                  </Text>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
