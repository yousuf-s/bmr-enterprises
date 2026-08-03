<template>
  <section id="news" class="section-pad bg-sterile-50" data-zone-bg="#F6F4EF">
    <div class="mx-auto max-w-6xl">
      <div class="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p class="micro-label mb-4">News & Events</p>
          <h2 class="heading text-3xl md:text-4xl">Meet us on the floor</h2>
        </div>
        <MagneticButton variant="primary" @click="$emit('open-quote')">Talk to Our Team</MagneticButton>
      </div>

      <div class="grid gap-6 md:grid-cols-2">
        <RevealOnScroll
          v-for="(e, i) in newsEvents"
          :key="e.title"
          as="div"
          :delay="i * 80"
          class="flex items-start gap-6 rounded-2xl border border-ink/10 bg-sterile-100 p-6"
        >
          <div class="shrink-0 rounded-lg bg-clinical-50 px-4 py-3 text-center">
            <span class="block font-grotesk text-xs uppercase tracking-widest text-clinical-500">{{ e.date }}</span>
          </div>
          <div>
            <h3 class="font-grotesk text-lg text-ink">{{ e.title }}</h3>
            <p class="mt-1 text-sm text-ink/50">{{ e.location }}</p>
          </div>
        </RevealOnScroll>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { newsEvents } from '~/data/content'
import RevealOnScroll from '../ui/RevealOnScroll.vue'
import MagneticButton from '../ui/MagneticButton.vue'

defineEmits(['open-quote'])
</script>
