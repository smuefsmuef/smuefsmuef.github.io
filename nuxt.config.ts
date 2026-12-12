import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-08-07',
  devtools: { enabled: true },
  modules: ['@nuxt/content', '@nuxt/icon'],
  icon: {
    serverBundle: {
      collections: ['fa6-solid', 'fa6-brands'],
    },
  },
  css: ['~/assets/css/main.css'],
  // GitHub Pages serves /projects/ (with slash); link there directly instead of via a 301 redirect
  experimental: { defaults: { nuxtLink: { trailingSlash: 'append' } } },
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: { include: ['gsap', 'gsap/ScrollTrigger', 'gsap/SplitText', 'lenis'] },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Petra Kohler — Product Owner & Project Lead in Zurich',
      meta: [
        { name: 'description', content: 'Petra Kohler leads and builds software projects in Zurich — Product Ownership, Project Leadership, Development and Design.' },
        { name: 'author', content: 'Petra Kohler' },
        { name: 'theme-color', content: '#20241a' },
      ],
      link: [
        { rel: 'icon', href: '/favicon.ico' },
      ],
      script: [
        {
          innerHTML: '(function(){try{var t=localStorage.getItem("theme");if(t)document.documentElement.setAttribute("data-theme",t);}catch(e){}})();',
        },
      ],
    },
  },
})
