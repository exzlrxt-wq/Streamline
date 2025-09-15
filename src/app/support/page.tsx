'use client';

import MainLayout from '@/components/layout/MainLayout';

export default function SupportPublic() {
  return (
    <MainLayout>
      <section className="section-padding">
        <div className="container">
          <h1 className="text-4xl font-heading font-bold text-cream mb-6">Support</h1>
          <p className="text-cream/80 mb-8">Contact us or browse FAQs</p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="card">
              <h3 className="text-xl font-heading text-cream mb-4">Contact</h3>
              <div className="space-y-4">
                <input className="w-full p-3 rounded-md bg-cream/5 border border-soft-beige/20" placeholder="Your email" />
                <textarea className="w-full p-3 rounded-md bg-cream/5 border border-soft-beige/20" rows={6} placeholder="Message" />
                <button className="btn-primary">Send</button>
              </div>
            </div>
            <div className="card">
              <h3 className="text-xl font-heading text-cream mb-4">FAQ</h3>
              <ul className="space-y-3 text-cream/90">
                <li>How does Streamline work?</li>
                <li>Do I need a subscription for the demo?</li>
                <li>Can I export my data?</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}


