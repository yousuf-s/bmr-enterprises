<template>
  <div :class="props.class">
    <img
      v-if="!failed"
      src="/assets/images/BMR-logo.png"
      alt="BMR EnterPrises"
      class="h-24 w-auto"
      :class="variant === 'light' ? 'brightness-0 invert' : ''"
      @error="failed = true"
    />
    <span
      v-else
      class="font-grotesk text-lg font-semibold uppercase tracking-widest2"
      :class="variant === 'light' ? 'text-sterile' : 'text-ink'"
    >
      BMR ENTERPRISES
    </span>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

const props = withDefaults(
  defineProps<{ variant?: "light" | "dark"; class?: string }>(),
  {
    variant: "dark",
  },
);

const failed = ref(false);
// Bound dynamically (rather than a static `src="..."`) so Vue's SFC compiler
// does not attempt to resolve this root-relative public asset path as a
// build-time module import.
</script>
