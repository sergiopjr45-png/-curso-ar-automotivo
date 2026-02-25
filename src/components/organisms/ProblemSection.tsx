import React from 'react';
import { Heading } from '../atoms/Heading';
import { Text } from '../atoms/Text';

interface ProblemSectionProps {
  title: string;
  problems: string[];
}

export const ProblemSection: React.FC<ProblemSectionProps> = ({
  title,
  problems,
}) => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 md:px-0">
        <Heading level="h2" className="text-center mb-12">
          {title}
        </Heading>

        <div className="space-y-6">
          {problems.map((problem, index) => (
            <div key={index} className="flex gap-4 items-start">
              <div className="flex-shrink-0 mt-1">
                <span className="text-2xl text-red-600 font-bold">✗</span>
              </div>
              <Text size="lg" className="text-gray-700">
                {problem}
              </Text>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <img
            src="https://via.placeholder.com/400x300"
            alt="Problema: Mecânico frustrante"
            className="mx-auto rounded-lg shadow-lg max-w-md w-full"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};
