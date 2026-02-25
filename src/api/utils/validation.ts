export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export interface LeadData {
  email: string;
  name: string;
  whatsapp: string;
}

export function validateLeadData(data: Partial<LeadData>): ValidationResult {
  const errors: Record<string, string> = {};

  // Email validation (RFC 5322 simplified)
  if (!data.email) {
    errors.email = 'Email é obrigatório';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Email inválido';
  } else if (data.email.length > 255) {
    errors.email = 'Email muito longo';
  }

  // Name validation
  if (!data.name) {
    errors.name = 'Nome é obrigatório';
  } else if (!/^[a-zA-Z\s]+$/.test(data.name)) {
    errors.name = 'Nome deve conter apenas letras e espaços';
  } else if (data.name.length > 255) {
    errors.name = 'Nome muito longo';
  } else if (data.name.length < 2) {
    errors.name = 'Nome muito curto';
  }

  // WhatsApp validation (E.164 format)
  if (!data.whatsapp) {
    errors.whatsapp = 'WhatsApp é obrigatório';
  } else if (!/^\+55\s?\(?\d{2}\)?\s?9?\d{4}-?\d{4}$/.test(data.whatsapp)) {
    errors.whatsapp = 'Formato inválido (use +55 (11) 98765-4321)';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function sanitizeLeadData(data: LeadData): LeadData {
  return {
    email: data.email.toLowerCase().trim(),
    name: data.name.trim().replace(/\s+/g, ' '),
    whatsapp: data.whatsapp.replace(/\s/g, '').replace(/-/g, ''),
  };
}

export function sanitizeHtmlString(str: string): string {
  const htmlEscapeMap: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  };

  return str.replace(/[&<>"']/g, (char) => htmlEscapeMap[char]);
}
