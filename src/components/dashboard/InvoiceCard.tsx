'use client';

import { motion } from 'framer-motion';
import { DemoInvoice } from '@/hooks/useDemoData';

interface InvoiceCardProps {
  invoice: DemoInvoice;
  delay?: number;
}

export default function InvoiceCard({ invoice, delay = 0 }: InvoiceCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'text-green-400 bg-green-400/10';
      case 'pending':
        return 'text-yellow-400 bg-yellow-400/10';
      case 'overdue':
        return 'text-red-400 bg-red-400/10';
      default:
        return 'text-gray-400 bg-gray-400/10';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid':
        return '✅';
      case 'pending':
        return '⏳';
      case 'overdue':
        return '❌';
      default:
        return '📄';
    }
  };

  return (
    <motion.div
      className="flex items-center justify-between p-4 bg-cream/5 rounded-lg hover:bg-cream/10 transition-colors"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
    >
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-orange-red/20 rounded-full flex items-center justify-center">
          <span className="text-cream font-semibold text-lg">💰</span>
        </div>
        <div>
          <span className="text-cream font-medium">Invoice {invoice.id}</span>
          <p className="text-cream/60 text-sm">{formatDate(invoice.date)}</p>
        </div>
      </div>
      <div className="flex items-center space-x-3">
        <span className="text-cream font-semibold text-lg">
          ${invoice.amount}
        </span>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(invoice.status)}`}>
          {getStatusIcon(invoice.status)} {invoice.status}
        </span>
        <button className="text-cream/60 hover:text-cream text-sm">[View]</button>
        <button className="text-cream/60 hover:text-cream text-sm">[Download]</button>
      </div>
    </motion.div>
  );
}
