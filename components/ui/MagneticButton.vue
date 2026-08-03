<template>
  <span
    ref="btnEl"
    class="inline-block will-change-transform"
    @mousemove="handleMove"
    @mouseleave="handleLeave"
  >
    <slot />
  </span>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useMagneticHover } from "~/composables/useMagneticHover";

const props = defineProps<{
  variant?: "primary" | "secondary";
  type?: "button" | "submit";
}>();
defineEmits(["click"]);

const btnEl = ref<HTMLElement | null>(null);
const { handleMove, handleLeave } = useMagneticHover(btnEl, 10);
</script>
