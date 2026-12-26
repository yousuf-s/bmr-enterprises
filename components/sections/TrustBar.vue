<template>
  <section class="bg-ink py-16 text-sterile-50" data-zone-bg="#101312">
    <div class="mx-auto max-w-6xl px-6 md:px-12">
      <div class="grid grid-cols-1 gap-8 sm:grid-cols-3">
        <div v-for="s in stats" :key="s.label" class="text-center">
          <CountUp :value="s.value" :suffix="s.suffix" />
          <p class="mt-2 font-grotesk text-xs uppercase tracking-widest text-sterile-100/50">
            {{ s.label }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { stats } from '~/data/content'
import CountUp from '../ui/CountUp.vue'
</script>
