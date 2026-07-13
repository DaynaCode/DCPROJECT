<script setup lang="ts">
const containerRef = ref<HTMLDivElement | null>(null);
const canvasRef = ref<HTMLCanvasElement | null>(null);
const imageWrapRef = ref<HTMLDivElement | null>(null);
const mouse = reactive({ x: 0, y: 0 });

let animationFrameId = 0;

function handleMouseMove(e: MouseEvent) {
  if (!containerRef.value) return;
  const rect = containerRef.value.getBoundingClientRect();
  mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  mouse.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
}

onMounted(() => {
  window.addEventListener('mousemove', handleMouseMove);

  const canvas = canvasRef.value;
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = (canvas.width = canvas.offsetWidth);
  let height = (canvas.height = canvas.offsetHeight);

  const handleResize = () => {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  };
  window.addEventListener('resize', handleResize);

  interface Particle {
    x: number;
    y: number;
    size: number;
    speedX: number;
    speedY: number;
    color: string;
  }

  const particles: Particle[] = [];
  const particleCount = 40;

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2.5 + 0.5,
      speedX: (Math.random() - 0.5) * 0.3,
      speedY: (Math.random() - 0.5) * 0.3,
      color: i % 2 === 0 ? 'rgba(0, 0, 0, 0.15)' : 'rgba(0, 0, 0, 0.08)',
    });
  }

  const render = () => {
    ctx.clearRect(0, 0, width, height);

    particles.forEach((p, idx) => {
      p.x += p.speedX;
      p.y += p.speedY;

      const mouseFactorX = mouse.x * 20;
      const mouseFactorY = mouse.y * 20;

      const renderX = p.x + mouseFactorX * (p.size * 0.2);
      const renderY = p.y + mouseFactorY * (p.size * 0.2);

      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      ctx.beginPath();
      ctx.arc(renderX, renderY, p.size, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();

      for (let j = idx + 1; j < particles.length; j++) {
        const p2 = particles[j]!;
        const r2X = p2.x + mouseFactorX * (p2.size * 0.2);
        const r2Y = p2.y + mouseFactorY * (p2.size * 0.2);

        const dist = Math.hypot(renderX - r2X, renderY - r2Y);
        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(renderX, renderY);
          ctx.lineTo(r2X, r2Y);
          ctx.strokeStyle = `rgba(0, 0, 0, ${0.03 * (1 - dist / 100)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    });

    if (imageWrapRef.value) {
      imageWrapRef.value.style.transform = `translate(${mouse.x * -15}px, ${mouse.y * -15}px) scale(1.05)`;
    }

    animationFrameId = requestAnimationFrame(render);
  };

  render();

  onUnmounted(() => {
    window.removeEventListener('mousemove', handleMouseMove);
    window.removeEventListener('resize', handleResize);
    cancelAnimationFrame(animationFrameId);
  });
});
</script>

<template>
  <div
    ref="containerRef"
    class="relative w-full h-full overflow-hidden flex items-center justify-center bg-brand-light"
  >
    <div
      ref="imageWrapRef"
      class="absolute inset-0 w-full h-full will-change-transform"
      style="transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)"
    >
      <img
        src="/images/hero-abstract.jpg"
        alt="Luxury Abstract Chrome Studio Artwork"
        class="w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-[3000ms] opacity-85"
        referrerpolicy="no-referrer"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-brand-bg via-transparent to-brand-bg/20 opacity-90 pointer-events-none" />
      <div class="absolute inset-0 bg-gradient-to-r from-brand-bg/40 via-transparent to-brand-bg/40 pointer-events-none" />
    </div>

    <div class="absolute inset-0 z-10 mix-blend-difference pointer-events-none">
      <canvas ref="canvasRef" class="w-full h-full opacity-60" />
    </div>

    <div class="absolute bottom-10 end-10 hidden md:block z-10 text-end pointer-events-none">
      <p class="font-mono text-[9px] tracking-widest text-black/40 uppercase">System Interaction Coordinates</p>
      <p class="font-mono text-xs font-medium text-black/60">
        X: {{ mouse.x.toFixed(4) }} / Y: {{ mouse.y.toFixed(4) }}
      </p>
    </div>
  </div>
</template>
