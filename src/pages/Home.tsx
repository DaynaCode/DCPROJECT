/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { PageId, Project } from '../types';
import { PROJECTS, SERVICES, PROCESS } from '../data';
import { ScrollReveal } from '../components/PageWrapper';
import HeroVisual from '../components/HeroVisual';

interface HomeProps {
  onNavigate: (page: PageId, projectId?: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const featuredProjects = PROJECTS.slice(0, 3);

  const handleProjectClick = (projectId: string) => {
    onNavigate('casestudy', projectId);
  };

  const handleScrollDown = () => {
    const introSection = document.getElementById('intro-section');
    if (introSection) {
      introSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full bg-brand-bg text-brand-primary">
      {/* 1. HERO SECTION */}
      <section className="relative w-full h-screen flex flex-col justify-end pb-12 md:pb-20 overflow-hidden">
        {/* Abstract Background Artwork */}
        <div className="absolute inset-0 z-0">
          <HeroVisual />
        </div>

        <div className="w-full max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="max-w-4xl">
            {/* Minimal Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="flex items-center gap-2 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-brand-primary" />
              <span className="font-mono text-xs tracking-widest uppercase font-semibold text-brand-primary/60">
                SWISS DIGITAL STUDIO
              </span>
            </motion.div>

            {/* Huge Headline */}
            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-none mb-8 text-brand-primary">
              <span className="block overflow-hidden py-1">
                <motion.span
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="block"
                >
                  We create digital
                </motion.span>
              </span>
              <span className="block overflow-hidden py-1 italic font-serif font-light text-brand-primary/90">
                <motion.span
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="block"
                >
                  experiences
                </motion.span>
              </span>
              <span className="block overflow-hidden py-1">
                <motion.span
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="block"
                >
                  that inspire.
                </motion.span>
              </span>
            </h1>

            {/* Supporting Text */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-base md:text-xl font-sans text-brand-primary/70 max-w-xl mb-10 leading-relaxed font-light"
            >
              A creative studio focused on branding, digital products and immersive web experiences.
            </motion.p>

            {/* Hero CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 sm:items-center"
            >
              <button
                onClick={() => onNavigate('contact')}
                className="px-8 py-4 bg-brand-primary text-brand-bg text-xs font-mono font-semibold tracking-wider hover:bg-brand-dark transition-colors duration-300 flex items-center justify-center gap-2 rounded-sm cursor-pointer"
              >
                <span>START A PROJECT</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('works')}
                className="px-8 py-4 border border-brand-primary/20 hover:border-brand-primary text-brand-primary text-xs font-mono font-semibold tracking-wider transition-colors duration-300 flex items-center justify-center gap-2 rounded-sm cursor-pointer"
              >
                <span>VIEW OUR WORK</span>
              </button>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          onClick={handleScrollDown}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-brand-primary/40 hover:text-brand-primary transition-colors cursor-pointer group hidden md:flex focus:outline-hidden"
        >
          <span className="font-mono text-[9px] tracking-widest uppercase">SCROLL</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          >
            <ArrowDown className="w-4 h-4 text-brand-primary" />
          </motion.div>
        </motion.button>
      </section>

      {/* 2. INTRO SECTION */}
      <section id="intro-section" className="py-24 md:py-36 border-t border-brand-primary/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
            <div className="lg:col-span-8">
              <ScrollReveal direction="up" delay={0.1}>
                <h2 className="font-display text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight text-brand-primary max-w-3xl">
                  We combine strategy, design and technology to build meaningful digital experiences that establish new industry standards.
                </h2>
              </ScrollReveal>
            </div>
            <div className="lg:col-span-4 lg:pt-4">
              <ScrollReveal direction="up" delay={0.2}>
                <p className="font-mono text-[10px] tracking-widest text-brand-primary/40 uppercase mb-4 font-bold">
                  ABOUT OUR STUDIO
                </p>
                <p className="text-brand-primary/60 text-sm md:text-base font-sans leading-relaxed font-light mb-6">
                  Founded with the desire to bridge pristine Swiss typography and absolute digital engineering. We build cohesive visual ecosystems across screens, materials, and installations.
                </p>
                <button
                  onClick={() => onNavigate('about')}
                  className="font-mono text-xs font-semibold tracking-wider text-brand-primary hover:text-brand-gray transition-colors flex items-center gap-1 cursor-pointer group"
                >
                  <span>READ OUR STORY</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED PROJECTS */}
      <section className="py-24 md:py-36 bg-brand-light border-t border-b border-brand-primary/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16 md:mb-24">
            <ScrollReveal direction="right">
              <div>
                <p className="font-mono text-[10px] tracking-widest text-brand-primary/40 uppercase mb-4 font-bold">
                  PORTFOLIO SHOWCASE
                </p>
                <h3 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-brand-primary">
                  Featured Projects
                </h3>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="left">
              <button
                onClick={() => onNavigate('works')}
                className="px-6 py-3 border border-brand-primary/10 hover:border-brand-primary text-brand-primary text-xs font-mono font-semibold tracking-wider transition-colors duration-300 rounded-sm cursor-pointer"
              >
                EXPLORE ALL WORKS
              </button>
            </ScrollReveal>
          </div>

          {/* Project List */}
          <div className="space-y-24 md:space-y-40">
            {featuredProjects.map((project, index) => {
              const isEven = index % 2 === 0;
              return (
                <ScrollReveal key={project.id} direction="up" delay={0.1}>
                  <div
                    onClick={() => handleProjectClick(project.id)}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center group cursor-pointer"
                  >
                    {/* Project Image Panel */}
                    <div className={`lg:col-span-8 ${isEven ? 'lg:order-1' : 'lg:order-2'} overflow-hidden relative aspect-4/3 rounded-sm`}>
                      <motion.div
                        whileHover={{ scale: 1.03 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="w-full h-full"
                      >
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
                          referrerPolicy="no-referrer"
                        />
                      </motion.div>
                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-brand-dark/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    </div>

                    {/* Project Metadata */}
                    <div className={`lg:col-span-4 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                      <div className="flex items-center justify-between mb-4 pb-2 border-b border-brand-primary/10">
                        <span className="font-mono text-xs text-brand-primary/50 uppercase tracking-widest">{project.category}</span>
                        <span className="font-mono text-xs text-brand-primary/50">{project.year}</span>
                      </div>
                      <h4 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-brand-primary mb-4 group-hover:translate-x-2 transition-transform duration-500 flex items-center justify-between">
                        <span>{project.title}</span>
                        <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                      </h4>
                      <p className="text-brand-primary/60 text-sm leading-relaxed mb-6 font-light">
                        {project.description}
                      </p>
                      <span className="font-mono text-[10px] tracking-wider text-brand-primary/80 group-hover:text-brand-primary font-bold border-b border-brand-primary pb-0.5 transition-colors">
                        VIEW CASE STUDY
                      </span>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. SERVICES SECTION */}
      <section className="py-24 md:py-36 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Header */}
          <div className="max-w-2xl mb-16 md:mb-24">
            <ScrollReveal direction="up">
              <p className="font-mono text-[10px] tracking-widest text-brand-primary/40 uppercase mb-4 font-bold">
                OUR EXPERTISE
              </p>
              <h3 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-brand-primary mb-6">
                Core Capabilities
              </h3>
              <p className="text-brand-primary/60 text-sm md:text-base leading-relaxed font-light">
                We craft beautiful architectural layouts, design systems, and fast code structures that amplify value.
              </p>
            </ScrollReveal>
          </div>

          {/* Grid Blocks */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service, idx) => (
              <ScrollReveal key={service.number} direction="up" delay={idx * 0.1}>
                <div
                  onClick={() => onNavigate('services')}
                  className="p-8 border border-brand-primary/10 hover:border-brand-primary rounded-sm h-full flex flex-col justify-between group cursor-pointer transition-all duration-500 hover:bg-brand-light"
                >
                  <div>
                    <span className="font-mono text-xs text-brand-primary/30 block mb-6 font-bold">{service.number}</span>
                    <h4 className="font-display text-lg md:text-xl font-bold tracking-tight text-brand-primary mb-4">
                      {service.title}
                    </h4>
                    <p className="text-brand-primary/60 text-xs md:text-sm leading-relaxed mb-6 font-light">
                      {service.description}
                    </p>
                  </div>
                  <span className="font-mono text-[10px] tracking-wider text-brand-primary/40 group-hover:text-brand-primary font-bold flex items-center gap-1 mt-4 transition-colors">
                    <span>EXPLORE SERVICES</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PROCESS SECTION */}
      <section className="py-24 md:py-36 bg-brand-light border-t border-b border-brand-primary/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
            {/* Left Column Static Header */}
            <div className="lg:col-span-4 sticky top-32">
              <ScrollReveal direction="right">
                <p className="font-mono text-[10px] tracking-widest text-brand-primary/40 uppercase mb-4 font-bold">
                  PROJECT WORKFLOW
                </p>
                <h3 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-brand-primary mb-6">
                  Our Process
                </h3>
                <p className="text-brand-primary/60 text-sm leading-relaxed font-light mb-8">
                  A transparent, meticulous layout timeline focused on strategic alignments and pristine digital delivery.
                </p>
              </ScrollReveal>
            </div>

            {/* Right Column Process List */}
            <div className="lg:col-span-8 space-y-12">
              {PROCESS.map((step, idx) => (
                <ScrollReveal key={step.number} direction="up" delay={idx * 0.1}>
                  <div className="flex gap-6 md:gap-10 border-b border-brand-primary/10 pb-8 group">
                    <span className="font-mono text-sm font-bold text-brand-primary/30 mt-1">{step.number}</span>
                    <div>
                      <h4 className="font-display text-xl font-bold tracking-tight text-brand-primary mb-3 group-hover:translate-x-1 transition-transform duration-300">
                        {step.title}
                      </h4>
                      <p className="text-brand-primary/60 text-xs sm:text-sm leading-relaxed font-light">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIAL SECTION */}
      <section className="py-24 md:py-36 bg-brand-bg relative overflow-hidden">
        {/* Subtle radial glow background */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-light/40 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10 text-center">
          <ScrollReveal direction="up">
            <span className="font-mono text-[10px] tracking-widest text-brand-primary/40 uppercase mb-6 block font-bold">
              STUDIO PHILOSOPHY
            </span>
            <blockquote className="font-serif italic font-light text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight leading-snug text-brand-primary mb-8">
              "Great design creates emotions before it creates interactions."
            </blockquote>
            <cite className="font-mono text-xs tracking-widest text-brand-primary/60 uppercase not-italic font-bold">
              - Evelyn Vanz / Creative Director
            </cite>
          </ScrollReveal>
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section className="py-28 md:py-40 bg-brand-dark text-white relative overflow-hidden">
        {/* Visual Noise Pattern Overlay */}
        <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />

        <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10 text-center">
          <ScrollReveal direction="up">
            <span className="font-mono text-[10px] tracking-widest text-white/40 uppercase mb-6 block font-bold">
              LET'S COLLABORATE
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight leading-none mb-10 text-white">
              Have a project<br />in mind?
            </h2>
            <button
              onClick={() => onNavigate('contact')}
              className="px-10 py-5 bg-white text-brand-dark hover:bg-brand-light text-xs font-mono font-bold tracking-wider transition-all duration-300 rounded-sm inline-flex items-center gap-2 cursor-pointer group shadow-lg"
            >
              <span>LET'S WORK TOGETHER</span>
              <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
