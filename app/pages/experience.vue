<script setup lang="ts">
usePageSeo({
  title: 'Experience — Petra Kohler',
  description: 'Petra Kohler\'s career: Product Owner at Liip, project lead and developer at Brickwork Ventures, certifications (HERMES, Scrum Master) and skills.',
  path: '/experience',
})
</script>

<template>
  <div class="px-6 pb-[10vh] pt-14 sm:px-10">
    <PageIntro eyebrow="Track record" title="Experience">
      Since 2013 building digital products.
    </PageIntro>

    <div class="mt-16">
      <CredentialsSection />
    </div>

    <section aria-labelledby="career-heading" class="pt-20">
      <h2 id="career-heading" class="label mb-12">(Career)</h2>
      <ExperienceTimeline />
    </section>

    <NuxtLink
      to="/#contact"
      class="group mt-[8vh] flex items-baseline justify-between gap-6 border-t border-[var(--color-line)] pt-10"
      data-cursor="Talk"
    >
      <span class="disp text-[clamp(2.4rem,7vw,6.5rem)] transition-colors group-hover:text-[var(--color-brand-teal)]">Let's work together</span>
      <span class="disp text-[clamp(2.4rem,7vw,6.5rem)] text-[var(--color-brand-teal)] transition-transform group-hover:translate-x-3" aria-hidden="true">→</span>
    </NuxtLink>
  </div>
</template>
