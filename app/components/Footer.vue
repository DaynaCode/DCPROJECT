<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next';

const { t } = useI18n();
const localePath = useLocalePath();
const currentYear = new Date().getFullYear();

const links = computed(() => [
  { id: 'index', label: t('nav.home') },
  { id: 'about', label: t('nav.about') },
  { id: 'services', label: t('nav.services') },
  { id: 'works', label: t('nav.works') },
  { id: 'contact', label: t('nav.contact') },
]);
</script>

<template>
  <footer class="bg-brand-dark text-white pt-20 pb-10 border-t border-white/5 relative overflow-hidden">
    <div class="absolute top-0 end-1/4 w-96 h-96 bg-white/5 rounded-full blur-[120px] pointer-events-none" />

    <div class="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
        <div class="md:col-span-2">
          <NuxtLink :to="localePath('index')" class="flex items-center gap-1.5 focus:outline-hidden cursor-pointer mb-6">
            <span class="font-display font-bold text-xl tracking-widest text-white">AURA</span>
            <span class="w-1.5 h-1.5 rounded-full bg-white block" />
          </NuxtLink>
          <p class="text-white/60 text-sm max-w-sm font-sans leading-relaxed">
            {{ t('footer.manifesto') }}
          </p>
        </div>

        <div>
          <h4 class="font-mono text-[10px] tracking-widest text-white/40 uppercase mb-4 border-b border-white/10 pb-2">
            {{ t('footer.sections') }}
          </h4>
          <ul class="space-y-3">
            <li v-for="link in links" :key="link.id">
              <NuxtLink :to="localePath(link.id)" class="font-sans text-[13px] text-white/60 hover:text-white transition-colors focus:outline-hidden cursor-pointer">
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <div>
          <h4 class="font-mono text-[10px] tracking-widest text-white/40 uppercase mb-4 border-b border-white/10 pb-2">
            {{ t('footer.connect') }}
          </h4>
          <ul class="space-y-3">
            <li>
              <a href="mailto:hello@aurastudio.design" class="font-sans text-[13px] text-white/60 hover:text-white transition-colors flex items-center gap-1 group">
                <span>hello@aurastudio.design</span>
                <ArrowUpRight class="w-3 h-3 text-white/30 group-hover:text-white transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            </li>
            <li>
              <address class="font-sans text-[13px] text-white/60 not-italic leading-relaxed">
                {{ t('footer.address') }}<br />
                {{ t('footer.addressLine2') }}
              </address>
            </li>
          </ul>
        </div>
      </div>

      <div class="select-none pointer-events-none mb-10 overflow-hidden">
        <h2 class="text-[12vw] font-display font-bold tracking-tighter leading-none text-white/[0.02] text-center uppercase border-t border-b border-white/[0.03]">
          A U R A
        </h2>
      </div>

      <div class="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono tracking-wider text-white/40">
        <div>© {{ currentYear }} {{ t('footer.copyright') }}</div>
        <div class="flex gap-6">
          <a href="#" class="hover:text-white transition-colors">{{ t('footer.privacy') }}</a>
          <a href="#" class="hover:text-white transition-colors">{{ t('footer.terms') }}</a>
          <a href="#" class="hover:text-white transition-colors">{{ t('footer.cookies') }}</a>
        </div>
      </div>
    </div>
  </footer>
</template>
