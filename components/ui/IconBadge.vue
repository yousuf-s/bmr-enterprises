<template>
  <span class="flex h-11 w-11 items-center justify-center rounded-full bg-clinical-50 text-clinical-500">
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
      <path v-if="name === 'shield'" d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
      <g v-else-if="name === 'layers'">
        <path d="M12 3l9 5-9 5-9-5 9-5z" />
        <path d="M3 13l9 5 9-5" />
      </g>
      <path v-else-if="name === 'clock'" d="M12 8v4l3 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      <path v-else-if="name === 'wrench'" d="M14.7 6.3a4 4 0 10-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 005.4-5.4l-2 2-2-2 2-2z" />
      <path v-else-if="name === 'globe'" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0zM3 12h18M12 3a13 13 0 010 18 13 13 0 010-18z" />
      <path v-else d="M5 13l4 4L19 7" />
    </svg>
  </span>
</template>

<script setup lang="ts">
defineProps<{ name: string }>()
</script>
