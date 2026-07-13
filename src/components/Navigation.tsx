/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { PageId } from '../types';

interface NavigationProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

export default function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'works', label: 'Works' },
    { id: 'contact', label: 'Contact' }
  ] as const;

  const handleNavClick = (id: PageId) => {
    onNavigate(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 h-20 md:h-24 flex items-center ${
          isScrolled ? 'glass-effect shadow-xs h-16 md:h-20' : 'bg-transparent'
        }`}
      >
        <div className="w-full max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-1.5 focus:outline-hidden cursor-pointer"
          >
            <span className="font-display font-bold text-lg md:text-xl tracking-widest text-brand-primary">AURA</span>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-primary block" />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1.5">
            {navItems.map((item) => {
              const isActive = currentPage === item.id || (item.id === 'works' && currentPage === 'casestudy');
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="relative px-4 py-2 text-[13px] font-sans font-medium tracking-wide text-brand-primary/80 hover:text-brand-primary transition-colors focus:outline-hidden cursor-pointer h-11 flex items-center justify-center"
                >
                  <span className="z-10">{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-brand-light rounded-full -z-0"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button
              onClick={() => handleNavClick('contact')}
              className="relative overflow-hidden group border border-brand-primary px-5 py-2.5 text-xs font-mono tracking-wider font-semibold hover:text-brand-bg transition-colors duration-500 flex items-center gap-1.5 cursor-pointer rounded-sm"
            >
              <span className="absolute inset-0 bg-brand-primary transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 -z-10" />
              <span>START PROJECT</span>
              <ArrowUpRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden flex items-center justify-center w-11 h-11 text-brand-primary focus:outline-hidden cursor-pointer"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Fullscreen Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 w-full h-screen bg-brand-dark z-30 flex flex-col pt-24 px-8 pb-10"
          >
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />

            <div className="flex-1 flex flex-col justify-center gap-6">
              <span className="font-mono text-[10px] tracking-widest text-white/40 uppercase block mb-2 border-b border-white/10 pb-2">
                STUDIO SECTIONS
              </span>
              <div className="flex flex-col gap-3">
                {navItems.map((item, index) => {
                  const isActive = currentPage === item.id || (item.id === 'works' && currentPage === 'casestudy');
                  return (
                    <motion.button
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.08 + 0.1, duration: 0.5 }}
                      key={item.id}
                      onClick={() => handleNavClick(item.id)}
                      className="text-left py-2 font-display text-3xl font-bold tracking-tight text-white flex items-center justify-between group focus:outline-hidden cursor-pointer"
                    >
                      <span className={isActive ? 'text-white' : 'text-white/60 group-hover:text-white transition-colors'}>
                        {item.label}
                      </span>
                      <ArrowUpRight className={`w-6 h-6 transform opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all ${isActive ? 'opacity-100 text-white' : 'text-white/40'}`} />
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div className="mt-auto pt-8 border-t border-white/10 flex flex-col gap-4">
              <div>
                <p className="font-mono text-[9px] tracking-wider text-white/40 uppercase">LET'S COLLABORATE</p>
                <a
                  href="mailto:hello@aurastudio.design"
                  className="font-sans text-sm text-white/80 hover:text-white transition-colors"
                >
                  hello@aurastudio.design
                </a>
              </div>
              <div className="flex gap-4">
                {['Instagram', 'Dribbble', 'LinkedIn', 'Twitter'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="font-mono text-[11px] tracking-wider text-white/40 hover:text-white transition-colors"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
