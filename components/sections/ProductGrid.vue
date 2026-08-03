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
          <p class="micro-label mb-4">
            {{ limit ? "Featured Products" : "Product Categories" }}
          </p>
          <h2 class="heading text-3xl md:text-4xl">
            {{
              limit
                ? "A few systems we're known for"
                : "Systems built for controlled environments"
            }}
          </h2>
        </div>
        <p class="max-w-sm font-serif text-sm text-ink/60">
          <template v-if="limit">
            A snapshot of our core product families — each engineered and
            validated for cleanroom-grade performance.
          </template>
          <template v-else>
            Eight core product families, each engineered and validated for
            cleanroom-grade performance.
          </template>
          <span class="text-ink/40">[Sample copy]</span>
        </p>
      </div>

      <!-- Full catalog uses an asymmetric bento layout (wide/tall spans);
           a curated `limit` collapses to a simple uniform grid. -->
      <div class="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        <RevealOnScroll
          v-for="(p, i) in displayedProducts"
          :key="p.slug"
          as="div"
          :delay="i * 80"
          :class="limit ? '' : spanClass(p.span)"
        >
          <ImageTile
            :image="p.image"
            :alt="p.name"
            :label="p.name"
            :to="`/products/${p.slug}`"
            :aspect-ratio="limit ? '4/5' : tileAspect(p.span)"
          />
        </RevealOnScroll>
      </div>

      <div v-if="limit" class="mt-14 text-center">
        <MagneticButton>
          <NuxtLink to="/products" class="btn-secondary"
            >View All Products</NuxtLink
          >
        </MagneticButton>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { products } from "~/data/products";
import ImageTile from "../ui/ImageTile.vue";
import RevealOnScroll from "../ui/RevealOnScroll.vue";
import MagneticButton from "../ui/MagneticButton.vue";

// Pass `:limit="4"` (e.g. on the homepage) to show a curated few with a
// "View All Products" link through to the full /products catalog page.
// Omit `limit` (e.g. on the /products page itself) to render the complete,
// asymmetric bento-style catalog.
const props = defineProps<{ limit?: number }>();

const displayedProducts = computed(() =>
  props.limit ? products.slice(0, props.limit) : products,
);

function spanClass(span?: string) {
  if (span === "wide") return "col-span-2 md:col-span-2";
  if (span === "tall") return "col-span-1 md:row-span-2";
  return "col-span-1";
}

function tileAspect(span?: string) {
  if (span === "wide") return "16/9";
  if (span === "tall") return "3/5";
  return "4/5";
}
</script>
