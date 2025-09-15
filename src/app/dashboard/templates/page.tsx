'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import Link from 'next/link';

const TemplateCard = ({ 
  template, 
  index 
}: { 
  template: {
    id: string;
    name: string;
    description: string;
    category: string;
    difficulty: 'beginner' | 'intermediate' | 'advanced';
    estimatedTime: string;
    tags: string[];
    uses: number;
    rating: number;
    isPremium: boolean;
  };
  index: number;
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-500/20 text-green-400';
      case 'intermediate': return 'bg-yellow-500/20 text-yellow-400';
      case 'advanced': return 'bg-red-500/20 text-red-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  return (
    <motion.div
      className="card group cursor-pointer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.02, y: -5 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <div className="relative">
        {template.isPremium && (
          <div className="absolute top-4 right-4 z-10">
            <span className="px-2 py-1 bg-orange-red text-cream text-xs font-semibold rounded-full">
              PRO
            </span>
          </div>
        )}
        
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <h3 className="text-xl font-heading font-bold text-cream">{template.name}</h3>
              <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getDifficultyColor(template.difficulty)}`}>
                {template.difficulty}
              </span>
            </div>
            <p className="text-cream/70 mb-3">{template.description}</p>
            
            <div className="flex items-center space-x-4 text-sm mb-3">
              <div className="flex items-center space-x-1">
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4 text-yellow-400">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
                <span className="text-cream">{template.rating}</span>
              </div>
              <div className="flex items-center space-x-1">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-cream/60">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                </svg>
                <span className="text-cream/60">{template.uses} uses</span>
              </div>
              <div className="flex items-center space-x-1">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-cream/60">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-cream/60">{template.estimatedTime}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {template.tags.map((tag, tagIndex) => (
                <span
                  key={tagIndex}
                  className="px-2 py-1 bg-cream/10 text-cream/80 text-xs rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <motion.div
          className="flex gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <button className="btn-primary text-sm flex-1">
            Enable in one click
          </button>
          <button className="btn-secondary text-sm">
            Preview
          </button>
          <button className="btn-secondary text-sm">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z" />
            </svg>
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default function Templates() {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('popular');

  const templates = [
    {
      id: '1',
      name: 'New Client Onboarding',
      description: 'Collect client info → Create Drive folder → Send welcome email → Add to CRM.',
      category: 'Onboarding',
      difficulty: 'beginner' as const,
      estimatedTime: '15 min',
      tags: ['Google Drive', 'Gmail', 'CRM'],
      uses: 1247,
      rating: 4.8,
      isPremium: false
    },
    {
      id: '2',
      name: 'Lead Nurturing Sequence',
      description: 'Multi-step email sequence to nurture leads through the sales funnel',
      category: 'Sales',
      difficulty: 'intermediate' as const,
      estimatedTime: '30 min',
      tags: ['email', 'sales', 'nurturing', 'sequence'],
      uses: 892,
      rating: 4.6,
      isPremium: false
    },
    {
      id: '3',
      name: 'Social Media Scheduler',
      description: 'Automatically schedule and post content across multiple social media platforms',
      category: 'Marketing',
      difficulty: 'intermediate' as const,
      estimatedTime: '25 min',
      tags: ['social media', 'scheduling', 'marketing', 'content'],
      uses: 1563,
      rating: 4.7,
      isPremium: true
    },
    {
      id: '4',
      name: 'Customer Onboarding',
      description: 'Complete customer onboarding workflow with welcome emails and setup tasks',
      category: 'Operations',
      difficulty: 'advanced' as const,
      estimatedTime: '45 min',
      tags: ['onboarding', 'customers', 'workflow', 'automation'],
      uses: 634,
      rating: 4.9,
      isPremium: true
    },
    {
      id: '5',
      name: 'Data Backup & Sync',
      description: 'Automated data backup and synchronization across multiple cloud services',
      category: 'IT',
      difficulty: 'intermediate' as const,
      estimatedTime: '20 min',
      tags: ['backup', 'data', 'sync', 'cloud'],
      uses: 445,
      rating: 4.5,
      isPremium: false
    },
    {
      id: '6',
      name: 'Email Campaign Manager',
      description: 'Advanced email campaign management with A/B testing and analytics',
      category: 'Marketing',
      difficulty: 'advanced' as const,
      estimatedTime: '60 min',
      tags: ['email', 'campaigns', 'analytics', 'testing'],
      uses: 723,
      rating: 4.8,
      isPremium: true
    },
    {
      id: '7',
      name: 'Task Assignment',
      description: 'Automatically assign tasks to team members based on workload and skills',
      category: 'Operations',
      difficulty: 'beginner' as const,
      estimatedTime: '10 min',
      tags: ['tasks', 'assignment', 'team', 'productivity'],
      uses: 987,
      rating: 4.4,
      isPremium: false
    },
    {
      id: '8',
      name: 'Expense Tracking',
      description: 'Automated expense tracking and categorization for business expenses',
      category: 'Finance',
      difficulty: 'intermediate' as const,
      estimatedTime: '35 min',
      tags: ['expenses', 'tracking', 'finance', 'categorization'],
      uses: 556,
      rating: 4.6,
      isPremium: true
    }
  ];

  const categories = ['all', 'Onboarding', 'Finance', 'Sales', 'Marketing', 'Operations', 'HR'];

  const filteredTemplates = templates.filter(template => {
    const matchesFilter = filter === 'all' || template.category === filter;
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  const sortedTemplates = [...filteredTemplates].sort((a, b) => {
    switch (sortBy) {
      case 'popular':
        return b.uses - a.uses;
      case 'rating':
        return b.rating - a.rating;
      case 'newest':
        return b.id.localeCompare(a.id);
      case 'name':
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  const stats = {
    total: templates.length,
    free: templates.filter(t => !t.isPremium).length,
    premium: templates.filter(t => t.isPremium).length,
    avgRating: (templates.reduce((acc, t) => acc + t.rating, 0) / templates.length).toFixed(1)
  };

  return (
    <DashboardLayout>
      <div className="mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <div>
            <h1 className="text-3xl font-heading font-bold text-cream mb-2">Workflow Templates</h1>
            <p className="text-cream/80">Choose from pre-built workflow templates to get started quickly</p>
          </div>
          <div className="mt-4 md:mt-0">
            <Link href="/dashboard/workflows" className="btn-primary mr-3">
              + Create Custom
            </Link>
            <Link href="/dashboard/integrations" className="btn-secondary">
              Browse Integrations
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
            <div className="text-cream/70 text-sm">Total Templates</div>
          </motion.div>
          
          <motion.div
            className="card text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="text-2xl font-bold text-green-400">{stats.free}</div>
            <div className="text-cream/70 text-sm">Free Templates</div>
          </motion.div>
          
          <motion.div
            className="card text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="text-2xl font-bold text-orange-red">{stats.premium}</div>
            <div className="text-cream/70 text-sm">Premium Templates</div>
          </motion.div>
          
          <motion.div
            className="card text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="text-2xl font-bold text-cream">{stats.avgRating}</div>
            <div className="text-cream/70 text-sm">Avg Rating</div>
          </motion.div>
        </div>

        {/* Filters, Search, and Sort */}
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search templates…"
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
                {category}
              </button>
            ))}
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 bg-cream/5 border border-cream/20 rounded-lg text-cream focus:outline-none focus:ring-2 focus:ring-orange-red"
          >
            <option value="popular">Most Popular</option>
            <option value="rating">Highest Rated</option>
            <option value="newest">Newest</option>
            <option value="name">Name A-Z</option>
          </select>
        </div>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedTemplates.length === 0 ? (
          <motion.div
            className="col-span-full card text-center py-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-16 h-16 bg-cream/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-cream/60">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
              </svg>
            </div>
            <h3 className="text-xl font-heading font-bold text-cream mb-2">No templates found</h3>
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
          sortedTemplates.map((template, index) => (
            <TemplateCard key={template.id} template={template} index={index} />
          ))
        )}
      </div>
    </DashboardLayout>
  );
}
