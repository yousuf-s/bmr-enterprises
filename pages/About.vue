<template>
  <div>
    <section class="page-hero" data-zone-bg="#F6F4EF">
      <div class="mx-auto max-w-3xl text-center">
        <h1 class="heading text-3xl leading-tight sm:text-4xl md:text-5xl">
          Built for Controlled Environments
        </h1>
        <p class="mt-5 font-serif text-base text-ink/60 sm:mt-6 sm:text-lg">
          A Hyderabad-based infrastructure partner delivering precision
          industrial doors, modular cleanrooms, and pharmaceutical systems
          tailored for demanding controlled environments.
        </p>
      </div>
    </section>

    <About />
    <WhyUs />
    <TrustBar />
  </div>
</template>

<script setup lang="ts">
import About from "~/components/sections/About.vue";
import WhyUs from "~/components/sections/WhyUs.vue";
import TrustBar from "~/components/sections/TrustBar.vue";

useHead({
  title: "About Us | BMR EnterPrises",
  meta: [
    {
      name: "description",
      content:
        "Learn about BMR EnterPrises — a Hyderabad-based solutions partner delivering industrial doors, modular cleanrooms, and pharmaceutical infrastructure across critical industries.",
    },
  ],
});
</script>
