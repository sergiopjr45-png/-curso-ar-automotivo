import React from 'react';
import { Heading } from '../atoms/Heading';
import { Text } from '../atoms/Text';
import { Countdown } from '../atoms/Countdown';
import { Button } from '../atoms/Button';
import { LeadForm } from '../molecules/LeadForm';

interface HeroSectionProps {
  videoUrl?: string;
  headline: string;
  subheading: string;
  tagline: string;
  ctaText: string;
  countdownEndDate: Date;
  onFormSubmit: (data: any) => Promise<void>;
  onFormError: (error: Error) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  videoUrl = 'https://via.placeholder.com/1280x720',
  headline,
  subheading,
  tagline,
  countdownEndDate,
  onFormSubmit,
  onFormError,
}) => {
  return (
    <section className="min-h-screen bg-white flex items-center justify-center px-4 md:px-0">
      <div className="w-full max-w-6xl mx-auto">
        {/* Mobile Layout (stacked) */}
        <div className="md:hidden flex flex-col gap-8">
          {/* Video */}
          <div className="w-full">
            <img
              src={videoUrl}
              alt="Curso de AR Automotivo"
              className="w-full h-auto rounded-lg shadow-lg"
              loading="lazy"
            />
          </div>

          {/* Content */}
          <div className="space-y-6">
            <Heading level="h1" className="text-center">
              {headline}
            </Heading>

            <div className="text-center space-y-2">
              <Heading level="h2" className="text-red-600 text-3xl">
                {subheading}
              </Heading>
              <Text color="secondary">{tagline}</Text>
            </div>

            <div className="flex justify-center">
              <Countdown endDate={countdownEndDate} showIntensity />
            </div>

            <LeadForm onSubmit={onFormSubmit} onError={onFormError} />

            <div className="text-center">
              <Text size="sm" color="secondary">
                ⚡ Garantia: Se não gostar, devolvemos seu R$ 23 em 7 dias
              </Text>
            </div>
          </div>
        </div>

        {/* Desktop Layout (side-by-side) */}
        <div className="hidden md:grid md:grid-cols-2 gap-12 items-center">
          {/* Video Left (60%) */}
          <div>
            <img
              src={videoUrl}
              alt="Curso de AR Automotivo"
              className="w-full h-auto rounded-lg shadow-xl"
              loading="lazy"
            />
          </div>

          {/* Content Right (40%) */}
          <div className="space-y-8">
            <Heading level="h1">
              {headline}
            </Heading>

            <div className="space-y-2">
              <Heading level="h2" className="text-red-600 text-4xl">
                {subheading}
              </Heading>
              <Text size="lg" color="secondary">
                {tagline}
              </Text>
            </div>

            <Countdown endDate={countdownEndDate} showIntensity className="text-3xl" />

            <LeadForm onSubmit={onFormSubmit} onError={onFormError} />

            <div className="pt-4 border-t border-gray-200">
              <Text size="sm" color="secondary">
                ⚡ Garantia: Se não gostar, devolvemos seu R$ 23 em 7 dias
              </Text>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
