'use client';

import { ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import SimpleAnimatedBackground from '../SimpleAnimatedBackground';
import Link from 'next/link';

interface MainLayoutProps {
  children: ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col relative">
      <SimpleAnimatedBackground />
      <Navbar />
      {/* Top banner removed as requested */}
      <main className="flex-1 pt-16 relative z-10">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;