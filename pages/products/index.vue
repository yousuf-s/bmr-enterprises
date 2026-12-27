<template>
  <div>
    <section class="page-hero" data-zone-bg="#F6F4EF">
      <div class="mx-auto max-w-3xl text-center">
        <h1 class="heading text-3xl leading-tight sm:text-4xl md:text-5xl">
          Engineered Systems for Controlled Environments
        </h1>
        <p class="mt-5 font-serif text-base text-ink/60 sm:mt-6 sm:text-lg">
          Browse our full range of industrial doors, modular cleanroom and
          pharmaceutical infrastructure product families. Every category links
          through to a detail page with specifications, materials and compliance
          notes.
          <span class="block text-sm text-ink/40">[Sample intro copy]</span>
        </p>
      </div>
    </section>

    <ProductGrid :industry-filter="selectedIndustry" />
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";
import ProductGrid from "~/components/sections/ProductGrid.vue";

const route = useRoute();

const selectedIndustry = computed(() => {
  const value = route.query.industry;
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
});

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
