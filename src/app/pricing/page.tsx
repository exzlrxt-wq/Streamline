'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import MainLayout from '@/components/layout/MainLayout';

const PricingCard = ({ 
  tier, 
  price, 
  description, 
  features, 
  recommended = false,
  delay = 0 
}: { 
  tier: string; 
  price: string; 
  description: string; 
  features: string[]; 
  recommended?: boolean;
  delay?: number 
}) => {
  return (
    <motion.div
      className={`card relative ${recommended ? 'ring-2 ring-orange-red scale-105' : ''}`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
    >
      {recommended && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-orange-red text-cream px-6 py-2 rounded-full text-sm font-semibold">
          Most Popular
        </div>
      )}
      <div className="text-center">
        <h3 className="text-3xl font-heading font-bold text-cream mb-2">{tier}</h3>
        <div className="mb-6">
          <span className="text-5xl font-bold text-cream">{price}</span>
          {price !== 'Free' && <span className="text-cream/70 text-lg">/month</span>}
        </div>
        <p className="text-cream/80 mb-8 text-lg">{description}</p>
        <ul className="space-y-4 mb-10 text-left">
          {features.map((feature, i) => (
            <li key={i} className="flex items-start">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-6 h-6 text-orange-red mr-3 mt-0.5 flex-shrink-0"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
              <span className="text-cream/90">{feature}</span>
            </li>
          ))}
        </ul>
        <Link
          href={`/signup?plan=${tier.toLowerCase()}`}
          className={`block w-full text-center py-4 px-6 rounded-lg font-semibold text-lg transition-colors ${
            recommended
              ? 'bg-orange-red text-cream hover:bg-orange-red/90'
              : 'bg-mustard text-cream hover:bg-mustard/90'
          }`}
        >
          Get Started
        </Link>
      </div>
    </motion.div>
  );
};

export default function Pricing() {
  const plans = [
    {
      tier: "Free",
      price: "Free",
      description: "Perfect for startups and small businesses just beginning their sustainability journey.",
      features: [
        "Basic carbon footprint dashboard",
        "Manual data entry",
        "Monthly reports",
        "Up to 5 team members",
        "Email support",
        "Basic analytics"
      ]
    },
    {
      tier: "Pro",
      price: "$10",
      description: "For growing businesses ready to take their sustainability efforts to the next level.",
      features: [
        "Everything in Free",
        "Automated data collection",
        "Advanced analytics & insights",
        "Carbon offset marketplace access",
        "Up to 20 team members",
        "Priority support",
        "Custom reporting",
        "API access"
      ],
      recommended: true
    },
    {
      tier: "Enterprise",
      price: "$500",
      description: "For organizations requiring comprehensive ESG compliance and reporting capabilities.",
      features: [
        "Everything in Pro",
        "Unlimited team members",
        "Custom integrations",
        "ESG compliance reporting",
        "Advanced API access",
        "Dedicated account manager",
        "Custom branding",
        "White-label options",
        "SLA guarantee"
      ]
    }
  ];

  return (
    <MainLayout>
      <section className="section-padding relative overflow-hidden">
        <div className="container relative z-10">
          <div className="text-center mb-16">
            <motion.h1
              className="text-4xl md:text-6xl font-heading font-bold text-cream mb-6"
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                duration: 0.8,
                ease: [0.25, 0.46, 0.45, 0.94]
              }}
              viewport={{ once: true }}
            >
              Simple, Transparent{' '}
              <motion.span
                className="text-orange-red"
                animate={{
                  textShadow: [
                    '0 0 20px rgba(217, 92, 59, 0.3)',
                    '0 0 30px rgba(217, 92, 59, 0.5)',
                    '0 0 20px rgba(217, 92, 59, 0.3)'
                  ]
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
              >
                Pricing
              </motion.span>
            </motion.h1>
            <motion.p
              className="text-xl text-cream/80 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Choose the plan that best fits your business needs. All plans include core carbon tracking features with no hidden fees.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <PricingCard
                key={plan.tier}
                tier={plan.tier}
                price={plan.price}
                description={plan.description}
                features={plan.features}
                recommended={plan.recommended}
                delay={index * 0.1}
              />
            ))}
          </div>

          {/* FAQ Section */}
          <div className="mt-24">
            <motion.h2
              className="text-3xl md:text-4xl font-heading font-bold text-cream text-center mb-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              Frequently Asked Questions
            </motion.h2>
            
            <div className="max-w-3xl mx-auto space-y-6">
              {[
                {
                  question: "Can I change plans anytime?",
                  answer: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately and we'll prorate any billing differences."
                },
                {
                  question: "Is there a free trial?",
                  answer: "Our Free plan is available forever with no time limits. For Pro and Enterprise plans, we offer a 14-day free trial with full access to all features."
                },
                {
                  question: "What payment methods do you accept?",
                  answer: "We accept all major credit cards, PayPal, and bank transfers for Enterprise customers. All payments are processed securely through Stripe."
                },
                {
                  question: "Do you offer custom pricing?",
                  answer: "Yes, for Enterprise customers with specific needs, we offer custom pricing and features. Contact our sales team to discuss your requirements."
                }
              ].map((faq, index) => (
                <motion.div
                  key={faq.question}
                  className="card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <h3 className="text-xl font-heading font-bold text-cream mb-3">{faq.question}</h3>
                  <p className="text-cream/80">{faq.answer}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}