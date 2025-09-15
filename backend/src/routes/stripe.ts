import express from 'express';
import Stripe from 'stripe';
import prisma from '../lib/prisma';

const router = express.Router();
const stripeSecret = process.env.STRIPE_SECRET || '';
// If stripe secret is not provided, create a lightweight mock object so the server still starts
const stripe = stripeSecret
  ? new Stripe(stripeSecret, { apiVersion: '2023-08-16' })
  : ({
      checkout: {
        sessions: {
          create: async ({ mode, line_items, success_url, cancel_url, metadata }: any) => ({ url: success_url || cancel_url || '/' }),
        },
      },
      webhooks: {
        constructEvent: (body: Buffer | string, sig: string, secret: string) => JSON.parse(body.toString()),
      },
    } as unknown as Stripe);

router.post('/create-checkout-session', async (req, res) => {
  const { priceId, userId } = req.body;
  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      payment_method_types: ['card'],
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${process.env.FRONTEND_ORIGIN || 'http://localhost:3000'}/dashboard?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.FRONTEND_ORIGIN || 'http://localhost:3000'}/billing`,
      metadata: { userId }
    });
    res.json({ url: session.url });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Stripe error' });
  }
});

// Basic webhook handler
router.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature'] as string | undefined;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  try {
    if (!webhookSecret || !sig) {
      // If webhook secret missing, accept a lightweight JSON payload for local/demo use
      const event = req.body;
      console.warn('Stripe webhook secret not configured, running in demo mode.');
      // handle demo events minimally
      return res.json({ received: true, demo: true, event: event.type || null });
    }
    const event = stripe.webhooks.constructEvent(req.body as Buffer, sig, webhookSecret);
    // handle subscription events
    if (event.type === 'invoice.payment_succeeded') {
      const invoice = event.data.object as any;
      const customer = invoice.customer;
      // find user by stripeCustomerId and update subscription (to be implemented)
    }
    res.json({ received: true });
  } catch (err) {
    console.error('Webhook error', err);
    res.status(400).send(`Webhook error: ${(err as Error).message}`);
  }
});

export default router;


