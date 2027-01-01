<template>
  <div>
    <section class="page-hero" data-zone-bg="#F6F4EF">
      <div class="mx-auto max-w-3xl text-center">
        <h1 class="heading text-3xl leading-tight sm:text-4xl md:text-5xl">
          Engineered Systems for Controlled Environments
        </h1>
        <p class="mt-5 font-serif text-base text-ink/60 sm:mt-6 sm:text-lg">
          Explore our complete range of industrial doors, modular cleanroom
          panels, HVAC air handling units, storage racks, and turnkey
          pharmaceutical infrastructure solutions.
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
        "Full catalog of industrial doors, modular cleanroom panels, insulated partitions, heavy duty racks, HVAC systems, and turnkey pharmaceutical infrastructure from BMR EnterPrises.",
    },
  ],
});
</script>
