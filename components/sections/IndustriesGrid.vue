<template>
  <section id="industries" class="section-pad bg-sterile-50" data-zone-bg="#F6F4EF">
    <div class="mx-auto max-w-7xl">
      <p class="micro-label mb-4">Industries Served</p>
      <h2 class="heading mb-14 text-3xl md:text-4xl">Trusted across critical-environment sectors</h2>

      <div class="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        <RevealOnScroll
          v-for="(ind, i) in industries"
          :key="ind.slug"
          as="div"
          :delay="i * 70"
        >
          <ImageTile
            :image="ind.image"
            :alt="ind.name"
            :label="ind.name"
            :to="`/products?industry=${ind.slug}`"
            aspect-ratio="1/1"
          />
        </RevealOnScroll>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { industries } from '~/data/industries'
import ImageTile from '../ui/ImageTile.vue'
import RevealOnScroll from '../ui/RevealOnScroll.vue'
</script>
