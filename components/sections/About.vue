<template>
  <section id="about" class="section-pad bg-sterile-50" data-zone-bg="#F6F4EF">
    <div class="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
      <RevealOnScroll as="div">
        <p class="micro-label mb-4">About BMR EnterPrises</p>
        <h2 class="heading text-3xl leading-snug md:text-4xl">
          A focused partner for the environments industry depends on.
        </h2>
        <p class="mt-6 font-serif leading-relaxed text-ink/75">
          Headquartered in <strong>Hyderabad, India</strong>, BMR EnterPrises
          is a dedicated infrastructure solutions company focused on industrial
          doors, modular cleanroom systems, and pharmaceutical facility
          solutions. We work closely with project teams across pharmaceuticals,
          biotechnology, healthcare, food &amp; beverage, micro-electronics, and
          automotive — combining specification guidance, quality-checked
          systems, and responsive execution from inquiry to handover.
        </p>

        <div class="mt-8 flex items-baseline gap-3">
          <span class="font-grotesk text-5xl font-semibold text-clinical-500">{{ primaryStat }}</span>
          <span class="font-grotesk text-xs uppercase tracking-widest text-ink/50">Core product systems<br />for controlled environments</span>
        </div>
      </RevealOnScroll>

      <RevealOnScroll as="div" :delay="120" class="relative aspect-[4/5] overflow-hidden rounded-3xl">
        <NuxtImg
          src="https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=1200&q=65"
          alt="BMR EnterPrises industrial door and modular cleanroom infrastructure solutions"
          class="h-full w-full object-cover"
          loading="lazy"
          sizes="sm:100vw md:500px"
        />
      </RevealOnScroll>
    </div>
  </section>
</template>

<script setup lang="ts">
import { stats } from '~/data/content'
import RevealOnScroll from '../ui/RevealOnScroll.vue'

const primaryStat = stats[0] ? `${stats[0].value}${stats[0].suffix}` : '8'
</script>
