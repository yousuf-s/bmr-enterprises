<template>
  <div v-if="product" class="pt-[var(--header-h)]">
    <section
      class="relative flex min-h-[calc(100dvh-var(--header-h))] w-full items-center overflow-hidden bg-ink"
    >
      <NuxtImg
        :src="product.image"
        :alt="product.name"
        class="absolute inset-0 h-full w-full object-cover"
        loading="eager"
        sizes="100vw"
      />
      <div class="absolute inset-0 bg-ink/50" />
      <div class="relative z-10 mx-auto w-full max-w-5xl px-6 py-12 md:px-12">
        <p class="micro-label mb-3 text-oxide-300">Product Category</p>
        <h1 class="heading text-3xl leading-tight text-sterile-50 sm:text-4xl md:text-5xl">
          {{ product.name }}
        </h1>
        <p class="mt-4 max-w-xl font-grotesk text-base text-sterile-50/85 sm:text-lg">
          {{ product.tagline }}
        </p>
      </div>
    </section>

    <section class="section-pad mx-auto max-w-5xl">
      <div class="grid gap-12 lg:grid-cols-3">
        <div class="lg:col-span-2">
          <p class="micro-label mb-3">Overview</p>
          <p class="font-serif text-lg leading-relaxed text-ink/80">
            {{ product.description }}
          </p>

          <div v-if="product.features.length" class="mt-10">
            <h2 class="heading mb-4 text-xl">Key Engineering Features</h2>
            <ul class="space-y-3 font-serif text-ink/75">
              <li
                v-for="feature in product.features"
                :key="feature"
                class="flex items-start gap-3"
              >
                <span
                  class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-clinical-500"
                  aria-hidden="true"
                />
                <span>{{ feature }}</span>
              </li>
            </ul>
          </div>

          <div v-if="product.applications.length" class="mt-10">
            <h2 class="heading mb-4 text-xl">Typical Applications</h2>
            <ul class="space-y-3 font-serif text-ink/75">
              <li
                v-for="app in product.applications"
                :key="app"
                class="flex items-start gap-3"
              >
                <span
                  class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-oxide-500"
                  aria-hidden="true"
                />
                <span>{{ app }}</span>
              </li>
            </ul>
          </div>
        </div>

        <aside class="space-y-8 rounded-2xl border border-ink/10 bg-sterile-50 p-7 h-fit">
          <div v-if="product.compliance.length">
            <p class="micro-label mb-3">Standards &amp; Readiness</p>
            <ul class="space-y-2 font-grotesk text-xs uppercase tracking-wider text-ink/75">
              <li
                v-for="item in product.compliance"
                :key="item"
                class="rounded-lg bg-clinical-50 px-3 py-2 text-clinical-700"
              >
                {{ item }}
              </li>
            </ul>
          </div>

          <div v-if="relatedIndustries.length">
            <p class="micro-label mb-3">Industries Served</p>
            <div class="flex flex-wrap gap-2">
              <NuxtLink
                v-for="ind in relatedIndustries"
                :key="ind.slug"
                :to="`/products?industry=${ind.slug}`"
                class="rounded-full border border-ink/15 px-3 py-1 font-grotesk text-[11px] uppercase tracking-wider text-ink/70 transition-colors hover:border-clinical-500 hover:text-clinical-500"
              >
                {{ ind.name }}
              </NuxtLink>
            </div>
          </div>

          <MagneticButton class="block w-full">
            <button type="button" class="btn-primary w-full" @click="open">
              Request a Quote
            </button>
          </MagneticButton>
        </aside>
      </div>

      <p class="mt-12 border-t border-ink/10 pt-6">
        <NuxtLink
          to="/products"
          class="font-grotesk text-xs uppercase tracking-widest text-ink/60 hover:text-clinical-500"
        >
          ← Back to all products
        </NuxtLink>
      </p>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, watch } from "vue";
import { useRoute } from "vue-router";
import { products } from "~/data/products";
import { industries } from "~/data/industries";
import MagneticButton from "~/components/ui/MagneticButton.vue";
import { useQuoteModal } from "~/composables/useQuoteModal";

const route = useRoute();
const { open } = useQuoteModal();

const product = computed(() =>
  products.find((p) => p.slug === route.params.slug),
);

const relatedIndustries = computed(() => {
  if (!product.value) return [];
  return industries.filter((ind) =>
    product.value!.industries.includes(ind.slug),
  );
});

if (!product.value) {
  throw createError({ statusCode: 404, statusMessage: "Product not found" });
}

watch(product, (current) => {
  if (!current) {
    showError({ statusCode: 404, statusMessage: "Product not found" });
  }
});

useHead(() => ({
  title: product.value
    ? `${product.value.name} | BMR EnterPrises`
    : "Product | BMR EnterPrises",
  meta: [{ name: "description", content: product.value?.description ?? "" }],
}));
</script>
