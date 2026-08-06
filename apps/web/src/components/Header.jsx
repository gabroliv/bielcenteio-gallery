import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-card/95 backdrop-blur-sm shadow-md py-4' : 'bg-transparent py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className={`transition-all duration-300 ${isScrolled ? 'scale-90' : 'scale-100'}`}>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">
              Alex Morgan
            </h1>
            <div className="relative inline-block mt-1">
              <span className="text-base md:text-lg text-muted-foreground font-medium block">
                Full Stack Developer
              </span>
              <motion.div
                className="absolute bottom-0 left-0 h-0.5 bg-accent"
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 0.8, delay: 0.3 }}
              />
            </div>
          </div>

          <nav className="hidden md:block">
            <ul className="flex items-center gap-8">
              <li>
                <a
                  href="#about"
                  className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors duration-200 relative group inline-block"
                >
                  About
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
                </a>
              </li>
              <li>
                <a
                  href="#experience"
                  className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors duration-200 relative group inline-block"
                >
                  Experience
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
                </a>
              </li>
              <li>
                <a
                  href="#education"
                  className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors duration-200 relative group inline-block"
                >
                  Education
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
                </a>
              </li>
              <li>
                <a
                  href="#skills"
                  className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors duration-200 relative group inline-block"
                >
                  Skills
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors duration-200 relative group inline-block"
                >
                  Contact
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
                </a>
              </li>
            </ul>
          </nav>

          <a
            href="#contact"
            className="hidden md:inline-flex px-6 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium text-sm hover:bg-primary/90 active:scale-[0.98] transition-all duration-200 shadow-sm"
          >
            Get in touch
          </a>
        </div>
      </div>
    </motion.header>
  );
}