<template>
  <div
    v-if="!failed"
    class="pointer-events-none fixed inset-0 z-30 flex items-center justify-center transition-opacity duration-500"
    :class="visible ? 'opacity-[0.06]' : 'opacity-0'"
    aria-hidden="true"
  >
    <img
      :src="logoUrl"
      alt=""
      class="w-52 max-w-[60vw] select-none grayscale md:w-64"
      @error="failed = true"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, onBeforeUnmount, nextTick } from "vue";
import { useRoute } from "vue-router";
import logoUrl from "~/assets/images/BMR-logo.png";

const route = useRoute();
const visible = ref(false);
const failed = ref(false);
let observer: IntersectionObserver | null = null;

function disconnectObserver() {
  observer?.disconnect();
  observer = null;
}

async function setupObserver() {
  disconnectObserver();

  // Always show on non-home pages
  if (route.path !== "/") {
    visible.value = true;
    return;
  }

  await nextTick();
  const heroEl = document.getElementById("hero-section");
  if (!heroEl) {
    visible.value = true;
    return;
  }

  // Hide while Hero is in view, show once scrolled past it
  observer = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      if (!entry) return;
      visible.value = !entry.isIntersecting;
    },
    { threshold: 0.1 },
  );
  observer.observe(heroEl);
}

onMounted(() => {
  void setupObserver();
});

watch(
  () => route.path,
  () => {
    void setupObserver();
  },
);

onBeforeUnmount(() => {
  disconnectObserver();
});
</script>
