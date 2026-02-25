import React from 'react';
import { Heading } from '../atoms/Heading';
import { Text } from '../atoms/Text';
import { Countdown } from '../atoms/Countdown';
import { Button } from '../atoms/Button';
import { LeadForm } from '../molecules/LeadForm';

interface PricingCTAProps {
  normalPrice: number;
  promoPrice: number;
  countdownEndDate: Date;
  onFormSubmit: (data: any) => Promise<void>;
  onFormError: (error: Error) => void;
  onWhatsAppClick?: () => void;
}

export const PricingCTA: React.FC<PricingCTAProps> = ({
  normalPrice,
  promoPrice,
  countdownEndDate,
  onFormSubmit,
  onFormError,
  onWhatsAppClick,
}) => {
  const discount = Math.round(((normalPrice - promoPrice) / normalPrice) * 100);

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-2xl mx-auto px-4 md:px-0 text-center">
        <Heading level="h2" className="mb-12">
          Uma Última Chance
        </Heading>

        {/* Pricing Display */}
        <div className="mb-8 space-y-2">
          <Text size="lg" color="secondary" className="line-through">
            Preço Normal: R$ {normalPrice}
          </Text>
          <Heading level="h2" className="text-5xl md:text-6xl text-red-600">
            R$ {promoPrice}
          </Heading>
          <Text size="lg" color="success" className="font-bold">
            {discount}% de Desconto
          </Text>
        </div>

        {/* Countdown */}
        <div className="flex justify-center mb-8">
          <Countdown endDate={countdownEndDate} showIntensity className="text-2xl" />
        </div>

        {/* Form */}
        <div className="mb-8">
          <LeadForm onSubmit={onFormSubmit} onError={onFormError} />
        </div>

        {/* Alternative CTA */}
        <div className="py-4">
          <Text size="sm" color="secondary" className="mb-3">
            Ou
          </Text>
          <Button
            variant="secondary"
            size="lg"
            onClick={onWhatsAppClick}
            className="w-full md:w-auto"
            aria-label="Fale conosco pelo WhatsApp"
          >
            💬 Dúvidas? Fale conosco
          </Button>
        </div>

        {/* Trust Badges */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="flex flex-col items-center gap-2">
            <span className="text-3xl">⚡</span>
            <Text size="sm" color="secondary">
              Garantia: 7 dias money-back
            </Text>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="text-3xl">📞</span>
            <Text size="sm" color="secondary">
              Suporte 24/7 via WhatsApp
            </Text>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="text-3xl">🔒</span>
            <Text size="sm" color="secondary">
              Pagamento seguro com Stripe
            </Text>
          </div>
        </div>
      </div>
    </section>
  );
};
