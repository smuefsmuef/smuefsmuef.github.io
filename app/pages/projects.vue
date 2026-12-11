<script setup lang="ts">
// Same visibility rules as ProjectsSection: visible projects + all publications
const { data: projectCount } = await useAsyncData('projects-count', async () => {
  const [projects, publications] = await Promise.all([queryCollection('projects').all(), queryCollection('publications').all()])
  return projects.filter((p) => !p.hidden).length + publications.length
})

useSeoMeta({
  title: 'Projects — Petra Kohler',
  description: 'Projects by Petra Kohler — client projects she led, articles and studies.',
})
</script>

<template>
  <div class="px-6 pb-[12vh] pt-14 sm:px-10">
    <PageIntro eyebrow="Selected work" title="Projects" :count="projectCount ?? undefined">
      Projects, articles and studies from recent years.
    </PageIntro>

    <div class="mt-16">
      <ProjectsSection />
    </div>
  </div>
</template>
