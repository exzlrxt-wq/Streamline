'use client';

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

// Pages we show in the main nav - now as scroll sections
const navItems = [
  { href: "#home", label: "Home" },
  { href: "#features", label: "Features" },
  { href: "#pricing", label: "Pricing" },
  { href: "#about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/login", label: "Login" },
  { href: "/dashboard", label: "Dashboard" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  // Shadow & bg after scrolling 10px
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    handler();
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleNavClick = (href: string) => {
    if (href.startsWith('#')) {
      // If not on home, navigate to home with hash
      if (pathname !== '/') {
        router.push(`/${href}`);
        setOpen(false);
        return;
      }
      // On home, perform smooth scroll
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // For non-hash links, just navigate normally
      router.push(href);
    }
    setOpen(false);
  };

  return (
    <motion.header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "glass-header" : "bg-transparent"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
        {/* Brand */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <div>
            <Link href="/" className="font-serif text-3xl font-bold text-cream hover:text-accent-green transition-colors duration-300">
              <motion.span
                animate={{
                  textShadow: [
                    '0 0 20px rgba(241, 231, 211, 0.3)',
                    '0 0 40px rgba(241, 231, 211, 0.6)',
                    '0 0 20px rgba(241, 231, 211, 0.3)'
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
            </Link>
            <div className="text-xs text-cream/60 font-normal -mt-1">
              by{' '}
              <Link 
                href="https://exzlr.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="transition-colors"
              >
                <motion.span
                  className="font-semibold text-cream"
                  animate={{
                    textShadow: [
                      '0 0 8px rgba(241, 231, 211, 0.6), 0 0 16px rgba(241, 231, 211, 0.3)',
                      '0 0 12px rgba(241, 231, 211, 0.8), 0 0 24px rgba(241, 231, 211, 0.4)',
                      '0 0 8px rgba(241, 231, 211, 0.6), 0 0 16px rgba(241, 231, 211, 0.3)'
                    ],
                    scale: [1, 1.05, 1],
                    filter: [
                      'brightness(1) contrast(1)',
                      'brightness(1.2) contrast(1.1)',
                      'brightness(1) contrast(1)'
                    ]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                  whileHover={{
                    scale: 1.1,
                    textShadow: '0 0 12px rgba(241, 231, 211, 0.9), 0 0 24px rgba(241, 231, 211, 0.5)',
                    transition: { duration: 0.3 }
                  }}
                >
                  exzlr
                </motion.span>
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Desktop nav */}
        <ul className="hidden gap-6 md:flex mr-4">
          {navItems.map(({ href, label }, index) => (
            <motion.li 
              key={href}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <motion.div
                className="relative group"
                whileHover={{ 
                  scale: 1.02,
                  y: -2
                }}
                whileTap={{ scale: 0.98 }}
                transition={{ 
                  type: "spring", 
                  stiffness: 400, 
                  damping: 25 
                }}
              >
                <Link
                  href={href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(href);
                  }}
                  className="relative text-cream/90 hover:text-cream transition-all duration-300 font-medium px-3 py-2 rounded-xl group-hover:bg-gradient-to-r group-hover:from-light-beige/10 group-hover:to-soft-beige/5 group-hover:backdrop-blur-sm group-hover:border group-hover:border-soft-beige/20"
                >
                  <span className="relative z-10">{label}</span>
                  
                  {/* Sleek minimal hover effect */}
                  <motion.div
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-accent-green/5 to-accent-sage/5 opacity-0 group-hover:opacity-100"
                    initial={{ opacity: 0 }}
                    whileHover={{ 
                      opacity: 1,
                      scale: 1.05
                    }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  />
                  
                  {/* Subtle glow effect */}
                  <motion.div
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-accent-green/10 to-accent-sage/10 blur-sm opacity-0 group-hover:opacity-60"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileHover={{ 
                      opacity: 0.6,
                      scale: 1.1
                    }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                  />
                  
                  {/* Minimal underline */}
                  <motion.div
                    className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-accent-green to-accent-sage rounded-full"
                    initial={{ x: "-50%", width: 0 }}
                    whileHover={{ 
                      width: "80%",
                      x: "-50%"
                    }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  />
                </Link>
              </motion.div>
            </motion.li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <motion.button
          aria-label="Toggle menu"
          onClick={() => setOpen((p) => !p)}
          className="md:hidden text-cream hover:text-accent-green transition-colors duration-300 p-2 rounded-lg hover:bg-glass/20"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.div
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {open ? (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
                <path
                  fillRule="evenodd"
                  d="M4.47 4.47a.75.75 0 011.06 0L12 10.94l6.47-6.47a.75.75 0 111.06 1.06L13.06 12l6.47 6.47a.75.75 0 11-1.06 1.06L12 13.06l-6.47 6.47a.75.75 0 11-1.06-1.06L10.94 12 4.47 5.53a.75.75 0 010-1.06z"
                  clipRule="evenodd"
                />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-7 w-7">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5m-16.5 5.25h16.5m-16.5 5.25h16.5" />
              </svg>
            )}
          </motion.div>
        </motion.button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="glass-header md:hidden"
          >
            <motion.ul className="flex flex-col gap-1 px-6 pb-6">
              {navItems.map(({ href, label }, index) => (
                <motion.li 
                  key={href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <motion.div
                    className="relative group"
                    whileHover={{ 
                      scale: 1.02,
                      x: 8
                    }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ 
                      type: "spring", 
                      stiffness: 400, 
                      damping: 25 
                    }}
                  >
                    <Link
                      href={href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(href);
                      }}
                      className="relative block py-3 text-lg text-cream/90 hover:text-cream transition-all duration-300 font-medium px-4 rounded-xl group-hover:bg-gradient-to-r group-hover:from-light-beige/10 group-hover:to-soft-beige/5 group-hover:backdrop-blur-sm group-hover:border group-hover:border-soft-beige/20"
                    >
                      <span className="relative z-10">{label}</span>
                      
                      {/* Sleek minimal hover effect */}
                      <motion.div
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-accent-green/5 to-accent-sage/5 opacity-0 group-hover:opacity-100"
                        initial={{ opacity: 0 }}
                        whileHover={{ 
                          opacity: 1,
                          scale: 1.05
                        }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                      />
                      
                      {/* Subtle glow effect */}
                      <motion.div
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-accent-green/10 to-accent-sage/10 blur-sm opacity-0 group-hover:opacity-60"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileHover={{ 
                          opacity: 0.6,
                          scale: 1.1
                        }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                      />
                    </Link>
                  </motion.div>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
