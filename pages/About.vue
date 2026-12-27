<template>
  <div>
    <section class="page-hero" data-zone-bg="#F6F4EF">
      <div class="mx-auto max-w-3xl text-center">
        <h1 class="heading text-3xl leading-tight sm:text-4xl md:text-5xl">
          Two Decades of Controlled Environments
        </h1>
        <p class="mt-5 font-serif text-base text-ink/60 sm:mt-6 sm:text-lg">
          A closer look at who we are, why our clients trust us with critical
          infrastructure, and the track record behind that trust.
          <span class="block text-sm text-ink/40">[Sample intro copy]</span>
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
        "Learn about BMR EnterPrises — company history, differentiators and track record delivering industrial door and cleanroom projects. [Sample meta description]",
    },
  ],
});
</script>
