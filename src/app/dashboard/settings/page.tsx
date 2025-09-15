'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { useAuth } from '@/contexts/AuthContext';
import { useSubscription } from '@/contexts/SubscriptionContext';

// Settings Tab Component
const SettingsTab = ({ 
  id, 
  label, 
  isActive, 
  onClick 
}: { 
  id: string; 
  label: string; 
  isActive: boolean; 
  onClick: (id: string) => void;
}) => {
  return (
    <button
      onClick={() => onClick(id)}
      className={`py-2 px-4 text-sm font-medium border-b-2 transition-colors ${
        isActive 
          ? 'border-orange-red text-orange-red' 
          : 'border-transparent text-cream/70 hover:text-cream hover:border-cream/30'
      }`}
    >
      {label}
    </button>
  );
};

// Profile Settings Component
const ProfileSettings = () => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    fullName: user?.user_metadata?.name || '',
    companyName: '',
    email: user?.email || '',
    timezone: 'UTC',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);

    try {
      // Here you would make an API call to update the user profile
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
    } catch (error) {
      console.error('Profile update error:', error);
      setMessage({ type: 'error', text: 'Failed to update profile. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-2xl font-heading font-bold text-cream mb-6">Profile</h2>
      
      <div className="card">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-cream mb-2">
                Full Name
              </label>
              <input
                type="text"
                id="fullName"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="w-full px-4 py-3 bg-cream/5 border border-cream/20 rounded-lg text-cream placeholder-cream/50 focus:outline-none focus:ring-2 focus:ring-orange-red"
                required
              />
            </div>
            
            <div>
              <label htmlFor="companyName" className="block text-sm font-medium text-cream mb-2">
                Company Name
              </label>
              <input
                type="text"
                id="companyName"
                value={formData.companyName}
                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                className="w-full px-4 py-3 bg-cream/5 border border-cream/20 rounded-lg text-cream placeholder-cream/50 focus:outline-none focus:ring-2 focus:ring-orange-red"
              />
            </div>
            
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-cream mb-2">
                Email (readonly)
              </label>
              <input
                type="email"
                id="email"
                value={formData.email}
                readOnly
                className="w-full px-4 py-3 bg-cream/5 border border-cream/20 rounded-lg text-cream/60 cursor-not-allowed"
              />
            </div>
            
            <div>
              <label htmlFor="timezone" className="block text-sm font-medium text-cream mb-2">
                Timezone
              </label>
              <select
                id="timezone"
                value={formData.timezone}
                onChange={(e) => setFormData({ ...formData, timezone: e.target.value })}
                className="w-full px-4 py-3 bg-cream/5 border border-cream/20 rounded-lg text-cream focus:outline-none focus:ring-2 focus:ring-orange-red"
              >
                <option value="UTC">UTC</option>
                <option value="PST">Pacific Time</option>
                <option value="EST">Eastern Time</option>
                <option value="CET">Central European Time</option>
              </select>
            </div>
          </div>
          
          {message && (
            <div className={`p-3 rounded-md ${
              message.type === 'success' 
                ? 'bg-green-500/20 border border-green-500/30 text-green-400' 
                : 'bg-red-500/20 border border-red-500/30 text-red-400'
            }`}>
              {message.text}
            </div>
          )}
          
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary"
            >
              {isLoading ? 'Saving...' : 'Save Button'}
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
};

// API Keys Settings Component
const APIKeysSettings = () => {
  const [apiKeys] = useState([
    { id: 'key_123...abc', created: '2025-08-15', status: 'Active' },
    { id: 'key_456...def', created: '2025-07-22', status: 'Active' },
  ]);
  
  const [webhookUrl, setWebhookUrl] = useState('');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-2xl font-heading font-bold text-cream mb-6">API Keys & Webhooks</h2>
      
      {/* Generate API Key */}
      <div className="card mb-6">
        <h3 className="text-lg font-semibold text-cream mb-4">API Keys</h3>
        <div className="flex justify-between items-center mb-4">
          <p className="text-cream/80">Manage your API keys for integrations</p>
          <button className="btn-primary">Generate New API Key</button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="bg-cream/5">
                <th className="py-3 px-4 text-left text-xs font-medium text-cream/80 uppercase tracking-wider">Key ID</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-cream/80 uppercase tracking-wider">Created Date</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-cream/80 uppercase tracking-wider">Status</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-cream/80 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream/10">
              {apiKeys.map((key) => (
                <tr key={key.id}>
                  <td className="py-3 px-4 text-sm text-cream">{key.id}</td>
                  <td className="py-3 px-4 text-sm text-cream">{key.created}</td>
                  <td className="py-3 px-4 text-sm">
                    <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full">
                      {key.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm">
                    <button className="text-red-400 hover:text-red-300">Revoke</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Webhook URL */}
      <div className="card">
        <h3 className="text-lg font-semibold text-cream mb-4">Webhook URL</h3>
        <div className="space-y-4">
          <div>
            <label htmlFor="webhookUrl" className="block text-sm font-medium text-cream mb-2">
              Webhook URL
            </label>
            <input
              type="url"
              id="webhookUrl"
              value={webhookUrl}
              onChange={(e) => setWebhookUrl(e.target.value)}
              placeholder="https://your-app.com/webhooks/streamline"
              className="w-full px-4 py-3 bg-cream/5 border border-cream/20 rounded-lg text-cream placeholder-cream/50 focus:outline-none focus:ring-2 focus:ring-orange-red"
            />
          </div>
          <button className="btn-primary">Save</button>
        </div>
      </div>
    </motion.div>
  );
};

// Notifications Settings Component
const NotificationsSettings = () => {
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    workflowFailures: true,
    monthlySummary: false,
  });

  const handleToggle = (key: keyof typeof notifications) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-2xl font-heading font-bold text-cream mb-6">Notifications</h2>
      
      <div className="card">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-cream">Email Notifications</h3>
              <p className="text-cream/70 text-sm">Receive email updates about your workflows</p>
            </div>
            <button
              onClick={() => handleToggle('emailNotifications')}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                notifications.emailNotifications ? 'bg-orange-red' : 'bg-cream/20'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  notifications.emailNotifications ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-cream">Workflow Failure Alerts</h3>
              <p className="text-cream/70 text-sm">Get notified when workflows fail</p>
            </div>
            <button
              onClick={() => handleToggle('workflowFailures')}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                notifications.workflowFailures ? 'bg-orange-red' : 'bg-cream/20'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  notifications.workflowFailures ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-cream">Monthly Summary Report</h3>
              <p className="text-cream/70 text-sm">Receive monthly performance summaries</p>
            </div>
            <button
              onClick={() => handleToggle('monthlySummary')}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                notifications.monthlySummary ? 'bg-orange-red' : 'bg-cream/20'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  notifications.monthlySummary ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// Security Settings Component  
const SecuritySettings = () => {
  const [passwords, setPasswords] = useState({
    current: '',
    new: '',
    confirm: ''
  });
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-2xl font-heading font-bold text-cream mb-6">Security</h2>
      
      {/* Change Password */}
      <div className="card mb-6">
        <h3 className="text-lg font-semibold text-cream mb-4">Change Password</h3>
        <div className="space-y-4">
          <div>
            <label htmlFor="currentPassword" className="block text-sm font-medium text-cream mb-2">
              Current Password
            </label>
            <input
              type="password"
              id="currentPassword"
              value={passwords.current}
              onChange={(e) => setPasswords(prev => ({ ...prev, current: e.target.value }))}
              className="w-full px-4 py-3 bg-cream/5 border border-cream/20 rounded-lg text-cream focus:outline-none focus:ring-2 focus:ring-orange-red"
            />
          </div>
          
          <div>
            <label htmlFor="newPassword" className="block text-sm font-medium text-cream mb-2">
              New Password
            </label>
            <input
              type="password"
              id="newPassword"
              value={passwords.new}
              onChange={(e) => setPasswords(prev => ({ ...prev, new: e.target.value }))}
              className="w-full px-4 py-3 bg-cream/5 border border-cream/20 rounded-lg text-cream focus:outline-none focus:ring-2 focus:ring-orange-red"
            />
          </div>
          
          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-cream mb-2">
              Confirm New Password
            </label>
            <input
              type="password"
              id="confirmPassword"
              value={passwords.confirm}
              onChange={(e) => setPasswords(prev => ({ ...prev, confirm: e.target.value }))}
              className="w-full px-4 py-3 bg-cream/5 border border-cream/20 rounded-lg text-cream focus:outline-none focus:ring-2 focus:ring-orange-red"
            />
          </div>
          
          <button className="btn-primary">Save Changes</button>
        </div>
      </div>

      {/* Two-Factor Authentication */}
      <div className="card">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-cream">Two-Factor Authentication</h3>
            <p className="text-cream/70 text-sm">Add an extra layer of security to your account</p>
          </div>
          <button
            onClick={() => setTwoFactorEnabled(!twoFactorEnabled)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              twoFactorEnabled ? 'bg-orange-red' : 'bg-cream/20'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                twoFactorEnabled ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// Team Settings Component
const TeamSettings = () => {
  const [teamMembers] = useState([
    { id: '1', name: 'Alice Johnson', email: 'alice@company.com', role: 'Admin', status: 'Active' },
    { id: '2', name: 'Mark Rivera', email: 'mark@company.com', role: 'Editor', status: 'Active' },
  ]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-2xl font-heading font-bold text-cream mb-6">Manage Team</h2>
      <p className="text-cream/80 mb-6">Invite teammates, assign roles, and manage permissions.</p>
      
      <div className="card">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-cream">Team Members</h3>
          <button className="btn-primary">Send Invite</button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="bg-cream/5">
                <th className="py-3 px-4 text-left text-xs font-medium text-cream/80 uppercase tracking-wider">Name</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-cream/80 uppercase tracking-wider">Email</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-cream/80 uppercase tracking-wider">Role</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-cream/80 uppercase tracking-wider">Status</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-cream/80 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream/10">
              {teamMembers.map((member) => (
                <tr key={member.id}>
                  <td className="py-3 px-4 text-sm text-cream">{member.name}</td>
                  <td className="py-3 px-4 text-sm text-cream">{member.email}</td>
                  <td className="py-3 px-4 text-sm text-cream">{member.role}</td>
                  <td className="py-3 px-4 text-sm">
                    <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full">
                      {member.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm">
                    <div className="flex space-x-2">
                      <button className="text-orange-red hover:text-orange-red/80">[Edit]</button>
                      <button className="text-red-400 hover:text-red-300">[Remove]</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Invite User Form */}
        <div className="mt-6 pt-6 border-t border-cream/10">
          <h4 className="text-lg font-semibold text-cream mb-4">Invite New User</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="email"
              placeholder="Email address"
              className="px-4 py-2 bg-cream/5 border border-cream/20 rounded-lg text-cream placeholder-cream/50 focus:outline-none focus:ring-2 focus:ring-orange-red"
            />
            <select className="px-4 py-2 bg-cream/5 border border-cream/20 rounded-lg text-cream focus:outline-none focus:ring-2 focus:ring-orange-red">
              <option value="editor">Editor</option>
              <option value="admin">Admin</option>
              <option value="viewer">Viewer</option>
            </select>
            <button className="btn-primary">Send Invite</button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

function SettingsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('profile');

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab && ['profile', 'api', 'notifications', 'security', 'team'].includes(tab)) {
      setActiveTab(tab);
    }
  }, [searchParams]);

  const tabs = [
    { id: 'profile', label: 'Profile' },
    { id: 'api', label: 'API Keys & Webhooks' },
    { id: 'notifications', label: 'Notifications' },
    { id: 'security', label: 'Security' },
    { id: 'team', label: 'Team & Users' },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return <ProfileSettings />;
      case 'api':
        return <APIKeysSettings />;
      case 'notifications':
        return <NotificationsSettings />;
      case 'security':
        return <SecuritySettings />;
      case 'team':
        return <TeamSettings />;
      default:
        return <ProfileSettings />;
    }
  };

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-heading font-bold text-cream">Settings</h1>
        <p className="text-cream/80">Manage your workflow automation settings and preferences</p>
      </div>

      {/* Settings Tabs */}
      <div className="mb-8">
        <div className="border-b border-cream/20">
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => (
              <SettingsTab
                key={tab.id}
                id={tab.id}
                label={tab.label}
                isActive={activeTab === tab.id}
                onClick={(id) => {
                  setActiveTab(id);
                  const sp = new URLSearchParams(searchParams.toString());
                  sp.set('tab', id);
                  router.push(`/dashboard/settings?${sp.toString()}`);
                }}
              />
            ))}
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      {renderTabContent()}
    </DashboardLayout>
  );
}

export default function Settings() {
  return (
    <Suspense fallback={
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent-green"></div>
        </div>
      </DashboardLayout>
    }>
      <SettingsContent />
    </Suspense>
  );
}