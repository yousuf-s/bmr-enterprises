<template>
  <section
    id="products"
    class="section-pad bg-sterile-100"
    data-zone-bg="#ECE8DE"
  >
    <div class="mx-auto max-w-7xl">
      <div
        class="mb-14 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end"
      >
        <div>
          <p class="micro-label mb-4">Featured Products</p>
          <h2 class="heading text-3xl md:text-4xl">
            A few systems we're known for
          </h2>
        </div>
        <p class="max-w-sm font-serif text-sm text-ink/60">
          A snapshot of our core product families — each engineered and
          validated for cleanroom-grade performance.
          <span class="text-ink/40">[Sample copy]</span>
        </p>
      </div>

      <!-- Curated selection: uniform grid, image + product name only -->
      <div class="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        <RevealOnScroll
          v-for="(p, i) in featuredProducts"
          :key="p.slug"
          as="div"
          :delay="i * 80"
        >
          <ImageTile
            :image="p.image"
            :alt="p.name"
            :label="p.name"
            :to="`/products/${p.slug}`"
            aspect-ratio="4/5"
          />
        </RevealOnScroll>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { products } from "~/data/products";
import ImageTile from "../ui/ImageTile.vue";
import RevealOnScroll from "../ui/RevealOnScroll.vue";

// Landing page shows a curated few rather than the full catalog;
// swap this slice for a `featured: true` flag in data/products.ts
// once the client has a preferred set to highlight.
const featuredProducts = products.slice(0, 4);
</script>
