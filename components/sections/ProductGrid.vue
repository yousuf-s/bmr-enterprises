<template>
  <section
    id="products"
    class="section-pad bg-sterile-100"
    data-zone-bg="#ECE8DE"
  >
    <div class="mx-auto max-w-7xl">
      <div
        class="mb-14 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end"
      >
        <div>
          <p class="micro-label mb-4">
            {{
              activeIndustry
                ? `Industry · ${activeIndustry.name}`
                : limit
                  ? "Featured Products"
                  : "Product Categories"
            }}
          </p>
          <h2 class="heading text-3xl md:text-4xl">
            {{
              activeIndustry
                ? `Systems for ${activeIndustry.name}`
                : limit
                  ? "A few systems we're known for"
                  : "Systems built for controlled environments"
            }}
          </h2>
        </div>

        <div class="flex flex-col items-start gap-3 md:items-end">
          <p class="max-w-sm font-serif text-sm text-ink/65 md:text-right">
            <template v-if="activeIndustry">
              Showing {{ displayedProducts.length }} product
              {{ displayedProducts.length === 1 ? "family" : "families" }}
              specified for {{ activeIndustry.name.toLowerCase() }}.
            </template>
            <template v-else-if="limit">
              A curated snapshot of our industrial doors, modular cleanroom
              panels, and storage systems engineered for critical environments.
            </template>
            <template v-else>
              {{ products.length }} core product families engineered for
              contamination control, industrial durability, and compliance
              readiness.
            </template>
          </p>

          <NuxtLink
            v-if="activeIndustry"
            to="/products"
            class="font-grotesk text-xs uppercase tracking-widest text-clinical-500 underline-offset-4 hover:underline"
          >
            Clear filter ×
          </NuxtLink>
        </div>
      </div>

      <!-- Full catalog uses an asymmetric bento layout (wide/tall spans);
           a curated `limit` or filtered view collapses to a uniform grid. -->
      <div
        v-if="displayedProducts.length > 0"
        class="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6"
      >
        <RevealOnScroll
          v-for="(p, i) in displayedProducts"
          :key="p.slug"
          as="div"
          :delay="i * 80"
          :class="useUniformGrid ? '' : spanClass(p.span)"
        >
          <ImageTile
            :image="p.image"
            :alt="p.name"
            :label="p.name"
            :to="`/products/${p.slug}`"
            :aspect-ratio="useUniformGrid ? '4/5' : tileAspect(p.span)"
          />
        </RevealOnScroll>
      </div>

      <div
        v-else
        class="rounded-2xl border border-ink/10 bg-sterile-50 p-10 text-center"
      >
        <p class="font-serif text-ink/70">
          No product families matched this industry filter.
        </p>
        <NuxtLink to="/products" class="btn-secondary mt-6 inline-flex">
          View All Products
        </NuxtLink>
      </div>

      <div v-if="limit" class="mt-14 text-center">
        <MagneticButton>
          <NuxtLink to="/products" class="btn-secondary">
            View All Products
          </NuxtLink>
        </MagneticButton>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { products } from "~/data/products";
import { industries } from "~/data/industries";
import ImageTile from "../ui/ImageTile.vue";
import RevealOnScroll from "../ui/RevealOnScroll.vue";
import MagneticButton from "../ui/MagneticButton.vue";

const props = defineProps<{
  limit?: number;
  industryFilter?: string;
}>();

const activeIndustry = computed(() =>
  props.industryFilter
    ? industries.find((ind) => ind.slug === props.industryFilter)
    : undefined,
);

const displayedProducts = computed(() => {
  if (props.industryFilter) {
    return products.filter((p) =>
      p.industries.includes(props.industryFilter as string),
    );
  }
  return props.limit ? products.slice(0, props.limit) : products;
});

const useUniformGrid = computed(() =>
  Boolean(props.limit || props.industryFilter),
);

function spanClass(span?: string) {
  if (span === "wide") return "col-span-2 md:col-span-2";
  if (span === "tall") return "col-span-1 md:row-span-2";
  return "col-span-1";
}

function tileAspect(span?: string) {
  if (span === "wide") return "16/9";
  if (span === "tall") return "3/5";
  return "4/5";
}
</script>
