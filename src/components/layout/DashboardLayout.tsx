'use client';

import { ReactNode } from 'react';
import Sidebar from './Sidebar';
import SimpleAnimatedBackground from '../SimpleAnimatedBackground';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface DashboardLayoutProps {
  children: ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const router = useRouter();

  const handleNavClick = (href: string) => {
    // If the target is a hash for the marketing site (root), navigate to `/`
    // then scroll to the section smoothly once the page has loaded.
    try {
      if (href.startsWith('#')) {
        // navigate to root with hash so Next can load the page
        router.push(`/${href}`);

        // attempt a smooth scroll after a short delay so the home page mounts
        setTimeout(() => {
          if (typeof window !== 'undefined') {
            const el = document.querySelector(href);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }
        }, 250);
        return;
      }

      // If href includes root + hash (e.g. "/#features"), treat similarly
      if (href.startsWith('/#')) {
        router.push(href);
        setTimeout(() => {
          if (typeof window !== 'undefined') {
            const hash = href.split('#')[1];
            const el = document.getElementById(hash) || document.querySelector(`#${hash}`);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }
        }, 250);
        return;
      }

      // Navigate without affecting sidebar state
      router.push(href);
    } catch (e) {
      // fallback navigation
      try {
        window.location.href = href;
      } catch (err) {
        console.warn('Navigation failed', err);
      }
    }
  };

  return (
    <div className="min-h-screen relative">
      {/* Animated background */}
      <SimpleAnimatedBackground />
      <Sidebar />
      
      {/* Glass Header */}
      <div className="fixed top-0 right-0 left-64 z-40" style={{
        background: 'transparent',
      }}>
        <div className="flex items-center justify-end px-6 py-4">
          <button onClick={() => handleNavClick("/")} className="text-cream/80 hover:text-cream transition-all duration-300 font-medium px-3 py-2 rounded-lg hover:bg-white/10 mr-4">
            Home
          </button>
          <button onClick={() => handleNavClick("/#features")} className="text-cream/80 hover:text-cream transition-all duration-300 font-medium px-3 py-2 rounded-lg hover:bg-white/10 mr-4">
            Features
          </button>
          <button onClick={() => handleNavClick("/#pricing")} className="text-cream/80 hover:text-cream transition-all duration-300 font-medium px-3 py-2 rounded-lg hover:bg-white/10 mr-4">
            Pricing
          </button>
          <button onClick={() => handleNavClick("/#about")} className="text-cream/80 hover:text-cream transition-all duration-300 font-medium px-3 py-2 rounded-lg hover:bg-white/10 mr-4">
            About
          </button>
          <button onClick={() => handleNavClick("/contact")} className="text-cream/80 hover:text-cream transition-all duration-300 font-medium px-3 py-2 rounded-lg hover:bg-white/10">
            Contact
          </button>
        </div>
      </div>
      
      <div className="ml-64 overflow-auto relative z-10 min-h-screen pt-16">
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
