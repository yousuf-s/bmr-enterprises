<template>
  <div>
    <section class="px-6 pt-32 pb-16 md:px-12" data-zone-bg="#F6F4EF">
      <div class="mx-auto max-w-3xl text-center">
        <p class="micro-label mb-4">Industries</p>
        <h1 class="heading text-4xl md:text-5xl">Sectors We Engineer For</h1>
        <p class="mt-6 font-serif text-ink/60">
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
