import { Request, Response } from 'express';
import { db } from '../db';
import { validateLeadData } from '../utils/validation';
import { sendWelcomeEmail } from '../services/email';
import { trackEvent } from '../services/analytics';

interface LeadData {
  email: string;
  name: string;
  whatsapp: string;
  variant?: string;
}

export async function submitLead(req: Request, res: Response) {
  try {
    const data: LeadData = req.body;

    // Validate input
    const validation = validateLeadData(data);
    if (!validation.valid) {
      return res.status(400).json({
        error: 'Dados inválidos',
        details: validation.errors,
      });
    }

    // Check if email already exists
    const existing = await db.query(
      'SELECT id FROM leads WHERE email = $1',
      [data.email]
    );

    if (existing.rows.length > 0) {
      return res.status(409).json({
        error: 'Email já cadastrado',
      });
    }

    // Insert lead into database
    const result = await db.query(
      `INSERT INTO leads (email, name, whatsapp, variant, created_at, status)
       VALUES ($1, $2, $3, $4, NOW(), 'pending')
       RETURNING id, email`,
      [data.email, data.name, data.whatsapp, data.variant || 'default']
    );

    const leadId = result.rows[0].id;

    // Send welcome email
    await sendWelcomeEmail(data.email, data.name);

    // Track analytics event
    await trackEvent('form_submit', {
      email: data.email,
      variant: data.variant,
      lead_id: leadId,
    });

    // Create checkout session (Stripe)
    const session = await createCheckoutSession(leadId, data.email);

    return res.status(201).json({
      success: true,
      leadId,
      checkoutUrl: session.url,
    });
  } catch (error) {
    console.error('Lead submission error:', error);

    if (error instanceof Error && error.message.includes('constraint')) {
      return res.status(409).json({
        error: 'Email já cadastrado ou dados duplicados',
      });
    }

    return res.status(500).json({
      error: 'Erro ao processar solicitação',
    });
  }
}

async function createCheckoutSession(leadId: string, email: string) {
  const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: [
      {
        price_data: {
          currency: 'brl',
          product_data: {
            name: 'Curso Completo de AR Automotivo',
            description: 'Aprenda de zero ao profissional em 30 dias',
          },
          unit_amount: 2300, // R$ 23.00 in cents
        },
        quantity: 1,
      },
    ],
    mode: 'payment',
    customer_email: email,
    success_url: `${process.env.APP_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.APP_URL}/canceled`,
    metadata: {
      lead_id: leadId,
    },
  });

  return session;
}
