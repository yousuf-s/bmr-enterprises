<template>
  <section
    id="clients"
    class="section-pad bg-sterile-100"
    data-zone-bg="#ECE8DE"
  >
    <div class="mx-auto max-w-6xl">
      <p class="micro-label mb-4">Our Clients</p>
      <h2 class="heading mb-14 text-3xl md:text-4xl">
        Trusted by teams who can't afford downtime
      </h2>

      <div class="grid gap-6 md:grid-cols-3">
        <RevealOnScroll
          v-for="(t, i) in testimonials"
          :key="t.name"
          as="figure"
          :delay="i * 90"
          class="rounded-2xl border border-ink/10 bg-sterile-50 p-8"
        >
          <blockquote class="font-serif text-ink/80">
            "{{ t.quote }}"
          </blockquote>
          <figcaption class="mt-6 flex items-center gap-4">
            <span
              class="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-ink/10"
            >
              <NuxtImg
                :src="t.image"
                :alt="`${t.name}, ${t.role} at ${t.company}`"
                class="duotone h-full w-full object-cover"
                loading="lazy"
                width="48"
                height="48"
              />
            </span>
            <span
              class="font-grotesk text-xs uppercase tracking-widest text-ink/50"
            >
              <span class="block text-ink">{{ t.name }}</span>
              {{ t.role }}, {{ t.company }}
            </span>
          </figcaption>
        </RevealOnScroll>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { testimonials } from "~/data/content";
import RevealOnScroll from "../ui/RevealOnScroll.vue";
</script>

<style scoped>
.duotone {
  filter: grayscale(35%) sepia(8%) saturate(120%) hue-rotate(140deg)
    contrast(1.05);
}
</style>
