import { useState, useEffect } from 'react';

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface DemoWorkflow {
  id: string;
  name: string;
  status: string;
  last_run: string;
  steps: number;
  description: string;
}

export interface DemoInvoice {
  id: string;
  date: string;
  amount: number;
  status: string;
}

export interface DemoAnalytics {
  actions_this_month: number;
  success_rate: number;
  revenue: number;
  hours_saved: number;
}

export interface DemoData {
  users: DemoUser[];
  workflows: DemoWorkflow[];
  invoices: DemoInvoice[];
  analytics: DemoAnalytics;
}

export const useDemoData = () => {
  const [data, setData] = useState<DemoData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDemoData = async () => {
      try {
        setLoading(true);
        const response = await fetch('/demo_data.json');
        if (!response.ok) {
          throw new Error('Failed to fetch demo data');
        }
        const demoData = await response.json();
        setData(demoData);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
        console.error('Error fetching demo data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDemoData();
  }, []);

  return { data, loading, error };
};
