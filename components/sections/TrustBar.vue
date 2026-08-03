<template>
  <section class="bg-ink py-16 text-sterile-50" data-zone-bg="#101312">
    <div class="mx-auto max-w-6xl px-6 md:px-12">
      <div class="grid grid-cols-2 gap-8 md:grid-cols-4">
        <div v-for="s in stats" :key="s.label" class="text-center">
          <CountUp :value="s.value" :suffix="s.suffix" />
          <p class="mt-2 font-grotesk text-xs uppercase tracking-widest text-sterile-100/50">{{ s.label }}</p>
        </div>
      </div>
    </div>

    <div class="mt-14 overflow-hidden border-t border-sterile-100/10 pt-10">
      <p class="mb-6 text-center micro-label text-sterile-100/40">Certified & Compliant</p>
      <div class="marquee-track">
        <span v-for="c in [...certifications, ...certifications]" :key="c.name + Math.random()" class="mx-8 whitespace-nowrap font-grotesk text-sm uppercase tracking-widest text-sterile-100/50">
          {{ c.name }}
        </span>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { stats, certifications } from '~/data/content'
import CountUp from '../ui/CountUp.vue'
</script>
