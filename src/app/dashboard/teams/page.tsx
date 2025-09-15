'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';

export default function Teams() {
  const members = [
    { name: 'Demo User', email: 'demo@company.com', role: 'Owner' },
    { name: 'Teammate Two', email: 'two@company.com', role: 'Member' },
  ];

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-heading font-bold text-cream">Team & Users</h1>
        <p className="text-cream/80">Invite teammates, assign roles, manage permissions</p>
      </div>
      <div className="paper-effect rounded-lg overflow-hidden">
        <div className="p-4 border-b border-deep-brown/10 flex justify-between items-center">
          <h3 className="text-deep-brown font-semibold">Members</h3>
          <button className="btn-primary">Invite User</button>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="bg-forest-green/5">
                <th className="px-4 py-3 text-left text-xs text-deep-brown uppercase">Name</th>
                <th className="px-4 py-3 text-left text-xs text-deep-brown uppercase">Email</th>
                <th className="px-4 py-3 text-left text-xs text-deep-brown uppercase">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-deep-brown/10">
              {members.map((m) => (
                <tr key={m.email}>
                  <td className="px-4 py-3 text-deep-brown">{m.name}</td>
                  <td className="px-4 py-3 text-deep-brown">{m.email}</td>
                  <td className="px-4 py-3 text-deep-brown">{m.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}


