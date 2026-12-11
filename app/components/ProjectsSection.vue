<script setup lang="ts">
import { categoryMeta } from '~/utils/categoryMeta'

type Category = 'dev' | 'design' | 'pm' | 'writing'

// Shown as large cards above the index (in this order), as long as they match the active filter
const highlightTitles = ['Relaunch Stadt Winterthur', 'KI-gestützte Redaktion mit Superblökkli', 'Optibrick']

const { data: projects } = await useAsyncData('projects', () => queryCollection('projects').order('id', 'ASC').all())
const { data: publications } = await useAsyncData('publications-as-projects', () => queryCollection('publications').order('id', 'ASC').all())

const allItems = computed(() => {
  const projectItems = (projects.value ?? []).filter((p) => !p.hidden).map((p) => ({ ...p, categories: [p.category, ...(p.extraCategories ?? [])] as Category[] }))

  // Newest blog posts first
  const sortedPublications = [...(publications.value ?? [])].sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))
  const writingItems = sortedPublications.map((pub) => ({
    id: pub.id,
    title: pub.title,
    image: pub.image,
    description: pub.description ?? pub.venue ?? '',
    tools: pub.type === 'blogpost' ? 'Blog Post' : 'Publication',
    categories: ['writing', ...(pub.extraCategories ?? [])] as Category[],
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

  return [...professional, ...otherProjects, ...otherPublications].map((item) => ({
    id: item.id,
    title: item.title,
    image: item.image,
    link: item.link,
    categories: item.categories,
    label: projectLabel(item.org, item.categories),
    ...splitYear(item.description, item.date),
  }))
})

const activeCategory = ref<Category | null>(null)

const availableCategories = computed(() =>
  (['pm', 'writing', 'dev', 'design'] as const)
    .map((key) => ({ key, meta: categoryMeta[key], count: allItems.value.filter((p) => p.categories.includes(key)).length }))
    .filter((category) => category.count > 0),
)

const filtered = computed(() => (activeCategory.value ? allItems.value.filter((p) => p.categories.includes(activeCategory.value!)) : allItems.value))
const highlights = computed(() =>
  highlightTitles.map((title) => filtered.value.find((item) => item.title === title)).filter((item): item is NonNullable<typeof item> => Boolean(item)),
)
const indexItems = computed(() => filtered.value.filter((item) => !highlightTitles.includes(item.title)))

// Floating preview image for the index (desktop with a mouse only)
const preview = ref<string | null>(null)

// --- Motion ---------------------------------------------------------------
const { $motion } = useNuxtApp()
const root = useTemplateRef<HTMLElement>('root')
let ctx: gsap.Context | undefined

onMounted(async () => {
  if ($motion.reduced || !root.value) return
  await document.fonts.ready
  const { gsap, ScrollTrigger } = $motion
  ctx = gsap.context(() => {
    // Card images settle from a slight zoom while scrolling past
    gsap.utils.toArray<HTMLElement>('.card-img img').forEach((img) =>
      gsap.fromTo(img, { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: img, start: 'top bottom', end: 'bottom top', scrub: true } }),
    )
    // Cards and index rows slide in as they enter the viewport
    gsap.set('.pc, .pr', { opacity: 0, y: 40 })
    ScrollTrigger.batch('.pc, .pr', {
      start: 'top 92%',
      onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, stagger: 0.08, duration: 0.9, ease: 'expo.out', overwrite: true }),
    })
  }, root.value)
})

function setCategory(category: Category | null) {
  if (category === activeCategory.value) return
  activeCategory.value = category
  preview.value = null
  if (!ctx) return
  // Re-run a short staggered entrance for the filtered set
  nextTick(() => {
    ctx!.add(() => {
      const { gsap, ScrollTrigger } = $motion
      gsap.fromTo('.pc, .pr', { opacity: 0, y: 24 }, { opacity: 1, y: 0, stagger: 0.05, duration: 0.6, ease: 'expo.out', overwrite: true })
      ScrollTrigger.refresh()
    })
  })
}

onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <div ref="root">
    <!-- Filters -->
    <div role="group" aria-label="Filter projects by category" class="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-[var(--color-line)] pb-5">
      <button type="button" class="label underline-fade py-1 hover:!text-[var(--color-ink)]" :aria-pressed="activeCategory === null" @click="setCategory(null)">
        All ({{ allItems.length }})
      </button>
      <template v-for="category in availableCategories" :key="category.key">
        <span class="label" aria-hidden="true">·</span>
        <button type="button" class="label underline-fade py-1 hover:!text-[var(--color-ink)]" :aria-pressed="activeCategory === category.key" @click="setCategory(category.key)">
          {{ category.meta.label }} ({{ category.count }})
        </button>
      </template>
    </div>

    <!-- Highlights -->
    <section v-if="highlights.length" aria-label="Highlights" class="grid gap-x-[4vw] gap-y-16 pt-12 sm:grid-cols-2">
      <ProjectCard
        v-for="(item, i) in highlights"
        :key="item.id"
        :item="item"
        :wide="i === 0 && highlights.length !== 2"
        :class="i === 0 && highlights.length !== 2 ? 'sm:col-span-2' : ''"
      />
    </section>

    <!-- Index -->
    <section v-if="indexItems.length" aria-labelledby="index-heading" class="pt-20">
      <div class="flex items-baseline justify-between border-b border-[var(--color-line)] pb-4">
        <h2 id="index-heading" class="label">({{ highlights.length ? 'More work' : 'Work' }})</h2>
        <span class="label">({{ String(indexItems.length).padStart(2, '0') }})</span>
      </div>
      <ul>
        <ProjectIndexRow
          v-for="(item, i) in indexItems"
          :key="item.id"
          :item="item"
          :number="highlights.length + i + 1"
          @preview="preview = $event"
        />
      </ul>
    </section>

    <ProjectHoverPreview :image="preview" />
  </div>
</template>
