'use client';

import MainLayout from '@/components/layout/MainLayout';

export default function Guides() {
  return (
    <MainLayout>
      <section className="section-padding">
        <div className="container">
          <h1 className="text-4xl font-heading font-bold text-cream mb-6">Guides</h1>
          <p className="text-cream/80 mb-8">How-to resources for Streamline (demo)</p>
          <ul className="space-y-3 text-cream/90">
            <li className="paper-effect p-4 rounded-md">Getting started with the dashboard</li>
            <li className="paper-effect p-4 rounded-md">Calculating your footprint</li>
            <li className="paper-effect p-4 rounded-md">Purchasing offsets</li>
          </ul>
        </div>
      </section>
    </MainLayout>
  );
}


