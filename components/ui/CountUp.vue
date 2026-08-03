<template>
  <span ref="el" class="font-grotesk text-4xl font-semibold text-sterile-50 md:text-5xl">{{ display }}{{ suffix }}</span>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps<{ value: number; suffix?: string; duration?: number }>()
const el = ref<HTMLElement | null>(null)
const display = ref(0)
let observer: IntersectionObserver | null = null

function animate() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced) {
    display.value = props.value
    return
  }
  const duration = props.duration ?? 1400
  const start = performance.now()

  function tick(now: number) {
    const progress = Math.min((now - start) / duration, 1)
    display.value = Math.round(props.value * (1 - Math.pow(1 - progress, 3)))
    if (progress < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}

onMounted(() => {
  if (!el.value) return
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate()
          observer?.disconnect()
        }
      })
    },
    { threshold: 0.4 }
  )
  observer.observe(el.value)
})

onBeforeUnmount(() => observer?.disconnect())
</script>
