'use client';

import { motion } from 'framer-motion';
import DashboardLayout from '@/components/layout/DashboardLayout';

export default function FootprintCalculator() {
  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-heading font-bold text-cream">Workflows</h1>
        <p className="text-cream/80">Create, manage, and monitor your automation workflows</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="paper-effect p-6 rounded-lg">
            <h2 className="font-semibold text-deep-brown mb-4">+ New Workflow</h2>
            <p className="text-deep-brown/70 text-sm mb-4">No workflows yet. Get started with a template.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-deep-brown mb-2">Workflow Name</label>
                <input className="w-full p-2 border border-deep-brown/20 rounded-md" placeholder="e.g. Invoice Reminder" />
              </div>
              <div>
                <label className="block text-sm text-deep-brown mb-2">Trigger</label>
                <select className="w-full p-2 border border-deep-brown/20 rounded-md">
                  <option>When invoice is overdue</option>
                  <option>Daily at 9 AM</option>
                  <option>When new lead is added</option>
                  <option>Weekly on Monday</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-deep-brown mb-2">Action</label>
                <select className="w-full p-2 border border-deep-brown/20 rounded-md">
                  <option>Send email reminder</option>
                  <option>Create task in project management</option>
                  <option>Update CRM status</option>
                  <option>Generate report</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-deep-brown mb-2">Status</label>
                <select className="w-full p-2 border border-deep-brown/20 rounded-md">
                  <option>Active</option>
                  <option>Paused</option>
                  <option>Draft</option>
                </select>
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              <button className="btn-primary">Create Workflow</button>
              <button className="btn-secondary">Save as Draft</button>
            </div>
          </div>

          <div className="paper-effect p-6 rounded-lg">
            <h2 className="font-semibold text-deep-brown mb-4">Active Workflows</h2>
            <div className="space-y-3">
              {[
                { name: "Invoice Reminder", status: "Active", lastRun: "2 hrs ago", runs: 247 },
                { name: "Lead Follow-up", status: "Active", lastRun: "4 hrs ago", runs: 156 },
                { name: "Data Backup", status: "Paused", lastRun: "3 days ago", runs: 89 },
                { name: "Email Campaign", status: "Active", lastRun: "1 day ago", runs: 78 }
              ].map((workflow, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-cream/5 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${workflow.status === 'Active' ? 'bg-green-400' : 'bg-gray-400'}`}></div>
                    <div>
                      <span className="text-deep-brown font-medium">{workflow.name}</span>
                      <p className="text-deep-brown/60 text-sm">{workflow.runs} runs • {workflow.lastRun}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="text-orange-red hover:text-orange-red/80 text-sm">Edit</button>
                    <button className="text-deep-brown/60 hover:text-deep-brown text-sm">Clone</button>
                    <button className="text-deep-brown/60 hover:text-deep-brown text-sm">View logs</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div className="paper-effect p-6 rounded-lg">
            <h2 className="font-semibold text-deep-brown mb-4">Workflow Stats</h2>
            <div className="space-y-3">
              <div className="flex justify-between text-deep-brown"><span>Total Workflows</span><span className="font-semibold">4</span></div>
              <div className="flex justify-between text-deep-brown/80 text-sm"><span>Active</span><span>3</span></div>
              <div className="flex justify-between text-deep-brown/80 text-sm"><span>Paused</span><span>1</span></div>
              <div className="flex justify-between text-deep-brown/80 text-sm"><span>Total Runs</span><span>570</span></div>
            </div>
            <motion.div className="mt-6 h-56 bg-cream/20 rounded-lg flex items-center justify-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <span className="text-cream/70">Workflow performance chart</span>
            </motion.div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <button className="btn-secondary">View Templates</button>
              <button className="btn-secondary">Run Test</button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}


