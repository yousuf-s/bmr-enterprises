<template>
  <section id="process" ref="sectionEl" class="section-pad relative bg-clinical-700 text-sterile-50" data-zone-bg="#082C2A">
    <div class="mx-auto max-w-6xl">
      <p class="micro-label mb-4 text-oxide-300">How It Works</p>
      <h2 class="heading mb-16 text-3xl md:text-4xl">From inquiry to after-sales, in five moves</h2>

      <div class="relative">
        <!-- Self-drawing connector line -->
        <svg
          class="absolute left-6 top-0 hidden h-full w-4 md:block"
          :viewBox="`0 0 4 ${processSteps.length * 220}`"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <line
            ref="lineEl"
            x1="2"
            y1="0"
            :x2="2"
            :y2="processSteps.length * 220"
            stroke="#B5652E"
            stroke-width="2"
            stroke-dasharray="4 6"
          />
          <line
            ref="progressLineEl"
            x1="2"
            y1="0"
            :x2="2"
            :y2="processSteps.length * 220"
            stroke="#F1DCC9"
            stroke-width="2"
          />
        </svg>

        <ol class="space-y-16 md:pl-20">
          <li v-for="(step, i) in processSteps" :key="step.index" class="relative">
            <RevealOnScroll as="div" :delay="i * 100" class="grid gap-4 md:grid-cols-[auto,1fr] md:items-start md:gap-8">
              <span class="font-grotesk text-5xl font-semibold text-sterile-50/20 md:text-6xl">{{ step.index }}</span>
              <div>
                <h3 class="font-grotesk text-xl uppercase tracking-wide text-sterile-50">{{ step.title }}</h3>
                <p class="mt-2 max-w-lg font-serif text-sterile-100/70">{{ step.description }}</p>
              </div>
            </RevealOnScroll>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { processSteps } from '~/data/process'
import RevealOnScroll from '../ui/RevealOnScroll.vue'

const sectionEl = ref<HTMLElement | null>(null)
const progressLineEl = ref<SVGLineElement | null>(null)
let ticking = false

function updateProgress() {
  if (!sectionEl.value || !progressLineEl.value) return
  const rect = sectionEl.value.getBoundingClientRect()
  const viewportH = window.innerHeight
  const total = rect.height
  const visible = Math.min(Math.max(viewportH - rect.top, 0), total)
  const ratio = Math.min(visible / total, 1)

  const length = progressLineEl.value.getTotalLength()
  progressLineEl.value.style.strokeDasharray = `${length}`
  progressLineEl.value.style.strokeDashoffset = `${length * (1 - ratio)}`
  ticking = false
}

function onScroll() {
  if (ticking) return
  ticking = true
  requestAnimationFrame(updateProgress)
}

onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced) {
    if (progressLineEl.value) progressLineEl.value.style.strokeDashoffset = '0'
    return
  }
  updateProgress()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>
