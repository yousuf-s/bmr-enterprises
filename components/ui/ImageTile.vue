<template>
  <NuxtLink
    :to="to"
    class="tile group relative block overflow-hidden rounded-2xl bg-ink/5"
    :style="{ aspectRatio }"
  >
    <NuxtImg
      :src="image"
      :alt="alt"
      loading="lazy"
      class="duotone h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
      sizes="sm:100vw md:50vw lg:400px"
    />

    <svg
      class="reticle"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        class="reticle-path"
        d="M6,20 L6,6 L20,6 M80,6 L94,6 L94,20 M94,80 L94,94 L80,94 M20,94 L6,94 L6,80"
        fill="none"
        stroke="var(--tile-accent, #F6F4EF)"
        stroke-width="1.5"
        vector-effect="non-scaling-stroke"
      />
    </svg>

    <div
      class="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent"
    />

    <div class="absolute inset-x-0 bottom-0 overflow-hidden p-5">
      <span
        class="block font-grotesk text-sm uppercase tracking-wide text-sterile-50 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5"
      >
        {{ label }}
      </span>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    image: string;
    alt: string;
    label: string;
    to: string;
    aspectRatio?: string;
  }>(),
  { aspectRatio: "4 / 5" },
);
</script>

<style scoped>
.duotone {
  filter: grayscale(35%) sepia(8%) saturate(120%) hue-rotate(140deg)
    contrast(1.05);
}

.reticle-path {
  stroke-dasharray: 60;
  stroke-dashoffset: 60;
  transition: stroke-dashoffset 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}
.group:hover .reticle-path {
  stroke-dashoffset: 0;
}

@media (prefers-reduced-motion: reduce) {
  .duotone,
  .reticle-path {
    transition: none !important;
  }
}
</style>
