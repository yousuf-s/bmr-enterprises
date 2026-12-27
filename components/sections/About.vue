<template>
  <section id="about" class="section-pad bg-sterile-50" data-zone-bg="#F6F4EF">
    <div class="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
      <RevealOnScroll as="div">
        <p class="micro-label mb-4">About BMR EnterPrises</p>
        <h2 class="heading text-3xl leading-snug md:text-4xl">
          Two decades of building the environments industry depends on.
        </h2>
        <p class="mt-6 font-serif text-ink/70">
          Founded in <strong>2004</strong>, BMR EnterPrises began as a fabricator of industrial doors
          and has grown into a full-scope partner for modular cleanroom and pharmaceutical
          infrastructure projects across multiple continents. Every system we ship carries the same
          engineering discipline our first client trusted us with.
          <span class="block text-sm text-ink/40">[Sample company story — replace with verified history]</span>
        </p>

        <div class="mt-8 flex items-baseline gap-3">
          <span class="font-grotesk text-5xl font-semibold text-clinical-500">{{ yearsStat }}</span>
          <span class="font-grotesk text-xs uppercase tracking-widest text-ink/50">Years delivering<br />controlled environments</span>
        </div>
      </RevealOnScroll>

      <RevealOnScroll as="div" :delay="120" class="relative aspect-[4/5] overflow-hidden rounded-3xl">
        <NuxtImg
          src="https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=1200&q=65"
          alt="BMR EnterPrises fabrication facility producing hermetic door systems"
          class="duotone h-full w-full object-cover"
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

const yearsStat = stats[0] ? `${stats[0].value}${stats[0].suffix}` : '20+'
</script>
