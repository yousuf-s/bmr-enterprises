<template>
  <div>
    <AppHeader @open-quote="open" />

    <LogoWatermark />

    <main id="app-main" class="relative z-20">
      <NuxtPage />
    </main>

    <AppFooter />

    <QuoteModal :open="isOpen" @close="close" />
  </div>
</template>

<script setup lang="ts">
import AppHeader from "~/components/layout/AppHeader.vue";
import AppFooter from "~/components/layout/AppFooter.vue";
import LogoWatermark from "~/components/layout/LogoWatermark.vue";
import QuoteModal from "~/components/ui/QuoteModal.vue";
import { useQuoteModal } from "~/composables/useQuoteModal";

const { isOpen, open, close } = useQuoteModal();

useHead({
  htmlAttrs: { lang: "en" },
});
</script>