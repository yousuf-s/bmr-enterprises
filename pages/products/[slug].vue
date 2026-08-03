<template>
  <div v-if="product" class="pt-24">
    <section class="relative aspect-[16/7] w-full overflow-hidden bg-ink">
      <NuxtImg
        :src="product.image"
        :alt="product.name"
        class="duotone h-full w-full object-cover"
        loading="eager"
        sizes="100vw"
      />
      <div class="absolute inset-0 flex items-center bg-ink/50">
        <div class="mx-auto w-full max-w-5xl px-6 md:px-12">
          <p class="micro-label mb-3 text-oxide-300">Product Category</p>
          <h1 class="heading text-3xl text-sterile-50 md:text-5xl">
            {{ product.name }}
          </h1>
        </div>
      </div>
    </section>

    <section class="section-pad mx-auto max-w-3xl">
      <p class="font-grotesk text-lg text-clinical-500">
        {{ product.tagline }}
      </p>
      <p class="mt-6 font-serif text-lg text-ink/70">
        {{ product.description }}
      </p>
      <p class="mt-2 text-sm text-ink/40">
        [Sample product page copy — replace with technical specifications,
        certifications and downloadable spec sheets.]
      </p>

      <MagneticButton class="mt-10 inline-block">
        <button type="button" class="btn-primary" @click="open">
          Request a Quote
        </button>
      </MagneticButton>

      <p class="mt-6">
        <NuxtLink
          to="/products"
          class="font-grotesk text-xs uppercase tracking-widest text-ink/50 hover:text-clinical-500"
        >
          ← Back to all products
        </NuxtLink>
      </p>
    </section>
  </div>
  <div v-else class="section-pad text-center">
    <p class="font-grotesk text-ink/50">Product not found.</p>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";
import { products } from "~/data/products";
import MagneticButton from "~/components/ui/MagneticButton.vue";
import { useQuoteModal } from "~/composables/useQuoteModal";

const route = useRoute();
const { open } = useQuoteModal();

const product = computed(() =>
  products.find((p) => p.slug === route.params.slug),
);

useHead(() => ({
  title: product.value
    ? `${product.value.name} | BMR EnterPrises`
    : "Product | BMR EnterPrises",
  meta: [{ name: "description", content: product.value?.description ?? "" }],
}));
</script>

<style scoped>
.duotone {
  filter: grayscale(35%) sepia(8%) saturate(120%) hue-rotate(140deg)
    contrast(1.05);
}
</style>
