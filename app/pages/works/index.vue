<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next';

const { t } = useI18n();
const localePath = useLocalePath();
const { projects } = useSiteData();

useSeoMeta({
  title: () => t('seo.works.title'),
  description: () => t('seo.works.description'),
  ogTitle: () => t('seo.works.title'),
  ogDescription: () => t('seo.works.description'),
  ogType: 'website',
});

type FilterType = 'all' | 'branding' | 'web' | 'digital-products';
const activeFilter = ref<FilterType>('all');
const filters: FilterType[] = ['all', 'branding', 'web', 'digital-products'];

const filteredProjects = computed(() => {
  if (activeFilter.value === 'all') return projects.value;
  return projects.value.filter((p) => p.categorySlug === activeFilter.value);
});
</script>

<template>
  <div class="w-full bg-brand-bg text-brand-primary pt-24 md:pt-36">
    <section class="py-16 md:py-24 border-b border-brand-primary/5">
      <div class="max-w-7xl mx-auto px-6 md:px-12">
        <div class="max-w-4xl">
          <span class="font-mono text-xs tracking-widest text-brand-primary/50 uppercase block mb-4 font-bold">
            {{ t('works.label') }}
          </span>
          <h1 class="font-serif italic font-light text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-none text-brand-primary">
            {{ t('works.heroHeading') }}
          </h1>
        </div>
      </div>
    </section>

    <section class="py-8 md:py-12 border-b border-brand-primary/5 sticky top-16 md:top-20 z-20 bg-brand-bg/90 backdrop-blur-md">
      <div class="max-w-7xl mx-auto px-6 md:px-12">
        <div class="flex flex-wrap items-center gap-1.5 md:gap-3">
          <button
            v-for="filter in filters"
            :key="filter"
            type="button"
            class="relative px-5 py-2.5 text-xs font-mono font-semibold tracking-wider uppercase transition-colors duration-300 rounded-full focus:outline-hidden cursor-pointer h-11 flex items-center justify-center"
            :class="activeFilter === filter ? 'text-white' : 'text-brand-primary/60 hover:text-brand-primary'"
            @click="activeFilter = filter"
          >
            <span class="z-10">{{ t(`categories.${filter}`) }}</span>
            <span v-if="activeFilter === filter" class="absolute inset-0 bg-brand-primary rounded-full -z-0 transition-all duration-300" />
          </button>
        </div>
      </div>
    </section>

    <section class="py-16 md:py-28">
      <div class="max-w-7xl mx-auto px-6 md:px-12">
        <TransitionGroup
          tag="div"
          class="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 items-start"
          enter-active-class="transition duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
          enter-from-class="opacity-0 scale-95"
          leave-active-class="transition duration-300 absolute"
          leave-to-class="opacity-0 scale-95"
        >
          <NuxtLink
            v-for="(project, idx) in filteredProjects"
            :key="project.id"
            :to="localePath({ name: 'works-slug', params: { slug: project.id } })"
            class="group cursor-pointer"
            :class="idx % 2 !== 0 ? 'md:mt-16 lg:mt-24' : ''"
          >
            <div class="aspect-4/3 overflow-hidden rounded-sm relative mb-6">
              <img
                :src="project.image"
                :alt="project.title"
                class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-[1.025]"
                referrerpolicy="no-referrer"
                loading="lazy"
              />
              <div class="absolute inset-0 bg-brand-dark/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <div class="w-12 h-12 rounded-full bg-white text-brand-dark flex items-center justify-center transform scale-75 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all duration-500 shadow-lg">
                  <ArrowUpRight class="w-5 h-5" />
                </div>
              </div>
            </div>

            <div class="flex items-start justify-between">
              <div>
                <h3 class="font-display text-xl sm:text-2xl font-bold tracking-tight text-brand-primary group-hover:translate-x-1.5 transition-transform duration-500 mb-1.5">
                  {{ project.title }}
                </h3>
                <p class="font-mono text-[10px] tracking-widest text-brand-primary/40 uppercase font-bold">
                  {{ project.category }} — {{ project.client }}
                </p>
              </div>
              <span class="font-mono text-sm text-brand-primary/30 mt-1">{{ project.year }}</span>
            </div>
          </NuxtLink>
        </TransitionGroup>

        <div v-if="filteredProjects.length === 0" class="text-center py-20">
          <p class="text-brand-primary/50 text-sm font-mono">{{ t('works.emptyState') }}</p>
        </div>
      </div>
    </section>

    <section class="py-24 bg-brand-dark text-white text-center relative overflow-hidden">
      <div class="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
      <div class="max-w-3xl mx-auto px-6 relative z-10">
        <ScrollReveal direction="up">
          <h2 class="font-display text-3xl md:text-5xl font-bold tracking-tight mb-8 text-white">
            {{ t('works.ctaHeading') }}
          </h2>
          <NuxtLink
            :to="localePath('contact')"
            class="px-8 py-4 bg-white text-brand-dark hover:bg-brand-light text-xs font-mono font-bold tracking-wider transition-all duration-300 rounded-sm inline-flex items-center gap-1.5 cursor-pointer group"
          >
            <span>{{ t('works.ctaButton') }}</span>
            <ArrowUpRight class="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </NuxtLink>
        </ScrollReveal>
      </div>
    </section>
  </div>
</template>
