 'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import MainLayout from '@/components/layout/MainLayout';
import { useAuth } from '@/contexts/AuthContext';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Login() {
  const { signIn } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('demo@greenledger.local');
  const [password, setPassword] = useState('demo');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const result = await signIn(email, password);
      const error = (result as any)?.error ?? null;
      if (error) {
        setError('Login failed');
        console.error('signIn returned error:', error);
        return;
      }
    } catch (err) {
      console.error('signIn threw:', err);
      setError('Unexpected error during sign-in');
      // show alert for quick feedback
      try { alert('Sign-in failed: ' + (err as Error).message); } catch (e) {}
      return;
    }

    // success
    setSuccess(true);
    try {
      setTimeout(() => {
        try {
          router.push('/dashboard?demo=1');
        } catch (navErr) {
          console.error('router.push failed, falling back to window.location:', navErr);
          window.location.href = '/dashboard?demo=1';
        }
      }, 150);
    } catch (err) {
      console.error('Navigation error (unexpected):', err);
      window.location.href = '/dashboard?demo=1';
    }
  };

  return (
    <MainLayout>
      <section className="relative min-h-screen flex items-start overflow-hidden pt-8">
        <div className="container relative z-10">
          <div className="max-w-md mx-auto mt-16">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="inline-block mb-6"
                animate={{
                  scale: [1, 1.05, 1],
                  rotate: [0, 1, -1, 0]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
              >
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-accent-green via-accent-teal to-accent-orange rounded-full flex items-center justify-center mb-4 shadow-2xl">
                  <span className="text-3xl">🌱</span>
                </div>
              </motion.div>
              
              <motion.h1
                className="text-5xl md:text-6xl font-heading font-bold text-cream mb-6"
                animate={{
                  textShadow: [
                    '0 0 30px rgba(241, 231, 211, 0.3)',
                    '0 0 50px rgba(241, 231, 211, 0.5)',
                    '0 0 30px rgba(241, 231, 211, 0.3)'
                  ]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
              >
                Welcome{' '}
                <motion.span
                  className="bg-gradient-to-r from-accent-green via-accent-teal to-accent-orange bg-clip-text text-transparent"
                  animate={{
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                >
                  Back
                </motion.span>
              </motion.h1>
              
              <motion.p
                className="text-xl text-cream/90 mb-2"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Sign in to your Streamline account (demo)
              </motion.p>
              
              <motion.p
                className="text-sm text-cream/60"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Use the demo credentials and you&apos;ll be redirected to the dashboard without external setup.
              </motion.p>
            </motion.div>

            {/* Enhanced Login Form */}
            <motion.div
              className="bg-glass backdrop-blur-xl border border-cream/20 rounded-3xl p-10 hover:bg-glass-dark hover:border-cream/30 transition-all duration-500 shadow-2xl"
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ 
                opacity: 1, 
                scale: 1,
                y: [0, -5, 0]
              }}
              transition={{ 
                duration: 0.8, 
                delay: 0.3,
                y: {
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }
              }}
              whileHover={{ 
                scale: 1.02,
                boxShadow: '0 25px 50px rgba(45, 74, 50, 0.3)',
                borderColor: 'rgba(241, 231, 211, 0.4)'
              }}
            >
              <form className="space-y-8" onSubmit={handleLogin}>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  whileHover={{ scale: 1.01 }}
                >
                  <label className="block text-cream font-semibold mb-3 text-lg">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full bg-glass/60 border border-cream/30 rounded-xl px-6 py-4 text-cream placeholder-cream/60 focus:outline-none focus:border-accent-green focus:ring-2 focus:ring-accent-green/20 transition-all duration-300 text-lg"
                  />
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  whileHover={{ scale: 1.01 }}
                >
                  <label className="block text-cream font-semibold mb-3 text-lg">Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full bg-glass/60 border border-cream/30 rounded-xl px-6 py-4 text-cream placeholder-cream/60 focus:outline-none focus:border-accent-green focus:ring-2 focus:ring-accent-green/20 transition-all duration-300 text-lg"
                  />
                </motion.div>
                
                <motion.div
                  className="flex items-center justify-between"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  <label className="flex items-center cursor-pointer">
                    <input type="checkbox" className="mr-3 rounded w-4 h-4 accent-accent-green" />
                    <span className="text-cream/80 text-base">Remember me</span>
                  </label>
                  <Link href="/forgot-password" className="text-accent-green hover:text-accent-teal transition-colors text-base font-medium">
                    Forgot password?
                  </Link>
                </motion.div>
                
                <motion.button
                  type="submit"
                  className="w-full bg-gradient-to-r from-accent-green via-accent-teal to-accent-orange text-cream px-8 py-4 rounded-xl font-semibold hover:from-accent-orange hover:via-accent-teal hover:to-accent-green transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 text-lg"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Sign In (Demo)
                </motion.button>
              </form>
              
              <motion.div
                className="mt-6 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <p className="text-cream/80">
                  Don&apos;t have an account?{' '}
                  <Link href="/signup" className="text-accent-green hover:text-accent-sage transition-colors font-semibold">
                    Sign up here
                  </Link>
                </p>
              </motion.div>
            </motion.div>
            
            {/* Floating Elements */}
            <div className="absolute inset-0 -z-10 overflow-hidden">
              {Array.from({ length: 8 }).map((_, i) => (
                <motion.div
                  key={`login-particle-${i}`}
                  className="absolute rounded-full"
                  style={{
                    width: `${(i % 4) + 2}px`,
                    height: `${(i % 4) + 2}px`,
                    left: `${(i * 7) % 100}%`,
                    top: `${(i * 11) % 100}%`,
                    background: i % 3 === 0 
                      ? 'rgba(45, 74, 50, 0.6)'
                      : i % 3 === 1
                      ? 'rgba(74, 103, 65, 0.6)'
                      : 'rgba(63, 87, 68, 0.6)',
                    boxShadow: i % 3 === 0 
                      ? '0 0 15px rgba(45, 74, 50, 0.4)'
                      : i % 3 === 1
                      ? '0 0 15px rgba(74, 103, 65, 0.4)'
                      : '0 0 15px rgba(63, 87, 68, 0.4)'
                  }}
                  animate={{
                    x: [0, (i % 2 === 0 ? 1 : -1) * 30, 0],
                    y: [0, (i % 3 === 0 ? 1 : -1) * 20, 0],
                    scale: [0.5, 1.2, 0.5],
                    opacity: [0.3, 0.9, 0.3],
                    rotate: [0, 360, 0]
                  }}
                  transition={{
                    duration: 6 + (i % 4) * 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: (i % 3) * 1.5
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}