import { stripe } from '@/lib/stripe';
import { prisma } from '@/lib/prisma';

export class SubscriptionService {
  static async createCheckoutSession(userId: string, plan: 'PRO' | 'ENTERPRISE') {
    const priceId = plan === 'PRO' 
      ? process.env.STRIPE_PRO_PRICE_ID 
      : process.env.STRIPE_ENTERPRISE_PRICE_ID;

    if (!priceId) {
      throw new Error('Price ID not configured');
    }

    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      success_url: `${process.env.NEXTAUTH_URL}/dashboard?success=true&plan=${plan}`,
      cancel_url: `${process.env.NEXTAUTH_URL}/dashboard/settings?canceled=true`,
      metadata: {
        userId,
        plan,
      },
    });

    return session;
  }

  static async getSubscription(userId: string) {
    return await prisma.subscription.findUnique({
      where: { userId },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
      },
    });
  }

  static async updateSubscription(userId: string, plan: 'FREE' | 'PRO' | 'ENTERPRISE') {
    const subscription = await this.getSubscription(userId);
    
    if (!subscription) {
      // Create new subscription
      return await prisma.subscription.create({
        data: {
          userId,
          plan,
          status: plan === 'FREE' ? 'INACTIVE' : 'ACTIVE',
          startDate: new Date(),
        },
      });
    }

    // Update existing subscription
    return await prisma.subscription.update({
      where: { userId },
      data: {
        plan,
        status: plan === 'FREE' ? 'INACTIVE' : 'ACTIVE',
        startDate: plan !== 'FREE' ? new Date() : subscription.startDate,
      },
    });
  }

  static async cancelSubscription(userId: string) {
    const subscription = await this.getSubscription(userId);
    
    if (!subscription?.stripeSubscriptionId) {
      throw new Error('No active subscription found');
    }

    // Cancel the subscription in Stripe
    await stripe.subscriptions.cancel(subscription.stripeSubscriptionId);

    // Update the subscription in our database
    return await prisma.subscription.update({
      where: { userId },
      data: {
        status: 'CANCELED',
        endDate: new Date(),
      },
    });
  }

  static async getBillingHistory(userId: string) {
    const subscription = await this.getSubscription(userId);
    
    if (!subscription?.stripeSubscriptionId) {
      return [];
    }

    // Get invoices from Stripe
    const invoices = await stripe.invoices.list({
      subscription: subscription.stripeSubscriptionId,
      limit: 10,
    });

    return invoices.data.map(invoice => ({
      id: invoice.id,
      date: new Date(invoice.created * 1000).toISOString().split('T')[0],
      description: invoice.description || 'Subscription payment',
      amount: (invoice.amount_paid / 100).toFixed(2),
      status: invoice.status === 'paid' ? 'Paid' : 'Failed',
      invoiceUrl: invoice.invoice_pdf,
    }));
  }

  static async createCustomerPortalSession(userId: string) {
    const subscription = await this.getSubscription(userId);
    
    if (!subscription?.stripeSubscriptionId) {
      throw new Error('No active subscription found');
    }

    // Create a customer portal session
    const session = await stripe.billingPortal.sessions.create({
      customer: subscription.stripeSubscriptionId,
      return_url: `${process.env.NEXTAUTH_URL}/dashboard/settings`,
    });

    return session;
  }
}
