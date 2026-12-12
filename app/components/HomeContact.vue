<script setup lang="ts">
const { social } = useAppConfig()

const links = [
  { label: 'Email', href: social.email },
  { label: 'LinkedIn', href: social.linkedin },
  { label: 'GitHub', href: social.github },
  { label: 'Instagram', href: social.instagram },
]
</script>

<template>
  <section id="contact" aria-labelledby="contact-heading" class="grid min-h-[80vh] place-items-center border-t border-[var(--color-line)] px-5 py-[10vh] text-center">
    <div>
      <p class="label">(Contact)</p>
      <h2 id="contact-heading" class="disp mt-4 text-[clamp(3.6rem,13vw,13rem)]">Let's talk<span class="text-[var(--color-accent)]">.</span></h2>
      <ul class="mt-9 flex flex-wrap justify-center gap-7 label !text-[var(--color-ink)]">
        <li v-for="link in links" :key="link.label">
          <a
            :href="link.href"
            :target="link.href.startsWith('mailto:') ? undefined : '_blank'"
            rel="noopener noreferrer"
            class="border-b border-[var(--color-accent)] pb-1 transition hover:text-[var(--color-brand-teal)]"
            data-cursor="Open"
          >{{ link.label }} <span aria-hidden="true">↗</span><span v-if="!link.href.startsWith('mailto:')" class="sr-only"> (opens in new tab)</span></a>
        </li>
      </ul>
    </div>
  </section>
</template>
