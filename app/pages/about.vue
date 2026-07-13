<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next';

const { t } = useI18n();
const localePath = useLocalePath();
const { team, timeline } = useSiteData();

useSeoMeta({
  title: () => t('seo.about.title'),
  description: () => t('seo.about.description'),
  ogTitle: () => t('seo.about.title'),
  ogDescription: () => t('seo.about.description'),
  ogType: 'website',
});

const values = computed(() => [
  { title: t('about.valueCreativityTitle'), description: t('about.valueCreativityText') },
  { title: t('about.valueInnovationTitle'), description: t('about.valueInnovationText') },
  { title: t('about.valueQualityTitle'), description: t('about.valueQualityText') },
]);
</script>

<template>
  <div class="w-full bg-brand-bg text-brand-primary pt-24 md:pt-36">
    <section class="py-16 md:py-24 border-b border-brand-primary/5">
      <div class="max-w-7xl mx-auto px-6 md:px-12">
        <div class="max-w-4xl">
          <span class="font-mono text-xs tracking-widest text-brand-primary/50 uppercase block mb-4 font-bold">
            {{ t('about.narrativeLabel') }}
          </span>
          <h1 class="font-serif italic font-light text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-none text-brand-primary">
            {{ t('about.heroHeading') }}
          </h1>
        </div>
      </div>
    </section>

    <section class="py-20 md:py-32">
      <div class="max-w-7xl mx-auto px-6 md:px-12">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
          <div class="lg:col-span-5">
            <ScrollReveal direction="right">
              <h2 class="font-display text-3xl md:text-5xl font-bold tracking-tight text-brand-primary">
                {{ t('about.storyHeading') }}
              </h2>
            </ScrollReveal>
          </div>
          <div class="lg:col-span-7 space-y-6">
            <ScrollReveal direction="left" :delay="0.1">
              <p class="text-brand-primary/80 text-base md:text-lg font-sans leading-relaxed font-light">
                {{ t('about.storyP1') }}
              </p>
            </ScrollReveal>
            <ScrollReveal direction="left" :delay="0.2">
              <p class="text-brand-primary/60 text-sm md:text-base font-sans leading-relaxed font-light">
                {{ t('about.storyP2') }}
              </p>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>

    <section class="py-20 md:py-32 bg-brand-light border-t border-b border-brand-primary/5">
      <div class="max-w-7xl mx-auto px-6 md:px-12">
        <div class="max-w-3xl mb-16 md:mb-24">
          <ScrollReveal direction="up">
            <p class="font-mono text-[10px] tracking-widest text-brand-primary/40 uppercase mb-4 font-bold">
              {{ t('about.milestonesLabel') }}
            </p>
            <h3 class="font-display text-3xl md:text-5xl font-bold tracking-tight text-brand-primary">
              {{ t('about.milestonesHeading') }}
            </h3>
          </ScrollReveal>
        </div>

        <div class="relative border-s border-brand-primary/10 ms-4 md:ms-32 ps-8 md:ps-16 space-y-16 py-4">
          <ScrollReveal v-for="(event, idx) in timeline" :key="event.year" direction="up" :delay="idx * 0.1">
            <div class="relative group">
              <span class="absolute -start-16 md:-start-48 top-0 font-display text-2xl md:text-3xl font-extrabold tracking-tight text-brand-primary group-hover:scale-105 transition-transform block">
                {{ event.year }}
              </span>
              <div class="absolute -start-[37px] md:-start-[73px] top-2.5 w-4 h-4 rounded-full bg-brand-bg border border-brand-primary/30 group-hover:bg-brand-primary group-hover:border-brand-primary transition-all duration-300" />

              <div class="max-w-2xl">
                <h4 class="font-display text-lg md:text-xl font-bold tracking-tight text-brand-primary mb-2">
                  {{ event.title }}
                </h4>
                <p class="text-brand-primary/60 text-xs md:text-sm leading-relaxed font-light">
                  {{ event.description }}
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>

    <section class="py-20 md:py-32 bg-brand-bg">
      <div class="max-w-7xl mx-auto px-6 md:px-12">
        <div class="max-w-3xl mb-16 md:mb-24">
          <ScrollReveal direction="up">
            <p class="font-mono text-[10px] tracking-widest text-brand-primary/40 uppercase mb-4 font-bold">
              {{ t('about.squadLabel') }}
            </p>
            <h3 class="font-display text-3xl md:text-5xl font-bold tracking-tight text-brand-primary">
              {{ t('about.teamHeading') }}
            </h3>
          </ScrollReveal>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <ScrollReveal v-for="(member, idx) in team" :key="member.id" direction="up" :delay="idx * 0.1">
            <div class="group cursor-pointer">
              <div class="aspect-[3/4] overflow-hidden mb-4 rounded-sm relative">
                <img
                  :src="member.image"
                  :alt="member.name"
                  class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[1200ms] group-hover:scale-[1.03]"
                  referrerpolicy="no-referrer"
                  loading="lazy"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-brand-dark/15 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <h4 class="font-display text-base md:text-lg font-bold tracking-tight text-brand-primary">
                {{ member.name }}
              </h4>
              <p class="font-mono text-[10px] tracking-wider text-brand-primary/50 uppercase mt-1">
                {{ member.role }}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>

    <section class="py-20 md:py-32 bg-brand-light border-t border-b border-brand-primary/5">
      <div class="max-w-7xl mx-auto px-6 md:px-12">
        <div class="max-w-3xl mb-16 md:mb-24">
          <ScrollReveal direction="up">
            <p class="font-mono text-[10px] tracking-widest text-brand-primary/40 uppercase mb-4 font-bold">
              {{ t('about.beliefsLabel') }}
            </p>
            <h3 class="font-display text-3xl md:text-5xl font-bold tracking-tight text-brand-primary">
              {{ t('about.valuesHeading') }}
            </h3>
          </ScrollReveal>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
          <ScrollReveal v-for="(val, idx) in values" :key="val.title" direction="up" :delay="idx * 0.1">
            <div class="border-t border-brand-primary/10 pt-8 group">
              <span class="font-serif italic font-light text-4xl text-brand-primary/20 block mb-6 group-hover:text-brand-primary transition-colors duration-500">
                {{ val.title }}
              </span>
              <p class="text-brand-primary/70 text-xs sm:text-sm leading-relaxed font-light">
                {{ val.description }}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>

    <section class="py-24 bg-brand-dark text-white text-center relative overflow-hidden">
      <div class="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
      <div class="max-w-3xl mx-auto px-6 relative z-10">
        <ScrollReveal direction="up">
          <h2 class="font-display text-3xl md:text-5xl font-bold tracking-tight mb-8 text-white">
            {{ t('about.ctaHeading') }}
          </h2>
          <NuxtLink
            :to="localePath('contact')"
            class="px-8 py-4 bg-white text-brand-dark hover:bg-brand-light text-xs font-mono font-bold tracking-wider transition-all duration-300 rounded-sm inline-flex items-center gap-1.5 cursor-pointer group"
          >
            <span>{{ t('about.ctaButton') }}</span>
            <ArrowUpRight class="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </NuxtLink>
        </ScrollReveal>
      </div>
    </section>
  </div>
</template>
