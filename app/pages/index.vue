<script setup lang="ts">
import { ArrowUpRight, ArrowDown } from 'lucide-vue-next';

const { t } = useI18n();
const localePath = useLocalePath();
const { services, process: processSteps, projects } = useSiteData();

const featuredProjects = computed(() => projects.value.slice(0, 3));

useSeoMeta({
  title: () => t('seo.home.title'),
  description: () => t('seo.home.description'),
  ogTitle: () => t('seo.home.title'),
  ogDescription: () => t('seo.home.description'),
  ogType: 'website',
  twitterCard: 'summary_large_image',
});

function handleScrollDown() {
  document.getElementById('intro-section')?.scrollIntoView({ behavior: 'smooth' });
}
</script>

<template>
  <div class="w-full bg-brand-bg text-brand-primary">
    <!-- 1. HERO SECTION -->
    <section class="relative w-full h-screen flex flex-col justify-end pb-12 md:pb-20 overflow-hidden">
      <div class="absolute inset-0 z-0">
        <HeroVisual />
      </div>

      <div class="w-full max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div class="max-w-4xl">
          <div class="flex items-center gap-2 mb-6">
            <span class="w-2 h-2 rounded-full bg-brand-primary" />
            <span class="font-mono text-xs tracking-widest uppercase font-semibold text-brand-primary/60">
              {{ t('home.badge') }}
            </span>
          </div>

          <h1 class="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-none mb-8 text-brand-primary">
            <span class="block overflow-hidden py-1">{{ t('home.headline1') }}</span>
            <span class="block overflow-hidden py-1 italic font-serif font-light text-brand-primary/90">{{ t('home.headline2') }}</span>
            <span class="block overflow-hidden py-1">{{ t('home.headline3') }}</span>
          </h1>

          <p class="text-base md:text-xl font-sans text-brand-primary/70 max-w-xl mb-10 leading-relaxed font-light">
            {{ t('home.subtitle') }}
          </p>

          <div class="flex flex-col sm:flex-row gap-4 sm:items-center">
            <NuxtLink
              :to="localePath('contact')"
              class="px-8 py-4 bg-brand-primary text-brand-bg text-xs font-mono font-semibold tracking-wider hover:bg-brand-dark transition-colors duration-300 flex items-center justify-center gap-2 rounded-sm cursor-pointer"
            >
              <span>{{ t('home.ctaStart') }}</span>
              <ArrowUpRight class="w-4 h-4" />
            </NuxtLink>
            <NuxtLink
              :to="localePath('works')"
              class="px-8 py-4 border border-brand-primary/20 hover:border-brand-primary text-brand-primary text-xs font-mono font-semibold tracking-wider transition-colors duration-300 flex items-center justify-center gap-2 rounded-sm cursor-pointer"
            >
              <span>{{ t('home.ctaWork') }}</span>
            </NuxtLink>
          </div>
        </div>
      </div>

      <button
        type="button"
        class="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10 flex-col items-center gap-2 text-brand-primary/40 hover:text-brand-primary transition-colors cursor-pointer group hidden md:flex focus:outline-hidden"
        @click="handleScrollDown"
      >
        <span class="font-mono text-[9px] tracking-widest uppercase">{{ t('home.scroll') }}</span>
        <ArrowDown class="w-4 h-4 text-brand-primary animate-bounce" />
      </button>
    </section>

    <!-- 2. INTRO SECTION -->
    <section id="intro-section" class="py-24 md:py-36 border-t border-brand-primary/5">
      <div class="max-w-7xl mx-auto px-6 md:px-12">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
          <div class="lg:col-span-8">
            <ScrollReveal direction="up" :delay="0.1">
              <h2 class="font-display text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight text-brand-primary max-w-3xl">
                {{ t('home.introHeading') }}
              </h2>
            </ScrollReveal>
          </div>
          <div class="lg:col-span-4 lg:pt-4">
            <ScrollReveal direction="up" :delay="0.2">
              <p class="font-mono text-[10px] tracking-widest text-brand-primary/40 uppercase mb-4 font-bold">
                {{ t('home.aboutLabel') }}
              </p>
              <p class="text-brand-primary/60 text-sm md:text-base font-sans leading-relaxed font-light mb-6">
                {{ t('home.aboutText') }}
              </p>
              <NuxtLink
                :to="localePath('about')"
                class="font-mono text-xs font-semibold tracking-wider text-brand-primary hover:text-brand-gray transition-colors flex items-center gap-1 cursor-pointer group"
              >
                <span>{{ t('home.readStory') }}</span>
                <ArrowUpRight class="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </NuxtLink>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. FEATURED PROJECTS -->
    <section class="py-24 md:py-36 bg-brand-light border-t border-b border-brand-primary/5">
      <div class="max-w-7xl mx-auto px-6 md:px-12">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16 md:mb-24">
          <ScrollReveal direction="right">
            <div>
              <p class="font-mono text-[10px] tracking-widest text-brand-primary/40 uppercase mb-4 font-bold">
                {{ t('home.portfolioLabel') }}
              </p>
              <h3 class="font-display text-3xl md:text-5xl font-bold tracking-tight text-brand-primary">
                {{ t('home.portfolioHeading') }}
              </h3>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="left">
            <NuxtLink
              :to="localePath('works')"
              class="px-6 py-3 border border-brand-primary/10 hover:border-brand-primary text-brand-primary text-xs font-mono font-semibold tracking-wider transition-colors duration-300 rounded-sm cursor-pointer inline-block"
            >
              {{ t('home.exploreWorks') }}
            </NuxtLink>
          </ScrollReveal>
        </div>

        <div class="space-y-24 md:space-y-40">
          <ScrollReveal
            v-for="(project, index) in featuredProjects"
            :key="project.id"
            direction="up"
            :delay="0.1"
          >
            <NuxtLink
              :to="localePath({ name: 'works-slug', params: { slug: project.id } })"
              class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center group cursor-pointer"
            >
              <div
                class="overflow-hidden relative aspect-4/3 rounded-sm lg:col-span-8"
                :class="index % 2 === 0 ? 'lg:order-1' : 'lg:order-2'"
              >
                <img
                  :src="project.image"
                  :alt="project.title"
                  class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                  referrerpolicy="no-referrer"
                  loading="lazy"
                />
                <div class="absolute inset-0 bg-brand-dark/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>

              <div class="lg:col-span-4" :class="index % 2 === 0 ? 'lg:order-2' : 'lg:order-1'">
                <div class="flex items-center justify-between mb-4 pb-2 border-b border-brand-primary/10">
                  <span class="font-mono text-xs text-brand-primary/50 uppercase tracking-widest">{{ project.category }}</span>
                  <span class="font-mono text-xs text-brand-primary/50">{{ project.year }}</span>
                </div>
                <h4 class="font-display text-2xl md:text-3xl font-bold tracking-tight text-brand-primary mb-4 group-hover:translate-x-2 transition-transform duration-500 flex items-center justify-between">
                  <span>{{ project.title }}</span>
                  <ArrowUpRight class="w-5 h-5 opacity-0 group-hover:opacity-100 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </h4>
                <p class="text-brand-primary/60 text-sm leading-relaxed mb-6 font-light">
                  {{ project.description }}
                </p>
                <span class="font-mono text-[10px] tracking-wider text-brand-primary/80 group-hover:text-brand-primary font-bold border-b border-brand-primary pb-0.5 transition-colors">
                  {{ t('common.viewCaseStudy') }}
                </span>
              </div>
            </NuxtLink>
          </ScrollReveal>
        </div>
      </div>
    </section>

    <!-- 4. SERVICES SECTION -->
    <section class="py-24 md:py-36 bg-brand-bg">
      <div class="max-w-7xl mx-auto px-6 md:px-12">
        <div class="max-w-2xl mb-16 md:mb-24">
          <ScrollReveal direction="up">
            <p class="font-mono text-[10px] tracking-widest text-brand-primary/40 uppercase mb-4 font-bold">
              {{ t('home.expertiseLabel') }}
            </p>
            <h3 class="font-display text-3xl md:text-5xl font-bold tracking-tight text-brand-primary mb-6">
              {{ t('home.expertiseHeading') }}
            </h3>
            <p class="text-brand-primary/60 text-sm md:text-base leading-relaxed font-light">
              {{ t('home.expertiseText') }}
            </p>
          </ScrollReveal>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <ScrollReveal v-for="(service, idx) in services" :key="service.number" direction="up" :delay="idx * 0.1">
            <NuxtLink
              :to="localePath('services')"
              class="p-8 border border-brand-primary/10 hover:border-brand-primary rounded-sm h-full flex flex-col justify-between group cursor-pointer transition-all duration-500 hover:bg-brand-light"
            >
              <div>
                <span class="font-mono text-xs text-brand-primary/30 block mb-6 font-bold">{{ service.number }}</span>
                <h4 class="font-display text-lg md:text-xl font-bold tracking-tight text-brand-primary mb-4">
                  {{ service.title }}
                </h4>
                <p class="text-brand-primary/60 text-xs md:text-sm leading-relaxed mb-6 font-light">
                  {{ service.description }}
                </p>
              </div>
              <span class="font-mono text-[10px] tracking-wider text-brand-primary/40 group-hover:text-brand-primary font-bold flex items-center gap-1 mt-4 transition-colors">
                <span>{{ t('common.exploreServices') }}</span>
                <ArrowUpRight class="w-3.5 h-3.5" />
              </span>
            </NuxtLink>
          </ScrollReveal>
        </div>
      </div>
    </section>

    <!-- 5. PROCESS SECTION -->
    <section class="py-24 md:py-36 bg-brand-light border-t border-b border-brand-primary/5">
      <div class="max-w-7xl mx-auto px-6 md:px-12">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
          <div class="lg:col-span-4 sticky top-32">
            <ScrollReveal direction="right">
              <p class="font-mono text-[10px] tracking-widest text-brand-primary/40 uppercase mb-4 font-bold">
                {{ t('home.processLabel') }}
              </p>
              <h3 class="font-display text-3xl md:text-5xl font-bold tracking-tight text-brand-primary mb-6">
                {{ t('home.processHeading') }}
              </h3>
              <p class="text-brand-primary/60 text-sm leading-relaxed font-light mb-8">
                {{ t('home.processText') }}
              </p>
            </ScrollReveal>
          </div>

          <div class="lg:col-span-8 space-y-12">
            <ScrollReveal v-for="(step, idx) in processSteps" :key="step.number" direction="up" :delay="idx * 0.1">
              <div class="flex gap-6 md:gap-10 border-b border-brand-primary/10 pb-8 group">
                <span class="font-mono text-sm font-bold text-brand-primary/30 mt-1">{{ step.number }}</span>
                <div>
                  <h4 class="font-display text-xl font-bold tracking-tight text-brand-primary mb-3 group-hover:translate-x-1 transition-transform duration-300">
                    {{ step.title }}
                  </h4>
                  <p class="text-brand-primary/60 text-xs sm:text-sm leading-relaxed font-light">
                    {{ step.description }}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. TESTIMONIAL SECTION -->
    <section class="py-24 md:py-36 bg-brand-bg relative overflow-hidden">
      <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-light/40 rounded-full blur-[120px] pointer-events-none" />

      <div class="max-w-5xl mx-auto px-6 md:px-12 relative z-10 text-center">
        <ScrollReveal direction="up">
          <span class="font-mono text-[10px] tracking-widest text-brand-primary/40 uppercase mb-6 block font-bold">
            {{ t('home.philosophyLabel') }}
          </span>
          <blockquote class="font-serif italic font-light text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight leading-snug text-brand-primary mb-8">
            "{{ t('home.quote') }}"
          </blockquote>
          <cite class="font-mono text-xs tracking-widest text-brand-primary/60 uppercase not-italic font-bold">
            — {{ t('home.quoteCite') }}
          </cite>
        </ScrollReveal>
      </div>
    </section>

    <!-- 7. FINAL CTA -->
    <section class="py-28 md:py-40 bg-brand-dark text-white relative overflow-hidden">
      <div class="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />

      <div class="max-w-4xl mx-auto px-6 md:px-12 relative z-10 text-center">
        <ScrollReveal direction="up">
          <span class="font-mono text-[10px] tracking-widest text-white/40 uppercase mb-6 block font-bold">
            {{ t('nav.letsCollaborate') }}
          </span>
          <h2 class="font-display text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight leading-none mb-10 text-white">
            {{ t('home.ctaHeading') }}
          </h2>
          <NuxtLink
            :to="localePath('contact')"
            class="px-10 py-5 bg-white text-brand-dark hover:bg-brand-light text-xs font-mono font-bold tracking-wider transition-all duration-300 rounded-sm inline-flex items-center gap-2 cursor-pointer group shadow-lg"
          >
            <span>{{ t('common.letsWorkTogether') }}</span>
            <ArrowUpRight class="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </NuxtLink>
        </ScrollReveal>
      </div>
    </section>
  </div>
</template>
