'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import MainLayout from '@/components/layout/MainLayout';


// Feature card component
const FeatureCard = ({ 
  title, 
  description, 
  icon, 
  delay = 0 
}: { 
  title: string; 
  description: string; 
  icon: React.ReactNode; 
  delay?: number 
}) => {
  return (
    <motion.div
      className="card group"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      whileHover={{ 
        scale: 1.05,
        y: -10,
        boxShadow: '0 20px 40px rgba(45, 74, 50, 0.2)'
      }}
    >
      <motion.div 
        className="w-12 h-12 bg-gradient-to-r from-accent-green to-accent-sage rounded-lg flex items-center justify-center mb-4 text-cream shadow-lg shadow-accent-green/20"
        whileHover={{ 
          scale: 1.2,
          rotate: 360,
          boxShadow: '0 10px 30px rgba(45, 74, 50, 0.4)'
        }}
        transition={{ duration: 0.3 }}
      >
        {icon}
      </motion.div>
      <h3 className="text-xl font-heading font-bold text-cream mb-2 group-hover:text-accent-green transition-colors">{title}</h3>
      <p className="text-cream/80 group-hover:text-cream transition-colors">{description}</p>
    </motion.div>
  );
};

// Pricing card component
const PricingCard = ({ 
  tier, 
  price, 
  description, 
  features, 
  recommended = false,
  delay = 0 
}: { 
  tier: string; 
  price: string; 
  description: string; 
  features: string[]; 
  recommended?: boolean;
  delay?: number 
}) => {
  return (
    <motion.div
      className={`card relative ${recommended ? 'ring-2 ring-accent-green' : ''}`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      whileHover={{ 
        scale: 1.05,
        y: -10,
        boxShadow: recommended 
          ? '0 25px 50px rgba(45, 74, 50, 0.3)'
          : '0 20px 40px rgba(74, 103, 65, 0.2)'
      }}
    >
      {recommended && (
        <motion.div 
          className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-accent-green to-accent-sage text-cream px-4 py-1 rounded-full text-sm font-semibold"
          animate={{
            boxShadow: [
              '0 0 20px rgba(45, 74, 50, 0.3)',
              '0 0 30px rgba(45, 74, 50, 0.5)',
              '0 0 20px rgba(45, 74, 50, 0.3)'
            ]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        >
          Most Popular
        </motion.div>
      )}
      <div className="text-center">
        <h3 className="text-2xl font-heading font-bold text-cream mb-2">{tier}</h3>
        <div className="mb-4">
          <span className="text-4xl font-bold text-cream">{price}</span>
          {price !== 'Free' && <span className="text-cream/70">/month</span>}
        </div>
        <p className="text-cream/80 mb-6">{description}</p>
        <ul className="space-y-3 mb-8 text-left">
          {features.map((feature, i) => (
            <li key={i} className="flex items-start">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-5 h-5 text-accent-green mr-3 mt-0.5 flex-shrink-0"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
              <span className="text-cream/90 text-sm">{feature}</span>
            </li>
          ))}
        </ul>
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link
            href={`/signup?plan=${tier.toLowerCase()}`}
            className={`block w-full text-center py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
              recommended
                ? 'bg-gradient-to-r from-accent-green to-accent-sage text-cream hover:from-accent-sage hover:to-accent-green shadow-lg shadow-accent-green/20'
                : 'bg-gradient-to-br from-glass to-light-beige/5 text-cream hover:bg-glass-dark border border-soft-beige/20 hover:border-soft-beige/40'
            }`}
          >
            Get Started
          </Link>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default function Home() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center">
        <div className="container relative z-10">
          <div className="max-w-6xl mx-auto">
            {/* Animated background elements */}
            <div className="absolute inset-0 -inset-20">
              {/* Large floating orbs - extending beyond boundaries */}
              <motion.div
                className="absolute w-48 h-48 rounded-full blur-2xl"
                style={{
                  top: '-10%',
                  left: '-15%',
                }}
                animate={{
                  x: [0, 150, 0],
                  y: [0, -80, 0],
                  scale: [0.8, 1.5, 0.8],
                  opacity: [0.2, 0.6, 0.2],
                  rotate: [0, 180, 360],
                  background: [
                    'radial-gradient(circle, rgba(45, 74, 50, 0.6) 0%, rgba(45, 74, 50, 0.2) 50%, transparent 100%)',
                    'radial-gradient(circle, rgba(139, 69, 19, 0.6) 0%, rgba(139, 69, 19, 0.2) 50%, transparent 100%)',
                    'radial-gradient(circle, rgba(45, 74, 50, 0.6) 0%, rgba(45, 74, 50, 0.2) 50%, transparent 100%)'
                  ],
                  boxShadow: [
                    '0 0 80px rgba(45, 74, 50, 0.4), 0 0 20px rgba(45, 74, 50, 0.8)',
                    '0 0 80px rgba(139, 69, 19, 0.4), 0 0 20px rgba(139, 69, 19, 0.8)',
                    '0 0 80px rgba(45, 74, 50, 0.4), 0 0 20px rgba(45, 74, 50, 0.8)'
                  ],
                  filter: [
                    'brightness(1) drop-shadow(0 0 10px rgba(255, 255, 255, 0.3))',
                    'brightness(1.5) drop-shadow(0 0 20px rgba(255, 255, 255, 0.6))',
                    'brightness(1) drop-shadow(0 0 10px rgba(255, 255, 255, 0.3))'
                  ]
                }}
                transition={{
                  duration: 25,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  times: [0, 0.6, 1]
                }}
              />
              <motion.div
                className="absolute w-40 h-40 rounded-full blur-xl"
                style={{
                  top: '15%',
                  right: '-20%',
                }}
                animate={{
                  x: [0, -120, 0],
                  y: [0, 80, 0],
                  scale: [1, 1.3, 1],
                  opacity: [0.3, 0.7, 0.3],
                  rotate: [0, -180, -360],
                  background: [
                    'radial-gradient(circle, rgba(74, 103, 65, 0.5) 0%, rgba(74, 103, 65, 0.2) 50%, transparent 100%)',
                    'radial-gradient(circle, rgba(160, 82, 45, 0.5) 0%, rgba(160, 82, 45, 0.2) 50%, transparent 100%)',
                    'radial-gradient(circle, rgba(74, 103, 65, 0.5) 0%, rgba(74, 103, 65, 0.2) 50%, transparent 100%)'
                  ],
                  boxShadow: [
                    '0 0 60px rgba(74, 103, 65, 0.3), 0 0 15px rgba(74, 103, 65, 0.7)',
                    '0 0 60px rgba(160, 82, 45, 0.3), 0 0 15px rgba(160, 82, 45, 0.7)',
                    '0 0 60px rgba(74, 103, 65, 0.3), 0 0 15px rgba(74, 103, 65, 0.7)'
                  ],
                  filter: [
                    'brightness(1) drop-shadow(0 0 8px rgba(255, 255, 255, 0.4))',
                    'brightness(1.4) drop-shadow(0 0 16px rgba(255, 255, 255, 0.7))',
                    'brightness(1) drop-shadow(0 0 8px rgba(255, 255, 255, 0.4))'
                  ]
                }}
                transition={{
                  duration: 22,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  times: [0, 0.6, 1]
                }}
              />
              <motion.div
                className="absolute w-36 h-36 rounded-full blur-xl"
                style={{
                  bottom: '10%',
                  left: '-10%',
                }}
                animate={{
                  x: [0, 100, 0],
                  y: [0, -60, 0],
                  scale: [0.9, 1.4, 0.9],
                  opacity: [0.2, 0.5, 0.2],
                  rotate: [0, 360, 0],
                  background: [
                    'radial-gradient(circle, rgba(63, 87, 68, 0.4) 0%, rgba(63, 87, 68, 0.1) 50%, transparent 100%)',
                    'radial-gradient(circle, rgba(139, 69, 19, 0.4) 0%, rgba(139, 69, 19, 0.1) 50%, transparent 100%)',
                    'radial-gradient(circle, rgba(63, 87, 68, 0.4) 0%, rgba(63, 87, 68, 0.1) 50%, transparent 100%)'
                  ],
                  boxShadow: [
                    '0 0 50px rgba(63, 87, 68, 0.3), 0 0 12px rgba(63, 87, 68, 0.6)',
                    '0 0 50px rgba(139, 69, 19, 0.3), 0 0 12px rgba(139, 69, 19, 0.6)',
                    '0 0 50px rgba(63, 87, 68, 0.3), 0 0 12px rgba(63, 87, 68, 0.6)'
                  ],
                  filter: [
                    'brightness(1) drop-shadow(0 0 6px rgba(255, 255, 255, 0.5))',
                    'brightness(1.3) drop-shadow(0 0 12px rgba(255, 255, 255, 0.8))',
                    'brightness(1) drop-shadow(0 0 6px rgba(255, 255, 255, 0.5))'
                  ]
                }}
                transition={{
                  duration: 18,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  times: [0, 0.6, 1]
                }}
              />
              <motion.div
                className="absolute w-44 h-44 rounded-full blur-2xl"
                style={{
                  top: '60%',
                  right: '-25%',
                }}
                animate={{
                  x: [0, -100, 0],
                  y: [0, 50, 0],
                  scale: [0.7, 1.2, 0.7],
                  opacity: [0.1, 0.4, 0.1],
                  rotate: [0, -90, -180],
                  background: [
                    'radial-gradient(circle, rgba(26, 46, 31, 0.5) 0%, rgba(26, 46, 31, 0.2) 50%, transparent 100%)',
                    'radial-gradient(circle, rgba(160, 82, 45, 0.5) 0%, rgba(160, 82, 45, 0.2) 50%, transparent 100%)',
                    'radial-gradient(circle, rgba(26, 46, 31, 0.5) 0%, rgba(26, 46, 31, 0.2) 50%, transparent 100%)'
                  ],
                  boxShadow: [
                    '0 0 70px rgba(26, 46, 31, 0.4), 0 0 18px rgba(26, 46, 31, 0.7)',
                    '0 0 70px rgba(160, 82, 45, 0.4), 0 0 18px rgba(160, 82, 45, 0.7)',
                    '0 0 70px rgba(26, 46, 31, 0.4), 0 0 18px rgba(26, 46, 31, 0.7)'
                  ],
                  filter: [
                    'brightness(1) drop-shadow(0 0 8px rgba(255, 255, 255, 0.4))',
                    'brightness(1.4) drop-shadow(0 0 16px rgba(255, 255, 255, 0.7))',
                    'brightness(1) drop-shadow(0 0 8px rgba(255, 255, 255, 0.4))'
                  ]
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  times: [0, 0.6, 1]
                }}
              />
              <motion.div
                className="absolute w-32 h-32 rounded-full blur-lg"
                style={{
                  top: '-5%',
                  right: '20%',
                }}
                animate={{
                  x: [0, 80, 0],
                  y: [0, -40, 0],
                  scale: [1, 1.3, 1],
                  opacity: [0.2, 0.6, 0.2],
                  rotate: [0, 270, 540],
                  background: [
                    'radial-gradient(circle, rgba(45, 74, 50, 0.3) 0%, rgba(45, 74, 50, 0.1) 50%, transparent 100%)',
                    'radial-gradient(circle, rgba(139, 69, 19, 0.3) 0%, rgba(139, 69, 19, 0.1) 50%, transparent 100%)',
                    'radial-gradient(circle, rgba(45, 74, 50, 0.3) 0%, rgba(45, 74, 50, 0.1) 50%, transparent 100%)'
                  ],
                  boxShadow: [
                    '0 0 40px rgba(45, 74, 50, 0.2), 0 0 10px rgba(45, 74, 50, 0.5)',
                    '0 0 40px rgba(139, 69, 19, 0.2), 0 0 10px rgba(139, 69, 19, 0.5)',
                    '0 0 40px rgba(45, 74, 50, 0.2), 0 0 10px rgba(45, 74, 50, 0.5)'
                  ],
                  filter: [
                    'brightness(1) drop-shadow(0 0 5px rgba(255, 255, 255, 0.6))',
                    'brightness(1.2) drop-shadow(0 0 10px rgba(255, 255, 255, 0.9))',
                    'brightness(1) drop-shadow(0 0 5px rgba(255, 255, 255, 0.6))'
                  ]
                }}
                transition={{
                  duration: 16,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  times: [0, 0.6, 1]
                }}
              />
            </div>

            <div className="relative z-10 text-center">
              {/* Main heading with enhanced animations */}
              <motion.div
                className="mb-8"
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <motion.h1
                  className="text-6xl md:text-8xl font-body font-bold text-cream mb-4"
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
                  <motion.span
                    className="block"
                    initial={{ opacity: 0, x: -100, rotateX: -90 }}
                    animate={{ opacity: 1, x: 0, rotateX: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                  >
                    Workflow
                  </motion.span>
                  <motion.span
                    className="block"
                    initial={{ opacity: 0, x: 100, rotateX: 90 }}
                    animate={{ opacity: 1, x: 0, rotateX: 0 }}
                    transition={{ duration: 1, delay: 0.4 }}
                  >
                    Automation
                  </motion.span>
                </motion.h1>
                
                <motion.div
                  className="text-3xl md:text-4xl font-heading font-bold mb-6"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  <motion.span
                    className="inline-block"
                    animate={{
                      color: [
                        '#2D4A32', // Green
                        '#8B4513', // Orange
                        '#1a2e1f', // Dark green
                        '#2F4F4F', // Teal
                        '#2D4A32'  // Back to green
                      ],
                      textShadow: [
                        '0 0 20px rgba(45, 74, 50, 0.6), 0 0 40px rgba(45, 74, 50, 0.3)',
                        '0 0 20px rgba(139, 69, 19, 0.6), 0 0 40px rgba(139, 69, 19, 0.3)',
                        '0 0 20px rgba(26, 46, 31, 0.6), 0 0 40px rgba(26, 46, 31, 0.3)',
                        '0 0 20px rgba(47, 79, 79, 0.6), 0 0 40px rgba(47, 79, 79, 0.3)',
                        '0 0 20px rgba(45, 74, 50, 0.6), 0 0 40px rgba(45, 74, 50, 0.3)'
                      ],
                      scale: [1, 1.08, 1.05, 1.08, 1],
                      y: [0, -2, 0, -2, 0],
                      rotateX: [0, 5, 0, -5, 0],
                      filter: [
                        'brightness(1) contrast(1)',
                        'brightness(1.2) contrast(1.1)',
                        'brightness(0.9) contrast(1.2)',
                        'brightness(1.1) contrast(1.1)',
                        'brightness(1) contrast(1)'
                      ]
                    }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      times: [0, 0.25, 0.5, 0.75, 1]
                    }}
                  >
                    for Modern Businesses
                  </motion.span>
                </motion.div>
              </motion.div>

              {/* Animated description */}
              <motion.div
                className="mb-12"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.8 }}
              >
                <motion.p
                  className="text-xl md:text-2xl text-cream/90 max-w-3xl mx-auto leading-relaxed"
                  animate={{
                    textShadow: [
                      '0 0 10px rgba(241, 231, 211, 0.2)',
                      '0 0 20px rgba(241, 231, 211, 0.4)',
                      '0 0 10px rgba(241, 231, 211, 0.2)'
                    ]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                >
                  Streamline helps businesses automate their workflows, connect their apps, and boost productivity with powerful automation tools and intelligent workflows.
                </motion.p>
              </motion.div>

              {/* Enhanced CTA buttons */}
              <motion.div
                className="flex flex-col sm:flex-row gap-6 justify-center items-center"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 1 }}
              >
                <motion.div
                  whileHover={{ 
                    scale: 1.1,
                    boxShadow: '0 15px 40px rgba(45, 74, 50, 0.4)',
                    y: -5
                  }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <Link href="/signup" className="btn-primary text-lg px-8 py-4">
                    <motion.span
                      animate={{
                        textShadow: [
                          '0 0 10px rgba(255, 255, 255, 0.3)',
                          '0 0 20px rgba(255, 255, 255, 0.5)',
                          '0 0 10px rgba(255, 255, 255, 0.3)'
                        ]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeInOut'
                      }}
                    >
                      Start Automating
                    </motion.span>
                  </Link>
                </motion.div>
                
                <motion.div
                  whileHover={{ 
                    scale: 1.1,
                    boxShadow: '0 15px 40px rgba(74, 103, 65, 0.4)',
                    y: -5
                  }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <Link href="/demo" className="btn-secondary text-lg px-8 py-4">
                    <motion.span
                      animate={{
                        textShadow: [
                          '0 0 10px rgba(74, 103, 65, 0.3)',
                          '0 0 20px rgba(74, 103, 65, 0.5)',
                          '0 0 10px rgba(74, 103, 65, 0.3)'
                        ]
                      }}
                      transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        ease: 'easeInOut'
                      }}
                    >
                      View Demo
                    </motion.span>
                  </Link>
                </motion.div>
              </motion.div>

              {/* Floating particles around content - extending beyond boundaries */}
              {Array.from({ length: 20 }).map((_, i) => (
                <motion.div
                  key={`hero-particle-${i}`}
                  className="absolute rounded-full"
                  style={{
                    width: `${(i % 4) + 3}px`,
                    height: `${(i % 4) + 3}px`,
                    left: `${((i * 7) % 120) - 10}%`,
                    top: `${((i * 11) % 120) - 10}%`,
                    background: i % 3 === 0 
                      ? 'rgba(45, 74, 50, 0.6)'
                      : i % 3 === 1
                      ? 'rgba(74, 103, 65, 0.6)'
                      : 'rgba(26, 46, 31, 0.6)',
                    boxShadow: i % 3 === 0 
                      ? '0 0 15px rgba(45, 74, 50, 0.4)'
                      : i % 3 === 1
                      ? '0 0 15px rgba(74, 103, 65, 0.4)'
                      : '0 0 15px rgba(26, 46, 31, 0.4)'
                  }}
                  animate={{
                    x: [0, (i % 2 === 0 ? 1 : -1) * 60, 0],
                    y: [0, (i % 3 === 0 ? 1 : -1) * 40, 0],
                    scale: [0.5, 1.5, 0.5],
                    opacity: [0.2, 0.8, 0.2],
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

      {/* Features Section */}
      <section id="features" className="section-padding relative overflow-hidden">
        <div className="container relative z-10">
          <div className="text-center mb-16">
            <motion.h2
              className="text-4xl md:text-5xl font-heading font-bold text-cream mb-4"
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                duration: 0.8,
                ease: [0.25, 0.46, 0.45, 0.94]
              }}
              viewport={{ once: true }}
            >
              Everything You Need to{' '}
              <motion.span
                className="text-accent-green"
                animate={{
                  textShadow: [
                    '0 0 20px rgba(45, 74, 50, 0.3)',
                    '0 0 30px rgba(45, 74, 50, 0.5)',
                    '0 0 20px rgba(45, 74, 50, 0.3)'
                  ]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
              >
                Automate Workflows
              </motion.span>
            </motion.h2>
            <motion.p
              className="text-lg text-cream/80 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Our comprehensive platform provides all the tools you need to automate, connect, and optimize your business workflows and processes.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              title="Visual Workflow Builder"
              description="Create powerful automations with our drag-and-drop workflow builder. Connect apps, set triggers, and design complex workflows without coding."
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9.776c.112-.017.227-.026.344-.026h15.812c.117 0 .232.009.344.026m-16.5 0a2.25 2.25 0 00-1.883 2.542l.857 6a2.25 2.25 0 002.227 1.932H19.05a2.25 2.25 0 002.227-1.932l.857-6a2.25 2.25 0 00-1.883-2.542m-16.5 0V6A2.25 2.25 0 016 3.75h3.879a1.5 1.5 0 011.06.44l2.122 2.12a1.5 1.5 0 001.06.44H18A2.25 2.25 0 0120.25 9v.776" />
                </svg>
              }
              delay={0.1}
            />
            <FeatureCard
              title="App Integrations"
              description="Connect 200+ popular business apps including Slack, Salesforce, QuickBooks, and more. Sync data and automate tasks across your entire tech stack."
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
                </svg>
              }
              delay={0.2}
            />
            <FeatureCard
              title="Smart Templates"
              description="Get started instantly with pre-built workflow templates for common business processes like lead management, invoice processing, and customer onboarding."
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                </svg>
              }
              delay={0.3}
            />
            <FeatureCard
              title="Real-time Monitoring"
              description="Track workflow performance with detailed analytics, error monitoring, and success rates. Get insights to optimize your automations."
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 14.25v2.25m3-4.5v4.5m3-6.75v6.75m3-9v9M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z" />
                </svg>
              }
              delay={0.4}
            />
            <FeatureCard
              title="Client Portal"
              description="Share proposals, invoices, and project updates with clients through a branded portal. Keep clients informed and engaged throughout the process."
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                </svg>
              }
              delay={0.5}
            />
            <FeatureCard
              title="Team Collaboration"
              description="Work together on workflows with your team. Share templates, assign roles, and collaborate on complex automation projects."
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                </svg>
              }
              delay={0.6}
            />
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="section-padding relative overflow-hidden">
        <div className="container relative z-10">
          <div className="text-center mb-16">
            <motion.h2
              className="text-4xl md:text-5xl font-heading font-bold text-cream mb-4"
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                duration: 0.8,
                ease: [0.25, 0.46, 0.45, 0.94]
              }}
              viewport={{ once: true }}
            >
              Simple, Transparent{' '}
              <motion.span
                className="text-accent-sage"
                animate={{
                  textShadow: [
                    '0 0 20px rgba(74, 103, 65, 0.3)',
                    '0 0 30px rgba(74, 103, 65, 0.5)',
                    '0 0 20px rgba(74, 103, 65, 0.3)'
                  ]
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
              >
                Pricing
              </motion.span>
            </motion.h2>
            <motion.p
              className="text-lg text-cream/80 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Choose the plan that best fits your business needs. All plans include core workflow automation features.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <PricingCard
              tier="Starter"
              price="Free"
              description="Perfect for small businesses and individuals just getting started with workflow automation."
              features={[
                "Basic workflow builder",
                "5 workflow templates",
                "Up to 100 actions per month",
                "Basic app integrations",
                "Email support"
              ]}
              delay={0.1}
            />
            <PricingCard
              tier="Pro"
              price="$29"
              description="For growing businesses ready to scale their automation efforts and boost productivity."
              features={[
                "Everything in Starter",
                "Unlimited workflows",
                "10,000 actions per month",
                "200+ app integrations",
                "Advanced analytics",
                "Priority support",
                "Team collaboration"
              ]}
              recommended={true}
              delay={0.2}
            />
            <PricingCard
              tier="Business"
              price="$99"
              description="For organizations requiring advanced automation capabilities and enterprise features."
              features={[
                "Everything in Pro",
                "Unlimited actions",
                "Custom integrations",
                "Client portal",
                "API access",
                "Advanced security",
                "Dedicated account manager",
                "Custom branding"
              ]}
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding relative overflow-hidden">
        <div className="container relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2
              className="text-4xl md:text-5xl font-heading font-bold text-cream mb-8"
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                duration: 0.8,
                ease: [0.25, 0.46, 0.45, 0.94]
              }}
              viewport={{ once: true }}
            >
              About{' '}
              <motion.span
                className="text-accent-green"
                animate={{
                  textShadow: [
                    '0 0 20px rgba(45, 74, 50, 0.3)',
                    '0 0 30px rgba(45, 74, 50, 0.5)',
                    '0 0 20px rgba(45, 74, 50, 0.3)'
                  ]
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
              >
                Streamline
              </motion.span>
            </motion.h2>
            
            <motion.div
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="text-left">
                <motion.p
                  className="text-lg text-cream/90 mb-6 leading-relaxed"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  viewport={{ once: true }}
                >
                  Streamline is a comprehensive workflow automation platform designed for modern businesses. 
                  We help businesses automate their processes, connect their apps, and boost productivity through powerful automation tools, 
                  intelligent workflows, and seamless integrations.
                </motion.p>
                
                <motion.p
                  className="text-lg text-cream/90 mb-8 leading-relaxed"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  Our mission is to make workflow automation accessible and powerful for organizations of all sizes, 
                  providing the tools and insights needed to streamline operations and boost productivity.
                </motion.p>

                <motion.div
                  className="bg-gradient-to-br from-glass to-light-beige/10 backdrop-blur-md border border-soft-beige/20 rounded-2xl p-6 hover:bg-glass-dark hover:border-soft-beige/30 transition-all duration-300 hover:scale-105"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  viewport={{ once: true }}
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: '0 20px 40px rgba(45, 74, 50, 0.2)'
                  }}
                >
                  <h3 className="text-xl font-heading font-bold text-cream mb-3">Parent Company</h3>
                  <p className="text-cream/80 mb-4">
                    Streamline is proudly developed by exzlr, a leading technology company specializing in 
                    innovative solutions for enterprise automation and digital transformation.
                  </p>
                  <motion.a
                    href="https://exzlr.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-cream hover:text-soft-beige transition-colors duration-300 font-semibold"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Visit exzlr.com
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="w-4 h-4 ml-2"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                    </svg>
                  </motion.a>
                </motion.div>
              </div>

              <motion.div
                className="relative"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <div className="bg-gradient-to-br from-glass to-light-beige/5 backdrop-blur-md border border-soft-beige/15 rounded-2xl p-8 hover:bg-glass-dark hover:border-soft-beige/25 transition-all duration-300 hover:scale-105">
                  <h3 className="text-2xl font-heading font-bold text-cream mb-6 text-center">Our Values</h3>
                  <div className="space-y-4">
                    {[
                      { icon: "⚡", title: "Automation First", desc: "Efficiency and productivity drive every decision" },
                      { icon: "🔬", title: "Data-Driven", desc: "Evidence-based insights for better outcomes" },
                      { icon: "🤝", title: "Collaboration", desc: "Working together for streamlined operations" },
                      { icon: "🚀", title: "Innovation", desc: "Cutting-edge technology for complex workflows" }
                    ].map((value, index) => (
                      <motion.div
                        key={value.title}
                        className="flex items-start space-x-3"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                        viewport={{ once: true }}
                        whileHover={{ scale: 1.02, x: 5 }}
                      >
                        <span className="text-2xl">{value.icon}</span>
                        <div>
                          <h4 className="font-semibold text-cream">{value.title}</h4>
                          <p className="text-cream/70 text-sm">{value.desc}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-cream/5">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2
              className="text-3xl md:text-4xl font-heading font-bold text-cream mb-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              Ready to Automate Your Workflows?
            </motion.h2>
            <motion.p
              className="text-lg text-cream/80 mb-8 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              Join thousands of businesses already using Streamline to automate, connect, and optimize their workflows.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row justify-center gap-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link href="/signup" className="btn-primary">
                  Start Automating
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link href="/contact" className="btn-secondary">
                  View Demo
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}