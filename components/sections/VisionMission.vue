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
              src="https://drive.google.com/file/d/1DpKEL1BmrJhFDuKu-1NRzMOkO_X7Iyut/view?usp=drive_link"
              alt="Cleanroom interior representing BMR EnterPrises' vision of controlled environments"
              class="duotone h-full w-full object-cover"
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
            <p class="mt-4 font-serif text-ink/70">
              We imagine every pharmaceutical, biotech and
              precision-manufacturing facility running on infrastructure that
              disappears into the background — airtight doors that never fail a
              seal check, cleanroom envelopes that hold classification for
              decades, and systems engineered so quietly reliable that our
              clients stop thinking about them altogether. That reliability is
              the whole point.
              <span class="block text-sm text-ink/40">[Sample copy]</span>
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
              src="https://drive.google.com/file/d/1_-wyeGgVH-g9iMNjLwTu0Xbd6E765q6v/view?usp=drive_link"
              alt="Fabrication facility representing BMR EnterPrises' mission of engineering integrity"
              class="duotone h-full w-full object-cover"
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
            <p class="mt-4 font-serif text-ink/70">
              To design, fabricate and install industrial door and cleanroom
              systems that meet the strictest compliance standards — GMP, ISO
              14644 and beyond — without ever trading away delivery speed. Every
              project is backed by in-house engineering, documented quality
              checks, and a single point of accountability from first drawing to
              commissioning sign-off.
              <span class="block text-sm text-ink/40">[Sample copy]</span>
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

<style scoped>
.duotone {
  filter: grayscale(35%) sepia(8%) saturate(120%) hue-rotate(140deg)
    contrast(1.05);
}
</style>
