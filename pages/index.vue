<template>
  <Hero />
  <VisionMission />
  <ProductGrid :limit="4" />
  <Testimonials />
</template>

<script setup lang="ts">
/* To Do: Home page
- Vison
- Products
- Clients
- Footer
*/
import Hero from "~/components/sections/Hero.vue";
import VisionMission from "~/components/sections/VisionMission.vue";
import About from "~/components/sections/About.vue";
import ProductGrid from "~/components/sections/ProductGrid.vue";
import IndustriesGrid from "~/components/sections/IndustriesGrid.vue";
import ProcessSteps from "~/components/sections/ProcessSteps.vue";
import WhyUs from "~/components/sections/WhyUs.vue";
import TrustBar from "~/components/sections/TrustBar.vue";
import Testimonials from "~/components/sections/Testimonials.vue";
import NewsEvents from "~/components/sections/NewsEvents.vue";

const { open } = useQuoteModal();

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
