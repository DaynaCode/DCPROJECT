<script setup lang="ts">
interface Props {
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
}

const props = withDefaults(defineProps<Props>(), {
  delay: 0,
  direction: 'up',
});

const el = ref<HTMLElement | null>(null);
const visible = ref(false);

const offsets: Record<string, string> = {
  up: 'translateY(40px)',
  down: 'translateY(-40px)',
  left: 'translateX(40px)',
  right: 'translateX(-40px)',
};

onMounted(() => {
  if (!el.value) return;
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry?.isIntersecting) {
        visible.value = true;
        observer.disconnect();
      }
    },
    { threshold: 0.1, rootMargin: '-10% 0px -10% 0px' },
  );
  observer.observe(el.value);
  onUnmounted(() => observer.disconnect());
});
</script>

<template>
  <div
    ref="el"
    :style="{
      opacity: visible ? 1 : 0,
      transform: visible ? 'translate(0, 0)' : offsets[props.direction],
      transition: `opacity 0.8s cubic-bezier(0.16,1,0.3,1) ${props.delay}s, transform 0.8s cubic-bezier(0.16,1,0.3,1) ${props.delay}s`,
    }"
  >
    <slot />
  </div>
</template>
