<script setup lang="ts">
const { locale } = useI18n();
const localeHead = useLocaleHead();

useHead(() => ({
  htmlAttrs: {
    lang: localeHead.value.htmlAttrs?.lang,
    dir: localeHead.value.htmlAttrs?.dir as 'ltr' | 'rtl' | undefined,
  },
  link: [...(localeHead.value.link || [])],
  meta: [...(localeHead.value.meta || [])],
}));
</script>

<template>
  <div
    :key="locale"
    class="w-full min-h-screen bg-brand-bg text-brand-primary flex flex-col justify-between selection:bg-brand-primary selection:text-brand-bg font-sans overflow-x-hidden antialiased"
  >
    <Navigation />
    <main class="flex-1 w-full">
      <NuxtPage />
    </main>
    <Footer />
  </div>
</template>
