<template>
  <section
    class="relative h-[103vh] min-h-[640px] w-full overflow-hidden bg-gray-500 -mt-36"
  >
    <HeroDoorReveal>
      <div class="relative h-full w-full overflow-hidden">
        <!-- SLIDING TRACK -->
        <div
          ref="track"
          class="flex h-full"
          :style="{ width: `${slides.length * 100}%` }"
        >
          <div
            v-for="slide in slides"
            :key="slide.id"
            class="relative h-full"
            :style="{ width: `${100 / slides.length}%` }"
          >
            <!-- SAMPLE IMAGE: replace with client-supplied photo -->
            <NuxtImg
              :src="slide.image"
              :alt="slide.alt"
              class="absolute inset-0 h-full w-full object-cover"
              style="
                filter: grayscale(0.3) sepia(0.15) hue-rotate(140deg)
                  saturate(1.4) brightness(0.7);
              "
              :loading="slide.id === slides[0].id ? 'eager' : 'lazy'"
              :fetchpriority="slide.id === slides[0].id ? 'high' : 'auto'"
            />
            <div
              class="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10"
            />

            <div
              class="relative z-10 flex h-full max-w-7xl flex-col justify-end md:mx-auto md:px-10 md:pb-36"
            >
              <p class="micro-label text-clinical-100">
                {{ slide.label }}
              </p>
              <h1
                class="mt-4 max-w-3xl font-grotesk text-4xl font-medium leading-[1.05] text-sterile md:text-6xl"
              >
                {{ slide.heading }}
              </h1>
              <p class="mt-5 max-w-xl text-lg text-sterile/70">
                {{ slide.body }}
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
        </div>

        <!-- PREV / NEXT ARROWS -->
        <button
          type="button"
          aria-label="Previous slide"
          class="group absolute left-4 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-sterile/25 bg-ink/30 text-sterile/80 backdrop-blur-sm transition-colors duration-200 hover:border-clinical-100 hover:text-clinical-100 md:left-8"
          @click="prevSlide"
        >
          <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none">
            <path
              d="M15 6l-6 6 6 6"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
        <button
          type="button"
          aria-label="Next slide"
          class="group absolute right-4 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-sterile/25 bg-ink/30 text-sterile/80 backdrop-blur-sm transition-colors duration-200 hover:border-clinical-100 hover:text-clinical-100 md:right-8"
          @click="nextSlideManual"
        >
          <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none">
            <path
              d="M9 6l6 6-6 6"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
      </div>
    </HeroDoorReveal>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import { slides } from "~/data/content";
import gsap from "gsap";
import HeroDoorReveal from "~/components/animations/HeroDoorReveal.vue";
import MagneticButton from "~/components/ui/MagneticButton.vue";
import { useQuoteModal } from "~/composables/useQuoteModal";

const { open: openQuote } = useQuoteModal();

function scrollToProducts() {
  document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
}

// SLIDE 0 = existing content, kept as the default so it's what shows on load

const activeIndex = ref(0);
const track = ref<HTMLElement | null>(null);

const AUTOPLAY_INTERVAL = 5000; // 5 seconds
const slideWidthPercent = 100 / slides.length;

let autoplayTimer: ReturnType<typeof setInterval> | null = null;
let isAnimating = false;

function goToIndexPercent(index: number) {
  return -index * slideWidthPercent;
}

function transitionToSlide(nextIndex: number) {
  if (isAnimating || nextIndex === activeIndex.value) return;
  isAnimating = true;

  gsap.to(track.value, {
    xPercent: goToIndexPercent(nextIndex),
    duration: 2,
    ease: "power2.inOut",
    onComplete: () => {
      activeIndex.value = nextIndex;
      isAnimating = false;
    },
  });
}

function goToIndex(index: number) {
  resetAutoplay();
  transitionToSlide(index);
}

function nextSlide() {
  const next = (activeIndex.value + 1) % slides.length;
  transitionToSlide(next);
}

function nextSlideManual() {
  goToIndex((activeIndex.value + 1) % slides.length);
}

function prevSlide() {
  goToIndex((activeIndex.value - 1 + slides.length) % slides.length);
}

function startAutoplay() {
  autoplayTimer = setInterval(nextSlide, AUTOPLAY_INTERVAL);
}

function resetAutoplay() {
  if (autoplayTimer) clearInterval(autoplayTimer);
  startAutoplay();
}

onMounted(() => {
  gsap.set(track.value, { xPercent: 0 });
  startAutoplay();
});

onUnmounted(() => {
  if (autoplayTimer) clearInterval(autoplayTimer);
});
</script>
