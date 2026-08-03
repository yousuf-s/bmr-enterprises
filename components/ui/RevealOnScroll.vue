<template>
  <component :is="as" ref="rootEl">
    <slot />
  </component>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRevealOnScroll } from '~/composables/useRevealOnScroll'

const props = defineProps<{
  as?: string
  delay?: number
}>()

const rootEl = ref<HTMLElement | null>(null)
useRevealOnScroll(rootEl, props.delay ?? 0)
</script>
