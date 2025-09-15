'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { useSubscription } from '@/contexts/SubscriptionContext';

const BillingCard = ({ 
  title, 
  children, 
  delay = 0 
}: { 
  title: string; 
  children: React.ReactNode; 
  delay?: number;
}) => {
  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <h3 className="text-xl font-heading font-bold text-cream mb-6">{title}</h3>
      {children}
    </motion.div>
  );
};

const PlanCard = ({ 
  plan, 
  isCurrent = false, 
  isPopular = false 
}: { 
  plan: {
    name: string;
    price: string;
    period: string;
    description: string;
    features: string[];
    actionText: string;
    actionVariant: 'primary' | 'secondary';
  };
  isCurrent?: boolean;
  isPopular?: boolean;
}) => {
  const { upgradeTier } = useSubscription();
  const [isUpgrading, setIsUpgrading] = useState(false);

  const handleUpgrade = async () => {
    setIsUpgrading(true);
    try {
      await upgradeTier(plan.name as 'PRO' | 'ENTERPRISE');
      // Here you would redirect to Stripe checkout
      console.log(`Upgrading to ${plan.name} plan`);
    } catch (error) {
      console.error('Upgrade failed:', error);
    } finally {
      setIsUpgrading(false);
    }
  };

  return (
    <motion.div
      className={`card relative ${isCurrent ? 'ring-2 ring-orange-red' : ''} ${isPopular ? 'scale-105' : ''}`}
      whileHover={{ scale: isPopular ? 1.05 : 1.02, y: -5 }}
    >
      {isPopular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <span className="bg-orange-red text-cream px-4 py-1 rounded-full text-sm font-semibold">
            Most Popular
          </span>
        </div>
      )}
      
      {isCurrent && (
        <div className="absolute -top-3 right-4">
          <span className="bg-green-500 text-cream px-3 py-1 rounded-full text-sm font-semibold">
            Current Plan
          </span>
        </div>
      )}

      <div className="text-center mb-6">
        <h3 className="text-2xl font-heading font-bold text-cream mb-2">{plan.name}</h3>
        <div className="text-4xl font-bold text-cream mb-1">{plan.price}</div>
        <div className="text-cream/60">{plan.period}</div>
        <p className="text-cream/70 text-sm mt-2">{plan.description}</p>
      </div>

      <ul className="space-y-3 mb-8">
        {plan.features.map((feature, index) => (
          <li key={index} className="flex items-center space-x-3">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-green-400 flex-shrink-0">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
            <span className="text-cream/80 text-sm">{feature}</span>
          </li>
        ))}
      </ul>

      <button
        onClick={handleUpgrade}
        disabled={isCurrent || isUpgrading}
        className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
          isCurrent
            ? 'bg-cream/10 text-cream/60 cursor-not-allowed'
            : plan.actionVariant === 'primary'
            ? 'bg-orange-red text-cream hover:bg-orange-red/90'
            : 'bg-cream/10 text-cream hover:bg-cream/20'
        }`}
      >
        {isUpgrading ? (
          <div className="flex items-center justify-center">
            <svg className="animate-spin h-5 w-5 text-current mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Processing...
          </div>
        ) : (
          plan.actionText
        )}
      </button>
    </motion.div>
  );
};

export default function Billing() {
  const { tier, hasAccess } = useSubscription();
  const [billingHistory] = useState([
    { date: 'Aug 01, 2025', description: 'Pro Plan - Monthly', amount: '$29', status: 'Paid', invoice: '#INV-1023' },
    { date: 'Jul 01, 2025', description: 'Pro Plan - Monthly', amount: '$29', status: 'Paid', invoice: '#INV-1022' },
    { date: 'Jun 01, 2025', description: 'Pro Plan - Monthly', amount: '$29', status: 'Paid', invoice: '#INV-1021' },
    { date: 'May 01, 2025', description: 'Pro Plan - Monthly', amount: '$29', status: 'Paid', invoice: '#INV-1020' },
  ]);

  const [usageData] = useState({
    actions: { used: 8520, limit: 10000 },
    workflows: { used: 18, limit: 25 },
    users: { used: 3, limit: 5 },
    teamMembers: { used: 3, limit: 10 }
  });

  const plans = [
    {
      name: 'FREE',
      price: '$0',
      period: 'forever',
      description: 'Perfect for getting started',
      features: [
        '1,000 actions per month',
        '5 workflows',
        '3 integrations',
        'Basic analytics',
        'Email support'
      ],
      actionText: 'Current Plan',
      actionVariant: 'secondary' as const
    },
    {
      name: 'PRO',
      price: '$29',
      period: 'per month',
      description: 'Best for growing businesses',
      features: [
        '10,000 actions per month',
        '25 workflows',
        '5 users',
        'Advanced analytics',
        'Priority support',
        'Template library',
        'API access'
      ],
      actionText: tier === 'FREE' ? 'Upgrade to Pro' : 'Current Plan',
      actionVariant: 'primary' as const
    },
    {
      name: 'ENTERPRISE',
      price: '$500',
      period: 'per month',
      description: 'For large organizations',
      features: [
        'Unlimited actions',
        'Unlimited workflows',
        'Unlimited integrations',
        'Custom analytics',
        'Dedicated support',
        'Custom templates',
        'Advanced API access',
        'Team collaboration',
        'SSO integration',
        'Custom webhooks'
      ],
      actionText: tier === 'ENTERPRISE' ? 'Current Plan' : 'Contact Sales',
      actionVariant: 'primary' as const
    }
  ];

  const getCurrentPlan = () => {
    return plans.find(plan => plan.name === tier) || plans[0];
  };

  const getUsagePercentage = (used: number, limit: number) => {
    return Math.min((used / limit) * 100, 100);
  };

  const getUsageColor = (percentage: number) => {
    if (percentage >= 90) return 'bg-red-500';
    if (percentage >= 75) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-heading font-bold text-cream mb-2">Subscription & Usage</h1>
        <p className="text-cream/80">Manage your subscription and monitor usage</p>
      </div>

      {/* Current Plan Overview */}
      <BillingCard title="Current Plan" delay={0.1}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="text-2xl font-bold text-cream">Pro — $29/month</div>
            <div className="text-cream/70">
              Current Plan
            </div>
          </div>
          <div className="text-right">
            <div className={`px-3 py-1 rounded-full text-sm font-semibold ${
              tier === 'FREE' 
                ? 'bg-gray-100 text-gray-800' 
                : tier === 'PRO' 
                ? 'bg-mustard/20 text-mustard' 
                : 'bg-orange-red/20 text-orange-red'
            }`}>
              {tier}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-cream/5 rounded-lg p-4">
            <div className="text-sm text-cream/60 mb-1">Next Billing Date</div>
            <div className="text-lg font-semibold text-cream">
              {tier === 'FREE' ? 'N/A' : 'February 1, 2025'}
            </div>
          </div>
          <div className="bg-cream/5 rounded-lg p-4">
            <div className="text-sm text-cream/60 mb-1">Payment Method</div>
            <div className="text-lg font-semibold text-cream">
              {tier === 'FREE' ? 'N/A' : '•••• 4242'}
            </div>
          </div>
        </div>
      </BillingCard>

      {/* Usage Statistics */}
      <BillingCard title="Usage This Month" delay={0.2}>
        <div className="space-y-6">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-cream/80">Actions</span>
              <span className="text-cream font-semibold">
                8,520 / 10,000
              </span>
            </div>
            <div className="w-full bg-cream/10 rounded-full h-2">
              <div 
                className={`h-2 rounded-full ${getUsageColor(getUsagePercentage(usageData.actions.used, usageData.actions.limit))}`}
                style={{ width: `${getUsagePercentage(usageData.actions.used, usageData.actions.limit)}%` }}
              ></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-cream/80">Workflows</span>
              <span className="text-cream font-semibold">
                18 / 25
              </span>
            </div>
            <div className="w-full bg-cream/10 rounded-full h-2">
              <div 
                className={`h-2 rounded-full ${getUsageColor(getUsagePercentage(usageData.workflows.used, usageData.workflows.limit))}`}
                style={{ width: `${getUsagePercentage(usageData.workflows.used, usageData.workflows.limit)}%` }}
              ></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-cream/80">Users</span>
              <span className="text-cream font-semibold">
                3 / 5
              </span>
            </div>
            <div className="w-full bg-cream/10 rounded-full h-2">
              <div 
                className={`h-2 rounded-full ${getUsageColor(getUsagePercentage(usageData.users.used, usageData.users.limit))}`}
                style={{ width: `${getUsagePercentage(usageData.users.used, usageData.users.limit)}%` }}
              ></div>
            </div>
          </div>

          {hasAccess('ENTERPRISE') && (
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-cream/80">Team Members</span>
                <span className="text-cream font-semibold">
                  {usageData.teamMembers.used} / {usageData.teamMembers.limit}
                </span>
              </div>
              <div className="w-full bg-cream/10 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full ${getUsageColor(getUsagePercentage(usageData.teamMembers.used, usageData.teamMembers.limit))}`}
                  style={{ width: `${getUsagePercentage(usageData.teamMembers.used, usageData.teamMembers.limit)}%` }}
                ></div>
              </div>
            </div>
          )}
        </div>
      </BillingCard>

      {/* Action Buttons */}
      <BillingCard title="Manage Subscription" delay={0.3}>
        <div className="flex gap-4 mb-6">
          <button className="btn-primary">Upgrade Plan</button>
          <button className="btn-secondary">View Invoice History</button>
          <button className="btn-secondary">Add Payment Method</button>
        </div>
      </BillingCard>

      {/* Available Plans */}
      <BillingCard title="Available Plans" delay={0.4}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, index) => (
            <PlanCard
              key={plan.name}
              plan={plan}
              isCurrent={plan.name === tier}
              isPopular={plan.name === 'PRO'}
            />
          ))}
        </div>
      </BillingCard>

      {/* Billing History */}
      <BillingCard title="Billing History" delay={0.4}>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="bg-cream/5">
                <th className="py-3 px-4 text-left text-xs font-medium text-cream/80 uppercase tracking-wider">Date</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-cream/80 uppercase tracking-wider">Invoice #</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-cream/80 uppercase tracking-wider">Amount</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-cream/80 uppercase tracking-wider">Status</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-cream/80 uppercase tracking-wider">Download</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream/10">
              {billingHistory.map((item, index) => (
                <tr key={index}>
                  <td className="py-3 px-4 text-sm text-cream">{item.date}</td>
                  <td className="py-3 px-4 text-sm text-cream">{item.invoice}</td>
                  <td className="py-3 px-4 text-sm text-cream">{item.amount}</td>
                  <td className="py-3 px-4 text-sm">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      item.status === 'Paid' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm">
                    <button className="text-orange-red hover:underline">[Download PDF]</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </BillingCard>

      {/* Payment Method */}
      <BillingCard title="Payment Method" delay={0.5}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded flex items-center justify-center">
              <span className="text-white text-xs font-bold">VISA</span>
            </div>
            <div>
              <div className="text-cream font-semibold">•••• 4242</div>
              <div className="text-cream/60 text-sm">Expires 12/26</div>
            </div>
          </div>
          <button className="btn-secondary">Update</button>
        </div>
      </BillingCard>
    </DashboardLayout>
  );
}
