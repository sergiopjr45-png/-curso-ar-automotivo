import React from 'react';
import { Heading } from '../atoms/Heading';
import { Text } from '../atoms/Text';

interface SolutionSectionProps {
  title: string;
  instructorName: string;
  instructorQuote: string;
  benefits: string[];
}

export const SolutionSection: React.FC<SolutionSectionProps> = ({
  title,
  instructorName,
  instructorQuote,
  benefits,
}) => {
  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 md:px-0">
        <Heading level="h2" className="text-center mb-12">
          {title}
        </Heading>

        {/* Instructor Card */}
        <div className="bg-white rounded-lg p-8 shadow-lg mb-12 flex flex-col md:flex-row gap-6 items-center">
          <img
            src="https://via.placeholder.com/150x150"
            alt={instructorName}
            className="w-32 h-32 rounded-full flex-shrink-0"
          />
          <div>
            <Text size="lg" className="font-bold text-gray-900">
              {instructorName}
            </Text>
            <Text size="lg" className="text-gray-700 italic mt-2">
              "{instructorQuote}"
            </Text>
          </div>
        </div>

        {/* Benefits */}
        <div className="space-y-6">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex gap-4 items-start">
              <div className="flex-shrink-0 mt-1">
                <span className="text-2xl text-green-600 font-bold">✓</span>
              </div>
              <Text size="lg" className="text-gray-700">
                {benefit}
              </Text>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <img
            src="https://via.placeholder.com/400x300"
            alt="Solução: Mecânico feliz ganhando"
            className="mx-auto rounded-lg shadow-lg max-w-md w-full"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};
