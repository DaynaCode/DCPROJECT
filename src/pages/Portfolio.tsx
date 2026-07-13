/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PageId, Project } from '../types';
import { PROJECTS } from '../data';
import { ScrollReveal } from '../components/PageWrapper';

interface PortfolioProps {
  onNavigate: (page: PageId, projectId?: string) => void;
}

type FilterType = 'All' | 'Branding' | 'Web' | 'Digital Products';

export default function Portfolio({ onNavigate }: PortfolioProps) {
  const [activeFilter, setActiveFilter] = useState<FilterType>('All');

  const filters: FilterType[] = ['All', 'Branding', 'Web', 'Digital Products'];

  const filteredProjects = PROJECTS.filter((project) => {
    if (activeFilter === 'All') return true;
    return project.category.toLowerCase() === activeFilter.toLowerCase();
  });

  return (
    <div className="w-full bg-brand-bg text-brand-primary pt-24 md:pt-36">
      {/* 1. HERO HEADER */}
      <section className="py-16 md:py-24 border-b border-brand-primary/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-4xl">
            <span className="font-mono text-xs tracking-widest text-brand-primary/50 uppercase block mb-4 font-bold">
              STUDIO PORTFOLIO
            </span>
            <h1 className="font-serif italic font-light text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-none text-brand-primary">
              Selected works defining visual standards.
            </h1>
          </div>
        </div>
      </section>

      {/* 2. CATEGORY FILTERS */}
      <section className="py-8 md:py-12 border-b border-brand-primary/5 sticky top-16 md:top-20 z-20 bg-brand-bg/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-wrap items-center gap-1.5 md:gap-3">
            {filters.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative px-5 py-2.5 text-xs font-mono font-semibold tracking-wider uppercase transition-colors duration-300 rounded-full focus:outline-hidden cursor-pointer h-11 flex items-center justify-center ${
                    isActive ? 'text-white' : 'text-brand-primary/60 hover:text-brand-primary'
                  }`}
                >
                  <span className="z-10">{filter}</span>
                  {isActive && (
                    <motion.span
                      layoutId="portfolio-filter-pill"
                      className="absolute inset-0 bg-brand-primary rounded-full -z-0"
                      transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. PORTFOLIO GRID */}
      <section className="py-16 md:py-28">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 items-start"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => {
                // Introduce structural offsets to mimic luxury Awwwards masonry layout
                const isEven = idx % 2 === 0;
                const offsetClass = !isEven ? 'md:mt-16 lg:mt-24' : '';

                return (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className={`group cursor-pointer ${offsetClass}`}
                    onClick={() => onNavigate('casestudy', project.id)}
                  >
                    {/* Project Image Wrapper */}
                    <div className="aspect-4/3 overflow-hidden rounded-sm relative mb-6">
                      <motion.div
                        whileHover={{ scale: 1.025 }}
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
                      
                      {/* Smooth black overlay with text reveal */}
                      <div className="absolute inset-0 bg-brand-dark/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                        <div className="w-12 h-12 rounded-full bg-white text-brand-dark flex items-center justify-center transform scale-75 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all duration-500 shadow-lg">
                          <ArrowUpRight className="w-5 h-5" />
                        </div>
                      </div>
                    </div>

                    {/* Metadata */}
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-brand-primary group-hover:translate-x-1.5 transition-transform duration-500 mb-1.5">
                          {project.title}
                        </h3>
                        <p className="font-mono text-[10px] tracking-widest text-brand-primary/40 uppercase font-bold">
                          {project.category} — {project.client}
                        </p>
                      </div>
                      <span className="font-mono text-sm text-brand-primary/30 mt-1">
                        {project.year}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-brand-primary/50 text-sm font-mono">NO PROJECTS FOUND IN THIS CATEGORY.</p>
            </div>
          )}
        </div>
      </section>

      {/* 4. FINAL CALL TO ACTION */}
      <section className="py-24 bg-brand-dark text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-3xl mx-auto px-6 relative z-10">
          <ScrollReveal direction="up">
            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight mb-8 text-white">
              Inspired by our visual works?
            </h2>
            <button
              onClick={() => onNavigate('contact')}
              className="px-8 py-4 bg-white text-brand-dark hover:bg-brand-light text-xs font-mono font-bold tracking-wider transition-all duration-300 rounded-sm inline-flex items-center gap-1.5 cursor-pointer group"
            >
              <span>DISCUS YOUR PROJECT</span>
              <ArrowUpRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
