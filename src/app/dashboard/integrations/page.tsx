'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';

const IntegrationCard = ({ 
  integration, 
  index 
}: { 
  integration: {
    id: string;
    name: string;
    description: string;
    category: string;
    status: 'connected' | 'disconnected' | 'error';
    icon: string;
    lastSync?: string;
    actions: number;
    isPopular: boolean;
    isPremium: boolean;
  };
  index: number;
}) => {
  const [isConnecting, setIsConnecting] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'connected': return 'bg-green-500/20 text-green-400';
      case 'disconnected': return 'bg-gray-500/20 text-gray-400';
      case 'error': return 'bg-red-500/20 text-red-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'connected': return 'Connected';
      case 'disconnected': return 'Not Connected';
      case 'error': return 'Error';
      default: return 'Unknown';
    }
  };

  const handleConnect = async () => {
    setIsConnecting(true);
    // Simulate connection process
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsConnecting(false);
  };

  return (
    <motion.div
      className="card group"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.02, y: -5 }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-cream/10 rounded-lg flex items-center justify-center text-2xl">
            {integration.icon}
          </div>
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-1">
              <h3 className="text-xl font-heading font-bold text-cream">{integration.name}</h3>
              {integration.isPopular && (
                <span className="px-2 py-1 bg-orange-red/20 text-orange-red text-xs font-semibold rounded-full">
                  Popular
                </span>
              )}
              {integration.isPremium && (
                <span className="px-2 py-1 bg-yellow-500/20 text-yellow-400 text-xs font-semibold rounded-full">
                  PRO
                </span>
              )}
            </div>
            <p className="text-cream/70 mb-2">{integration.description}</p>
            <div className="flex items-center space-x-4 text-sm">
              <span className="px-2 py-1 bg-cream/10 text-cream/80 text-xs rounded-full">
                {integration.category}
              </span>
              <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(integration.status)}`}>
                {getStatusText(integration.status)}
              </span>
              {integration.status === 'connected' && integration.lastSync && (
                <span className="text-cream/60 text-xs">
                  Last sync: {integration.lastSync}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {integration.status === 'connected' && (
        <div className="bg-cream/5 rounded-lg p-3 mb-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-cream/80">Actions this month:</span>
            <span className="text-cream font-semibold">{integration.actions.toLocaleString()}</span>
          </div>
        </div>
      )}

      <div className="flex gap-2">
        {integration.status === 'connected' ? (
          <>
            <button className="btn-secondary text-sm flex-1">
              Configure
            </button>
            <button className="btn-secondary text-sm">
              View Logs
            </button>
            <button className="bg-red-500/20 text-red-400 hover:bg-red-500/30 text-sm px-3 py-2 rounded-md transition-colors">
              Disconnect
            </button>
          </>
        ) : (
          <button
            onClick={handleConnect}
            disabled={isConnecting}
            className="btn-primary text-sm flex-1"
          >
            {isConnecting ? (
              <div className="flex items-center justify-center">
                <svg className="animate-spin h-4 w-4 text-white mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Connecting...
              </div>
            ) : (
              'Connect'
            )}
          </button>
        )}
      </div>
    </motion.div>
  );
};

export default function Integrations() {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const integrations = [
    {
      id: '1',
      name: 'Gmail',
      description: 'Send and receive emails, manage contacts, and automate email workflows',
      category: 'Email',
      status: 'connected' as const,
      icon: '📧',
      lastSync: '2 minutes ago',
      actions: 1247,
      isPopular: true,
      isPremium: false
    },
    {
      id: '2',
      name: 'Slack',
      description: 'Send notifications, manage channels, and automate team communication',
      category: 'Communication',
      status: 'connected' as const,
      icon: '💬',
      lastSync: '5 minutes ago',
      actions: 892,
      isPopular: true,
      isPremium: false
    },
    {
      id: '3',
      name: 'Stripe',
      description: 'Process payments, manage subscriptions, and handle billing automation',
      category: 'Finance',
      status: 'connected' as const,
      icon: '💳',
      lastSync: '1 hour ago',
      actions: 523,
      isPopular: true,
      isPremium: false
    },
    {
      id: '4',
      name: 'QuickBooks',
      description: 'Manage accounting data, sync invoices, and automate financial workflows',
      category: 'Finance',
      status: 'disconnected' as const,
      icon: '📊',
      actions: 0,
      isPopular: false,
      isPremium: true
    },
    {
      id: '5',
      name: 'Google Sheets',
      description: 'Read and write spreadsheet data, automate data processing',
      category: 'Productivity',
      status: 'connected' as const,
      icon: '📊',
      lastSync: '1 hour ago',
      actions: 634,
      isPopular: true,
      isPremium: false
    },
    {
      id: '6',
      name: 'Zapier',
      description: 'Connect with 5000+ apps and automate workflows across platforms',
      category: 'Automation',
      status: 'disconnected' as const,
      icon: '⚡',
      actions: 0,
      isPopular: false,
      isPremium: true
    },
    {
      id: '7',
      name: 'HubSpot',
      description: 'Manage marketing campaigns, track leads, and automate customer journeys',
      category: 'Marketing',
      status: 'disconnected' as const,
      icon: '🎯',
      actions: 0,
      isPopular: true,
      isPremium: true
    },
    {
      id: '8',
      name: 'Dropbox',
      description: 'Sync files, manage documents, and automate file operations',
      category: 'Storage',
      status: 'connected' as const,
      icon: '📁',
      lastSync: '30 minutes ago',
      actions: 445,
      isPopular: false,
      isPremium: false
    },
    {
      id: '9',
      name: 'WhatsApp (via Twilio)',
      description: 'Send WhatsApp messages and automate customer communication',
      category: 'Communication',
      status: 'disconnected' as const,
      icon: '📱',
      actions: 0,
      isPopular: false,
      isPremium: true
    },
    {
      id: '10',
      name: 'Airtable',
      description: 'Manage databases, track projects, and automate data workflows',
      category: 'Database',
      status: 'disconnected' as const,
      icon: '🗃️',
      actions: 0,
      isPopular: false,
      isPremium: false
    },
    {
      id: '11',
      name: 'Mailchimp',
      description: 'Manage email campaigns, segment audiences, and automate marketing',
      category: 'Marketing',
      status: 'disconnected' as const,
      icon: '📬',
      actions: 0,
      isPopular: true,
      isPremium: false
    },
    {
      id: '12',
      name: 'Notion',
      description: 'Manage notes, databases, and automate knowledge workflows',
      category: 'Productivity',
      status: 'disconnected' as const,
      icon: '📝',
      actions: 0,
      isPopular: true,
      isPremium: false
    }
  ];

  const categories = ['all', 'Email', 'Communication', 'Finance', 'CRM', 'Productivity', 'Marketing', 'Storage', 'Database', 'Automation'];

  const filteredIntegrations = integrations.filter(integration => {
    const matchesFilter = filter === 'all' || integration.category === filter;
    const matchesSearch = integration.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         integration.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         integration.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const stats = {
    total: integrations.length,
    connected: integrations.filter(i => i.status === 'connected').length,
    disconnected: integrations.filter(i => i.status === 'disconnected').length,
    totalActions: integrations.reduce((acc, i) => acc + i.actions, 0)
  };

  return (
    <DashboardLayout>
      <div className="mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <div>
            <h1 className="text-3xl font-heading font-bold text-cream mb-2">Connected Apps</h1>
            <p className="text-cream/80">Link your tools to Streamline.</p>
          </div>
          <div className="mt-4 md:mt-0">
            <button className="btn-primary mr-3">
              + Connect App
            </button>
            <button className="btn-secondary">
              View API Docs
            </button>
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
            <div className="text-cream/70 text-sm">Total Integrations</div>
          </motion.div>
          
          <motion.div
            className="card text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="text-2xl font-bold text-green-400">{stats.connected}</div>
            <div className="text-cream/70 text-sm">Connected</div>
          </motion.div>
          
          <motion.div
            className="card text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="text-2xl font-bold text-gray-400">{stats.disconnected}</div>
            <div className="text-cream/70 text-sm">Available</div>
          </motion.div>
          
          <motion.div
            className="card text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="text-2xl font-bold text-cream">{stats.totalActions.toLocaleString()}</div>
            <div className="text-cream/70 text-sm">Actions This Month</div>
          </motion.div>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search integrations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 bg-cream/5 border border-cream/20 rounded-lg text-cream placeholder-cream/50 focus:outline-none focus:ring-2 focus:ring-orange-red"
            />
          </div>
          
          <div className="flex gap-2 flex-wrap">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filter === category
                    ? 'bg-orange-red text-cream'
                    : 'bg-cream/10 text-cream/70 hover:bg-cream/20'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Integrations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredIntegrations.length === 0 ? (
          <motion.div
            className="col-span-full card text-center py-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-16 h-16 bg-cream/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-cream/60">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
              </svg>
            </div>
            <h3 className="text-xl font-heading font-bold text-cream mb-2">No apps connected yet. Connect Stripe, QuickBooks, Slack, and more.</h3>
            <p className="text-cream/70 mb-6">Try adjusting your search or filter criteria</p>
            <button
              onClick={() => {
                setSearchTerm('');
                setFilter('all');
              }}
              className="btn-primary"
            >
              Clear Filters
            </button>
          </motion.div>
        ) : (
          filteredIntegrations.map((integration, index) => (
            <IntegrationCard key={integration.id} integration={integration} index={index} />
          ))
        )}
      </div>

      {/* Popular Integrations Section */}
      <motion.div
        className="mt-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <h2 className="text-2xl font-heading font-bold text-cream mb-6">Popular Integrations</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {integrations.filter(i => i.isPopular).map((integration) => (
            <motion.div
              key={integration.id}
              className="card text-center p-4 cursor-pointer"
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="text-3xl mb-2">{integration.icon}</div>
              <div className="text-sm font-medium text-cream">{integration.name}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </DashboardLayout>
  );
}
