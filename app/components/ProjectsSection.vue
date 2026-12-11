<script setup lang="ts">
import { categoryMeta } from '~/utils/categoryMeta'

const { data: projects } = await useAsyncData('projects', () => queryCollection('projects').order('id', 'ASC').all())
const { data: publications } = await useAsyncData('publications-as-projects', () => queryCollection('publications').order('id', 'ASC').all())

const allItems = computed(() => {
  const projectItems = (projects.value ?? []).filter((p) => !p.hidden).map((p) => ({ ...p, categories: [p.category, ...(p.extraCategories ?? [])] }))

  // Newest blog posts first
  const sortedPublications = [...(publications.value ?? [])].sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))
  const writingItems = sortedPublications.map((pub) => ({
    id: pub.id,
    title: pub.title,
    image: pub.image,
    description: pub.description ?? pub.venue,
    tools: pub.type === 'blogpost' ? 'Blog Post' : 'Publication',
    categories: ['writing' as const, ...(pub.extraCategories ?? [])],
    date: pub.date,
    org: pub.org,
    link: pub.link,
  }))

  // Order: professional work (client projects + blog posts, newest first) → other projects → academic publications
  const clientProjects = projectItems.filter((item) => item.category === 'pm')
  const otherProjects = projectItems.filter((item) => item.category !== 'pm')
  const blogPosts = writingItems.filter((item) => item.tools === 'Blog Post')
  const otherPublications = writingItems.filter((item) => item.tools !== 'Blog Post')
  const professional = [...clientProjects, ...blogPosts].sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))
  return [...professional, ...otherProjects, ...otherPublications]
})

const activeCategory = ref<'dev' | 'design' | 'pm' | 'writing' | null>(null)

const availableCategories = computed(() => {
  return (['pm', 'writing', 'dev', 'design'] as const)
    .filter((key) => allItems.value.some((p) => p.categories.includes(key)))
    .map((key) => ({ key, meta: categoryMeta[key] }))
})

const filteredProjects = computed(() => {
  return activeCategory.value ? allItems.value.filter((p) => p.categories.includes(activeCategory.value)) : allItems.value
})

function setCategory(category: 'dev' | 'design' | 'pm' | 'writing' | null) {
  activeCategory.value = category
}
</script>

<template>
  <div>
    <div role="group" aria-label="Filter projects by category" class="mb-10 flex flex-wrap items-center gap-2.5 text-sm text-[var(--color-ink-muted)]">
      <button type="button" class="underline-fade py-1" :aria-pressed="activeCategory === null" @click="setCategory(null)">All</button>
      <template v-for="category in availableCategories" :key="category.key">
        <span class="text-[var(--color-line-strong)]">·</span>
        <button type="button" class="underline-fade py-1" :aria-pressed="activeCategory === category.key" @click="setCategory(category.key)">
          {{ category.meta.label }}
        </button>
      </template>
    </div>

    <section class="relative py-2">
      <SectionGlow corner="tr" />
      <PetroglyphMotif variant="rings" />
      <PetroglyphMotif variant="ladder" />
      <PetroglyphMotif variant="dots-c" />
      <PetroglyphMotif variant="spiral-b" />

      <div class="relative z-10 mb-5 flex items-baseline gap-3.5">
        <p class="eyebrow whitespace-nowrap">Projects</p>
        <span class="rule-dashed" />
        <span class="whitespace-nowrap font-mono text-xs text-[var(--color-ink-muted)]">{{ String(filteredProjects.length).padStart(2, '0') }}</span>
      </div>

      <ul class="relative z-10 flex flex-col gap-1.5">
        <ProjectRow v-for="project in filteredProjects" :key="project.id" :project="project" />
      </ul>
    </section>
  </div>
</template>
