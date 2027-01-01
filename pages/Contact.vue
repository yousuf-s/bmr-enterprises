<template>
  <div>
    <section class="page-hero" data-zone-bg="#F6F4EF">
      <div class="mx-auto max-w-3xl text-center">
        <h1 class="heading text-3xl leading-tight sm:text-4xl md:text-5xl">
          Let's Talk About Your Facility
        </h1>
        <p class="mt-5 font-serif text-base text-ink/60 sm:mt-6 sm:text-lg">
          Reach out for product specifications, custom project quotes, or
          turnkey cleanroom consultations — our team in Hyderabad typically
          responds within one business day.
        </p>
      </div>
    </section>

    <section class="section-pad">
      <div class="mx-auto grid max-w-5xl gap-12 md:grid-cols-2">
        <div>
          <h2 class="heading mb-6 text-2xl">Get in Touch</h2>
          <ul class="space-y-4 font-serif text-sm text-ink/70">
            <li>
              <strong
                class="font-grotesk text-xs uppercase tracking-widest text-ink"
              >
                Phone
              </strong>
              <br />
              <a :href="contactPhone.href" class="hover:text-clinical-500">
                {{ contactPhone.display }}
              </a>
            </li>
            <li>
              <strong
                class="font-grotesk text-xs uppercase tracking-widest text-ink"
              >
                Email
              </strong>
              <br />
              <a
                href="mailto:sales@bmr-enterprises-sample.com"
                class="hover:text-clinical-500"
              >
                sales@bmr-enterprises-sample.com
              </a>
            </li>
            <li>
              <strong
                class="font-grotesk text-xs uppercase tracking-widest text-ink"
              >
                Address
              </strong>
              <br />
              Plot 00, Industrial Estate Road,<br />
              Hyderabad, Telangana, India — 500000
            </li>
          </ul>
          <p class="mt-6 text-xs text-ink/50">
            Serving pharmaceuticals, biotechnology, healthcare, food &amp;
            beverage, micro-electronics, and automotive projects.
          </p>
        </div>

        <form class="space-y-5" @submit.prevent="handleSubmit">
          <FloatingLabelInput
            id="c-name"
            v-model="form.name"
            label="Full Name"
            required
          />
          <FloatingLabelInput
            id="c-company"
            v-model="form.company"
            label="Company"
            required
          />
          <FloatingLabelInput
            id="c-email"
            v-model="form.email"
            type="email"
            label="Work Email"
            required
          />
          <FloatingLabelInput
            id="c-phone"
            v-model="form.phone"
            type="tel"
            label="Phone"
          />
          <FloatingLabelInput
            id="c-details"
            v-model="form.details"
            as="textarea"
            label="How can we help?"
          />

          <MagneticButton class="block w-full">
            <button
              type="submit"
              class="btn-primary w-full"
              :disabled="submitting"
            >
              {{
                submitting ? "Sending…" : submitted ? "Sent ✓" : "Send Message"
              }}
            </button>
          </MagneticButton>

          <p v-if="errorMsg" role="alert" class="text-sm text-oxide-700">
            {{ errorMsg }}
          </p>
          <p v-if="submitted" class="text-sm text-clinical-500">
            Thank you — our engineering team has received your inquiry and will
            respond within one business day.
          </p>
        </form>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue";
import { contactPhone } from "~/data/site";
import FloatingLabelInput from "~/components/ui/FloatingLabelInput.vue";
import MagneticButton from "~/components/ui/MagneticButton.vue";

const form = reactive({
  name: "",
  company: "",
  email: "",
  phone: "",
  details: "",
});
const submitting = ref(false);
const submitted = ref(false);
const errorMsg = ref("");

async function handleSubmit() {
  if (submitting.value) return;
  submitting.value = true;
  submitted.value = false;
  errorMsg.value = "";
  try {
    await $fetch("/api/quote", { method: "POST", body: form });
    submitted.value = true;
    Object.assign(form, {
      name: "",
      company: "",
      email: "",
      phone: "",
      details: "",
    });
  } catch (err: unknown) {
    const fetchError = err as {
      data?: { statusMessage?: string };
      statusMessage?: string;
    };
    errorMsg.value =
      fetchError?.data?.statusMessage ||
      fetchError?.statusMessage ||
      "We couldn't send your message right now. Please try again.";
  } finally {
    submitting.value = false;
  }
}

useHead({
  title: "Contact Us | BMR EnterPrises",
  meta: [
    {
      name: "description",
      content:
        "Contact BMR EnterPrises for quotes, technical specifications, and project consultations on industrial doors, modular cleanrooms, and pharmaceutical infrastructure.",
    },
  ],
});
</script>
