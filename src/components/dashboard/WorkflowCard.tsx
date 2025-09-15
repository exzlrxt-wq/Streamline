'use client';

import { motion } from 'framer-motion';
import { DemoWorkflow } from '@/hooks/useDemoData';

interface WorkflowCardProps {
  workflow: DemoWorkflow;
  delay?: number;
}

export default function WorkflowCard({ workflow, delay = 0 }: WorkflowCardProps) {
  const formatLastRun = (lastRun: string) => {
    const date = new Date(lastRun);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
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
        <div className={`w-3 h-3 rounded-full ${
          workflow.status === 'active' ? 'bg-green-400' : 'bg-gray-400'
        }`}></div>
        <div>
          <span className="text-cream font-medium">{workflow.name}</span>
          <p className="text-cream/60 text-sm">{workflow.description}</p>
        </div>
      </div>
      <div className="flex items-center space-x-2">
        <span className="text-cream/60 text-sm">{formatLastRun(workflow.last_run)}</span>
        <span className="text-cream/60 text-sm">| {workflow.steps} steps |</span>
        <button className="text-orange-red hover:text-orange-red/80 text-sm font-medium">[Run Test]</button>
        <button className="text-cream/60 hover:text-cream text-sm">[Edit]</button>
        <button className="text-cream/60 hover:text-cream text-sm">[Clone]</button>
        <button className="text-cream/60 hover:text-cream text-sm">[Logs]</button>
        <button className={`text-sm font-medium ${
          workflow.status === 'active' 
            ? 'text-red-400 hover:text-red-300' 
            : 'text-green-400 hover:text-green-300'
        }`}>
          [Toggle]
        </button>
      </div>
    </motion.div>
  );
}
