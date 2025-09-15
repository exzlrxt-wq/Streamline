'use client';

import { motion } from 'framer-motion';
import MainLayout from '@/components/layout/MainLayout';

const TeamMember = ({ 
  name, 
  role, 
  bio, 
  delay = 0 
}: { 
  name: string; 
  role: string; 
  bio: string; 
  delay?: number 
}) => {
  return (
    <motion.div
      className="card text-center"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
    >
      <div className="w-24 h-24 bg-orange-red rounded-full mx-auto mb-4 flex items-center justify-center">
        <span className="text-2xl font-bold text-cream">{name.split(' ').map(n => n[0]).join('')}</span>
      </div>
      <h3 className="text-xl font-heading font-bold text-cream mb-2">{name}</h3>
      <p className="text-mustard font-semibold mb-3">{role}</p>
      <p className="text-cream/80 text-sm">{bio}</p>
    </motion.div>
  );
};

export default function About() {
  const team = [
    {
      name: "Sarah Chen",
      role: "CEO & Co-founder",
      bio: "Former automation consultant with 10+ years helping Fortune 500 companies streamline their operations and boost productivity."
    },
    {
      name: "Marcus Rodriguez",
      role: "CTO & Co-founder", 
      bio: "Tech veteran with expertise in workflow automation and machine learning, previously at Google and Microsoft."
    },
    {
      name: "Dr. Emily Watson",
      role: "Head of Product",
      bio: "Product leader with PhD in Computer Science, specializing in workflow optimization and user experience design."
    },
    {
      name: "James Park",
      role: "Head of Engineering",
      bio: "Engineering leader with experience building B2B SaaS platforms, passionate about scalable automation solutions."
    }
  ];

  const stats = [
    { number: "10,000+", label: "Workflows Created" },
    { number: "50M+", label: "Actions Automated" },
    { number: "99.9%", label: "Uptime" },
    { number: "24/7", label: "Support" }
  ];

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="section-padding relative overflow-hidden">
        <div className="container relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h1
              className="text-4xl md:text-6xl font-heading font-bold text-cream mb-6"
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
                className="text-mustard"
                animate={{
                  textShadow: [
                    '0 0 20px rgba(194, 155, 60, 0.3)',
                    '0 0 30px rgba(194, 155, 60, 0.5)',
                    '0 0 20px rgba(194, 155, 60, 0.3)'
                  ]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
              >
                Streamline
              </motion.span>
            </motion.h1>
            <motion.p
              className="text-xl text-cream/80 mb-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              We&apos;re on a mission to make workflow automation accessible, powerful, and easy-to-use for businesses of all sizes.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section-padding bg-cream/5">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div>
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-cream mb-6">
                  Our Mission
                </h2>
                <p className="text-lg text-cream/80 mb-6">
                  In today&apos;s fast-paced business environment, efficiency and automation are key to success. We believe that every business can benefit from streamlined workflows, but many lack the tools and expertise to automate their processes effectively.
                </p>
                <p className="text-lg text-cream/80">
                  Streamline was founded to democratize workflow automation, making it as simple as managing your daily tasks. We combine cutting-edge technology with deep automation expertise to help businesses connect, automate, and optimize their workflows with confidence.
                </p>
              </div>
              <div className="card">
                <h3 className="text-2xl font-heading font-bold text-cream mb-4">Our Values</h3>
                <ul className="space-y-4">
                  {[
                    "Transparency in all our processes and workflows",
                    "Reliability backed by robust technology",
                    "Accessibility for businesses of all sizes",
                    "Innovation in automation technology",
                    "Impact measured in real productivity gains"
                  ].map((value, index) => (
                    <li key={index} className="flex items-start">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        className="w-6 h-6 text-orange-red mr-3 mt-0.5 flex-shrink-0"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      <span className="text-cream/90">{value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-4xl md:text-5xl font-bold text-mustard mb-2">{stat.number}</div>
                <div className="text-cream/80">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-cream/5">
        <div className="container">
          <div className="text-center mb-16">
            <motion.h2
              className="text-3xl md:text-4xl font-heading font-bold text-cream mb-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              Meet Our Team
            </motion.h2>
            <motion.p
              className="text-lg text-cream/80 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              We&apos;re a diverse team of automation experts, engineers, and business leaders united by our passion for streamlining operations.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <TeamMember
                key={member.name}
                name={member.name}
                role={member.role}
                bio={member.bio}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* exzlr Parent Company Section */}
      <section className="section-padding bg-cream/5">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-cream mb-6">
                Powered by{' '}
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
                  exzlr
                </motion.span>
              </h2>
              <p className="text-lg text-cream/80 max-w-2xl mx-auto">
                Streamline is proudly developed by exzlr, a leading technology company specializing in innovative solutions for enterprise automation and digital transformation.
              </p>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="bg-glass backdrop-blur-md border border-cream/10 rounded-2xl p-8 hover:bg-glass-dark hover:border-cream/20 transition-all duration-300 hover:scale-105">
                <h3 className="text-2xl font-heading font-bold text-cream mb-6">About exzlr</h3>
                <p className="text-cream/90 mb-6 leading-relaxed">
                  exzlr is a cutting-edge technology company that specializes in developing innovative solutions for enterprise automation, digital transformation, and workflow optimization. With a focus on creating impactful technology that drives real-world change, exzlr has been at the forefront of developing tools that help organizations navigate the complexities of modern business challenges.
                </p>
                <p className="text-cream/90 mb-6 leading-relaxed">
                  Our expertise spans across multiple domains including artificial intelligence, data analytics, cloud computing, and automation technology. Streamline represents our commitment to leveraging technology for business efficiency, combining our technical prowess with a deep understanding of workflow optimization and business needs.
                </p>
                <motion.a
                  href="https://exzlr.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-accent-green hover:text-accent-teal transition-colors duration-300 font-semibold text-lg"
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
                    className="w-5 h-5 ml-2"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                  </svg>
                </motion.a>
              </div>

              <div className="space-y-6">
                <motion.div
                  className="bg-glass backdrop-blur-md border border-cream/10 rounded-2xl p-6 hover:bg-glass-dark hover:border-cream/20 transition-all duration-300 hover:scale-105"
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  viewport={{ once: true }}
                >
                  <h4 className="text-xl font-heading font-bold text-cream mb-4">Our Expertise</h4>
                  <ul className="space-y-3">
                    {[
                      "Enterprise Software Development",
                      "AI & Machine Learning Solutions",
                      "Cloud Infrastructure & DevOps",
                      "Data Analytics & Business Intelligence",
                      "Workflow Automation Technology",
                      "Digital Transformation Consulting"
                    ].map((expertise, index) => (
                      <li key={index} className="flex items-center text-cream/90">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={2}
                          stroke="currentColor"
                          className="w-5 h-5 text-accent-green mr-3 flex-shrink-0"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                        {expertise}
                      </li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div
                  className="bg-glass backdrop-blur-md border border-cream/10 rounded-2xl p-6 hover:bg-glass-dark hover:border-cream/20 transition-all duration-300 hover:scale-105"
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <h4 className="text-xl font-heading font-bold text-cream mb-4">Our Mission</h4>
                  <p className="text-cream/90 leading-relaxed">
                    To empower organizations with cutting-edge technology solutions that drive innovation, efficiency, and productivity. We believe in the power of technology to solve complex challenges and create a better future for businesses through automation.
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2
              className="text-3xl md:text-4xl font-heading font-bold text-cream mb-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              Ready to Join Our Mission?
            </motion.h2>
            <motion.p
              className="text-lg text-cream/80 mb-8 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              Start your automation journey today and become part of the productivity revolution.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row justify-center gap-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <a href="/signup" className="btn-primary">
                Get Started Free
              </a>
              <a href="/contact" className="btn-secondary">
                Contact Us
              </a>
            </motion.div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}