/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { PageId } from '../types';
import { SERVICES } from '../data';
import { ScrollReveal } from '../components/PageWrapper';

interface ServicesProps {
  onNavigate: (page: PageId) => void;
}

export default function ServicesPage({ onNavigate }: ServicesProps) {
  return (
    <div className="w-full bg-brand-bg text-brand-primary pt-24 md:pt-36">
      {/* 1. HERO HEADER */}
      <section className="py-16 md:py-24 border-b border-brand-primary/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-4xl">
            <span className="font-mono text-xs tracking-widest text-brand-primary/50 uppercase block mb-4 font-bold">
              STUDIO SERVICES
            </span>
            <h1 className="font-serif italic font-light text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-none text-brand-primary">
              We shape distinct identities and high-performing systems.
            </h1>
          </div>
        </div>
      </section>

      {/* 2. SERVICES LIST */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-24 md:space-y-40">
          {SERVICES.map((service, index) => {
            const isEven = index % 2 === 0;
            return (
              <ScrollReveal key={service.number} direction="up" delay={0.1}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
                  {/* Service Visual Card */}
                  <div className={`lg:col-span-5 ${isEven ? 'lg:order-1' : 'lg:order-2'} relative aspect-4/3 overflow-hidden rounded-sm group`}>
                    {service.image && (
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-[1.02]"
                        referrerPolicy="no-referrer"
                      />
                    )}
                    <div className="absolute inset-0 bg-brand-dark/10 opacity-40 group-hover:opacity-0 transition-opacity duration-1000" />
                    {/* Architectural number badge */}
                    <div className="absolute top-6 left-6 font-mono text-sm bg-brand-bg/90 text-brand-primary font-bold px-3 py-1 border border-brand-primary/10 rounded-xs">
                      {service.number}
                    </div>
                  </div>

                  {/* Service Text Details */}
                  <div className={`lg:col-span-7 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                    <span className="font-mono text-xs text-brand-primary/40 block mb-3 uppercase tracking-widest font-bold">
                      CAPABILITY {service.number}
                    </span>
                    <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-brand-primary mb-6">
                      {service.title}
                    </h2>
                    <p className="text-brand-primary/70 text-sm md:text-base leading-relaxed font-light mb-8 max-w-xl">
                      {service.description}
                    </p>

                    {/* Technical Sub-Details Bullet Points */}
                    <div className="border-t border-brand-primary/10 pt-6">
                      <p className="font-mono text-[10px] tracking-wider text-brand-primary/40 uppercase mb-4 font-bold">
                        SPECIALIZED SCOPE:
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {service.details.map((detail) => (
                          <div key={detail} className="flex items-start gap-2.5 group/item">
                            <CheckCircle2 className="w-4 h-4 text-brand-primary/30 group-hover/item:text-brand-primary transition-colors mt-0.5 shrink-0" />
                            <span className="text-xs sm:text-sm text-brand-primary/80 group-hover/item:text-brand-primary transition-colors font-light">
                              {detail}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* 3. FINAL CTAs */}
      <section className="py-24 bg-brand-light border-t border-b border-brand-primary/5">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <ScrollReveal direction="up">
            <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-brand-primary mb-6">
              Seeking tailored capabilities?
            </h3>
            <p className="text-brand-primary/60 text-xs sm:text-sm leading-relaxed font-light mb-10 max-w-xl mx-auto">
              We design structured integrations and bespoke layouts to match complex, high-performance brand scopes perfectly. Let's draft your project strategy together.
            </p>
            <button
              onClick={() => onNavigate('contact')}
              className="px-8 py-4 bg-brand-primary text-brand-bg hover:bg-brand-dark text-xs font-mono font-bold tracking-wider transition-all duration-300 rounded-sm inline-flex items-center gap-1.5 cursor-pointer group"
            >
              <span>ENGAGE OUR STUDIO</span>
              <ArrowUpRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
