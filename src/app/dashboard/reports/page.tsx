'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';

export default function Reports() {
  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-heading font-bold text-cream">Client Portal</h1>
        <p className="text-cream/80">Share proposals, invoices, and updates with clients</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="paper-effect p-6 rounded-lg">
            <h2 className="font-semibold text-deep-brown mb-4">Portal Settings</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-deep-brown mb-2">Portal URL</label>
                <input className="w-full p-2 border border-deep-brown/20 rounded-md" value="streamline.app/client/your-company" readOnly />
              </div>
              <div>
                <label className="block text-sm text-deep-brown mb-2">Branding</label>
                <select className="w-full p-2 border border-deep-brown/20 rounded-md">
                  <option>Use Streamline branding</option>
                  <option>Custom branding</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm text-deep-brown mb-2">Available Content</label>
                <div className="grid grid-cols-2 gap-2 text-sm text-deep-brown/80">
                  {['Proposals', 'Invoices', 'Project Updates', 'Workflow Status', 'Reports'].map((x) => (
                    <label key={x} className="inline-flex items-center gap-2">
                      <input type="checkbox" className="rounded border-deep-brown/30" defaultChecked />
                      {x}
                    </label>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              <button className="btn-primary">Preview Portal</button>
              <button className="btn-secondary">Customize Branding</button>
            </div>
          </div>

          <div className="paper-effect p-6 rounded-lg">
            <h2 className="font-semibold text-deep-brown mb-4">Recent Activity</h2>
            <ul className="space-y-3 text-deep-brown">
              {[
                { item: "Q4 Proposal - Sent to Acme Corp", time: "2 hours ago" },
                { item: "Invoice #1234 - Viewed by client", time: "1 day ago" },
                { item: "Project Update - Workflow completed", time: "3 days ago" }
              ].map((activity, i) => (
                <li key={i} className="flex items-center justify-between">
                  <span>{activity.item}</span>
                  <div className="flex gap-2">
                    <span className="text-deep-brown/60 text-sm">{activity.time}</span>
                    <button className="text-orange-red hover:underline">View</button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div>
          <div className="paper-effect p-6 rounded-lg">
            <h2 className="font-semibold text-deep-brown mb-4">Portal Analytics</h2>
            <div className="space-y-3">
              <div className="flex justify-between text-deep-brown"><span>Total Views</span><span className="font-semibold">1,247</span></div>
              <div className="flex justify-between text-deep-brown/80 text-sm"><span>This Month</span><span>89</span></div>
              <div className="flex justify-between text-deep-brown/80 text-sm"><span>Active Clients</span><span>12</span></div>
              <div className="flex justify-between text-deep-brown/80 text-sm"><span>Documents Shared</span><span>45</span></div>
            </div>
            <p className="text-deep-brown/70 text-sm mt-4">
              Track client engagement and optimize your portal content for better communication.
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}


