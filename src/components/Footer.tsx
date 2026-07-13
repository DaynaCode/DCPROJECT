/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowUpRight } from 'lucide-react';
import { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (id: PageId) => {
    onNavigate(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-dark text-white pt-20 pb-10 border-t border-white/5 relative overflow-hidden">
      {/* Subtle radial glow background */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          {/* Logo & Manifesto */}
          <div className="md:col-span-2">
            <button
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-1.5 focus:outline-hidden cursor-pointer mb-6"
            >
              <span className="font-display font-bold text-xl tracking-widest text-white">AURA</span>
              <span className="w-1.5 h-1.5 rounded-full bg-white block" />
            </button>
            <p className="text-white/60 text-sm max-w-sm font-sans leading-relaxed">
              We design and build bespoke digital environments for progressive brands seeking distinct spatial and screen identities.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-mono text-[10px] tracking-widest text-white/40 uppercase mb-4 border-b border-white/10 pb-2">
              SECTIONS
            </h4>
            <ul className="space-y-3">
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About' },
                { id: 'services', label: 'Services' },
                { id: 'works', label: 'Works' },
                { id: 'contact', label: 'Contact' }
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleNavClick(link.id as PageId)}
                    className="font-sans text-[13px] text-white/60 hover:text-white transition-colors focus:outline-hidden cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect / Contact */}
          <div>
            <h4 className="font-mono text-[10px] tracking-widest text-white/40 uppercase mb-4 border-b border-white/10 pb-2">
              CONNECT
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:hello@aurastudio.design"
                  className="font-sans text-[13px] text-white/60 hover:text-white transition-colors flex items-center gap-1 group"
                >
                  <span>hello@aurastudio.design</span>
                  <ArrowUpRight className="w-3 h-3 text-white/30 group-hover:text-white transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              </li>
              <li>
                <address className="font-sans text-[13px] text-white/60 not-italic leading-relaxed">
                  Zürich, Switzerland<br />
                  Sihlquai 125, 8005 CH
                </address>
              </li>
            </ul>
          </div>
        </div>

        {/* Large Decorative Text - Awwwards Style */}
        <div className="select-none pointer-events-none mb-10 overflow-hidden">
          <h2 className="text-[12vw] font-display font-bold tracking-tighter leading-none text-white/[0.02] text-center uppercase border-t border-b border-white/[0.03]">
            A U R A
          </h2>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono tracking-wider text-white/40">
          <div>
            © {currentYear} AURA CREATIVE STUDIO. ALL RIGHTS RESERVED.
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">PRIVACY</a>
            <a href="#" className="hover:text-white transition-colors">TERMS</a>
            <a href="#" className="hover:text-white transition-colors">COOKIES</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
