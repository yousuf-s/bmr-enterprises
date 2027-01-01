<template>
  <section
    id="vision"
    class="section-pad bg-sterile-100"
    data-zone-bg="#ECE8DE"
  >
    <div class="mx-auto max-w-6xl">
      <RevealOnScroll as="p" class="micro-label mb-4 text-center"
        >Why Partner With Us</RevealOnScroll
      >
      <RevealOnScroll
        as="h2"
        class="heading mb-14 text-center text-3xl md:text-4xl"
      >
        Built for environments where air quality is the product
      </RevealOnScroll>

      <div class="grid gap-8 md:grid-cols-2">
        <RevealOnScroll
          as="div"
          class="overflow-hidden rounded-3xl border border-ink/10 bg-sterile-50"
        >
          <div class="aspect-[16/9] overflow-hidden">
            <NuxtImg
              src="/images/sections/vision.webp"
              alt="Cleanroom interior representing BMR EnterPrises' vision of controlled environments"
              class="h-full w-full object-cover"
              loading="lazy"
              width="1000"
              height="562"
            />
          </div>
          <div class="p-10">
            <span
              class="font-grotesk text-xs uppercase tracking-widest text-oxide-500"
              >Our Vision</span
            >
            <h3 class="heading mt-4 text-2xl">
              A world of contained, controlled environments.
            </h3>
            <p class="mt-4 font-serif text-ink/75">
              To be the trusted infrastructure partner for controlled
              environments across pharmaceuticals, biotechnology, healthcare,
              food &amp; beverage, micro-electronics, and automotive — delivering
              airtight doors and modular cleanroom envelopes engineered so
              reliably that critical operations run without interruption.
            </p>
          </div>
        </RevealOnScroll>

        <RevealOnScroll
          as="div"
          :delay="100"
          class="overflow-hidden rounded-3xl border border-ink/10 bg-sterile-50"
        >
          <div class="aspect-[16/9] overflow-hidden">
            <NuxtImg
              src="/images/sections/mission.webp"
              alt="Engineers inspecting cleanroom door frame alignment representing BMR EnterPrises' mission of engineering integrity"
              class="h-full w-full object-cover"
              loading="lazy"
              width="1000"
              height="562"
            />
          </div>
          <div class="p-10">
            <span
              class="font-grotesk text-xs uppercase tracking-widest text-clinical-500"
              >Our Mission</span
            >
            <h3 class="heading mt-4 text-2xl">
              Engineering integrity, delivered on time.
            </h3>
            <p class="mt-4 font-serif text-ink/75">
              To deliver industrial doors, modular cleanroom panels, and
              pharmaceutical infrastructure aligned with GMP and ISO 14644
              requirements — backed by technical coordination, documented
              quality checks, and single-point accountability from drawing board
              to handover.
            </p>
          </div>
        </RevealOnScroll>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import RevealOnScroll from "../ui/RevealOnScroll.vue";
</script>
