<script setup lang="ts">
const { $motion } = useNuxtApp()
const root = useTemplateRef<HTMLElement>('root')
let ctx: gsap.Context | undefined

function go(event: MouseEvent, target: string) {
  event.preventDefault()
  $motion.scrollToTarget(target)
}

onMounted(async () => {
  if ($motion.reduced || !root.value) return
  await document.fonts.ready
  const { gsap } = $motion
  ctx = gsap.context(() => {
    gsap.from('.hero-bg', { scale: 1.15, duration: 2.2, ease: 'expo.out' })
    gsap.from('.hero-name', { yPercent: 40, opacity: 0, filter: 'blur(12px)', duration: 1.4, ease: 'expo.out', delay: 0.6 })
    gsap.from('.hero-label, .hero-ctas', { y: 30, opacity: 0, stagger: 0.12, duration: 1.1, ease: 'expo.out', delay: 1.1 })
    gsap.to('.hero-bg', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: root.value, start: 'top top', end: 'bottom top', scrub: true } })
  }, root.value)
})

onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <header ref="root" class="hero relative h-svh min-h-[600px] overflow-hidden bg-[#262a1e] text-[#f6f3ef]">
    <div class="hero-bg absolute inset-0" aria-hidden="true">
      <HeroFog />
      <div class="hero-veil absolute inset-0" />
    </div>
    <div class="absolute inset-x-6 bottom-[8vh] z-10 sm:inset-x-10">
      <p class="hero-label label !text-[#d6d3c4]">Product Owner · Project Lead · Zurich</p>
      <h1 class="hero-name disp my-4 text-[clamp(4.6rem,14vw,15rem)]">Petra Kohler</h1>
      <div class="hero-ctas flex flex-wrap gap-3">
        <a href="#work" class="btn" data-cursor="Go" @click="go($event, '#work')">See projects →</a>
        <NuxtLink to="/experience" class="btn-ghost border-[#f6f3ef]/50" data-cursor="Go">Experience</NuxtLink>
      </div>
    </div>
  </header>
</template>

<style scoped>
/* Darker on the left so the name stays readable on top of the fog */
.hero-veil {
  background: linear-gradient(90deg, rgba(23, 26, 20, 0.55) 0%, rgba(23, 26, 20, 0) 65%);
}
</style>
