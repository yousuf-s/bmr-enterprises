<template>
  <component :is="as" ref="rootEl">
    <slot />
  </component>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRevealOnScroll } from '~/composables/useRevealOnScroll'

const props = withDefaults(
  defineProps<{
    as?: string
    delay?: number
  }>(),
  {
    as: 'div',
    delay: 0,
  },
)

const rootEl = ref<HTMLElement | null>(null)
useRevealOnScroll(rootEl, props.delay)
</script>
