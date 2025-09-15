'use client';

import { motion } from 'framer-motion';
import MainLayout from '@/components/layout/MainLayout';

export default function Contact() {
  return (
    <MainLayout>
      <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
        <div className="container relative z-10">
          <div className="max-w-4xl mx-auto">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.h1
                className="text-5xl md:text-7xl font-heading font-bold text-cream mb-6"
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
                Get in{' '}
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
                  Touch
                </motion.span>
              </motion.h1>
              
              <motion.p
                className="text-xl text-cream/80 max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Ready to start your sustainability journey? We&apos;d love to hear from you.
              </motion.p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <motion.div
                className="bg-glass backdrop-blur-md border border-cream/10 rounded-2xl p-8 hover:bg-glass-dark hover:border-cream/20 transition-all duration-300"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                whileHover={{ scale: 1.02 }}
              >
                <h2 className="text-2xl font-heading font-bold text-cream mb-6">Send us a message</h2>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileFocus={{ scale: 1.02 }}
                    >
                      <input
                        type="text"
                        placeholder="First Name"
                        className="w-full bg-glass/50 border border-cream/20 rounded-lg px-4 py-3 text-cream placeholder-cream/60 focus:outline-none focus:border-accent-green transition-colors"
                      />
                    </motion.div>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileFocus={{ scale: 1.02 }}
                    >
                      <input
                        type="text"
                        placeholder="Last Name"
                        className="w-full bg-glass/50 border border-cream/20 rounded-lg px-4 py-3 text-cream placeholder-cream/60 focus:outline-none focus:border-accent-green transition-colors"
                      />
                    </motion.div>
                  </div>
                  
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileFocus={{ scale: 1.02 }}
                  >
                    <input
                      type="email"
                      placeholder="Email Address"
                      className="w-full bg-glass/50 border border-cream/20 rounded-lg px-4 py-3 text-cream placeholder-cream/60 focus:outline-none focus:border-accent-green transition-colors"
                    />
                  </motion.div>
                  
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileFocus={{ scale: 1.02 }}
                  >
                    <input
                      type="text"
                      placeholder="Company"
                      className="w-full bg-glass/50 border border-cream/20 rounded-lg px-4 py-3 text-cream placeholder-cream/60 focus:outline-none focus:border-accent-green transition-colors"
                    />
                  </motion.div>
                  
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileFocus={{ scale: 1.02 }}
                  >
                    <textarea
                      placeholder="Your Message"
                      rows={4}
                      className="w-full bg-glass/50 border border-cream/20 rounded-lg px-4 py-3 text-cream placeholder-cream/60 focus:outline-none focus:border-accent-green transition-colors resize-none"
                    />
                  </motion.div>
                  
                  <motion.button
                    type="submit"
                    className="w-full btn-primary"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Send Message
                  </motion.button>
                </form>
              </motion.div>

              {/* Contact Info */}
              <motion.div
                className="space-y-8"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <div className="bg-glass backdrop-blur-md border border-cream/10 rounded-2xl p-6 hover:bg-glass-dark hover:border-cream/20 transition-all duration-300 hover:scale-105">
                  <h3 className="text-xl font-heading font-bold text-cream mb-4">Contact Information</h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-accent-green/20 rounded-lg flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-accent-green">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-cream/80">Email</p>
                        <p className="text-cream font-semibold">hello@greenledger.com</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-accent-sage/20 rounded-lg flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-accent-sage">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75L10.5 3.75l8.25 3L15.75 12l-5.25 8.25L2.25 6.75z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-cream/80">Address</p>
                        <p className="text-cream font-semibold">123 Sustainability St, Green City, GC 12345</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-glass backdrop-blur-md border border-cream/10 rounded-2xl p-6 hover:bg-glass-dark hover:border-cream/20 transition-all duration-300 hover:scale-105">
                  <h3 className="text-xl font-heading font-bold text-cream mb-4">Business Hours</h3>
                  <div className="space-y-2 text-cream/80">
                    <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                    <p>Saturday: 10:00 AM - 4:00 PM</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
