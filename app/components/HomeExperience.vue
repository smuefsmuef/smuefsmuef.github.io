<script setup lang="ts">
const { data: allExperience } = await useAsyncData('experience-home', () => queryCollection('experience').order('dateStart', 'DESC').all())
const items = computed(() => (allExperience.value ?? []).filter((item) => item.categories.includes('pm') && !item.secondary).slice(0, 2))

function formatDate(value: string) {
  const [year, month] = value.split('-').map(Number)
  return new Date(year, month - 1).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })
}

const { $motion } = useNuxtApp()
const root = useTemplateRef<HTMLElement>('root')
let ctx: gsap.Context | undefined

onMounted(() => {
  if ($motion.reduced || !root.value) return
  const { gsap } = $motion
  ctx = gsap.context(() => {
    gsap.utils.toArray<HTMLElement>('.rv').forEach((el) =>
      gsap.from(el, { y: 60, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } }),
    )
  }, root.value)
})

onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <section id="experience" ref="root" aria-labelledby="exp-heading" class="border-t border-[var(--color-line)] px-6 py-[16vh] sm:px-10">
    <div class="mb-7 flex flex-wrap items-baseline justify-between gap-4">
      <h2 id="exp-heading" class="label">(Experience)</h2>
      <NuxtLink to="/experience" class="underline-fade text-sm font-medium text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]" data-cursor="All">
        See full experience →
      </NuxtLink>
    </div>
    <article
      v-for="item in items"
      :key="item.id"
      class="rv flex flex-col gap-4 border-t border-[var(--color-line)] py-7 sm:flex-row sm:justify-between sm:gap-6"
    >
      <div>
        <p class="label">
          <time :datetime="item.dateStart">{{ formatDate(item.dateStart) }}</time> —
          <time v-if="item.dateEnd" :datetime="item.dateEnd">{{ formatDate(item.dateEnd) }}</time>
          <span v-else>Present</span>
        </p>
        <h3 class="disp mt-2 text-[clamp(1.8rem,3.6vw,3.2rem)]">
          {{ item.role }} <span class="text-[var(--color-ink-muted)]">— {{ item.organization }}</span>
        </h3>
      </div>
      <p class="max-w-[46ch] leading-relaxed text-[var(--color-ink-muted)]">{{ item.summary }}</p>
    </article>
  </section>
</template>
