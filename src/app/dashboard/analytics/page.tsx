'use client';

import { motion } from 'framer-motion';
import DashboardLayout from '@/components/layout/DashboardLayout';

export default function Analytics() {
  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-heading font-bold text-cream">Workflow Analytics</h1>
        <p className="text-cream/80">Track your automation performance and optimize your workflows</p>
        
        {/* KPIs Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <motion.div className="card text-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <div className="text-3xl font-bold text-cream mb-2">342</div>
            <div className="text-cream/70">Runs this Week</div>
          </motion.div>
          
          <motion.div className="card text-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <div className="text-3xl font-bold text-green-400 mb-2">97% success</div>
            <div className="text-cream/70">Success vs. Failures</div>
          </motion.div>
          
          <motion.div className="card text-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <div className="text-3xl font-bold text-cream mb-2">Invoice Auto-Reminder</div>
            <div className="text-cream/70">Most Used Workflow</div>
          </motion.div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div className="card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <h3 className="text-xl font-heading font-bold text-cream mb-6">Runs Over Time</h3>
          <div className="h-72 bg-cream/5 rounded-lg flex items-center justify-center">
            <span className="text-cream/70">Line graph placeholder</span>
          </div>
        </motion.div>

        <motion.div className="card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <h3 className="text-xl font-heading font-bold text-cream mb-6">Error Rate</h3>
          <div className="h-72 bg-cream/5 rounded-lg flex items-center justify-center">
            <span className="text-cream/70">Bar graph placeholder</span>
          </div>
        </motion.div>

        <motion.div className="card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
          <h3 className="text-xl font-heading font-bold text-cream mb-6">Revenue Impact</h3>
          <div className="h-72 bg-cream/5 rounded-lg flex items-center justify-center">
            <span className="text-cream/70">Donut chart placeholder</span>
          </div>
        </motion.div>

        <motion.div className="card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-heading font-bold text-cream">Export Options</h3>
            <div className="flex gap-3">
              <button className="btn-primary">Download CSV</button>
              <button className="btn-secondary">Export PDF</button>
            </div>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
