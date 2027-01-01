<template>
  <Hero />
  <VisionMission />
  <ProductGrid :limit="4" />
  <Testimonials />
</template>

<script setup lang="ts">
import Hero from "~/components/sections/Hero.vue";
import VisionMission from "~/components/sections/VisionMission.vue";
import ProductGrid from "~/components/sections/ProductGrid.vue";
import Testimonials from "~/components/sections/Testimonials.vue";

useHead({
  title:
    "BMR EnterPrises | Industrial Doors, Modular Cleanroom & Pharma Infrastructure",
  meta: [
    {
      name: "description",
      content:
        "BMR EnterPrises delivers industrial doors, modular cleanrooms, and pharmaceutical infrastructure from Hyderabad, India for pharmaceuticals, biotechnology, healthcare, food & beverage, micro-electronics, and automotive.",
    },
    {
      property: "og:title",
      content: "BMR EnterPrises | Industrial Doors & Modular Cleanroom Solutions",
    },
  ],
});
</script>
