<template>
  <div>
    <section class="page-hero" data-zone-bg="#F6F4EF">
      <div class="mx-auto max-w-3xl text-center">
        <h1 class="heading text-3xl leading-tight sm:text-4xl md:text-5xl">
          Sectors We Engineer For
        </h1>
        <p class="mt-5 font-serif text-base text-ink/60 sm:mt-6 sm:text-lg">
          From pharmaceutical manufacturing to micro-electronics fabrication,
          our door and cleanroom systems are specified into some of the most
          demanding controlled environments in the world.
          <span class="block text-sm text-ink/40">[Sample intro copy]</span>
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
        "Pharmaceuticals, biotechnology, healthcare, food & beverage, micro-electronics and automotive industries served by BMR EnterPrises. [Sample meta description]",
    },
  ],
});
</script>
