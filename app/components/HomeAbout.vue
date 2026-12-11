<script setup lang="ts">
const { data: aboutItems } = await useAsyncData('about', () => queryCollection('about').order('id', 'ASC').all())

const { $motion } = useNuxtApp()
const root = useTemplateRef<HTMLElement>('root')
let ctx: gsap.Context | undefined

onMounted(async () => {
  if ($motion.reduced || !root.value) return
  await document.fonts.ready
  const { gsap, SplitText } = $motion
  ctx = gsap.context(() => {
    const words = new SplitText('.intro-text', { type: 'words' }).words
    gsap.from(words, { opacity: 0.12, stagger: 0.1, scrollTrigger: { trigger: '.intro-text', start: 'top 75%', end: 'bottom 55%', scrub: true } })
    gsap.utils.toArray<HTMLElement>('.rv').forEach((el) =>
      gsap.from(el, { y: 60, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } }),
    )
  }, root.value)
})

onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <section ref="root" id="about" aria-labelledby="about-heading">
    <div class="px-6 py-[18vh] sm:px-10">
      <h2 id="about-heading" class="label mb-7">(About)</h2>
      <p class="intro-text serif max-w-[30ch] text-[clamp(1.8rem,4.2vw,3.8rem)] leading-[1.12] tracking-[-0.01em]">
        I'm Petra, a Product Owner in Zurich. Close to the people who <em>decide</em> what to build — and the code that
        <em>builds</em> it.
      </p>
    </div>
    <div class="grid border-t border-[var(--color-line)] sm:grid-cols-3">
      <div
        v-for="(item, index) in aboutItems"
        :key="item.id"
        class="rv border-b border-[var(--color-line)] px-6 py-12 last:border-b-0 sm:border-b-0 sm:border-r sm:px-10 sm:last:border-r-0"
      >
        <span class="label">(0{{ index + 1 }})</span>
        <h3 class="disp mt-4 mb-3 text-[clamp(1.8rem,2.8vw,2.6rem)]">{{ item.title }}</h3>
        <p class="leading-relaxed text-[var(--color-ink-muted)]">{{ item.text }}</p>
      </div>
    </div>
  </section>
</template>
