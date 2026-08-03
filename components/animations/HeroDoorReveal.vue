<template>
  <div class="relative h-full w-full overflow-hidden">
    <!-- Hero content underneath, revealed as doors part -->
    <div class="absolute inset-0">
      <slot />
    </div>

    <!-- Drifting particle layer (visual-only "filtered air" cue) -->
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

    <!-- Airlock door panels -->
    <template v-if="!prefersReduced">
      <div
        ref="leftDoor"
        class="door-panel absolute inset-y-0 left-0 z-30 w-1/2 border-r border-black/30"
        aria-hidden="true"
      >
        <div class="door-face" />
        <div class="hazard-stripe hazard-stripe--right" />
        <div class="gauge gauge--left">
          <span class="gauge-needle" />
        </div>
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
 * HeroDoorReveal — the site's signature page-load moment (§1.2).
 *
 * Two heavy machined-metal panels (styled like a cleanroom airlock door,
 * complete with rivets, a warning stripe, and a pressure-gauge detail)
 * cover the hero on load. On mount they slide apart horizontally with a
 * mechanical ease, doubling as the reveal for the hero content underneath.
 * Fine dust motes drift across the revealed hero afterward to suggest
 * filtered laminar air.
 *
 * Props:
 *  - autoplay (default true): start the reveal on mount
 *  - duration: seconds for each panel's slide
 *
 * Reduced motion: panels are simply absent (display: none) and the hero
 * content is visible immediately — no slide, no motes.
 */
import { ref, onMounted } from "vue";
import { useReducedMotion } from "~/composables/useReducedMotion";
import { useGsap } from "~/composables/useGsap";

withDefaults(defineProps<{ autoplay?: boolean; duration?: number }>(), {
  autoplay: true,
  duration: 1.1,
});

const emit = defineEmits<{ (e: "revealed"): void }>();

const { prefersReduced } = useReducedMotion();
const leftDoor = ref<HTMLElement | null>(null);
const rightDoor = ref<HTMLElement | null>(null);
const motes = ref<HTMLElement | null>(null);
const doorsDone = ref(false);

onMounted(async () => {
  if (prefersReduced.value) {
    doorsDone.value = true;
    emit("revealed");
    return;
  }

  const { gsap } = await useGsap();

  const tl = gsap.timeline({
    delay: 0.5,
    onComplete: () => {
      doorsDone.value = true;
      emit("revealed");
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
      { xPercent: -120, duration: 1.2, ease: "power3.inOut" },
      ">",
    )
    .to(
      rightDoor.value,
      { xPercent: 120, duration: 1.2, ease: "power3.inOut" },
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
.gauge {
  position: absolute;
  top: 32px;
  right: 32px;
  width: 56px;
  height: 56px;
  border-radius: 9999px;
  border: 2px solid rgba(255, 255, 255, 0.25);
  background: radial-gradient(circle at 35% 30%, #3a4148, #14171b);
}
.gauge-needle {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 20px;
  height: 2px;
  background: theme("colors.oxide.DEFAULT");
  transform-origin: 0 50%;
  transform: rotate(35deg);
}
</style>
