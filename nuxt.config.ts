// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-01-01",
  devtools: { enabled: true },

  modules: ["@nuxtjs/tailwindcss", "@nuxt/image"],

  css: ["~/assets/css/main.css"],

  app: {
    head: {
      htmlAttrs: { lang: "en" },
      title:
        "BMR EnterPrises | Industrial Doors, Modular Cleanroom & Pharma Infrastructure",
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        {
          name: "description",
          content:
            "BMR EnterPrises engineers industrial doors, modular cleanrooms and pharmaceutical infrastructure solutions for pharma, biotech, healthcare, food & beverage, micro-electronics and automotive industries. [SAMPLE COPY]",
        },
        { name: "theme-color", content: "#F6F4EF" },
        // Open Graph placeholders
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: "BMR EnterPrises" },
        {
          property: "og:title",
          content:
            "BMR EnterPrises | Controlled Environments, Engineered Right",
        },
        {
          property: "og:description",
          content:
            "Industrial doors, modular cleanroom & pharmaceutical infrastructure solutions. [SAMPLE OG COPY]",
        },
        { property: "og:image", content: "/images/og-cover.jpg" },
        {
          property: "og:url",
          content: "https://www.bmr-enterprises-sample.com/",
        },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      link: [
        { rel: "icon", type: "image/png", href: "/favicon.png" },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossorigin: "",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;1,9..144,400&display=swap",
        },
      ],
    },
  },

  image: {
    // Domains allowed for the sample remote imagery used in this scaffold.
    // Replace with the client's real asset domain / CDN in production.
    domains: ["images.unsplash.com"],
    format: ["webp", "avif", "jpeg", "png"],
  },

  typescript: {
    strict: false,
  },
});
