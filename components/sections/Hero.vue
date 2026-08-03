<template>
  <section
    class="relative h-[103vh] min-h-[640px] w-full overflow-hidden bg-gray-500 -mt-36"
  >
    <HeroDoorReveal>
      <div class="relative h-full w-full">
        <!-- SAMPLE IMAGE: replace with client-supplied photo -->
        <NuxtImg
          src="https://images.unsplash.com/photo-1581093458791-9d42e3f1ed3c?auto=format&fit=crop&w=2000&q=80"
          alt="Interior of a modular pharmaceutical cleanroom"
          class="absolute inset-0 h-full w-full object-cover"
          style="
            filter: grayscale(0.3) sepia(0.15) hue-rotate(140deg) saturate(1.4)
              brightness(0.7);
          "
          loading="eager"
          fetchpriority="high"
        />
        <div
          class="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10"
        />

        <div
          class="relative z-10 flex h-full max-w-7xl flex-col justify-end md:mx-auto md:px-10 md:pb-36"
        >
          <p class="micro-label text-clinical-100">
            Industrial Doors · Modular Cleanrooms · Pharma Infrastructure
          </p>
          <!-- SAMPLE COPY — replace before launch -->
          <h1
            class="mt-4 max-w-3xl font-grotesk text-4xl font-medium leading-[1.05] text-sterile md:text-6xl"
          >
            Engineering the Air Around Precision.
          </h1>
          <p class="mt-5 max-w-xl text-lg text-sterile/70">
            BMR EnterPrises designs and builds hermetic doors, modular
            cleanrooms and pharmaceutical infrastructure trusted across pharma,
            biotech, healthcare and advanced manufacturing.
          </p>

          <div class="mt-9 flex flex-wrap gap-4">
            <MagneticButton>
              <button
                type="button"
                class="btn-primary bg-clinical"
                @click="openQuote"
              >
                Get a Quote
              </button>
            </MagneticButton>
            <MagneticButton>
              <button
                type="button"
                class="btn-secondary border-sterile/30 text-sterile hover:border-clinical-100 hover:text-clinical-100"
                @click="scrollToProducts"
              >
                Explore Products
              </button>
            </MagneticButton>
          </div>
        </div>
      </div>
    </HeroDoorReveal>
  </section>
</template>

<script setup lang="ts">
import HeroDoorReveal from "~/components/animations/HeroDoorReveal.vue";
import MagneticButton from "~/components/ui/MagneticButton.vue";
import { useQuoteModal } from "~/composables/useQuoteModal";

const { open: openQuote } = useQuoteModal();

function scrollToProducts() {
  document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
}
</script>
