'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import Link from 'next/link';

const WorkflowCard = ({ 
  workflow, 
  index 
}: { 
  workflow: {
    id: string;
    name: string;
    description: string;
    status: 'active' | 'inactive' | 'error';
    lastRun: string;
    nextRun: string;
    successRate: number;
    totalRuns: number;
    category: string;
  };
  index: number;
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-400';
      case 'inactive': return 'bg-gray-400';
      case 'error': return 'bg-red-400';
      default: return 'bg-gray-400';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return 'Active';
      case 'inactive': return 'Inactive';
      case 'error': return 'Error';
      default: return 'Unknown';
    }
  };

  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <div className={`w-3 h-3 rounded-full ${getStatusColor(workflow.status)}`}></div>
            <h3 className="text-xl font-heading font-bold text-cream">{workflow.name}</h3>
            <span className="px-2 py-1 bg-cream/10 text-cream/80 text-xs rounded-full">
              {workflow.category}
            </span>
          </div>
          <p className="text-cream/70 mb-3">{workflow.description}</p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-cream/60">Status:</span>
              <span className={`ml-2 font-medium ${
                workflow.status === 'active' ? 'text-green-400' : 
                workflow.status === 'error' ? 'text-red-400' : 'text-gray-400'
              }`}>
                {getStatusText(workflow.status)}
              </span>
            </div>
            <div>
              <span className="text-cream/60">Last Run:</span>
              <span className="ml-2 text-cream">{workflow.lastRun}</span>
            </div>
            <div>
              <span className="text-cream/60">Next Run:</span>
              <span className="ml-2 text-cream">{workflow.nextRun}</span>
            </div>
            <div>
              <span className="text-cream/60">Success Rate:</span>
              <span className="ml-2 text-cream">{workflow.successRate}%</span>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col space-y-2 ml-4">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-cream/60 hover:text-cream text-sm"
          >
            {isExpanded ? 'Less' : 'More'}
          </button>
        </div>
      </div>

      {isExpanded && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="border-t border-cream/10 pt-4 mt-4"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="bg-cream/5 rounded-lg p-3">
              <h4 className="font-semibold text-cream mb-2">Performance Stats</h4>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-cream/60">Total Runs:</span>
                  <span className="text-cream">{workflow.totalRuns}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-cream/60">Success Rate:</span>
                  <span className="text-cream">{workflow.successRate}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-cream/60">Avg Runtime:</span>
                  <span className="text-cream">2.3s</span>
                </div>
              </div>
            </div>
            
            <div className="bg-cream/5 rounded-lg p-3">
              <h4 className="font-semibold text-cream mb-2">Recent Activity</h4>
              <div className="space-y-1 text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span className="text-cream/80">Last run successful</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                  <span className="text-cream/80">Workflow updated</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                  <span className="text-cream/80">Trigger modified</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button className="btn-primary text-sm">Run Now</button>
            <button className="btn-secondary text-sm">Edit</button>
            <button className="btn-secondary text-sm">Clone</button>
            <button className="btn-secondary text-sm">View Logs</button>
            <button className="btn-secondary text-sm">Export</button>
            <button className={`text-sm px-3 py-1 rounded-md ${
              workflow.status === 'active' 
                ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' 
                : 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
            }`}>
              {workflow.status === 'active' ? 'Disable' : 'Enable'}
            </button>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default function Workflows() {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const workflows = [
    {
      id: '1',
      name: 'Invoice Auto-Reminder',
      description: 'Automatically sends reminder emails to clients with outstanding invoices',
      status: 'active' as const,
      lastRun: '2h ago',
      nextRun: 'In 4 hours',
      successRate: 98.7,
      totalRuns: 247,
      category: 'Finance'
    },
    {
      id: '2',
      name: 'New Client Onboarding',
      description: 'Automates the complete client onboarding process with welcome emails and setup tasks',
      status: 'active' as const,
      lastRun: '1d ago',
      nextRun: 'Tomorrow at 9 AM',
      successRate: 95.2,
      totalRuns: 189,
      category: 'Operations'
    },
    {
      id: '3',
      name: 'Social Repurpose Engine',
      description: 'Automatically repurposes content across social media platforms',
      status: 'inactive' as const,
      lastRun: '3d ago',
      nextRun: 'Not scheduled',
      successRate: 100,
      totalRuns: 45,
      category: 'Marketing'
    },
    {
      id: '4',
      name: 'Email Campaign',
      description: 'Sends weekly newsletter to subscribers with personalized content',
      status: 'active' as const,
      lastRun: '5 hours ago',
      nextRun: 'In 2 days',
      successRate: 97.1,
      totalRuns: 156,
      category: 'Marketing'
    },
    {
      id: '5',
      name: 'Client Onboarding',
      description: 'Automates the complete client onboarding process with welcome emails and setup tasks',
      status: 'error' as const,
      lastRun: '2 days ago',
      nextRun: 'Not scheduled',
      successRate: 89.3,
      totalRuns: 78,
      category: 'Operations'
    },
    {
      id: '6',
      name: 'Social Media Posting',
      description: 'Automatically posts content to social media platforms at optimal times',
      status: 'active' as const,
      lastRun: '6 hours ago',
      nextRun: 'In 6 hours',
      successRate: 99.1,
      totalRuns: 312,
      category: 'Marketing'
    }
  ];

  const filteredWorkflows = workflows.filter(workflow => {
    const matchesFilter = filter === 'all' || workflow.status === filter;
    const matchesSearch = workflow.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         workflow.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         workflow.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const stats = {
    total: workflows.length,
    active: workflows.filter(w => w.status === 'active').length,
    inactive: workflows.filter(w => w.status === 'inactive').length,
    error: workflows.filter(w => w.status === 'error').length,
    avgSuccessRate: Math.round(workflows.reduce((acc, w) => acc + w.successRate, 0) / workflows.length)
  };

  return (
    <DashboardLayout>
      <div className="mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <div>
            <h1 className="text-3xl font-heading font-bold text-cream mb-2">Your Workflows</h1>
            <p className="text-cream/80">Manage and monitor your automation workflows</p>
          </div>
          <div className="mt-4 md:mt-0">
            <Link href="/dashboard/templates" className="btn-primary mr-3">
              + Create New Workflow
            </Link>
            <Link href="/dashboard/integrations" className="btn-secondary">
              Connect App
            </Link>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <motion.div
            className="card text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="text-2xl font-bold text-cream">{stats.total}</div>
            <div className="text-cream/70 text-sm">Total Workflows</div>
          </motion.div>
          
          <motion.div
            className="card text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="text-2xl font-bold text-green-400">{stats.active}</div>
            <div className="text-cream/70 text-sm">Active</div>
          </motion.div>
          
          <motion.div
            className="card text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="text-2xl font-bold text-gray-400">{stats.inactive}</div>
            <div className="text-cream/70 text-sm">Inactive</div>
          </motion.div>
          
          <motion.div
            className="card text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="text-2xl font-bold text-cream">{stats.avgSuccessRate}%</div>
            <div className="text-cream/70 text-sm">Avg Success Rate</div>
          </motion.div>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search workflows..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 bg-cream/5 border border-cream/20 rounded-lg text-cream placeholder-cream/50 focus:outline-none focus:ring-2 focus:ring-orange-red"
            />
          </div>
          
          <div className="flex gap-2">
            {[
              { key: 'all', label: 'All' },
              { key: 'active', label: 'Active' },
              { key: 'inactive', label: 'Inactive' },
              { key: 'error', label: 'Error' }
            ].map((filterOption) => (
              <button
                key={filterOption.key}
                onClick={() => setFilter(filterOption.key)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filter === filterOption.key
                    ? 'bg-orange-red text-cream'
                    : 'bg-cream/10 text-cream/70 hover:bg-cream/20'
                }`}
              >
                {filterOption.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Workflows List */}
      <div className="space-y-4">
        {filteredWorkflows.length === 0 ? (
          <motion.div
            className="card text-center py-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-16 h-16 bg-cream/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-cream/60">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.611L5 14.5" />
              </svg>
            </div>
            <h3 className="text-xl font-heading font-bold text-cream mb-2">No workflows yet. Get started with a template.</h3>
            <p className="text-cream/70 mb-6">Create your first workflow to get started with automation</p>
            <Link href="/dashboard/templates" className="btn-primary">
              Create Workflow
            </Link>
          </motion.div>
        ) : (
          filteredWorkflows.map((workflow, index) => (
            <WorkflowCard key={workflow.id} workflow={workflow} index={index} />
          ))
        )}
      </div>
    </DashboardLayout>
  );
}
