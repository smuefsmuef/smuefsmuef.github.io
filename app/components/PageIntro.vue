<script setup lang="ts">
withDefaults(
  defineProps<{
    eyebrow: string
    title: string
    level?: 'h1' | 'h2'
    count?: number
  }>(),
  { level: 'h1', count: undefined }
)

// Title builds up letter by letter from below (skipped with reduced motion)
const { $motion } = useNuxtApp()
const root = useTemplateRef<HTMLElement>('root')
let ctx: gsap.Context | undefined

onMounted(async () => {
  if ($motion.reduced || !root.value) return
  await document.fonts.ready
  const { gsap, SplitText } = $motion
  ctx = gsap.context(() => {
    const split = new SplitText('.intro-title', { type: 'chars', mask: 'chars' })
    gsap.from(split.chars, { yPercent: 105, duration: 1.1, ease: 'expo.out', stagger: 0.035 })
    gsap.from('.intro-fade', { y: 24, opacity: 0, duration: 1, ease: 'expo.out', delay: 0.35, stagger: 0.1 })
  }, root.value)
})

onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <div ref="root">
    <p class="label intro-fade mb-4">({{ eyebrow }})</p>
    <div class="flex items-start gap-3">
      <component :is="level" v-if="title" class="intro-title disp text-[clamp(3.6rem,11vw,9rem)]">{{ title }}</component>
      <span v-if="count !== undefined" class="label intro-fade mt-[0.6em]">({{ String(count).padStart(2, '0') }})</span>
    </div>
    <p v-if="$slots.default" class="intro-fade serif mt-6 max-w-[34ch] text-[clamp(1.5rem,2.8vw,2.4rem)] leading-[1.15]">
      <slot />
    </p>
  </div>
</template>
