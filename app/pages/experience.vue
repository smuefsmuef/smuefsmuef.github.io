<script setup lang="ts">
useSeoMeta({
  title: 'Experience — Petra Kohler',
  description: 'Product Ownership, Project Leadership and Development roles — Petra Kohler\'s full work experience timeline.',
})
</script>

<template>
  <div class="mx-auto max-w-5xl px-6 py-14 sm:px-10">
    <PageIntro eyebrow="Track record" title="Experience" />

    <div class="mt-16">
      <CredentialsSection />
    </div>

    <div class="relative mt-16 border-t border-[var(--color-line)] pt-12">
      <SectionGlow corner="br" />
      <PetroglyphMotif variant="sun" />
      <PetroglyphMotif variant="dots-c" />
      <div class="relative z-10">
        <ExperienceTimeline />
      </div>
    </div>
  </div>
</template>
