import { Request, Response } from 'express';
import { db } from '../db';
import { trackEvent } from '../services/analytics';

const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const STRIPE_WEBHOOK_SECRET = process.env.STRIPE_WEBHOOK_SECRET || '';

export async function handleStripeWebhook(req: Request, res: Response) {
  const sig = req.headers['stripe-signature'] as string;

  if (!sig) {
    return res.status(400).send('Missing stripe-signature header');
  }

  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, STRIPE_WEBHOOK_SECRET);
  } catch (error) {
    console.error('Webhook signature verification failed:', error);
    return res.status(400).send(`Webhook Error: ${error}`);
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed':
        await handleCheckoutCompleted(event.data.object);
        break;

      case 'payment_intent.succeeded':
        await handlePaymentSucceeded(event.data.object);
        break;

      case 'charge.failed':
        await handleChargeFailed(event.data.object);
        break;

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    res.json({ received: true });
  } catch (error) {
    console.error('Webhook processing error:', error);
    res.status(500).json({ error: 'Webhook processing failed' });
  }
}

async function handleCheckoutCompleted(session: any) {
  const leadId = session.metadata?.lead_id;

  if (!leadId) {
    console.error('No lead_id in session metadata');
    return;
  }

  // Update lead status
  await db.query(
    `UPDATE leads
     SET status = 'converted', converted_at = NOW(), stripe_session_id = $1
     WHERE id = $2`,
    [session.id, leadId]
  );

  // Record conversion
  await db.query(
    `INSERT INTO conversions (lead_id, amount, currency, stripe_session_id, created_at)
     VALUES ($1, $2, $3, $4, NOW())`,
    [leadId, session.amount_total / 100, session.currency, session.id]
  );

  // Track analytics
  await trackEvent('checkout_complete', {
    lead_id: leadId,
    amount: session.amount_total / 100,
    currency: session.currency,
  });
}

async function handlePaymentSucceeded(paymentIntent: any) {
  const leadId = paymentIntent.metadata?.lead_id;

  if (!leadId) {
    console.error('No lead_id in payment intent metadata');
    return;
  }

  // Track successful payment
  await trackEvent('payment_success', {
    lead_id: leadId,
    payment_id: paymentIntent.id,
    amount: paymentIntent.amount / 100,
  });
}

async function handleChargeFailed(charge: any) {
  const leadId = charge.metadata?.lead_id;

  if (!leadId) {
    console.error('No lead_id in charge metadata');
    return;
  }

  // Update lead status to failed
  await db.query(
    `UPDATE leads
     SET status = 'payment_failed', error_message = $1
     WHERE id = $2`,
    [charge.failure_message, leadId]
  );

  // Track failed payment
  await trackEvent('payment_failed', {
    lead_id: leadId,
    error: charge.failure_code,
  });
}
