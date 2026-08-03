<template>
  <footer id="contact" class="bg-ink text-sterile-100">
    <div class="mx-auto max-w-7xl px-6 py-20 md:px-12">
      <div class="grid gap-12 md:grid-cols-4">
        <div>
          <p class="font-grotesk text-lg font-semibold uppercase tracking-widest">
            BMR <span class="text-oxide-300">EnterPrises</span>
          </p>
          <p class="mt-4 max-w-xs text-sm text-sterile-100/60">
            Industrial doors, modular cleanroom & pharmaceutical infrastructure solutions.
            [Sample copy]
          </p>
          <address class="mt-6 text-sm not-italic text-sterile-100/60">
            Plot 00, Industrial Estate Road,<br />
            Hyderabad, Telangana, India — 500000<br />
            [Placeholder address]
          </address>
        </div>

        <div>
          <p class="micro-label mb-4 text-sterile-100/50">Sitemap</p>
          <ul class="space-y-2 font-grotesk text-sm text-sterile-100/80">
            <li><NuxtLink to="/#products" class="hover:text-oxide-300">Products</NuxtLink></li>
            <li><NuxtLink to="/#industries" class="hover:text-oxide-300">Industries</NuxtLink></li>
            <li><NuxtLink to="/#process" class="hover:text-oxide-300">Process</NuxtLink></li>
            <li><NuxtLink to="/#about" class="hover:text-oxide-300">About Us</NuxtLink></li>
            <li><NuxtLink to="/#news" class="hover:text-oxide-300">News & Events</NuxtLink></li>
          </ul>
        </div>

        <div>
          <p class="micro-label mb-4 text-sterile-100/50">Certifications</p>
          <ul class="space-y-2 font-grotesk text-sm text-sterile-100/80">
            <li v-for="c in certifications" :key="c.name">{{ c.name }}</li>
          </ul>
        </div>

        <div>
          <p class="micro-label mb-4 text-sterile-100/50">Stay Updated</p>
          <form class="flex flex-col gap-3" @submit.prevent="onSubscribe">
            <label for="newsletter-email" class="sr-only">Email address</label>
            <input
              id="newsletter-email"
              v-model="newsletterEmail"
              type="email"
              required
              placeholder="Work email"
              class="rounded-lg border border-sterile-100/20 bg-transparent px-4 py-3 text-sm text-sterile-50 outline-none placeholder:text-sterile-100/40 focus:border-oxide-300"
            />
            <button type="submit" class="btn-secondary border-sterile-100/30 text-sterile-50 hover:border-oxide-300 hover:text-oxide-300">
              {{ subscribed ? 'Subscribed ✓' : 'Subscribe' }}
            </button>
          </form>

          <div class="mt-6 flex gap-4">
            <a href="#" aria-label="LinkedIn" class="text-sterile-100/60 hover:text-oxide-300">LinkedIn</a>
            <a href="#" aria-label="YouTube" class="text-sterile-100/60 hover:text-oxide-300">YouTube</a>
          </div>
        </div>
      </div>

      <div class="mt-16 flex flex-col items-center justify-between gap-4 border-t border-sterile-100/10 pt-8 text-xs text-sterile-100/40 md:flex-row">
        <p>© {{ year }} BMR EnterPrises. All rights reserved. [Sample footer copy]</p>
        <div class="flex gap-6">
          <a href="#" class="hover:text-oxide-300">Privacy Policy</a>
          <a href="#" class="hover:text-oxide-300">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { certifications } from '~/data/content'

const year = new Date().getFullYear()
const newsletterEmail = ref('')
const subscribed = ref(false)

function onSubscribe() {
  // TODO: wire to newsletter provider (Mailchimp, HubSpot, etc.)
  subscribed.value = true
}
</script>
