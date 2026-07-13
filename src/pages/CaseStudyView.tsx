/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowLeft, ArrowUpRight, ArrowRight } from 'lucide-react';
import { PageId } from '../types';
import { PROJECTS } from '../data';
import { ScrollReveal } from '../components/PageWrapper';

interface CaseStudyViewProps {
  projectId: string;
  onNavigate: (page: PageId, projectId?: string) => void;
}

export default function CaseStudyView({ projectId, onNavigate }: CaseStudyViewProps) {
  // Find case study, or fall back to the first project to prevent any blank states
  const project = PROJECTS.find((p) => p.id === projectId) || PROJECTS[0];

  const currentIndex = PROJECTS.findIndex((p) => p.id === project.id);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  const handleNextProject = () => {
    onNavigate('casestudy', nextProject.id);
  };

  return (
    <div className="w-full bg-brand-bg text-brand-primary pt-24 md:pt-36">
      {/* 1. HEADER HERO */}
      <section className="pb-12 md:pb-20 border-b border-brand-primary/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Back Button */}
          <button
            onClick={() => onNavigate('works')}
            className="flex items-center gap-2 font-mono text-xs text-brand-primary/50 hover:text-brand-primary transition-colors cursor-pointer mb-10 group focus:outline-hidden"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>BACK TO ALL WORKS</span>
          </button>

          {/* Core Title */}
          <span className="font-mono text-xs tracking-widest text-brand-primary/50 uppercase block mb-4 font-bold">
            CASE STUDY — {project.category}
          </span>
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tighter leading-none text-brand-primary mb-12 max-w-5xl">
            {project.title}
          </h1>

          {/* Project Specs Matrix */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-brand-primary/10">
            <div>
              <p className="font-mono text-[9px] tracking-widest text-brand-primary/40 uppercase mb-2 font-bold">CLIENT</p>
              <p className="font-sans text-sm md:text-base font-semibold text-brand-primary">{project.client}</p>
            </div>
            <div>
              <p className="font-mono text-[9px] tracking-widest text-brand-primary/40 uppercase mb-2 font-bold">YEAR</p>
              <p className="font-sans text-sm md:text-base font-semibold text-brand-primary">{project.year}</p>
            </div>
            <div>
              <p className="font-mono text-[9px] tracking-widest text-brand-primary/40 uppercase mb-2 font-bold">CATEGORY</p>
              <p className="font-sans text-sm md:text-base font-semibold text-brand-primary">{project.category}</p>
            </div>
            <div>
              <p className="font-mono text-[9px] tracking-widest text-brand-primary/40 uppercase mb-2 font-bold">CORE SERVICES</p>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {project.tags.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[9px] bg-brand-light text-brand-primary px-2.5 py-1 border border-brand-primary/5 rounded-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FULL SCREEN HERO HERO */}
      <section className="relative aspect-16/9 w-full overflow-hidden max-w-7xl mx-auto md:my-12 px-6 md:px-12">
        <div className="w-full h-full overflow-hidden rounded-sm relative">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover grayscale-xs"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-dark/5" />
        </div>
      </section>

      {/* 3. CHALLENGE & APPROACH SPLIT */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
            {/* Challenge */}
            <div className="lg:col-span-6">
              <ScrollReveal direction="right">
                <span className="font-mono text-[10px] tracking-widest text-brand-primary/40 uppercase mb-4 block font-bold">
                  THE CHALLENGE
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-brand-primary mb-6">
                  Reimagining Value Foundations
                </h2>
                <p className="text-brand-primary/70 text-sm sm:text-base leading-relaxed font-light">
                  {project.challenge}
                </p>
              </ScrollReveal>
            </div>

            {/* Approach */}
            <div className="lg:col-span-6">
              <ScrollReveal direction="left" delay={0.1}>
                <span className="font-mono text-[10px] tracking-widest text-brand-primary/40 uppercase mb-4 block font-bold">
                  OUR STRATEGY
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-brand-primary mb-6">
                  Architectural Restraint
                </h2>
                <p className="text-brand-primary/70 text-sm sm:text-base leading-relaxed font-light">
                  {project.approach}
                </p>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PERFORMANCE METRICS GRID */}
      <section className="py-16 md:py-24 bg-brand-light border-t border-b border-brand-primary/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl mb-12">
            <ScrollReveal direction="up">
              <p className="font-mono text-[10px] tracking-widest text-brand-primary/40 uppercase mb-3 font-bold">
                METRICS SUMMARY
              </p>
              <h3 className="font-display text-2xl md:text-4xl font-bold tracking-tight text-brand-primary">
                Core Performance Outcomes
              </h3>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {project.metrics.map((metric, idx) => (
              <ScrollReveal key={metric.label} direction="up" delay={idx * 0.1}>
                <div className="p-8 border border-brand-primary/10 rounded-sm bg-brand-bg group hover:border-brand-primary transition-colors duration-500">
                  <span className="font-mono text-[10px] tracking-widest text-brand-primary/40 uppercase block mb-4 font-bold">
                    {metric.label}
                  </span>
                  <span className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-brand-primary group-hover:scale-105 transition-transform block">
                    {metric.value}
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. DETAILED DESIGN PROCESS */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl mb-16 md:mb-24">
            <ScrollReveal direction="up">
              <p className="font-mono text-[10px] tracking-widest text-brand-primary/40 uppercase mb-4 font-bold">
                SYSTEM DESIGN
              </p>
              <h3 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-brand-primary">
                The Construction Steps
              </h3>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {project.processSteps.map((step, idx) => (
              <ScrollReveal key={step.title} direction="up" delay={idx * 0.1}>
                <div className="p-8 border border-brand-primary/10 rounded-sm h-full flex flex-col justify-between group hover:border-brand-primary transition-colors duration-500">
                  <div>
                    <span className="font-mono text-xs text-brand-primary/30 block mb-6 font-bold">PHASE 0{idx + 1}</span>
                    <h4 className="font-display text-lg sm:text-xl font-bold tracking-tight text-brand-primary mb-4">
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
      </section>

      {/* 6. EDITORIAL PORTFOLIO GALLERY */}
      <section className="py-12 md:py-20 bg-brand-light border-t border-b border-brand-primary/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl mb-12">
            <ScrollReveal direction="up">
              <p className="font-mono text-[10px] tracking-widest text-brand-primary/40 uppercase mb-3 font-bold">
                EXHIBIT PORTFOLIO
              </p>
              <h3 className="font-display text-2xl md:text-4xl font-bold tracking-tight text-brand-primary">
                Aura Art Gallery
              </h3>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {project.gallery.slice(1).map((image, idx) => (
              <ScrollReveal key={idx} direction="up" delay={idx * 0.1}>
                <div className="aspect-4/3 overflow-hidden rounded-sm relative group">
                  <img
                    src={image}
                    alt={`${project.title} Gallery element ${idx + 1}`}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-[1.025]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-brand-dark/5" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. NEXT CASE STUDY SECTOR */}
      <section
        onClick={handleNextProject}
        className="py-24 md:py-36 bg-brand-dark text-white cursor-pointer group relative overflow-hidden text-center"
      >
        <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <span className="font-mono text-[10px] tracking-widest text-white/40 uppercase mb-4 block font-bold">
            UP NEXT
          </span>
          <h2 className="font-display text-3xl sm:text-5xl md:text-7xl font-bold tracking-tight mb-8 text-white/50 group-hover:text-white transition-colors duration-500">
            {nextProject.title}
          </h2>
          <span className="font-mono text-xs font-semibold tracking-wider text-white border-b border-white pb-0.5 inline-flex items-center gap-1.5">
            <span>NEXT CASE STUDY</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform duration-500" />
          </span>
        </div>
      </section>
    </div>
  );
}
