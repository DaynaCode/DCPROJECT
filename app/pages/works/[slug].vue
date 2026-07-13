<script setup lang="ts">
import { ArrowLeft, ArrowUpRight, ArrowRight } from 'lucide-vue-next';

const { t } = useI18n();
const localePath = useLocalePath();
const route = useRoute();
const { projects } = useSiteData();

const project = computed(() => projects.value.find((p) => p.id === route.params.slug));

if (!project.value) {
  throw createError({ statusCode: 404, statusMessage: 'Case study not found', fatal: true });
}

const nextProject = computed(() => {
  const list = projects.value;
  const currentIndex = list.findIndex((p) => p.id === project.value!.id);
  return list[(currentIndex + 1) % list.length]!;
});

useSeoMeta({
  title: () => project.value!.title,
  description: () => project.value!.description,
  ogTitle: () => project.value!.title,
  ogDescription: () => project.value!.description,
  ogImage: () => project.value!.image,
  ogType: 'article',
  twitterCard: 'summary_large_image',
});
</script>

<template>
  <div v-if="project" class="w-full bg-brand-bg text-brand-primary pt-24 md:pt-36">
    <section class="pb-12 md:pb-20 border-b border-brand-primary/5">
      <div class="max-w-7xl mx-auto px-6 md:px-12">
        <NuxtLink
          :to="localePath('works')"
          class="flex items-center gap-2 font-mono text-xs text-brand-primary/50 hover:text-brand-primary transition-colors cursor-pointer mb-10 group focus:outline-hidden"
        >
          <ArrowLeft class="w-4 h-4 rtl:rotate-180 group-hover:-translate-x-1 rtl:group-hover:translate-x-1 transition-transform" />
          <span>{{ t('common.backToWorks') }}</span>
        </NuxtLink>

        <span class="font-mono text-xs tracking-widest text-brand-primary/50 uppercase block mb-4 font-bold">
          {{ t('caseStudy.categoryPrefix') }} — {{ project.category }}
        </span>
        <h1 class="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tighter leading-none text-brand-primary mb-12 max-w-5xl">
          {{ project.title }}
        </h1>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-brand-primary/10">
          <div>
            <p class="font-mono text-[9px] tracking-widest text-brand-primary/40 uppercase mb-2 font-bold">{{ t('caseStudy.client') }}</p>
            <p class="font-sans text-sm md:text-base font-semibold text-brand-primary">{{ project.client }}</p>
          </div>
          <div>
            <p class="font-mono text-[9px] tracking-widest text-brand-primary/40 uppercase mb-2 font-bold">{{ t('caseStudy.year') }}</p>
            <p class="font-sans text-sm md:text-base font-semibold text-brand-primary">{{ project.year }}</p>
          </div>
          <div>
            <p class="font-mono text-[9px] tracking-widest text-brand-primary/40 uppercase mb-2 font-bold">{{ t('caseStudy.category') }}</p>
            <p class="font-sans text-sm md:text-base font-semibold text-brand-primary">{{ project.category }}</p>
          </div>
          <div>
            <p class="font-mono text-[9px] tracking-widest text-brand-primary/40 uppercase mb-2 font-bold">{{ t('caseStudy.coreServices') }}</p>
            <div class="flex flex-wrap gap-1.5 mt-1">
              <span
                v-for="tag in project.tags.slice(0, 2)"
                :key="tag"
                class="font-mono text-[9px] bg-brand-light text-brand-primary px-2.5 py-1 border border-brand-primary/5 rounded-xs"
              >
                {{ tag }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="relative aspect-16/9 w-full overflow-hidden max-w-7xl mx-auto md:my-12 px-6 md:px-12">
      <div class="w-full h-full overflow-hidden rounded-sm relative">
        <img :src="project.image" :alt="project.title" class="w-full h-full object-cover grayscale-xs" referrerpolicy="no-referrer" />
        <div class="absolute inset-0 bg-brand-dark/5" />
      </div>
    </section>

    <section class="py-20 md:py-32">
      <div class="max-w-7xl mx-auto px-6 md:px-12">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          <div class="lg:col-span-6">
            <ScrollReveal direction="right">
              <span class="font-mono text-[10px] tracking-widest text-brand-primary/40 uppercase mb-4 block font-bold">
                {{ t('caseStudy.challengeLabel') }}
              </span>
              <h2 class="font-display text-2xl sm:text-3xl font-bold tracking-tight text-brand-primary mb-6">
                {{ t('caseStudy.challengeHeading') }}
              </h2>
              <p class="text-brand-primary/70 text-sm sm:text-base leading-relaxed font-light">
                {{ project.challenge }}
              </p>
            </ScrollReveal>
          </div>

          <div class="lg:col-span-6">
            <ScrollReveal direction="left" :delay="0.1">
              <span class="font-mono text-[10px] tracking-widest text-brand-primary/40 uppercase mb-4 block font-bold">
                {{ t('caseStudy.strategyLabel') }}
              </span>
              <h2 class="font-display text-2xl sm:text-3xl font-bold tracking-tight text-brand-primary mb-6">
                {{ t('caseStudy.strategyHeading') }}
              </h2>
              <p class="text-brand-primary/70 text-sm sm:text-base leading-relaxed font-light">
                {{ project.approach }}
              </p>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>

    <section class="py-16 md:py-24 bg-brand-light border-t border-b border-brand-primary/5">
      <div class="max-w-7xl mx-auto px-6 md:px-12">
        <div class="max-w-3xl mb-12">
          <ScrollReveal direction="up">
            <p class="font-mono text-[10px] tracking-widest text-brand-primary/40 uppercase mb-3 font-bold">
              {{ t('caseStudy.metricsLabel') }}
            </p>
            <h3 class="font-display text-2xl md:text-4xl font-bold tracking-tight text-brand-primary">
              {{ t('caseStudy.metricsHeading') }}
            </h3>
          </ScrollReveal>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <ScrollReveal v-for="(metric, idx) in project.metrics" :key="metric.label" direction="up" :delay="idx * 0.1">
            <div class="p-8 border border-brand-primary/10 rounded-sm bg-brand-bg group hover:border-brand-primary transition-colors duration-500">
              <span class="font-mono text-[10px] tracking-widest text-brand-primary/40 uppercase block mb-4 font-bold">
                {{ metric.label }}
              </span>
              <span class="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-brand-primary group-hover:scale-105 transition-transform block">
                {{ metric.value }}
              </span>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>

    <section class="py-20 md:py-32">
      <div class="max-w-7xl mx-auto px-6 md:px-12">
        <div class="max-w-3xl mb-16 md:mb-24">
          <ScrollReveal direction="up">
            <p class="font-mono text-[10px] tracking-widest text-brand-primary/40 uppercase mb-4 font-bold">
              {{ t('caseStudy.systemLabel') }}
            </p>
            <h3 class="font-display text-3xl md:text-5xl font-bold tracking-tight text-brand-primary">
              {{ t('caseStudy.systemHeading') }}
            </h3>
          </ScrollReveal>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <ScrollReveal v-for="(step, idx) in project.processSteps" :key="step.title" direction="up" :delay="idx * 0.1">
            <div class="p-8 border border-brand-primary/10 rounded-sm h-full flex flex-col justify-between group hover:border-brand-primary transition-colors duration-500">
              <div>
                <span class="font-mono text-xs text-brand-primary/30 block mb-6 font-bold">{{ t('caseStudy.phase') }} 0{{ idx + 1 }}</span>
                <h4 class="font-display text-lg sm:text-xl font-bold tracking-tight text-brand-primary mb-4">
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
    </section>

    <section class="py-12 md:py-20 bg-brand-light border-t border-b border-brand-primary/5">
      <div class="max-w-7xl mx-auto px-6 md:px-12">
        <div class="max-w-3xl mb-12">
          <ScrollReveal direction="up">
            <p class="font-mono text-[10px] tracking-widest text-brand-primary/40 uppercase mb-3 font-bold">
              {{ t('caseStudy.galleryLabel') }}
            </p>
            <h3 class="font-display text-2xl md:text-4xl font-bold tracking-tight text-brand-primary">
              {{ t('caseStudy.galleryHeading') }}
            </h3>
          </ScrollReveal>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <ScrollReveal v-for="(image, idx) in project.gallery.slice(1)" :key="idx" direction="up" :delay="idx * 0.1">
            <div class="aspect-4/3 overflow-hidden rounded-sm relative group">
              <img
                :src="image"
                :alt="`${project.title} — ${idx + 1}`"
                class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-[1.025]"
                referrerpolicy="no-referrer"
                loading="lazy"
              />
              <div class="absolute inset-0 bg-brand-dark/5" />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>

    <NuxtLink
      :to="localePath({ name: 'works-slug', params: { slug: nextProject.id } })"
      class="block py-24 md:py-36 bg-brand-dark text-white cursor-pointer group relative overflow-hidden text-center"
    >
      <div class="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
      <div class="max-w-4xl mx-auto px-6 relative z-10">
        <span class="font-mono text-[10px] tracking-widest text-white/40 uppercase mb-4 block font-bold">
          {{ t('common.upNext') }}
        </span>
        <h2 class="font-display text-3xl sm:text-5xl md:text-7xl font-bold tracking-tight mb-8 text-white/50 group-hover:text-white transition-colors duration-500">
          {{ nextProject.title }}
        </h2>
        <span class="font-mono text-xs font-semibold tracking-wider text-white border-b border-white pb-0.5 inline-flex items-center gap-1.5">
          <span>{{ t('common.nextCaseStudy') }}</span>
          <ArrowRight class="w-4 h-4 rtl:rotate-180 transform group-hover:translate-x-1.5 rtl:group-hover:-translate-x-1.5 transition-transform duration-500" />
        </span>
      </div>
    </NuxtLink>
  </div>
</template>
