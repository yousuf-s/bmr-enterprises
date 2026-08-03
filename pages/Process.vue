<template>
  <div>
    <section
      class="bg-sterile-50 px-6 pt-32 pb-16 md:px-12"
      data-zone-bg="#F6F4EF"
    >
      <div class="mx-auto max-w-3xl text-center">
        <p class="micro-label mb-4">Our Process</p>
        <h1 class="heading text-4xl md:text-5xl">
          From Inquiry to After-Sales
        </h1>
        <p class="mt-6 font-serif text-ink/60">
          A transparent, milestone-driven process that takes your project from
          first conversation to a validated, fully commissioned facility — with
          a single point of accountability throughout.
          <span class="block text-sm text-ink/40">[Sample intro copy]</span>
        </p>
      </div>
    </section>

    <ProcessSteps />
  </div>
</template>

<script setup lang="ts">
import ProcessSteps from "~/components/sections/ProcessSteps.vue";

useHead({
  title: "Our Process | BMR EnterPrises",
  meta: [
    {
      name: "description",
      content:
        "How BMR EnterPrises takes a project from inquiry through design, fabrication, installation, commissioning and after-sales support. [Sample meta description]",
    },
  ],
});
</script>
