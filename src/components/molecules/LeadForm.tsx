import React, { useState } from 'react';
import { Button } from '../atoms/Button';
import { Text } from '../atoms/Text';

interface LeadFormProps {
  onSubmit: (data: LeadData) => Promise<void>;
  onError: (error: Error) => void;
  variant?: string;
}

export interface LeadData {
  email: string;
  name: string;
  whatsapp: string;
}

export const LeadForm: React.FC<LeadFormProps> = ({
  onSubmit,
  onError,
  variant = 'default',
}) => {
  const [formData, setFormData] = useState<LeadData>({
    email: '',
    name: '',
    whatsapp: '',
  });
  const [errors, setErrors] = useState<Partial<LeadData>>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateName = (name: string) => {
    return name.length > 0 && name.length <= 255 && /^[a-zA-Z\s]+$/.test(name);
  };

  const validateWhatsapp = (whatsapp: string) => {
    // E.164 format: +55 (11) 98765-4321
    const whatsappRegex = /^\+55\s?\(?\d{2}\)?\s?9?\d{4}-?\d{4}$/;
    return whatsappRegex.test(whatsapp);
  };

  const handleValidation = () => {
    const newErrors: Partial<LeadData> = {};

    if (!validateEmail(formData.email)) {
      newErrors.email = 'Email inválido';
    }

    if (!validateName(formData.name)) {
      newErrors.name = 'Nome inválido';
    }

    if (!validateWhatsapp(formData.whatsapp)) {
      newErrors.whatsapp = 'Formato inválido (use +55 (11) 98765-4321)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!handleValidation()) {
      return;
    }

    setLoading(true);
    try {
      await onSubmit(formData);
      setSubmitted(true);
    } catch (error) {
      onError(error as Error);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-8" role="status" aria-live="polite">
        <Text size="lg" className="text-green-600 font-bold mb-2">
          ✓ Confirmação enviada!
        </Text>
        <Text color="secondary">
          Verifique seu email para acessar o curso.
        </Text>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 w-full max-w-md mx-auto"
      data-variant={variant}
    >
      {/* Email */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
          Email
        </label>
        <input
          id="email"
          type="email"
          value={formData.email}
          onChange={(e) => {
            setFormData({ ...formData, email: e.target.value });
            if (errors.email) setErrors({ ...errors, email: undefined });
          }}
          placeholder="seu@email.com"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
          aria-label="Email"
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        {errors.email && (
          <Text size="sm" color="danger" id="email-error" role="alert">
            {errors.email}
          </Text>
        )}
        <Text size="sm" color="secondary" className="mt-1">
          Confirmaremos seu acesso
        </Text>
      </div>

      {/* Name */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
          Nome
        </label>
        <input
          id="name"
          type="text"
          value={formData.name}
          onChange={(e) => {
            setFormData({ ...formData, name: e.target.value });
            if (errors.name) setErrors({ ...errors, name: undefined });
          }}
          placeholder="Seu nome completo"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
          aria-label="Nome"
          aria-describedby={errors.name ? 'name-error' : undefined}
        />
        {errors.name && (
          <Text size="sm" color="danger" id="name-error" role="alert">
            {errors.name}
          </Text>
        )}
        <Text size="sm" color="secondary" className="mt-1">
          Como devemos chamá-lo?
        </Text>
      </div>

      {/* WhatsApp */}
      <div>
        <label htmlFor="whatsapp" className="block text-sm font-medium text-gray-700 mb-2">
          WhatsApp
        </label>
        <input
          id="whatsapp"
          type="tel"
          value={formData.whatsapp}
          onChange={(e) => {
            setFormData({ ...formData, whatsapp: e.target.value });
            if (errors.whatsapp) setErrors({ ...errors, whatsapp: undefined });
          }}
          placeholder="+55 (11) 98765-4321"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
          aria-label="WhatsApp"
          aria-describedby={errors.whatsapp ? 'whatsapp-error' : undefined}
        />
        {errors.whatsapp && (
          <Text size="sm" color="danger" id="whatsapp-error" role="alert">
            {errors.whatsapp}
          </Text>
        )}
        <Text size="sm" color="secondary" className="mt-1">
          Para confirmar seu acesso
        </Text>
      </div>

      {/* Submit Button */}
      <Button
        variant="primary"
        size="lg"
        onClick={() => {}}
        disabled={loading || !formData.email || !formData.name || !formData.whatsapp}
        className="w-full"
        aria-busy={loading}
      >
        {loading ? 'Processando...' : 'SIM, QUERO MEU DESCONTO'}
      </Button>
    </form>
  );
};
