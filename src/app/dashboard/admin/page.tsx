'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { useAuth } from '@/contexts/AuthContext';

// Mock data for admin dashboard
const users = [
  { id: '1', name: 'John Doe', email: 'john@example.com', role: 'USER', plan: 'FREE', status: 'Active', joinedAt: '2025-01-15', lastActive: '2025-09-10' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'USER', plan: 'PRO', status: 'Active', joinedAt: '2025-02-20', lastActive: '2025-09-12' },
  { id: '3', name: 'Bob Johnson', email: 'bob@example.com', role: 'ADMIN', plan: 'ENTERPRISE', status: 'Active', joinedAt: '2025-03-10', lastActive: '2025-09-12' },
  { id: '4', name: 'Alice Brown', email: 'alice@example.com', role: 'USER', plan: 'PRO', status: 'Inactive', joinedAt: '2025-04-05', lastActive: '2025-08-15' },
  { id: '5', name: 'Charlie Wilson', email: 'charlie@example.com', role: 'USER', plan: 'FREE', status: 'Active', joinedAt: '2025-05-12', lastActive: '2025-09-11' },
];

const systemMetrics = [
  { name: 'Total Users', value: '1,234', change: '+12%', trend: 'up' as const },
  { name: 'Active Subscriptions', value: '456', change: '+8%', trend: 'up' as const },
  { name: 'Monthly Revenue', value: '$12,450', change: '+24%', trend: 'up' as const },
  { name: 'API Calls (24h)', value: '45,678', change: '-5%', trend: 'down' as const },
];

const auditLogs = [
  { id: '1', timestamp: '2025-09-12 14:30:25', user: 'john@example.com', action: 'User Login', details: 'Successful login from Chrome on Windows' },
  { id: '2', timestamp: '2025-09-12 14:25:10', user: 'jane@example.com', action: 'Subscription Upgrade', details: 'Upgraded from FREE to PRO plan' },
  { id: '3', timestamp: '2025-09-12 14:20:45', user: 'bob@example.com', action: 'Carbon Offset Purchase', details: 'Purchased 50 tons of carbon offsets' },
  { id: '4', timestamp: '2025-09-12 14:15:30', user: 'alice@example.com', action: 'Password Reset', details: 'Password reset requested and completed' },
  { id: '5', timestamp: '2025-09-12 14:10:15', user: 'charlie@example.com', action: 'Data Export', details: 'Exported carbon footprint data' },
];

// Metric Card Component
const MetricCard = ({ 
  name, 
  value, 
  change, 
  trend 
}: { 
  name: string; 
  value: string; 
  change: string; 
  trend: 'up' | 'down' | 'neutral';
}) => {
  return (
    <motion.div 
      className="stat-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-deep-brown/70 text-sm font-medium">{name}</h3>
          <p className="text-2xl font-semibold text-deep-brown mt-1">{value}</p>
          <div className={`mt-2 flex items-center text-sm ${
            trend === 'up' 
              ? 'text-green-600' 
              : trend === 'down' 
              ? 'text-red-600' 
              : 'text-gray-500'
          }`}>
            {trend === 'up' ? (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 mr-1">
                <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
              </svg>
            ) : trend === 'down' ? (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 mr-1">
                <path fillRule="evenodd" d="M12 13a1 1 0 100 2h5a1 1 0 001-1v-5a1 1 0 10-2 0v2.586l-4.293-4.293a1 1 0 00-1.414 0L8 9.586l-4.293-4.293a1 1 0 00-1.414 1.414l5 5a1 1 0 001.414 0L11 9.414 14.586 13H12z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 mr-1">
                <path fillRule="evenodd" d="M5 10a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
            )}
            <span>{change}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// User Management Table Component
const UserManagementTable = () => {
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [filterRole, setFilterRole] = useState('ALL');
  const [filterPlan, setFilterPlan] = useState('ALL');
  const [filterStatus, setFilterStatus] = useState('ALL');

  const filteredUsers = users.filter(user => {
    const roleMatch = filterRole === 'ALL' || user.role === filterRole;
    const planMatch = filterPlan === 'ALL' || user.plan === filterPlan;
    const statusMatch = filterStatus === 'ALL' || user.status === filterStatus;
    return roleMatch && planMatch && statusMatch;
  });

  const handleSelectUser = (userId: string) => {
    setSelectedUsers(prev => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const handleSelectAll = () => {
    setSelectedUsers(
      selectedUsers.length === filteredUsers.length 
        ? [] 
        : filteredUsers.map(user => user.id)
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-heading font-bold text-cream">User Management</h2>
        <div className="flex space-x-4">
          <select
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value)}
            className="px-3 py-2 border border-cream/20 rounded-md bg-forest-green text-cream focus:outline-none focus:ring-2 focus:ring-cream/20"
          >
            <option value="ALL">All Roles</option>
            <option value="USER">User</option>
            <option value="ADMIN">Admin</option>
          </select>
          <select
            value={filterPlan}
            onChange={(e) => setFilterPlan(e.target.value)}
            className="px-3 py-2 border border-cream/20 rounded-md bg-forest-green text-cream focus:outline-none focus:ring-2 focus:ring-cream/20"
          >
            <option value="ALL">All Plans</option>
            <option value="FREE">Free</option>
            <option value="PRO">Pro</option>
            <option value="ENTERPRISE">Enterprise</option>
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 border border-cream/20 rounded-md bg-forest-green text-cream focus:outline-none focus:ring-2 focus:ring-cream/20"
          >
            <option value="ALL">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>

      <div className="paper-effect rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="admin-table">
            <thead>
              <tr>
                <th>
                  <input
                    type="checkbox"
                    checked={selectedUsers.length === filteredUsers.length && filteredUsers.length > 0}
                    onChange={handleSelectAll}
                    className="rounded border-cream/20 text-forest-green focus:ring-forest-green"
                  />
                </th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Plan</th>
                <th>Status</th>
                <th>Joined</th>
                <th>Last Active</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>
                    <input
                      type="checkbox"
                      checked={selectedUsers.includes(user.id)}
                      onChange={() => handleSelectUser(user.id)}
                      className="rounded border-cream/20 text-forest-green focus:ring-forest-green"
                    />
                  </td>
                  <td className="font-medium text-deep-brown">{user.name}</td>
                  <td className="text-deep-brown">{user.email}</td>
                  <td>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      user.role === 'ADMIN' 
                        ? 'bg-orange-red/20 text-orange-red' 
                        : 'bg-forest-green/20 text-forest-green'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      user.plan === 'FREE' 
                        ? 'bg-gray-100 text-gray-800' 
                        : user.plan === 'PRO' 
                        ? 'bg-mustard/20 text-mustard' 
                        : 'bg-orange-red/20 text-orange-red'
                    }`}>
                      {user.plan}
                    </span>
                  </td>
                  <td>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      user.status === 'Active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="text-deep-brown">{user.joinedAt}</td>
                  <td className="text-deep-brown">{user.lastActive}</td>
                  <td>
                    <div className="flex space-x-2">
                      <button className="text-orange-red hover:underline text-sm">Edit</button>
                      <button className="text-red-600 hover:underline text-sm">Suspend</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {selectedUsers.length > 0 && (
          <div className="p-4 bg-forest-green/5 border-t border-deep-brown/10">
            <div className="flex items-center justify-between">
              <span className="text-sm text-deep-brown">
                {selectedUsers.length} user(s) selected
              </span>
              <div className="flex space-x-2">
                <button className="px-3 py-1 bg-mustard text-cream rounded text-sm hover:bg-opacity-90">
                  Bulk Edit
                </button>
                <button className="px-3 py-1 bg-red-600 text-cream rounded text-sm hover:bg-opacity-90">
                  Suspend Users
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

// Audit Logs Component
const AuditLogs = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <h2 className="text-2xl font-heading font-bold text-cream mb-6">Audit Logs</h2>
      
      <div className="paper-effect rounded-lg overflow-hidden">
        <div className="p-6 border-b border-deep-brown/10">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-deep-brown">Recent Activity</h3>
            <div className="flex space-x-2">
              <button className="px-3 py-1 bg-forest-green text-cream rounded text-sm hover:bg-opacity-90">
                Export
              </button>
              <button className="px-3 py-1 border border-deep-brown/20 text-deep-brown rounded text-sm hover:bg-deep-brown/5">
                Filter
              </button>
            </div>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>User</th>
                <th>Action</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {auditLogs.map((log) => (
                <tr key={log.id}>
                  <td className="text-deep-brown">{log.timestamp}</td>
                  <td className="text-deep-brown">{log.user}</td>
                  <td className="text-deep-brown">{log.action}</td>
                  <td className="text-deep-brown">{log.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};

export default function AdminPanel() {
  const { user } = useAuth();

  // Check if user is admin
  if (!user || user.user_metadata?.role !== 'ADMIN') {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-red-600">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
              </svg>
            </div>
            <h2 className="text-2xl font-heading font-bold text-cream mb-2">Access Denied</h2>
            <p className="text-cream/80">You don&apos;t have permission to access the admin panel.</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-heading font-bold text-cream">Admin Panel</h1>
        <p className="text-cream/80">Manage users, monitor system metrics, and view audit logs</p>
      </div>

      {/* System Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {systemMetrics.map((metric, index) => (
          <MetricCard
            key={index}
            name={metric.name}
            value={metric.value}
            change={metric.change}
            trend={metric.trend}
          />
        ))}
      </div>

      {/* User Management */}
      <UserManagementTable />

      {/* Audit Logs */}
      <div className="mt-8">
        <AuditLogs />
      </div>
    </DashboardLayout>
  );
}
