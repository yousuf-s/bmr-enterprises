<template>
  <section
    id="hero-section"
    class="relative -mt-36 h-[103vh] min-h-[640px] w-full overflow-hidden bg-gray-500"
  >
    <HeroDoorReveal>
      <div class="relative h-full w-full overflow-hidden">
        <!-- SLIDING TRACK: [lastClone, ...slides, firstClone] for seamless bi-directional wrap -->
        <div
          ref="track"
          class="flex h-full"
          :style="{ width: `${trackSlides.length * 100}%` }"
        >
          <div
            v-for="(item, trackIndex) in trackSlides"
            :key="`${item.slide.id}-${item.kind}-${trackIndex}`"
            class="relative h-full"
            :style="{ width: `${100 / trackSlides.length}%` }"
            :aria-hidden="item.isClone ? 'true' : undefined"
          >
            <NuxtImg
              :src="item.slide.image"
              :alt="item.isClone ? '' : item.slide.alt"
              class="absolute inset-0 h-full w-full object-cover"
              style="
                filter: grayscale(0.3) sepia(0.15) hue-rotate(140deg)
                  saturate(1.4) brightness(0.7);
              "
              :loading="item.kind === 'real' && item.realIndex === 0 ? 'eager' : 'lazy'"
              :fetchpriority="item.kind === 'real' && item.realIndex === 0 ? 'high' : 'auto'"
            />
            <div
              class="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10"
            />

            <div
              class="relative z-10 flex h-full max-w-7xl flex-col justify-end md:mx-auto md:px-10 md:pb-36"
            >
              <p class="micro-label text-clinical-100">
                {{ item.slide.label }}
              </p>
              <component
                :is="item.kind === 'real' && item.realIndex === 0 ? 'h1' : 'h2'"
                class="mt-4 max-w-3xl font-grotesk text-4xl font-medium leading-[1.05] text-sterile md:text-6xl"
              >
                {{ item.slide.heading }}
              </component>
              <p class="mt-5 max-w-xl text-lg text-sterile/70">
                {{ item.slide.body }}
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
import { ref, computed, onMounted, onUnmounted } from "vue";
import { slides, type Slide } from "~/data/content";
import HeroDoorReveal from "~/components/animations/HeroDoorReveal.vue";
import MagneticButton from "~/components/ui/MagneticButton.vue";
import { useQuoteModal } from "~/composables/useQuoteModal";
import { useReducedMotion } from "~/composables/useReducedMotion";
import { useGsap } from "~/composables/useGsap";

interface TrackSlide {
  slide: Slide;
  kind: "clone-prev" | "real" | "clone-next";
  realIndex: number;
  isClone: boolean;
}

const { open: openQuote } = useQuoteModal();
const { prefersReduced } = useReducedMotion();

function scrollToProducts() {
  document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
}

const trackSlides = computed<TrackSlide[]>(() => {
  if (slides.length === 0) return [];
  if (slides.length === 1) {
    return [{ slide: slides[0], kind: "real", realIndex: 0, isClone: false }];
  }
  return [
    {
      slide: slides[slides.length - 1],
      kind: "clone-prev",
      realIndex: slides.length - 1,
      isClone: true,
    },
    ...slides.map((slide, realIndex) => ({
      slide,
      kind: "real" as const,
      realIndex,
      isClone: false,
    })),
    {
      slide: slides[0],
      kind: "clone-next",
      realIndex: 0,
      isClone: true,
    },
  ];
});

const hasClones = computed(() => slides.length > 1);
const activeIndex = ref(0);
const track = ref<HTMLElement | null>(null);

const AUTOPLAY_INTERVAL = 5000;
const slideWidthPercent = computed(() =>
  trackSlides.value.length > 0 ? 100 / trackSlides.value.length : 100,
);

let autoplayTimer: ReturnType<typeof setInterval> | null = null;
let isAnimating = false;

function realToTrackIndex(realIndex: number) {
  return hasClones.value ? realIndex + 1 : realIndex;
}

function indexToXPercent(trackIndex: number) {
  return -trackIndex * slideWidthPercent.value;
}

async function transitionToSlide(
  nextIndex: number,
  { wrapDirection }: { wrapDirection?: "forward" | "backward" } = {},
) {
  if (isAnimating || !track.value || slides.length === 0) return;

  const normalizedNext =
    ((nextIndex % slides.length) + slides.length) % slides.length;

  let targetTrackIndex = realToTrackIndex(normalizedNext);
  let snapTrackIndex: number | null = null;

  if (hasClones.value && wrapDirection === "forward") {
    targetTrackIndex = slides.length + 1; // clone-next (first slide at end)
    snapTrackIndex = 1; // real first slide
  } else if (hasClones.value && wrapDirection === "backward") {
    targetTrackIndex = 0; // clone-prev (last slide at start)
    snapTrackIndex = slides.length; // real last slide
  } else if (normalizedNext === activeIndex.value) {
    return;
  }

  isAnimating = true;

  if (prefersReduced.value) {
    track.value.style.transform = `translate3d(${indexToXPercent(realToTrackIndex(normalizedNext))}%, 0, 0)`;
    activeIndex.value = normalizedNext;
    isAnimating = false;
    return;
  }

  const { gsap } = await useGsap();
  gsap.to(track.value, {
    xPercent: indexToXPercent(targetTrackIndex),
    duration: 1.4,
    ease: "power2.inOut",
    onComplete: () => {
      if (snapTrackIndex !== null && track.value) {
        gsap.set(track.value, { xPercent: indexToXPercent(snapTrackIndex) });
      }
      activeIndex.value = normalizedNext;
      isAnimating = false;
    },
  });
}

function nextSlide() {
  const isLast = activeIndex.value === slides.length - 1;
  void transitionToSlide(isLast ? 0 : activeIndex.value + 1, {
    wrapDirection: isLast ? "forward" : undefined,
  });
}

function nextSlideManual() {
  resetAutoplay();
  nextSlide();
}

function prevSlide() {
  resetAutoplay();
  const isFirst = activeIndex.value === 0;
  const target = isFirst ? slides.length - 1 : activeIndex.value - 1;
  void transitionToSlide(target, {
    wrapDirection: isFirst ? "backward" : undefined,
  });
}

function startAutoplay() {
  if (prefersReduced.value || slides.length <= 1) return;
  autoplayTimer = setInterval(nextSlide, AUTOPLAY_INTERVAL);
}

function resetAutoplay() {
  if (autoplayTimer) clearInterval(autoplayTimer);
  startAutoplay();
}

onMounted(async () => {
  const initialTrackIndex = realToTrackIndex(0);
  if (track.value) {
    if (prefersReduced.value) {
      track.value.style.transform = `translate3d(${indexToXPercent(initialTrackIndex)}%, 0, 0)`;
    } else {
      const { gsap } = await useGsap();
      gsap.set(track.value, { xPercent: indexToXPercent(initialTrackIndex) });
    }
  }
  startAutoplay();
});

onUnmounted(() => {
  if (autoplayTimer) clearInterval(autoplayTimer);
});
</script>
