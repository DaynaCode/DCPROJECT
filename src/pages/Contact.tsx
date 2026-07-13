/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Send } from 'lucide-react';
import { ScrollReveal } from '../components/PageWrapper';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    projectType: 'Branding',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const projectTypes = ['Branding', 'UI/UX Design', 'Web Development', 'Creative Technology'] as const;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleTypeSelect = (type: string) => {
    setFormData((prev) => ({ ...prev, projectType: type }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill out all required fields.');
      return;
    }

    setIsSubmitting(true);

    // Simulate an elegant API posting process
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      // Reset form data
      setFormData({
        name: '',
        email: '',
        company: '',
        projectType: 'Branding',
        message: ''
      });
    }, 1800);
  };

  return (
    <div className="w-full bg-brand-bg text-brand-primary pt-24 md:pt-36 min-h-screen flex flex-col justify-between">
      {/* 1. HERO HEADER */}
      <section className="py-12 md:py-20 border-b border-brand-primary/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-4xl">
            <span className="font-mono text-xs tracking-widest text-brand-primary/50 uppercase block mb-4 font-bold">
              GET IN TOUCH
            </span>
            <h1 className="font-serif italic font-light text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-none text-brand-primary">
              Let's build something remarkable.
            </h1>
          </div>
        </div>
      </section>

      {/* 2. FORM & METADATA SECTION */}
      <section className="py-16 md:py-28 flex-1">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
            
            {/* Left side metadata / contacts */}
            <div className="lg:col-span-4 space-y-12">
              <ScrollReveal direction="right">
                <p className="font-mono text-[10px] tracking-widest text-brand-primary/40 uppercase mb-4 font-bold">
                  STUDIO CHANNELS
                </p>
                
                <div className="space-y-6">
                  <div>
                    <span className="font-mono text-[9px] text-brand-primary/40 block uppercase tracking-wider mb-1">GENERAL INQUIRIES</span>
                    <a
                      href="mailto:hello@aurastudio.design"
                      className="font-sans text-base font-semibold text-brand-primary hover:text-brand-gray transition-colors flex items-center gap-1 group"
                    >
                      <span>hello@aurastudio.design</span>
                      <ArrowUpRight className="w-4 h-4 text-brand-primary/30 group-hover:text-brand-primary transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </a>
                  </div>

                  <div>
                    <span className="font-mono text-[9px] text-brand-primary/40 block uppercase tracking-wider mb-1">CALL OUR OFFICERS</span>
                    <a
                      href="tel:+41445001212"
                      className="font-sans text-base font-semibold text-brand-primary hover:text-brand-gray transition-colors"
                    >
                      +41 44 500 1212
                    </a>
                  </div>

                  <div>
                    <span className="font-mono text-[9px] text-brand-primary/40 block uppercase tracking-wider mb-1">SWISS HEADQUARTERS</span>
                    <address className="font-sans text-sm text-brand-primary/85 leading-relaxed not-italic">
                      AURA Creative Studio AG<br />
                      Sihlquai 125, 8005 CH<br />
                      Zürich, Switzerland
                    </address>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="right" delay={0.1}>
                <p className="font-mono text-[10px] tracking-widest text-brand-primary/40 uppercase mb-4 font-bold pt-6 border-t border-brand-primary/10">
                  SOCIAL NETWORKS
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {['Instagram', 'Dribbble', 'LinkedIn', 'Twitter'].map((social) => (
                    <a
                      key={social}
                      href="#"
                      className="font-mono text-[11px] text-brand-primary/60 hover:text-brand-primary transition-colors flex items-center gap-0.5"
                    >
                      <span>{social.toUpperCase()}</span>
                      <ArrowUpRight className="w-3 h-3 text-brand-primary/30" />
                    </a>
                  ))}
                </div>
              </ScrollReveal>
            </div>

            {/* Right side form */}
            <div className="lg:col-span-8 bg-brand-light p-8 md:p-12 border border-brand-primary/5 rounded-sm relative overflow-hidden">
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -20 }}
                    onSubmit={handleSubmit}
                    className="space-y-8"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      {/* Name input */}
                      <div className="flex flex-col gap-2">
                        <label htmlFor="name" className="font-mono text-[10px] tracking-widest text-brand-primary/50 uppercase font-bold">
                          YOUR NAME *
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Evelyn Vanz"
                          className="font-sans text-sm bg-transparent border-b border-brand-primary/20 hover:border-brand-primary focus:border-brand-primary focus:outline-hidden py-2.5 transition-all"
                        />
                      </div>

                      {/* Email input */}
                      <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="font-mono text-[10px] tracking-widest text-brand-primary/50 uppercase font-bold">
                          EMAIL ADDRESS *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="evelyn@vanz.io"
                          className="font-sans text-sm bg-transparent border-b border-brand-primary/20 hover:border-brand-primary focus:border-brand-primary focus:outline-hidden py-2.5 transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      {/* Company */}
                      <div className="flex flex-col gap-2">
                        <label htmlFor="company" className="font-mono text-[10px] tracking-widest text-brand-primary/50 uppercase font-bold">
                          COMPANY NAME
                        </label>
                        <input
                          id="company"
                          name="company"
                          type="text"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="Vanz International"
                          className="font-sans text-sm bg-transparent border-b border-brand-primary/20 hover:border-brand-primary focus:border-brand-primary focus:outline-hidden py-2.5 transition-all"
                        />
                      </div>

                      {/* Project Type selection */}
                      <div className="flex flex-col gap-2">
                        <span className="font-mono text-[10px] tracking-widest text-brand-primary/50 uppercase font-bold mb-2">
                          PROJECT TYPE
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {projectTypes.map((type) => {
                            const isSelected = formData.projectType === type;
                            return (
                              <button
                                key={type}
                                type="button"
                                onClick={() => handleTypeSelect(type)}
                                className={`px-4 py-1.5 text-[10px] font-mono tracking-wider uppercase rounded-full border transition-all cursor-pointer h-9 flex items-center justify-center ${
                                  isSelected
                                    ? 'bg-brand-primary border-brand-primary text-white font-bold'
                                    : 'bg-transparent border-brand-primary/10 text-brand-primary/60 hover:border-brand-primary hover:text-brand-primary'
                                }`}
                              >
                                {type}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="message" className="font-mono text-[10px] tracking-widest text-brand-primary/50 uppercase font-bold">
                        PROJECT BRIEF / MESSAGE *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about the project goals, metrics, visual aesthetic, and schedule..."
                        className="font-sans text-sm bg-transparent border-b border-brand-primary/20 hover:border-brand-primary focus:border-brand-primary focus:outline-hidden py-2.5 transition-all resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-8 py-4 bg-brand-primary text-white hover:bg-brand-dark transition-colors duration-300 rounded-sm font-mono text-xs font-bold tracking-wider flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto"
                    >
                      {isSubmitting ? (
                        <>
                          <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin block" />
                          <span>TRANSMITTING...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          <span>SEND BRIEF</span>
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-card"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                    className="text-center py-12 flex flex-col items-center justify-center gap-6"
                  >
                    <div className="w-16 h-16 rounded-full bg-brand-primary text-white flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-brand-primary mb-2">
                        Brief Received Successfully
                      </h3>
                      <p className="text-brand-primary/60 text-xs sm:text-sm leading-relaxed max-w-sm mx-auto">
                        Your strategic details have been transmitted directly to our creative directors. We will contact you within 24 working hours.
                      </p>
                    </div>
                    <button
                      onClick={() => setIsSuccess(false)}
                      className="px-6 py-2.5 border border-brand-primary/15 hover:border-brand-primary text-brand-primary text-xs font-mono font-semibold tracking-wider transition-colors duration-300 rounded-sm cursor-pointer"
                    >
                      SEND ANOTHER BRIEF
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
