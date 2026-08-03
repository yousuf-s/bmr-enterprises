<template>
  <section class="section-pad bg-sterile-100" data-zone-bg="#ECE8DE">
    <div class="mx-auto max-w-6xl">
      <p class="micro-label mb-4">Why Us</p>
      <h2 class="heading mb-14 text-3xl md:text-4xl">Differentiators that hold up under audit</h2>

      <div class="grid gap-6 md:grid-cols-3">
        <RevealOnScroll
          v-for="(d, i) in differentiators"
          :key="d.title"
          as="div"
          :delay="i * 80"
          class="rounded-2xl border border-ink/10 bg-sterile-50 p-8"
        >
          <IconBadge :name="d.icon" />
          <h3 class="mt-5 font-grotesk text-lg uppercase tracking-wide text-ink">{{ d.title }}</h3>
          <p class="mt-2 font-serif text-sm text-ink/60">{{ d.description }}</p>
        </RevealOnScroll>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { differentiators } from '~/data/content'
import RevealOnScroll from '../ui/RevealOnScroll.vue'
import IconBadge from '../ui/IconBadge.vue'
</script>
