<template>
  <div :class="props.class">
    <img
      v-if="!failed"
      :src="logoUrl"
      alt="BMR EnterPrises"
      class="h-16 w-auto md:h-20"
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
import logoUrl from "~/assets/images/BMR-logo.png";

const props = withDefaults(
  defineProps<{ variant?: "light" | "dark"; class?: string }>(),
  {
    variant: "dark",
  },
);

const failed = ref(false);
</script>
