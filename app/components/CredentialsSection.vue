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
  <section ref="root" aria-label="Certifications and skills" class="grid gap-x-[6vw] gap-y-14 border-y border-[var(--color-line)] py-12 lg:grid-cols-[1.3fr_1fr]">
    <div>
      <h2 class="label mb-4">(Certifications &amp; Education)</h2>
      <ul>
        <li
          v-for="cert in certifications"
          :key="cert.id"
          class="cr flex items-baseline justify-between gap-6 border-t border-[var(--color-line)] py-4"
        >
          <div class="min-w-0">
            <p class="disp text-[clamp(1.3rem,2vw,1.8rem)]">{{ cert.title }}</p>
            <p class="label mt-1.5">{{ cert.issuer }}</p>
          </div>
          <span class="shrink-0 whitespace-nowrap font-mono text-xs text-[var(--color-ink-muted)]">{{ cert.date }}</span>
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
