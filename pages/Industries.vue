<template>
  <div>
    <section class="page-hero" data-zone-bg="#F6F4EF">
      <div class="mx-auto max-w-3xl text-center">
        <h1 class="heading text-3xl leading-tight sm:text-4xl md:text-5xl">
          Sectors We Engineer For
        </h1>
        <p class="mt-5 font-serif text-base text-ink/60 sm:mt-6 sm:text-lg">
          From pharmaceutical and biotechnology plants to healthcare, food &amp;
          beverage, micro-electronics, and automotive facilities, our doors and
          modular cleanroom systems are built for strict operational demands.
        </p>
      </div>
    </section>

    <IndustriesGrid />
  </div>
</template>

<script setup lang="ts">
import IndustriesGrid from "~/components/sections/IndustriesGrid.vue";

useHead({
  title: "Industries We Serve | BMR EnterPrises",
  meta: [
    {
      name: "description",
      content:
        "Industrial door, modular cleanroom, and infrastructure solutions engineered by BMR EnterPrises for pharmaceuticals, biotechnology, healthcare, food & beverage, micro-electronics, and automotive sectors.",
    },
  ],
});
</script>
