'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import Link from 'next/link';

const ClientCard = ({ 
  client, 
  index 
}: { 
  client: {
    id: string;
    name: string;
    email: string;
    company: string;
    status: 'active' | 'inactive' | 'pending';
    lastActivity: string;
    projects: number;
    totalValue: number;
    avatar: string;
  };
  index: number;
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500/20 text-green-400';
      case 'inactive': return 'bg-gray-500/20 text-gray-400';
      case 'pending': return 'bg-yellow-500/20 text-yellow-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return 'Active';
      case 'inactive': return 'Inactive';
      case 'pending': return 'Pending';
      default: return 'Unknown';
    }
  };

  return (
    <motion.div
      className="card group cursor-pointer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.02, y: -5 }}
      onClick={() => setIsExpanded(!isExpanded)}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-gradient-to-br from-orange-red to-mustard rounded-full flex items-center justify-center text-cream font-bold text-lg">
            {client.avatar}
          </div>
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-1">
              <h3 className="text-xl font-heading font-bold text-cream">{client.name}</h3>
              <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(client.status)}`}>
                {getStatusText(client.status)}
              </span>
            </div>
            <p className="text-cream/70 mb-1">{client.company}</p>
            <p className="text-cream/60 text-sm">{client.email}</p>
          </div>
        </div>
        
        <div className="text-right">
          <div className="text-lg font-bold text-cream">${client.totalValue.toLocaleString()}</div>
          <div className="text-cream/60 text-sm">Total Value</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-cream/5 rounded-lg p-3">
          <div className="text-sm text-cream/60">Projects</div>
          <div className="text-lg font-semibold text-cream">{client.projects}</div>
        </div>
        <div className="bg-cream/5 rounded-lg p-3">
          <div className="text-sm text-cream/60">Last Activity</div>
          <div className="text-sm font-medium text-cream">{client.lastActivity}</div>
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
              <h4 className="font-semibold text-cream mb-2">Recent Projects</h4>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-cream/60">Website Redesign</span>
                  <span className="text-cream">$5,000</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-cream/60">Mobile App</span>
                  <span className="text-cream">$8,500</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-cream/60">SEO Optimization</span>
                  <span className="text-cream">$2,200</span>
                </div>
              </div>
            </div>
            
            <div className="bg-cream/5 rounded-lg p-3">
              <h4 className="font-semibold text-cream mb-2">Communication</h4>
              <div className="space-y-1 text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span className="text-cream/80">Last email: 2 days ago</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                  <span className="text-cream/80">Meeting scheduled</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                  <span className="text-cream/80">Proposal pending</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button className="btn-primary text-sm">View Details</button>
            <button className="btn-secondary text-sm">Send Message</button>
            <button className="btn-secondary text-sm">Schedule Meeting</button>
            <button className="btn-secondary text-sm">View Projects</button>
            <button className="btn-secondary text-sm">Generate Report</button>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default function ClientPortal() {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');

  const clients = [
    {
      id: '1',
      name: 'Sarah Johnson',
      email: 'sarah@techcorp.com',
      company: 'TechCorp Solutions',
      status: 'active' as const,
      lastActivity: '2 days ago',
      projects: 3,
      totalValue: 15600,
      avatar: 'SJ'
    },
    {
      id: '2',
      name: 'Michael Chen',
      email: 'michael@startup.io',
      company: 'StartupIO',
      status: 'active' as const,
      lastActivity: '1 day ago',
      projects: 2,
      totalValue: 8500,
      avatar: 'MC'
    },
    {
      id: '3',
      name: 'Emily Rodriguez',
      email: 'emily@designstudio.com',
      company: 'Design Studio Pro',
      status: 'pending' as const,
      lastActivity: '1 week ago',
      projects: 1,
      totalValue: 3200,
      avatar: 'ER'
    },
    {
      id: '4',
      name: 'David Thompson',
      email: 'david@enterprise.com',
      company: 'Enterprise Corp',
      status: 'active' as const,
      lastActivity: '3 days ago',
      projects: 5,
      totalValue: 25000,
      avatar: 'DT'
    },
    {
      id: '5',
      name: 'Lisa Wang',
      email: 'lisa@consulting.com',
      company: 'Wang Consulting',
      status: 'inactive' as const,
      lastActivity: '2 weeks ago',
      projects: 1,
      totalValue: 4500,
      avatar: 'LW'
    },
    {
      id: '6',
      name: 'James Wilson',
      email: 'james@retail.com',
      company: 'Retail Plus',
      status: 'active' as const,
      lastActivity: '4 days ago',
      projects: 2,
      totalValue: 12000,
      avatar: 'JW'
    }
  ];

  const categories = ['all', 'active', 'inactive', 'pending'];

  const filteredClients = clients.filter(client => {
    const matchesFilter = filter === 'all' || client.status === filter;
    const matchesSearch = client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         client.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         client.email.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const sortedClients = [...filteredClients].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'company':
        return a.company.localeCompare(b.company);
      case 'value':
        return b.totalValue - a.totalValue;
      case 'activity':
        return a.lastActivity.localeCompare(b.lastActivity);
      default:
        return 0;
    }
  });

  const stats = {
    total: clients.length,
    active: clients.filter(c => c.status === 'active').length,
    pending: clients.filter(c => c.status === 'pending').length,
    totalValue: clients.reduce((acc, c) => acc + c.totalValue, 0),
    totalProjects: clients.reduce((acc, c) => acc + c.projects, 0)
  };

  return (
    <DashboardLayout>
      <div className="mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <div>
            <h1 className="text-3xl font-heading font-bold text-cream mb-2">Client Portal</h1>
            <p className="text-cream/80">Manage your client relationships and project communications</p>
          </div>
          <div className="mt-4 md:mt-0">
            <button className="btn-primary mr-3">
              + Add Client
            </button>
            <button className="btn-secondary">
              Export Data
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
            <div className="text-cream/70 text-sm">Total Clients</div>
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
            <div className="text-2xl font-bold text-cream">${stats.totalValue.toLocaleString()}</div>
            <div className="text-cream/70 text-sm">Total Value</div>
          </motion.div>
          
          <motion.div
            className="card text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="text-2xl font-bold text-cream">{stats.totalProjects}</div>
            <div className="text-cream/70 text-sm">Total Projects</div>
          </motion.div>
        </div>

        {/* Filters, Search, and Sort */}
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search clients..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 bg-cream/5 border border-cream/20 rounded-lg text-cream placeholder-cream/50 focus:outline-none focus:ring-2 focus:ring-orange-red"
            />
          </div>
          
          <div className="flex gap-2">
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
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 bg-cream/5 border border-cream/20 rounded-lg text-cream focus:outline-none focus:ring-2 focus:ring-orange-red"
          >
            <option value="name">Sort by Name</option>
            <option value="company">Sort by Company</option>
            <option value="value">Sort by Value</option>
            <option value="activity">Sort by Activity</option>
          </select>
        </div>
      </div>

      {/* Clients List */}
      <div className="space-y-4">
        {sortedClients.length === 0 ? (
          <motion.div
            className="card text-center py-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-16 h-16 bg-cream/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-cream/60">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
            </div>
            <h3 className="text-xl font-heading font-bold text-cream mb-2">No clients found</h3>
            <p className="text-cream/70 mb-6">Add your first client to get started</p>
            <button className="btn-primary">
              Add Client
            </button>
          </motion.div>
        ) : (
          sortedClients.map((client, index) => (
            <ClientCard key={client.id} client={client} index={index} />
          ))
        )}
      </div>

      {/* Quick Actions */}
      <motion.div
        className="mt-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <h2 className="text-2xl font-heading font-bold text-cream mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            className="card text-center p-6 cursor-pointer"
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="w-12 h-12 bg-orange-red/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-orange-red">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
            </div>
            <h3 className="text-lg font-heading font-bold text-cream mb-2">Send Bulk Email</h3>
            <p className="text-cream/70 text-sm">Send updates to multiple clients at once</p>
          </motion.div>

          <motion.div
            className="card text-center p-6 cursor-pointer"
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="w-12 h-12 bg-mustard/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-mustard">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5a2.25 2.25 0 002.25-2.25m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5a2.25 2.25 0 012.25 2.25v7.5" />
              </svg>
            </div>
            <h3 className="text-lg font-heading font-bold text-cream mb-2">Schedule Meeting</h3>
            <p className="text-cream/70 text-sm">Book time with your clients</p>
          </motion.div>

          <motion.div
            className="card text-center p-6 cursor-pointer"
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="w-12 h-12 bg-forest-green/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-forest-green">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
              </svg>
            </div>
            <h3 className="text-lg font-heading font-bold text-cream mb-2">Generate Report</h3>
            <p className="text-cream/70 text-sm">Create client activity reports</p>
          </motion.div>
        </div>
      </motion.div>
    </DashboardLayout>
  );
}
