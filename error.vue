<template>
  <div
    class="flex min-h-screen flex-col items-center justify-center bg-sterile px-6 text-center text-ink"
  >
    <p class="micro-label mb-3">Error {{ error.statusCode }}</p>
    <h1 class="heading text-3xl md:text-5xl">
      {{
        error.statusCode === 404
          ? "Page not found"
          : "Something went wrong"
      }}
    </h1>
    <p class="mt-4 max-w-md font-serif text-ink/60">
      {{
        error.statusMessage ||
        "The page you're looking for couldn't be loaded. Return home to continue browsing our systems."
      }}
    </p>
    <button
      type="button"
      class="btn-primary mt-8"
      @click="handleClearError"
    >
      Back to Home
    </button>
  </div>
</template>

<script setup lang="ts">
import type { NuxtError } from "#app";

defineProps<{ error: NuxtError }>();

const handleClearError = () => clearError({ redirect: "/" });
</script>
