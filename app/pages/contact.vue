<script setup lang="ts">
import { ArrowUpRight, CheckCircle2, Send } from 'lucide-vue-next';

const { t } = useI18n();

useSeoMeta({
  title: () => t('seo.contact.title'),
  description: () => t('seo.contact.description'),
  ogTitle: () => t('seo.contact.title'),
  ogDescription: () => t('seo.contact.description'),
  ogType: 'website',
});

const projectTypes = computed(() => [
  { key: 'branding', label: t('contact.projectTypes.branding') },
  { key: 'uiUx', label: t('contact.projectTypes.uiUx') },
  { key: 'webDev', label: t('contact.projectTypes.webDev') },
  { key: 'creativeTech', label: t('contact.projectTypes.creativeTech') },
]);

const formData = reactive({
  name: '',
  email: '',
  company: '',
  projectType: 'branding',
  message: '',
});

const isSubmitting = ref(false);
const isSuccess = ref(false);

function handleTypeSelect(key: string) {
  formData.projectType = key;
}

function handleSubmit() {
  if (!formData.name || !formData.email || !formData.message) {
    alert(t('contact.requiredFieldsAlert'));
    return;
  }

  isSubmitting.value = true;

  setTimeout(() => {
    isSubmitting.value = false;
    isSuccess.value = true;
    formData.name = '';
    formData.email = '';
    formData.company = '';
    formData.projectType = 'branding';
    formData.message = '';
  }, 1800);
}
</script>

<template>
  <div class="w-full bg-brand-bg text-brand-primary pt-24 md:pt-36 min-h-screen flex flex-col justify-between">
    <section class="py-12 md:py-20 border-b border-brand-primary/5">
      <div class="max-w-7xl mx-auto px-6 md:px-12">
        <div class="max-w-4xl">
          <span class="font-mono text-xs tracking-widest text-brand-primary/50 uppercase block mb-4 font-bold">
            {{ t('contact.label') }}
          </span>
          <h1 class="font-serif italic font-light text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-none text-brand-primary">
            {{ t('contact.heroHeading') }}
          </h1>
        </div>
      </div>
    </section>

    <section class="py-16 md:py-28 flex-1">
      <div class="max-w-7xl mx-auto px-6 md:px-12">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
          <div class="lg:col-span-4 space-y-12">
            <ScrollReveal direction="right">
              <p class="font-mono text-[10px] tracking-widest text-brand-primary/40 uppercase mb-4 font-bold">
                {{ t('contact.channelsLabel') }}
              </p>

              <div class="space-y-6">
                <div>
                  <span class="font-mono text-[9px] text-brand-primary/40 block uppercase tracking-wider mb-1">{{ t('contact.generalInquiries') }}</span>
                  <a href="mailto:hello@aurastudio.design" class="font-sans text-base font-semibold text-brand-primary hover:text-brand-gray transition-colors flex items-center gap-1 group">
                    <span>hello@aurastudio.design</span>
                    <ArrowUpRight class="w-4 h-4 text-brand-primary/30 group-hover:text-brand-primary transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </a>
                </div>

                <div>
                  <span class="font-mono text-[9px] text-brand-primary/40 block uppercase tracking-wider mb-1">{{ t('contact.callOfficers') }}</span>
                  <a href="tel:+41445001212" class="font-sans text-base font-semibold text-brand-primary hover:text-brand-gray transition-colors">
                    +41 44 500 1212
                  </a>
                </div>

                <div>
                  <span class="font-mono text-[9px] text-brand-primary/40 block uppercase tracking-wider mb-1">{{ t('contact.headquarters') }}</span>
                  <address class="font-sans text-sm text-brand-primary/85 leading-relaxed not-italic">
                    {{ t('contact.hqLine1') }}<br />
                    {{ t('contact.hqLine2') }}<br />
                    {{ t('contact.hqLine3') }}
                  </address>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" :delay="0.1">
              <p class="font-mono text-[10px] tracking-widest text-brand-primary/40 uppercase mb-4 font-bold pt-6 border-t border-brand-primary/10">
                {{ t('contact.socialLabel') }}
              </p>
              <div class="grid grid-cols-2 gap-4">
                <a v-for="social in ['Instagram', 'Dribbble', 'LinkedIn', 'Twitter']" :key="social" href="#" class="font-mono text-[11px] text-brand-primary/60 hover:text-brand-primary transition-colors flex items-center gap-0.5">
                  <span>{{ social.toUpperCase() }}</span>
                  <ArrowUpRight class="w-3 h-3 text-brand-primary/30" />
                </a>
              </div>
            </ScrollReveal>
          </div>

          <div class="lg:col-span-8 bg-brand-light p-8 md:p-12 border border-brand-primary/5 rounded-sm relative overflow-hidden">
            <Transition
              enter-active-class="transition duration-300"
              enter-from-class="opacity-0"
              leave-active-class="transition duration-300"
              leave-to-class="opacity-0"
              mode="out-in"
            >
              <form v-if="!isSuccess" key="contact-form" class="space-y-8" @submit.prevent="handleSubmit">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div class="flex flex-col gap-2">
                    <label for="name" class="font-mono text-[10px] tracking-widest text-brand-primary/50 uppercase font-bold">
                      {{ t('contact.nameLabel') }}
                    </label>
                    <input
                      id="name"
                      v-model="formData.name"
                      name="name"
                      type="text"
                      required
                      :placeholder="t('contact.namePlaceholder')"
                      class="font-sans text-sm bg-transparent border-b border-brand-primary/20 hover:border-brand-primary focus:border-brand-primary focus:outline-hidden py-2.5 transition-all"
                    />
                  </div>

                  <div class="flex flex-col gap-2">
                    <label for="email" class="font-mono text-[10px] tracking-widest text-brand-primary/50 uppercase font-bold">
                      {{ t('contact.emailLabel') }}
                    </label>
                    <input
                      id="email"
                      v-model="formData.email"
                      name="email"
                      type="email"
                      required
                      :placeholder="t('contact.emailPlaceholder')"
                      class="font-sans text-sm bg-transparent border-b border-brand-primary/20 hover:border-brand-primary focus:border-brand-primary focus:outline-hidden py-2.5 transition-all"
                    />
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div class="flex flex-col gap-2">
                    <label for="company" class="font-mono text-[10px] tracking-widest text-brand-primary/50 uppercase font-bold">
                      {{ t('contact.companyLabel') }}
                    </label>
                    <input
                      id="company"
                      v-model="formData.company"
                      name="company"
                      type="text"
                      :placeholder="t('contact.companyPlaceholder')"
                      class="font-sans text-sm bg-transparent border-b border-brand-primary/20 hover:border-brand-primary focus:border-brand-primary focus:outline-hidden py-2.5 transition-all"
                    />
                  </div>

                  <div class="flex flex-col gap-2">
                    <span class="font-mono text-[10px] tracking-widest text-brand-primary/50 uppercase font-bold mb-2">
                      {{ t('contact.projectTypeLabel') }}
                    </span>
                    <div class="flex flex-wrap gap-2">
                      <button
                        v-for="type in projectTypes"
                        :key="type.key"
                        type="button"
                        class="px-4 py-1.5 text-[10px] font-mono tracking-wider uppercase rounded-full border transition-all cursor-pointer h-9 flex items-center justify-center"
                        :class="formData.projectType === type.key
                          ? 'bg-brand-primary border-brand-primary text-white font-bold'
                          : 'bg-transparent border-brand-primary/10 text-brand-primary/60 hover:border-brand-primary hover:text-brand-primary'"
                        @click="handleTypeSelect(type.key)"
                      >
                        {{ type.label }}
                      </button>
                    </div>
                  </div>
                </div>

                <div class="flex flex-col gap-2">
                  <label for="message" class="font-mono text-[10px] tracking-widest text-brand-primary/50 uppercase font-bold">
                    {{ t('contact.messageLabel') }}
                  </label>
                  <textarea
                    id="message"
                    v-model="formData.message"
                    name="message"
                    required
                    rows="5"
                    :placeholder="t('contact.messagePlaceholder')"
                    class="font-sans text-sm bg-transparent border-b border-brand-primary/20 hover:border-brand-primary focus:border-brand-primary focus:outline-hidden py-2.5 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  :disabled="isSubmitting"
                  class="px-8 py-4 bg-brand-primary text-white hover:bg-brand-dark transition-colors duration-300 rounded-sm font-mono text-xs font-bold tracking-wider flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto"
                >
                  <template v-if="isSubmitting">
                    <span class="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin block" />
                    <span>{{ t('contact.submitting') }}</span>
                  </template>
                  <template v-else>
                    <Send class="w-3.5 h-3.5" />
                    <span>{{ t('contact.submit') }}</span>
                  </template>
                </button>
              </form>

              <div v-else key="success-card" class="text-center py-12 flex flex-col items-center justify-center gap-6">
                <div class="w-16 h-16 rounded-full bg-brand-primary text-white flex items-center justify-center">
                  <CheckCircle2 class="w-8 h-8" />
                </div>
                <div>
                  <h3 class="font-display text-2xl md:text-3xl font-bold tracking-tight text-brand-primary mb-2">
                    {{ t('contact.successHeading') }}
                  </h3>
                  <p class="text-brand-primary/60 text-xs sm:text-sm leading-relaxed max-w-sm mx-auto">
                    {{ t('contact.successText') }}
                  </p>
                </div>
                <button
                  type="button"
                  class="px-6 py-2.5 border border-brand-primary/15 hover:border-brand-primary text-brand-primary text-xs font-mono font-semibold tracking-wider transition-colors duration-300 rounded-sm cursor-pointer"
                  @click="isSuccess = false"
                >
                  {{ t('contact.sendAnother') }}
                </button>
              </div>
            </Transition>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
