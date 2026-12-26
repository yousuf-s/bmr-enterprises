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
        "BMR EnterPrises engineers hermetic industrial doors, modular cleanrooms and pharmaceutical infrastructure for pharma, biotech, healthcare, food & beverage, micro-electronics and automotive. [Sample meta description]",
    },
    {
      property: "og:title",
      content: "BMR EnterPrises | Controlled Environments, Engineered Right",
    },
  ],
});
</script>
