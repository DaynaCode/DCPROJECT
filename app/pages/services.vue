<script setup lang="ts">
import { ArrowUpRight, CheckCircle2 } from 'lucide-vue-next';

const { t } = useI18n();
const localePath = useLocalePath();
const { services } = useSiteData();

useSeoMeta({
  title: () => t('seo.services.title'),
  description: () => t('seo.services.description'),
  ogTitle: () => t('seo.services.title'),
  ogDescription: () => t('seo.services.description'),
  ogType: 'website',
});
</script>

<template>
  <div class="w-full bg-brand-bg text-brand-primary pt-24 md:pt-36">
    <section class="py-16 md:py-24 border-b border-brand-primary/5">
      <div class="max-w-7xl mx-auto px-6 md:px-12">
        <div class="max-w-4xl">
          <span class="font-mono text-xs tracking-widest text-brand-primary/50 uppercase block mb-4 font-bold">
            {{ t('services.label') }}
          </span>
          <h1 class="font-serif italic font-light text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-none text-brand-primary">
            {{ t('services.heroHeading') }}
          </h1>
        </div>
      </div>
    </section>

    <section class="py-20 md:py-32">
      <div class="max-w-7xl mx-auto px-6 md:px-12 space-y-24 md:space-y-40">
        <ScrollReveal v-for="(service, index) in services" :key="service.number" direction="up" :delay="0.1">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
            <div
              class="lg:col-span-5 relative aspect-4/3 overflow-hidden rounded-sm group"
              :class="index % 2 === 0 ? 'lg:order-1' : 'lg:order-2'"
            >
              <img
                v-if="service.image"
                :src="service.image"
                :alt="service.title"
                class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-[1.02]"
                referrerpolicy="no-referrer"
                loading="lazy"
              />
              <div class="absolute inset-0 bg-brand-dark/10 opacity-40 group-hover:opacity-0 transition-opacity duration-1000" />
              <div class="absolute top-6 start-6 font-mono text-sm bg-brand-bg/90 text-brand-primary font-bold px-3 py-1 border border-brand-primary/10 rounded-xs">
                {{ service.number }}
              </div>
            </div>

            <div class="lg:col-span-7" :class="index % 2 === 0 ? 'lg:order-2' : 'lg:order-1'">
              <span class="font-mono text-xs text-brand-primary/40 block mb-3 uppercase tracking-widest font-bold">
                {{ t('services.capability') }} {{ service.number }}
              </span>
              <h2 class="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-brand-primary mb-6">
                {{ service.title }}
              </h2>
              <p class="text-brand-primary/70 text-sm md:text-base leading-relaxed font-light mb-8 max-w-xl">
                {{ service.description }}
              </p>

              <div class="border-t border-brand-primary/10 pt-6">
                <p class="font-mono text-[10px] tracking-wider text-brand-primary/40 uppercase mb-4 font-bold">
                  {{ t('services.specializedScope') }}
                </p>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div v-for="detail in service.details" :key="detail" class="flex items-start gap-2.5 group/item">
                    <CheckCircle2 class="w-4 h-4 text-brand-primary/30 group-hover/item:text-brand-primary transition-colors mt-0.5 shrink-0" />
                    <span class="text-xs sm:text-sm text-brand-primary/80 group-hover/item:text-brand-primary transition-colors font-light">
                      {{ detail }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>

    <section class="py-24 bg-brand-light border-t border-b border-brand-primary/5">
      <div class="max-w-4xl mx-auto px-6 text-center">
        <ScrollReveal direction="up">
          <h3 class="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-brand-primary mb-6">
            {{ t('services.ctaHeading') }}
          </h3>
          <p class="text-brand-primary/60 text-xs sm:text-sm leading-relaxed font-light mb-10 max-w-xl mx-auto">
            {{ t('services.ctaText') }}
          </p>
          <NuxtLink
            :to="localePath('contact')"
            class="px-8 py-4 bg-brand-primary text-brand-bg hover:bg-brand-dark text-xs font-mono font-bold tracking-wider transition-all duration-300 rounded-sm inline-flex items-center gap-1.5 cursor-pointer group"
          >
            <span>{{ t('services.ctaButton') }}</span>
            <ArrowUpRight class="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </NuxtLink>
        </ScrollReveal>
      </div>
    </section>
  </div>
</template>
