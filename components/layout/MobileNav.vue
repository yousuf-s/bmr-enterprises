<template>
  <Transition name="slide-blur">
    <nav
      v-if="open"
      id="mobile-nav"
      class="fixed inset-0 z-[90] flex flex-col bg-sterile-50 px-8 pt-28"
      aria-label="Mobile"
    >
      <ul
        class="space-y-6 font-grotesk text-2xl uppercase tracking-wide text-ink"
      >
        <li v-for="link in links" :key="link.href">
          <NuxtLink
            :to="link.href"
            class="hover:text-clinical-500"
            @click="$emit('close')"
          >
            {{ link.label }}
          </NuxtLink>
        </li>
      </ul>
      <button class="btn-primary mt-10 w-full" @click="$emit('open-quote')">
        Get a Quote
      </button>
    </nav>
  </Transition>
</template>

<script setup lang="ts">
defineProps<{ open: boolean }>();
defineEmits(["close", "open-quote"]);

const links = [
  { label: "Products", href: "/products" },
  { label: "Industries", href: "/industries" },
  { label: "Process", href: "/process" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
</script>

<style scoped>
.slide-blur-enter-active,
.slide-blur-leave-active {
  transition:
    transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
    opacity 0.4s ease;
}
.slide-blur-enter-from,
.slide-blur-leave-to {
  transform: translateX(100%);
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .slide-blur-enter-active,
  .slide-blur-leave-active {
    transition: none;
  }
}
</style>
