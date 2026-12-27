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
import { ref, onBeforeUnmount } from "vue";
import { useMagneticHover } from "~/composables/useMagneticHover";

const props = withDefaults(defineProps<{ strength?: number }>(), {
  strength: 10,
});

const btnEl = ref<HTMLElement | null>(null);
const { handleMove, handleLeave, cleanup } = useMagneticHover(
  btnEl,
  props.strength,
);

onBeforeUnmount(cleanup);
</script>
