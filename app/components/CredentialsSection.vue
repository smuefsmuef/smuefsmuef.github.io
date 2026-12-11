<script setup lang="ts">
const { data: certifications } = await useAsyncData('certifications', () => queryCollection('certifications').order('id', 'ASC').all())
const { skills } = useAppConfig()

const { $motion } = useNuxtApp()
const root = useTemplateRef<HTMLElement>('root')
let ctx: gsap.Context | undefined

onMounted(() => {
  if ($motion.reduced || !root.value) return
  const { gsap } = $motion
  ctx = gsap.context(() => {
    gsap.from('.cr', { y: 24, opacity: 0, duration: 0.9, ease: 'expo.out', stagger: 0.06, delay: 0.4 })
    gsap.from('.sk', { y: 16, opacity: 0, duration: 0.7, ease: 'expo.out', stagger: 0.03, delay: 0.6 })
  }, root.value)
})

onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <section ref="root" aria-label="Certifications and skills" class="grid gap-x-[6vw] gap-y-10 border-y border-[var(--color-line)] py-10 lg:grid-cols-2">
    <div>
      <h2 class="label mb-4">(Certifications &amp; Education)</h2>
      <ul class="border-t border-[var(--color-line)] pt-1">
        <li
          v-for="cert in certifications"
          :key="cert.id"
          class="cr flex items-baseline justify-between gap-4 border-b border-[var(--color-line)] py-2.5 last:border-none"
        >
          <p class="min-w-0 text-sm">
            <span class="font-medium text-[var(--color-ink)]">{{ cert.title }}</span>
            <span class="font-mono text-[0.68rem] uppercase tracking-[0.06em] text-[var(--color-ink-muted)]"> · {{ cert.issuer }}</span>
          </p>
          <span class="shrink-0 whitespace-nowrap font-mono text-[0.68rem] text-[var(--color-ink-muted)]">{{ cert.date }}</span>
        </li>
      </ul>
    </div>

    <div>
      <h2 class="label mb-4">(Skills &amp; Topics)</h2>
      <ul class="flex flex-wrap gap-2 border-t border-[var(--color-line)] pt-5">
        <li
          v-for="skill in skills"
          :key="skill"
          class="sk rounded-full border border-[var(--color-line)] px-3.5 py-1.5 font-mono text-[0.72rem] uppercase tracking-[0.06em] text-[var(--color-ink-muted)] transition-colors hover:border-[var(--color-brand-teal)] hover:text-[var(--color-brand-teal)]"
        >
          {{ skill }}
        </li>
      </ul>
    </div>
  </section>
</template>
