'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const navigationItems = [
    { name: 'Home', href: '#home', section: 'main' },
    { name: 'The Journey', href: '#journey', section: 'journey' },
    { name: 'Ancient Wisdom', href: '#wisdom', section: 'wisdom' },
    { name: 'Daily Rhythm', href: '#rhythm', section: 'rhythm' },
    { name: 'Testimonials', href: '#testimonials', section: 'testimonials' },
    { name: 'Book Now', href: '#booking', section: 'booking' },
  ];

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    // Smooth scroll to section
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent, href: string) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleNavClick(href);
    }
  };

  return (
    <>
      {/* Skip Link for Screen Readers */}
      <a 
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 bg-accent text-depth px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
      >
        Skip to main content
      </a>

      <header 
        role="banner"
        className="fixed top-0 left-0 right-0 z-40 bg-depth/90 backdrop-blur-lg border-b border-accent/20"
      >
        <nav 
          role="navigation"
          aria-label="Main navigation"
          className="max-w-7xl mx-auto px-6 py-4"
        >
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center"
            >
              <h1 className="headline-secondary text-xl text-texture font-bold">
                <a 
                  href="#home"
                  onClick={() => handleNavClick('#home')}
                  onKeyDown={(e) => handleKeyDown(e, '#home')}
                  className="focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-depth rounded"
                  aria-label="The Tao Life Lodge - Go to homepage"
                >
                  The Tao Life Lodge
                </a>
              </h1>
            </motion.div>

            {/* Desktop Navigation */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden lg:flex items-center space-x-8"
            >
              {navigationItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  onKeyDown={(e) => handleKeyDown(e, item.href)}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className={`
                    technical-text text-sm tracking-wide transition-all duration-300 cursor-pointer
                    hover-ink-underline focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-depth rounded px-2 py-1
                    ${item.name === 'Book Now' 
                      ? 'text-accent hover:text-highlight font-medium' 
                      : 'text-texture/80 hover:text-accent'
                    }
                  `}
                  aria-label={`Navigate to ${item.name} section`}
                >
                  {item.name}
                </motion.a>
              ))}
            </motion.div>

            {/* Mobile Menu Button */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              onClick={toggleMenu}
              className="lg:hidden p-2 text-texture hover:text-accent transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-depth rounded"
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label="Toggle navigation menu"
            >
              <div className="w-6 h-6 flex flex-col justify-center items-center">
                <motion.span
                  animate={isOpen ? { rotate: 45, y: 2 } : { rotate: 0, y: 0 }}
                  className="block h-0.5 w-6 bg-current transition-all duration-300 origin-center"
                />
                <motion.span
                  animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                  className="block h-0.5 w-6 bg-current mt-1.5 transition-all duration-300"
                />
                <motion.span
                  animate={isOpen ? { rotate: -45, y: -2 } : { rotate: 0, y: 0 }}
                  className="block h-0.5 w-6 bg-current mt-1.5 transition-all duration-300 origin-center"
                />
              </div>
            </motion.button>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                id="mobile-menu"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="lg:hidden mt-6 overflow-hidden"
                role="menu"
                aria-orientation="vertical"
                aria-labelledby="mobile-menu-button"
              >
                <div className="flex flex-col space-y-4 pb-6 border-t border-accent/20 pt-6">
                  {navigationItems.map((item, index) => (
                    <motion.a
                      key={item.name}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.href);
                      }}
                      onKeyDown={(e) => handleKeyDown(e, item.href)}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className={`
                        block px-4 py-3 rounded-lg transition-all duration-300 cursor-pointer
                        focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-depth
                        ${item.name === 'Book Now'
                          ? 'bg-accent text-depth hover:bg-highlight text-center font-medium'
                          : 'text-texture/80 hover:text-accent hover:bg-accent/10'
                        }
                      `}
                      role="menuitem"
                      aria-label={`Navigate to ${item.name} section`}
                    >
                      <span className="technical-text tracking-wide">
                        {item.name}
                      </span>
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </header>
    </>
  );
}