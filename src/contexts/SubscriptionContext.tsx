'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from './AuthContext';

export type SubscriptionTier = 'FREE' | 'PRO' | 'ENTERPRISE';

type SubscriptionContextType = {
  tier: SubscriptionTier;
  isLoading: boolean;
  hasAccess: (requiredTier: SubscriptionTier) => boolean;
  upgradeTier: (newTier: SubscriptionTier) => Promise<void>;
};

const tierHierarchy: Record<SubscriptionTier, number> = {
  FREE: 0,
  PRO: 1,
  ENTERPRISE: 2,
};

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(undefined);

export const SubscriptionProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const [tier, setTier] = useState<SubscriptionTier>('FREE');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSubscription = async () => {
      if (!user) {
        setTier('FREE');
        setIsLoading(false);
        return;
      }

      try {
        // This would be a real API call to fetch the user's subscription
        // For now, we'll simulate it with a timeout
        setTimeout(() => {
          // Mock subscription data - in a real app, this would come from your API
          const mockTier = Math.random() > 0.7 ? 'PRO' : 'FREE';
          setTier(mockTier as SubscriptionTier);
          setIsLoading(false);
        }, 500);
      } catch (error) {
        console.error('Error fetching subscription:', error);
        setTier('FREE');
        setIsLoading(false);
      }
    };

    fetchSubscription();
  }, [user]);

  const hasAccess = (requiredTier: SubscriptionTier): boolean => {
    return tierHierarchy[tier] >= tierHierarchy[requiredTier];
  };

  const upgradeTier = async (newTier: SubscriptionTier): Promise<void> => {
    if (!user) throw new Error('User must be logged in to upgrade');
    if (tierHierarchy[newTier] <= tierHierarchy[tier]) {
      throw new Error('Cannot downgrade or maintain the same tier');
    }

    // This would be a real API call to upgrade the user's subscription
    // For now, we'll simulate it with a timeout
    return new Promise((resolve) => {
      setTimeout(() => {
        setTier(newTier);
        resolve();
      }, 1000);
    });
  };

  return (
    <SubscriptionContext.Provider
      value={{
        tier,
        isLoading,
        hasAccess,
        upgradeTier,
      }}
    >
      {children}
    </SubscriptionContext.Provider>
  );
};

export const useSubscription = () => {
  const context = useContext(SubscriptionContext);
  if (context === undefined) {
    throw new Error('useSubscription must be used within a SubscriptionProvider');
  }
  return context;
};
