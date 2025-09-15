'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';

export default function Badges() {
  const badges = [
    { name: 'Carbon Aware', desc: 'Completed first audit', earned: true },
    { name: 'Offset Starter', desc: 'Purchased offsets', earned: true },
    { name: 'Efficiency Pro', desc: 'Reduced energy 10%', earned: false },
  ];

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-heading font-bold text-cream">Badges</h1>
        <p className="text-cream/80">Gamify sustainability achievements</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {badges.map((b) => (
          <div key={b.name} className={`paper-effect p-6 rounded-lg ${b.earned ? '' : 'opacity-60'}`}>
            <div className="text-4xl mb-3">{b.earned ? '🏆' : '🔒'}</div>
            <h3 className="font-semibold text-deep-brown">{b.name}</h3>
            <p className="text-deep-brown/70 text-sm">{b.desc}</p>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}


