'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { useSubscription, SubscriptionTier } from '@/contexts/SubscriptionContext';

type NavItem = {
  name: string;
  href: string;
  icon: React.ReactNode;
  requiredTier?: SubscriptionTier;
};

const Sidebar = () => {
  const pathname = usePathname();
  const { hasAccess, tier } = useSubscription();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [isHydrated, setIsHydrated] = useState(false);

  const navItems: NavItem[] = [
    {
      name: 'Dashboard',
      href: '/dashboard',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
        </svg>
      ),
    },
    {
      name: 'Workflows',
      href: '/dashboard/workflows',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
        </svg>
      ),
    },
    {
      name: 'Templates Library',
      href: '/dashboard/templates',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
        </svg>
      ),
    },
    {
      name: 'Integrations',
      href: '/dashboard/integrations',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
        </svg>
      ),
    },
    {
      name: 'Client Portal',
      href: '/dashboard/client-portal',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
        </svg>
      ),
    },
    {
      name: 'Analytics',
      href: '/dashboard/analytics',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l3 3 6-6 6.75 6.75" />
        </svg>
      ),
    },
    {
      name: 'Billing & Usage',
      href: '/dashboard/billing',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 7.5A2.25 2.25 0 014.5 5.25h15a2.25 2.25 0 012.25 2.25v9a2.25 2.25 0 01-2.25 2.25h-15A2.25 2.25 0 012.25 16.5v-9z" />
        </svg>
      ),
    },
    {
      name: 'Team & Users',
      href: '/dashboard/teams',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
        </svg>
      ),
    },
    {
      name: 'Settings',
      href: '/dashboard/settings',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
  ];

  const isActive = (href: string) => pathname === href;

  const handleToggle = () => {
    const newCollapsed = !isCollapsed;
    setIsCollapsed(newCollapsed);
    if (typeof window !== 'undefined') {
      localStorage.setItem('sidebar-collapsed', newCollapsed.toString());
    }
  };

  // Hydrate state from localStorage after component mounts
  useEffect(() => {
    setIsHydrated(true);
    const savedCollapsed = localStorage.getItem('sidebar-collapsed') === 'true';
    const savedAnimated = localStorage.getItem('sidebar-animated') === 'true';
    
    setIsCollapsed(savedCollapsed);
    setHasAnimated(savedAnimated);
    
    if (!savedAnimated) {
      const timer = setTimeout(() => {
        setHasAnimated(true);
        setIsInitialLoad(false);
        localStorage.setItem('sidebar-animated', 'true');
      }, 2000);
      return () => clearTimeout(timer);
    } else {
      setIsInitialLoad(false);
    }
  }, []);

  // Panel state is persistent - no re-animation on page navigation

  // Prevent hydration mismatch by not rendering until hydrated
  if (!isHydrated) {
    return (
      <div className="fixed left-0 top-0 h-screen z-50 flex flex-col py-6 transition-all duration-300 w-64">
        <div className="animate-pulse">
          <div className="h-8 bg-cream/20 rounded mb-8 mx-4"></div>
          <div className="space-y-3 px-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-6 bg-cream/10 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`fixed left-0 top-0 h-screen z-50 flex flex-col py-6 transition-all duration-300 ${isCollapsed ? 'w-16' : 'w-64'}`}>
      {/* Logo */}
      <motion.div
        className="mb-8 px-4"
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: hasAnimated ? 0.3 : 0.6, delay: hasAnimated ? 0 : 0.1 }}
      >
        {!isCollapsed && (
          <Link href="/dashboard" className="font-heading text-xl font-bold text-cream">
            Streamline
          </Link>
        )}
      </motion.div>

      {/* Toggle Button */}
      <motion.button
        onClick={handleToggle}
        className="mb-8 mx-4 p-2 text-cream/80 hover:text-cream transition-all duration-200"
        initial={{ x: -100, opacity: 0 }}
        animate={{ 
          x: 0, 
          opacity: 1
        }}
        transition={{ 
          x: { duration: hasAnimated ? 0.2 : 0.4, delay: hasAnimated ? 0 : 0.1 },
          opacity: { duration: hasAnimated ? 0.2 : 0.4, delay: hasAnimated ? 0 : 0.1 }
        }}
        whileHover={{ 
          scale: 1.1,
          y: -2
        }}
        whileTap={{ scale: 0.95 }}
      >
        {isCollapsed ? (
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-cream">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-cream">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
        )}
      </motion.button>

      {/* Navigation Items */}
      <div className={`flex-1 space-y-3 px-4 ${isCollapsed ? 'space-y-4' : 'space-y-3'}`}>
        {navItems.map((item, index) => {
          const isLocked = item.requiredTier && !hasAccess(item.requiredTier);
          
          return (
            <motion.div
              key={item.name}
              initial={{ x: -200, opacity: 0, rotateY: -90 }}
              animate={{ 
                x: 0, 
                opacity: 1, 
                rotateY: 0,
                y: [0, -2, 0]
              }}
              transition={{
                x: { duration: hasAnimated ? 0.3 : 0.8, delay: hasAnimated ? 0 : 0.3 + (index * 0.1) },
                opacity: { duration: hasAnimated ? 0.3 : 0.8, delay: hasAnimated ? 0 : 0.3 + (index * 0.1) },
                rotateY: { duration: hasAnimated ? 0.3 : 0.8, delay: hasAnimated ? 0 : 0.3 + (index * 0.1) },
                y: { 
                  duration: 3 + (index * 0.2), 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: hasAnimated ? 0 : index * 0.3
                }
              }}
              whileHover={{ 
                scale: 1.1,
                y: -8,
                x: 5
              }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href={isLocked ? '#' : item.href}
                className={`group flex items-center transition-all duration-300 ${
                  isActive(item.href)
                    ? 'text-cream'
                    : 'text-cream/70 hover:text-cream'
                } ${isLocked ? 'opacity-50 cursor-not-allowed' : ''} ${isCollapsed ? 'justify-center py-2' : 'py-1'}`}
                onClick={(e) => {
                  if (isLocked) {
                    e.preventDefault();
                    alert(`This feature requires ${item.requiredTier} subscription. Please upgrade to access it.`);
                  }
                }}
              >
                <div className={`flex-shrink-0 flex items-center justify-center group-hover:scale-125 transition-transform duration-300 ${isCollapsed ? 'w-8 h-8' : 'w-6 h-6'}`}>
                  {item.icon}
                </div>
                {!isCollapsed && (
                  <span className="ml-3 flex-1 font-medium">{item.name}</span>
                )}
                {!isCollapsed && isLocked && (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 group-hover:scale-125 transition-transform duration-300">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                  </svg>
                )}
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* User Profile */}
      <motion.div
        className="px-4 mt-8"
        initial={{ x: -100, opacity: 0 }}
        animate={{ 
          x: 0, 
          opacity: 1,
          y: [0, -2, 0]
        }}
        transition={{
          x: { duration: hasAnimated ? 0.3 : 0.6, delay: hasAnimated ? 0 : 0.5 + (navItems.length * 0.1) },
          opacity: { duration: hasAnimated ? 0.3 : 0.6, delay: hasAnimated ? 0 : 0.5 + (navItems.length * 0.1) },
          y: { 
            duration: 3.5, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: hasAnimated ? 0 : 1
          }
        }}
      >
        <div className={`flex ${isCollapsed ? 'justify-center' : 'justify-between'} items-center`}>
          {!isCollapsed && (
            <div>
              <div className="text-sm font-semibold text-cream">{tier} Plan</div>
              {tier !== 'ENTERPRISE' && (
                <Link href="/dashboard/settings/billing" className="text-xs text-orange-red hover:underline">
                  Upgrade
                </Link>
              )}
            </div>
          )}
          <motion.div 
            className="w-10 h-10 text-cream/80 hover:text-cream transition-all duration-300"
            whileHover={{ 
              scale: 1.2,
              y: -5
            }}
            whileTap={{ scale: 0.9 }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
            </svg>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default Sidebar;
