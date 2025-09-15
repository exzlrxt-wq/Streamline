 'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { useAuth } from '@/contexts/AuthContext';
import { useDemoData } from '@/hooks/useDemoData';
import WorkflowCard from '@/components/dashboard/WorkflowCard';
import UserCard from '@/components/dashboard/UserCard';
import InvoiceCard from '@/components/dashboard/InvoiceCard';
import Link from 'next/link';

const StatCard = ({ 
  title, 
  value, 
  change, 
  icon, 
  delay = 0 
}: { 
  title: string; 
  value: string; 
  change: string; 
  icon: React.ReactNode; 
  delay?: number 
}) => {
  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="w-12 h-12 bg-orange-red rounded-lg flex items-center justify-center text-cream">
          {icon}
        </div>
        <span className={`text-sm font-semibold ${change.startsWith('+') ? 'text-red-400' : 'text-green-400'}`}>
          {change}
        </span>
      </div>
      <h3 className="text-2xl font-bold text-cream mb-1">{value}</h3>
      <p className="text-cream/70">{title}</p>
    </motion.div>
  );
};

const ChartCard = ({ 
  title, 
  children, 
  delay = 0 
}: { 
  title: string; 
  children: React.ReactNode; 
  delay?: number 
}) => {
  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
    >
      <h3 className="text-xl font-heading font-bold text-cream mb-6">{title}</h3>
      {children}
    </motion.div>
  );
};

export default function Dashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const { data: demoData, loading, error } = useDemoData();
  
  // If opened with ?demo=1, create demo session cookies/localStorage and reload once
  useEffect(() => {
    try {
      if (typeof window === 'undefined') return;
      const params = new URLSearchParams(window.location.search);
      if (params.get('demo') === '1' && !localStorage.getItem('greenledger_demo')) {
        localStorage.setItem('greenledger_demo', '1');
        document.cookie = `greenledger_demo=1; path=/`;
        document.cookie = `supabase-auth-token=demo-token; path=/`;
        params.delete('demo');
        const newQuery = params.toString();
        const newUrl = window.location.pathname + (newQuery ? `?${newQuery}` : '');
        // replace URL to remove demo param then reload so middleware + contexts pick up demo flag
        window.history.replaceState({}, '', newUrl);
        window.location.reload();
      }
    } catch (e) {
      // swallow errors to avoid breaking the dashboard
      console.warn('Demo setup failed:', e);
    }
  }, []);


  // Generate stats from demo data
  const stats = demoData ? [
    {
      title: "Total Actions This Month",
      value: `${demoData.analytics.actions_this_month.toLocaleString()} / 10,000`,
      change: "+23.1%",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
        </svg>
      )
    },
    {
      title: "Success Rate",
      value: `${demoData.analytics.success_rate}%`,
      change: "+2.1%",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      title: "Revenue via Automations",
      value: `$${demoData.analytics.revenue.toLocaleString()}`,
      change: "+18.5%",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      title: "Hours Saved",
      value: demoData.analytics.hours_saved.toString(),
      change: "+31.2%",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    }
  ] : [];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'workflows', label: 'Workflows', icon: '⚡' },
    { id: 'users', label: 'Users', icon: '👥' },
    { id: 'invoices', label: 'Invoices', icon: '💳' },
    { id: 'templates', label: 'Templates', icon: '📋' },
    { id: 'integrations', label: 'Integrations', icon: '🔗' },
    { id: 'client-portal', label: 'Client Portal', icon: '🌐' },
    { id: 'analytics', label: 'Analytics', icon: '📈' },
    { id: 'teams', label: 'Teams', icon: '👨‍👩‍👧‍👦' },
    { id: 'settings', label: 'Settings', icon: '⚙️' }
  ];

  return (
    <DashboardLayout>
      <section className="relative">
        <div className="container py-4">
          {/* Header */}
          <div className="mb-8 flex items-center justify-between">
            <motion.h1
              className="text-3xl md:text-4xl font-heading font-bold text-cream mb-2"
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                duration: 0.8,
                ease: [0.25, 0.46, 0.45, 0.94]
              }}
              viewport={{ once: true }}
            >
              <motion.span
                animate={{
                  textShadow: [
                    '0 0 20px rgba(241, 231, 211, 0.3)',
                    '0 0 30px rgba(241, 231, 211, 0.5)',
                    '0 0 20px rgba(241, 231, 211, 0.3)'
                  ]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
              >
                {`Welcome back${user?.user_metadata?.name ? `, ${user.user_metadata.name.split(' ')[0]}` : ''}. Your business, streamlined.`}
              </motion.span>
            </motion.h1>
            <div className="hidden md:flex gap-3">
              <button onClick={() => setActiveTab('workflows')} className="btn-primary">+ New Workflow</button>
              <button onClick={() => setActiveTab('analytics')} className="btn-secondary">Run Test</button>
              <button onClick={() => setActiveTab('integrations')} className="btn-secondary">Connect App</button>
              <button onClick={() => setActiveTab('templates')} className="btn-secondary">View Templates</button>
            </div>
          </div>
          <motion.p
            className="text-cream/80 mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Your workflow automation cockpit. Toggle, edit, and monitor your automations from one place.
          </motion.p>

          {/* Tab Navigation */}
          <div className="mb-8">
            <div className="flex flex-wrap gap-2">
              {tabs.map((tab) => (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'bg-orange-red text-cream shadow-lg transform scale-105'
                      : 'bg-cream/10 text-cream/70 hover:bg-cream/20 hover:text-cream'
                  }`}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-lg">{tab.icon}</span>
                  <span>{tab.label}</span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Content Area with 3D Folder Effect */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* 3D Folder Effect */}
            <div className={`relative transform transition-all duration-500 ${
              activeTab === 'overview' 
                ? 'perspective-1000 rotate-x-0' 
                : 'perspective-1000 rotate-x-2 scale-98'
            }`}>
              <div className={`bg-gradient-to-br from-cream/5 to-cream/10 backdrop-blur-xl rounded-2xl p-8 shadow-2xl border border-cream/20 transition-all duration-500 ${
                activeTab === 'overview' 
                  ? 'shadow-orange-red/20' 
                  : 'shadow-cream/10'
              }`}>
                {activeTab === 'overview' && (
                  <>
                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                      {stats.map((stat, index) => (
                        <StatCard
                          key={stat.title}
                          title={stat.title}
                          value={stat.value}
                          change={stat.change}
                          icon={stat.icon}
                          delay={index * 0.1}
                        />
                      ))}
                    </div>

                    {/* Charts Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      <ChartCard title="Your Workflows" delay={0.4}>
                        <div className="space-y-4">
                          <p className="text-cream/80 text-sm mb-4">Toggle, edit, and monitor your automations.</p>
                          <div className="space-y-3">
                            {loading ? (
                              <div className="text-center py-4">
                                <div className="text-cream/60">Loading workflows...</div>
                              </div>
                            ) : error ? (
                              <div className="text-center py-4">
                                <div className="text-red-400">Error loading workflows: {error}</div>
                              </div>
                            ) : demoData?.workflows ? (
                              demoData.workflows.map((workflow, index) => (
                                <WorkflowCard
                                  key={workflow.id}
                                  workflow={workflow}
                                  delay={index * 0.1}
                                />
                              ))
                            ) : (
                              <div className="text-center py-4">
                                <div className="text-cream/60">No workflows found</div>
                              </div>
                            )}
                          </div>
                        </div>
                      </ChartCard>

                      <ChartCard title="Recent Runs" delay={0.5}>
                        <div className="space-y-4">
                          <p className="text-cream/80 text-sm mb-4">Latest workflow executions and statuses.</p>
                          <div className="space-y-3">
                            {[
                              { action: "Invoice Reminder Workflow ran successfully", time: "2h ago", status: "success" },
                              { action: "Proposal → Invoice Automation triggered", time: "6h ago", status: "success" },
                              { action: "Social Post Scheduler failed", time: "1d ago", status: "error" }
                            ].map((activity, index) => (
                              <div key={index} className="flex items-center space-x-3 p-3 bg-cream/5 rounded-lg">
                                <div className={`w-2 h-2 rounded-full ${
                                  activity.status === 'success' ? 'bg-green-400' : 'bg-red-400'
                                }`}></div>
                                <div className="flex-1">
                                  <p className="text-cream text-sm">{activity.action}</p>
                                  <p className="text-cream/60 text-xs">{activity.time}</p>
                                </div>
                                <span className={`text-xs font-medium ${
                                  activity.status === 'success' ? 'text-green-400' : 'text-red-400'
                                }`}>
                                  {activity.status === 'success' ? '✅' : '❌'}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </ChartCard>

                      <ChartCard title="Performance & Revenue" delay={0.6}>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-cream/80">Runs this week</span>
                            <span className="text-cream font-semibold">1,247</span>
                          </div>
                          <div className="w-full bg-cream/10 rounded-full h-2">
                            <div className="bg-orange-red h-2 rounded-full" style={{ width: '85%' }}></div>
                          </div>
                          
                          <div className="flex justify-between items-center">
                            <span className="text-cream/80">Success vs failed runs</span>
                            <span className="text-cream font-semibold">98.7%</span>
                          </div>
                          <div className="w-full bg-cream/10 rounded-full h-2">
                            <div className="bg-mustard h-2 rounded-full" style={{ width: '98%' }}></div>
                          </div>
                          
                          <div className="flex justify-between items-center">
                            <span className="text-cream/80">Most used workflow</span>
                            <span className="text-cream font-semibold">Invoice Reminder</span>
                          </div>
                          <div className="w-full bg-cream/10 rounded-full h-2">
                            <div className="bg-forest-green h-2 rounded-full" style={{ width: '67%' }}></div>
                          </div>
                        </div>
                      </ChartCard>

                      <ChartCard title="Focus with Zen Mode" delay={0.7}>
                        <div className="space-y-4">
                          <p className="text-cream/80 text-sm mb-4">Stay calm and productive while your automations run.</p>
                          <div className="bg-cream/5 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-4">
                              <div className="flex items-center space-x-3">
                                <button className="w-12 h-12 bg-orange-red rounded-full flex items-center justify-center hover:bg-orange-red/80 transition-colors">
                                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-cream">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
                                  </svg>
                                </button>
                                <div>
                                  <p className="text-cream font-medium">Focus — Deep Ambient 01</p>
                                  <p className="text-cream/60 text-sm">Track Name</p>
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="text-cream font-semibold">25:00</p>
                                <p className="text-cream/60 text-sm">Timer</p>
                              </div>
                            </div>
                            <div className="w-full bg-cream/10 rounded-full h-1">
                              <div className="bg-orange-red h-1 rounded-full" style={{ width: '35%' }}></div>
                            </div>
                          </div>
                        </div>
                      </ChartCard>
                    </div>
                  </>
                )}

                {activeTab === 'workflows' && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h2 className="text-2xl font-heading font-bold text-cream">Workflows</h2>
                      <button className="btn-primary">+ New Workflow</button>
                    </div>
                    <div className="space-y-3">
                      {loading ? (
                        <div className="text-center py-8">
                          <div className="text-cream/60">Loading workflows...</div>
                        </div>
                      ) : error ? (
                        <div className="text-center py-8">
                          <div className="text-red-400">Error loading workflows: {error}</div>
                        </div>
                      ) : demoData?.workflows ? (
                        demoData.workflows.map((workflow, index) => (
                          <WorkflowCard
                            key={workflow.id}
                            workflow={workflow}
                            delay={index * 0.1}
                          />
                        ))
                      ) : (
                        <div className="text-center py-8">
                          <div className="text-cream/60">No workflows found</div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {activeTab === 'users' && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h2 className="text-2xl font-heading font-bold text-cream">Users</h2>
                      <button className="btn-primary">+ Add User</button>
                    </div>
                    <div className="space-y-3">
                      {loading ? (
                        <div className="text-center py-8">
                          <div className="text-cream/60">Loading users...</div>
                        </div>
                      ) : error ? (
                        <div className="text-center py-8">
                          <div className="text-red-400">Error loading users: {error}</div>
                        </div>
                      ) : demoData?.users ? (
                        demoData.users.map((user, index) => (
                          <UserCard
                            key={user.id}
                            user={user}
                            delay={index * 0.1}
                          />
                        ))
                      ) : (
                        <div className="text-center py-8">
                          <div className="text-cream/60">No users found</div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {activeTab === 'invoices' && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h2 className="text-2xl font-heading font-bold text-cream">Invoices</h2>
                      <button className="btn-primary">+ New Invoice</button>
                    </div>
                    <div className="space-y-3">
                      {loading ? (
                        <div className="text-center py-8">
                          <div className="text-cream/60">Loading invoices...</div>
                        </div>
                      ) : error ? (
                        <div className="text-center py-8">
                          <div className="text-red-400">Error loading invoices: {error}</div>
                        </div>
                      ) : demoData?.invoices ? (
                        demoData.invoices.map((invoice, index) => (
                          <InvoiceCard
                            key={invoice.id}
                            invoice={invoice}
                            delay={index * 0.1}
                          />
                        ))
                      ) : (
                        <div className="text-center py-8">
                          <div className="text-cream/60">No invoices found</div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {!['overview', 'workflows', 'users', 'invoices'].includes(activeTab) && (
                  <div className="text-center py-16">
                    <div className="text-6xl mb-4">
                      {tabs.find(tab => tab.id === activeTab)?.icon}
                    </div>
                    <h2 className="text-3xl font-heading font-bold text-cream mb-4">
                      {tabs.find(tab => tab.id === activeTab)?.label}
                    </h2>
                    <p className="text-cream/70 text-lg mb-8">
                      This section is coming soon. Click on Overview to see the main dashboard.
                    </p>
                    <button 
                      onClick={() => setActiveTab('overview')}
                      className="btn-primary"
                    >
                      Back to Overview
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </DashboardLayout>
  );
}