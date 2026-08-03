<template>
  <div>
    <section class="px-6 pt-32 pb-16 md:px-12" data-zone-bg="#F6F4EF">
      <div class="mx-auto max-w-3xl text-center">
        <p class="micro-label mb-4">Products</p>
        <h1 class="heading text-4xl md:text-5xl">
          Engineered Systems for Controlled Environments
        </h1>
        <p class="mt-6 font-serif text-ink/60">
          Browse our full range of industrial doors, modular cleanroom and
          pharmaceutical infrastructure product families. Every category links
          through to a detail page with specifications, materials and compliance
          notes.
          <span class="block text-sm text-ink/40">[Sample intro copy]</span>
        </p>
      </div>
    </section>

    <ProductGrid />
  </div>
</template>

<script setup lang="ts">
import ProductGrid from "~/components/sections/ProductGrid.vue";

useHead({
  title: "Products | BMR EnterPrises",
  meta: [
    {
      name: "description",
      content:
        "Full catalog of industrial doors, modular cleanroom and pharmaceutical infrastructure products from BMR EnterPrises. [Sample meta description]",
    },
  ],
});
</script>
