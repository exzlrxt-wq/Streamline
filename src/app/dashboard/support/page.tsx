'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';

export default function Support() {
  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-heading font-bold text-cream">Support</h1>
        <p className="text-cream/80">Contact support and browse FAQs</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="paper-effect p-6 rounded-lg">
          <h2 className="font-semibold text-deep-brown mb-4">Contact Form</h2>
          <div className="space-y-4">
            <input className="w-full p-3 border border-deep-brown/20 rounded-md" placeholder="Subject" />
            <textarea className="w-full p-3 border border-deep-brown/20 rounded-md" rows={6} placeholder="Describe your issue..." />
            <button className="btn-primary">Send</button>
          </div>
        </div>
        <div className="paper-effect p-6 rounded-lg">
          <h2 className="font-semibold text-deep-brown mb-4">FAQ</h2>
          <ul className="space-y-3 text-deep-brown">
            <li>
              <p className="font-medium">How do I start the demo?</p>
              <p className="text-sm text-deep-brown/70">Visit Dashboard and use the UI — no setup required.</p>
            </li>
            <li>
              <p className="font-medium">Where is my data stored?</p>
              <p className="text-sm text-deep-brown/70">This demo uses local mock data. No real storage.</p>
            </li>
          </ul>
        </div>
      </div>
    </DashboardLayout>
  );
}


