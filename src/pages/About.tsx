/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PageId } from '../types';
import { TEAM, TIMELINE } from '../data';
import { ScrollReveal } from '../components/PageWrapper';

interface AboutProps {
  onNavigate: (page: PageId) => void;
}

export default function About({ onNavigate }: AboutProps) {
  const values = [
    {
      title: 'Creativity',
      description: 'We reject the generic. We believe that distinct visual artistry paired with meticulous layout is the highest value a brand can hold.'
    },
    {
      title: 'Innovation',
      description: 'We experiment at the absolute fringe of technology. We engineer WebGL layouts and interactive models that redefine physical and digital borders.'
    },
    {
      title: 'Quality',
      description: 'We operate under severe standards of craft. Sub-second performance, bulletproof layouts, and type tracking are never compromised.'
    }
  ];

  return (
    <div className="w-full bg-brand-bg text-brand-primary pt-24 md:pt-36">
      {/* 1. HERO SECTION */}
      <section className="py-16 md:py-24 border-b border-brand-primary/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-4xl">
            <span className="font-mono text-xs tracking-widest text-brand-primary/50 uppercase block mb-4 font-bold">
              THE STUDIO NARRATIVE
            </span>
            <h1 className="font-serif italic font-light text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-none text-brand-primary">
              We are a creative studio building digital futures.
            </h1>
          </div>
        </div>
      </section>

      {/* 2. OUR STORY SECTION */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
            <div className="lg:col-span-5">
              <ScrollReveal direction="right">
                <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-brand-primary">
                  Our Story
                </h2>
              </ScrollReveal>
            </div>
            <div className="lg:col-span-7 space-y-6">
              <ScrollReveal direction="left" delay={0.1}>
                <p className="text-brand-primary/80 text-base md:text-lg font-sans leading-relaxed font-light">
                  AURA emerged from a shared visual vision: that the digital world deserved the same spatial restraint, typographic precision, and structural rigor found in high-end Swiss print design.
                </p>
              </ScrollReveal>
              <ScrollReveal direction="left" delay={0.2}>
                <p className="text-brand-primary/60 text-sm md:text-base font-sans leading-relaxed font-light">
                  Over the years, we have transitioned from a boutique design bureau to an international hybrid studio, integrating advanced interactive technology and high-performance frontend engineering. We partner with progressive global clients to develop brand identities, mobile applications, interactive WebGL showcases, and physical exhibition structures.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TIMELINE SECTION */}
      <section className="py-20 md:py-32 bg-brand-light border-t border-b border-brand-primary/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl mb-16 md:mb-24">
            <ScrollReveal direction="up">
              <p className="font-mono text-[10px] tracking-widest text-brand-primary/40 uppercase mb-4 font-bold">
                OUR MILESTONES
              </p>
              <h3 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-brand-primary">
                Chronicle & Growth
              </h3>
            </ScrollReveal>
          </div>

          <div className="relative border-l border-brand-primary/10 ml-4 md:ml-32 pl-8 md:pl-16 space-y-16 py-4">
            {TIMELINE.map((event, idx) => (
              <ScrollReveal key={event.year} direction="up" delay={idx * 0.1}>
                <div className="relative group">
                  {/* Floating Year Bubble */}
                  <span className="absolute -left-16 md:-left-48 top-0 font-display text-2xl md:text-3xl font-extrabold tracking-tight text-brand-primary group-hover:scale-105 transition-transform block">
                    {event.year}
                  </span>
                  {/* Small circle indicator on line */}
                  <div className="absolute -left-[37px] md:-left-[73px] top-2.5 w-4 h-4 rounded-full bg-brand-bg border border-brand-primary/30 group-hover:bg-brand-primary group-hover:border-brand-primary transition-all duration-300" />
                  
                  <div className="max-w-2xl">
                    <h4 className="font-display text-lg md:text-xl font-bold tracking-tight text-brand-primary mb-2">
                      {event.title}
                    </h4>
                    <p className="text-brand-primary/60 text-xs md:text-sm leading-relaxed font-light">
                      {event.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TEAM SECTION */}
      <section className="py-20 md:py-32 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl mb-16 md:mb-24">
            <ScrollReveal direction="up">
              <p className="font-mono text-[10px] tracking-widest text-brand-primary/40 uppercase mb-4 font-bold">
                THE SQUAD
              </p>
              <h3 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-brand-primary">
                The Creative Team
              </h3>
            </ScrollReveal>
          </div>

          {/* Portrait Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM.map((member, idx) => (
              <ScrollReveal key={member.id} direction="up" delay={idx * 0.1}>
                <div className="group cursor-pointer">
                  {/* Aspect Portrait Wrapper */}
                  <div className="aspect-[3/4] overflow-hidden mb-4 rounded-sm relative">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[1200ms] group-hover:scale-[1.03]"
                      referrerPolicy="no-referrer"
                    />
                    {/* Shadow Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/15 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                  <h4 className="font-display text-base md:text-lg font-bold tracking-tight text-brand-primary">
                    {member.name}
                  </h4>
                  <p className="font-mono text-[10px] tracking-wider text-brand-primary/50 uppercase mt-1">
                    {member.role}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. VALUES SECTION */}
      <section className="py-20 md:py-32 bg-brand-light border-t border-b border-brand-primary/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl mb-16 md:mb-24">
            <ScrollReveal direction="up">
              <p className="font-mono text-[10px] tracking-widest text-brand-primary/40 uppercase mb-4 font-bold">
                CORE BELIEFS
              </p>
              <h3 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-brand-primary">
                Our Values
              </h3>
            </ScrollReveal>
          </div>

          {/* Grid of Values */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {values.map((val, idx) => (
              <ScrollReveal key={val.title} direction="up" delay={idx * 0.1}>
                <div className="border-t border-brand-primary/10 pt-8 group">
                  <span className="font-serif italic font-light text-4xl text-brand-primary/20 block mb-6 group-hover:text-brand-primary transition-colors duration-500">
                    {val.title}
                  </span>
                  <p className="text-brand-primary/70 text-xs sm:text-sm leading-relaxed font-light">
                    {val.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-brand-dark text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-3xl mx-auto px-6 relative z-10">
          <ScrollReveal direction="up">
            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight mb-8 text-white">
              Ready to construct standard-defining work?
            </h2>
            <button
              onClick={() => onNavigate('contact')}
              className="px-8 py-4 bg-white text-brand-dark hover:bg-brand-light text-xs font-mono font-bold tracking-wider transition-all duration-300 rounded-sm inline-flex items-center gap-1.5 cursor-pointer group"
            >
              <span>LET'S START A PROJECT</span>
              <ArrowUpRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
