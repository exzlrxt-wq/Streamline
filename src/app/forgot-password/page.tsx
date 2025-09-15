'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import MainLayout from '@/components/layout/MainLayout';

export default function ForgotPassword() {
  return (
    <MainLayout>
      <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
        <div className="container relative z-10">
          <div className="max-w-md mx-auto">
            <motion.div
              className="text-center mb-8"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.h1
                className="text-4xl md:text-5xl font-heading font-bold text-cream mb-4"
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
                Reset{' '}
                <motion.span
                  className="text-accent-green"
                  animate={{
                    textShadow: [
                      '0 0 20px rgba(45, 74, 50, 0.5)',
                      '0 0 40px rgba(45, 74, 50, 0.8)',
                      '0 0 20px rgba(45, 74, 50, 0.5)'
                    ]
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                >
                  Password
                </motion.span>
              </motion.h1>
              
              <motion.p
                className="text-lg text-cream/80"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Enter your email address and we&apos;ll send you a link to reset your password.
              </motion.p>
            </motion.div>

            <motion.div
              className="bg-glass backdrop-blur-md border border-cream/10 rounded-2xl p-8 hover:bg-glass-dark hover:border-cream/20 transition-all duration-300"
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
              <form className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  whileHover={{ scale: 1.01 }}
                >
                  <label className="block text-cream font-semibold mb-3 text-lg">Email Address</label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full bg-glass/60 border border-cream/30 rounded-xl px-6 py-4 text-cream placeholder-cream/60 focus:outline-none focus:border-accent-green focus:ring-2 focus:ring-accent-green/20 transition-all duration-300 text-lg"
                  />
                </motion.div>
                
                <motion.button
                  type="submit"
                  className="w-full bg-gradient-to-r from-accent-green via-accent-teal to-accent-orange text-cream px-8 py-4 rounded-xl font-semibold hover:from-accent-orange hover:via-accent-teal hover:to-accent-green transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 text-lg"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Send Reset Link
                </motion.button>
              </form>
              
              <motion.div
                className="mt-6 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <p className="text-cream/80">
                  Remember your password?{' '}
                  <Link href="/login" className="text-accent-green hover:text-accent-teal transition-colors font-semibold">
                    Sign in here
                  </Link>
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
