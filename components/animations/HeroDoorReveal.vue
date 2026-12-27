<template>
  <div ref="rootEl" class="relative h-full w-full overflow-hidden">
    <!-- Hero content underneath, revealed as doors part -->
    <div class="absolute inset-0">
      <slot />
    </div>

    <!-- Airlock door panels & drifting particle layer (hidden for reduced motion) -->
    <template v-if="!prefersReduced">
      <div
        ref="motes"
        class="pointer-events-none absolute inset-0 z-20"
        aria-hidden="true"
      >
        <span
          v-for="n in 24"
          :key="n"
          class="mote absolute block h-[3px] w-[3px] rounded-full bg-sterile-50"
          :style="{ top: `${(n * 37) % 100}%`, left: `${(n * 53) % 100}%` }"
        />
      </div>

      <div
        ref="leftDoor"
        class="door-panel absolute inset-y-0 left-0 z-30 w-1/2 border-r border-black/30"
        aria-hidden="true"
      >
        <div class="door-face" />
        <div class="hazard-stripe hazard-stripe--right" />
        <div class="rivets rivets--right" />
      </div>
      <div
        ref="rightDoor"
        class="door-panel absolute inset-y-0 right-0 z-30 w-1/2 border-l border-black/30"
        aria-hidden="true"
      >
        <div class="door-face" />
        <div class="hazard-stripe hazard-stripe--left" />
        <div class="rivets rivets--left" />
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
/**
 * HeroDoorReveal — machined airlock door reveal + drifting laminar motes.
 * Respects `prefers-reduced-motion` (no door panels, no motes, immediate reveal)
 * and cleans up all GSAP timelines/tweens on unmount via `gsap.context()`.
 */
import { ref, onMounted, onBeforeUnmount } from "vue";
import { useReducedMotion } from "~/composables/useReducedMotion";
import { useGsap } from "~/composables/useGsap";

const props = withDefaults(
  defineProps<{ autoplay?: boolean; duration?: number }>(),
  {
    autoplay: true,
    duration: 1.2,
  },
);

const emit = defineEmits<{ (e: "revealed"): void }>();

const { prefersReduced } = useReducedMotion();
const rootEl = ref<HTMLElement | null>(null);
const leftDoor = ref<HTMLElement | null>(null);
const rightDoor = ref<HTMLElement | null>(null);
const motes = ref<HTMLElement | null>(null);

let gsapCtx: { revert: () => void } | null = null;
let unmounted = false;

onMounted(async () => {
  if (prefersReduced.value || !props.autoplay) {
    emit("revealed");
    return;
  }

  const { gsap } = await useGsap();
  if (unmounted || !rootEl.value) return;

  gsapCtx = gsap.context(() => {
    const tl = gsap.timeline({
      delay: 0.5,
      onComplete: () => {
        if (!unmounted) emit("revealed");
      },
    });

    // subtle "pressure release" cue: panels judder inward a hair before parting
    tl.to([leftDoor.value, rightDoor.value], {
      x: (i: number) => (i === 0 ? 4 : -4),
      duration: 0.5,
      ease: "power1.inOut",
    })
      .to(
        leftDoor.value,
        { xPercent: -120, duration: props.duration, ease: "power3.inOut" },
        ">",
      )
      .to(
        rightDoor.value,
        { xPercent: 120, duration: props.duration, ease: "power3.inOut" },
        "<",
      );

    // drifting dust motes, looping gently, started once doors part
    if (motes.value) {
      const dots = motes.value.querySelectorAll<HTMLElement>(".mote");
      gsap.set(dots, { opacity: 0 });
      tl.to(
        dots,
        {
          opacity: () => gsap.utils.random(0.15, 0.5),
          duration: 1,
          stagger: 0.05,
        },
        "-=0.6",
      );
      dots.forEach((dot) => {
        gsap.to(dot, {
          y: `+=${gsap.utils.random(-40, 40)}`,
          x: `+=${gsap.utils.random(-30, 30)}`,
          duration: gsap.utils.random(6, 12),
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: gsap.utils.random(0, 2),
        });
      });
    }
  }, rootEl.value);
});

onBeforeUnmount(() => {
  unmounted = true;
  gsapCtx?.revert();
  gsapCtx = null;
});
</script>

<style scoped>
.door-panel {
  background: linear-gradient(160deg, #2a2f36 0%, #171a1f 55%, #0d0f12 100%);
  box-shadow: inset 0 0 60px rgba(0, 0, 0, 0.5);
}
.door-face {
  position: absolute;
  inset: 0;
  background-image: repeating-linear-gradient(
    100deg,
    rgba(255, 255, 255, 0.03) 0px,
    rgba(255, 255, 255, 0.03) 2px,
    transparent 2px,
    transparent 6px
  );
}
.hazard-stripe {
  position: absolute;
  top: 50%;
  height: 14px;
  width: 64px;
  transform: translateY(-50%);
  background: repeating-linear-gradient(
    45deg,
    theme("colors.oxide.DEFAULT") 0px,
    theme("colors.oxide.DEFAULT") 8px,
    #16181c 8px,
    #16181c 16px
  );
  opacity: 0.85;
}
.hazard-stripe--right {
  right: 0;
}
.hazard-stripe--left {
  left: 0;
}
.rivets {
  position: absolute;
  top: 24px;
  bottom: 24px;
  width: 8px;
  background-image: radial-gradient(
    circle,
    rgba(255, 255, 255, 0.35) 1.5px,
    transparent 1.6px
  );
  background-size: 100% 28px;
  background-repeat: repeat-y;
}
.rivets--right {
  right: 12px;
}
.rivets--left {
  left: 12px;
}
</style>
