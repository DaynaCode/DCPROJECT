<script setup lang="ts">
import { Menu, X, ArrowUpRight } from 'lucide-vue-next';

const { t, locale, locales, setLocale } = useI18n();
const localePath = useLocalePath();
const route = useRoute();

const isScrolled = ref(false);
const isMobileMenuOpen = ref(false);

function handleScroll() {
  isScrolled.value = window.scrollY > 50;
}

onMounted(() => window.addEventListener('scroll', handleScroll));
onUnmounted(() => window.removeEventListener('scroll', handleScroll));

const navItems = computed(() => [
  { id: 'index', label: t('nav.home') },
  { id: 'about', label: t('nav.about') },
  { id: 'services', label: t('nav.services') },
  { id: 'works', label: t('nav.works') },
  { id: 'contact', label: t('nav.contact') },
]);

function isActive(id: string) {
  const name = String(route.name || '');
  if (id === 'works') return name.startsWith('works');
  return name.startsWith(id);
}

function closeMobileMenu() {
  isMobileMenuOpen.value = false;
}

const otherLocale = computed(() => (locales.value as any[]).find((l) => l.code !== locale.value));

function switchLocale() {
  if (otherLocale.value) setLocale(otherLocale.value.code);
  closeMobileMenu();
}
</script>

<template>
  <header
    class="fixed top-0 start-0 w-full z-40 transition-all duration-500 h-20 md:h-24 flex items-center"
    :class="isScrolled ? 'glass-effect shadow-xs h-16 md:h-20' : 'bg-transparent'"
  >
    <div class="w-full max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
      <NuxtLink :to="localePath('index')" class="flex items-center gap-1.5 focus:outline-hidden cursor-pointer">
        <span class="font-display font-bold text-lg md:text-xl tracking-widest text-brand-primary">AURA</span>
        <span class="w-1.5 h-1.5 rounded-full bg-brand-primary block" />
      </NuxtLink>

      <nav class="hidden md:flex items-center gap-1.5">
        <NuxtLink
          v-for="item in navItems"
          :key="item.id"
          :to="localePath(item.id)"
          class="relative px-4 py-2 text-[13px] font-sans font-medium tracking-wide transition-colors focus:outline-hidden cursor-pointer h-11 flex items-center justify-center"
          :class="isActive(item.id) ? 'text-brand-primary' : 'text-brand-primary/80 hover:text-brand-primary'"
        >
          <span class="z-10">{{ item.label }}</span>
          <span
            v-if="isActive(item.id)"
            class="absolute inset-0 bg-brand-light rounded-full -z-0 transition-all duration-300"
          />
        </NuxtLink>
      </nav>

      <div class="hidden md:flex items-center gap-3">
        <button
          type="button"
          class="font-mono text-[11px] tracking-wider font-semibold text-brand-primary/60 hover:text-brand-primary transition-colors cursor-pointer px-2 py-1"
          @click="switchLocale"
        >
          {{ otherLocale?.code?.toUpperCase() }}
        </button>
        <NuxtLink
          :to="localePath('contact')"
          class="relative overflow-hidden group border border-brand-primary px-5 py-2.5 text-xs font-mono tracking-wider font-semibold hover:text-brand-bg transition-colors duration-500 flex items-center gap-1.5 cursor-pointer rounded-sm"
        >
          <span class="absolute inset-0 bg-brand-primary transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 -z-10" />
          <span>{{ t('nav.startProject') }}</span>
          <ArrowUpRight class="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </NuxtLink>
      </div>

      <button
        type="button"
        class="md:hidden flex items-center justify-center w-11 h-11 text-brand-primary focus:outline-hidden cursor-pointer"
        :aria-label="t('nav.toggleMenu')"
        @click="isMobileMenuOpen = !isMobileMenuOpen"
      >
        <X v-if="isMobileMenuOpen" class="w-6 h-6" />
        <Menu v-else class="w-6 h-6" />
      </button>
    </div>
  </header>

  <Transition
    enter-active-class="transition duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
    enter-from-class="opacity-0 -translate-y-full"
    enter-to-class="opacity-100 translate-y-0"
    leave-active-class="transition duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
    leave-from-class="opacity-100 translate-y-0"
    leave-to-class="opacity-0 -translate-y-full"
  >
    <div
      v-if="isMobileMenuOpen"
      class="fixed inset-0 w-full h-screen bg-brand-dark z-30 flex flex-col pt-24 px-8 pb-10"
    >
      <div class="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />

      <div class="flex-1 flex flex-col justify-center gap-6">
        <span class="font-mono text-[10px] tracking-widest text-white/40 uppercase block mb-2 border-b border-white/10 pb-2">
          {{ t('nav.studioSections') }}
        </span>
        <div class="flex flex-col gap-3">
          <NuxtLink
            v-for="item in navItems"
            :key="item.id"
            :to="localePath(item.id)"
            class="text-start py-2 font-display text-3xl font-bold tracking-tight text-white flex items-center justify-between group focus:outline-hidden cursor-pointer"
            @click="closeMobileMenu"
          >
            <span :class="isActive(item.id) ? 'text-white' : 'text-white/60 group-hover:text-white transition-colors'">
              {{ item.label }}
            </span>
            <ArrowUpRight
              class="w-6 h-6 transform opacity-0 group-hover:opacity-100 rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
              :class="isActive(item.id) ? 'opacity-100 text-white' : 'text-white/40'"
            />
          </NuxtLink>
        </div>
      </div>

      <div class="mt-auto pt-8 border-t border-white/10 flex flex-col gap-4">
        <button
          type="button"
          class="self-start font-mono text-[11px] tracking-wider font-semibold text-white/70 hover:text-white transition-colors cursor-pointer border border-white/20 rounded-full px-4 py-2"
          @click="switchLocale"
        >
          {{ otherLocale?.name }}
        </button>
        <div>
          <p class="font-mono text-[9px] tracking-wider text-white/40 uppercase">{{ t('nav.letsCollaborate') }}</p>
          <a href="mailto:hello@aurastudio.design" class="font-sans text-sm text-white/80 hover:text-white transition-colors">
            hello@aurastudio.design
          </a>
        </div>
        <div class="flex gap-4">
          <a v-for="social in ['Instagram', 'Dribbble', 'LinkedIn', 'Twitter']" :key="social" href="#" class="font-mono text-[11px] tracking-wider text-white/40 hover:text-white transition-colors">
            {{ social }}
          </a>
        </div>
      </div>
    </div>
  </Transition>
</template>
