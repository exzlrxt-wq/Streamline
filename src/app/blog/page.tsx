'use client';

import MainLayout from '@/components/layout/MainLayout';

export default function Blog() {
  return (
    <MainLayout>
      <section className="section-padding">
        <div className="container">
          <h1 className="text-4xl font-heading font-bold text-cream mb-6">Blog</h1>
          <p className="text-cream/80 mb-8">Insights on sustainability and ESG (demo)</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1,2,3].map((i) => (
              <div key={i} className="card">
                <h3 className="text-xl font-heading text-cream mb-2">Post Title {i}</h3>
                <p className="text-cream/70 text-sm">Short description of the article content.</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}


