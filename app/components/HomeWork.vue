<script setup lang="ts">
const items = await useFeaturedProjects()

const { $motion } = useNuxtApp()
const root = useTemplateRef<HTMLElement>('root')
const rail = useTemplateRef<HTMLElement>('rail')
const pinned = ref(false)
let ctx: gsap.Context | undefined

onMounted(async () => {
  if ($motion.reduced || !root.value || !rail.value) return
  await document.fonts.ready
  pinned.value = true
  await nextTick()
  const { gsap } = $motion
  const track = rail.value
  ctx = gsap.context(() => {
    // Vertical scroll drives the project rail sideways while the section is pinned
    const distance = () => Math.max(0, track.scrollWidth - window.innerWidth)
    const tween = gsap.to(track, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: { trigger: root.value, pin: true, scrub: 1, end: () => '+=' + distance(), invalidateOnRefresh: true },
    })
    gsap.utils.toArray<HTMLElement>('.card-img img').forEach((img) =>
      gsap.fromTo(img, { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: img, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } }),
    )
  }, root.value)
})

onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <section
    id="work"
    ref="root"
    aria-labelledby="work-heading"
    class="relative border-t border-[var(--color-line)]"
    :class="pinned ? 'h-svh overflow-hidden' : 'overflow-x-auto py-16'"
  >
    <span class="label absolute left-6 top-8 z-10 sm:left-10">(Selected work — keep scrolling)</span>
    <div ref="rail" class="flex w-max items-center gap-[4vw] px-6 sm:px-10" :class="pinned ? 'h-full' : 'pt-10'">
      <div class="w-[70vw] shrink-0 sm:w-[min(40vw,460px)]">
        <h2 id="work-heading" class="disp text-[clamp(2.6rem,6vw,6rem)]">Things I <span class="text-[var(--color-brand-teal)]">made</span>, led &amp; wrote about.</h2>
        <NuxtLink to="/projects" class="underline-fade mt-6 inline-block text-sm font-medium text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]" data-cursor="All">
          See all projects →
        </NuxtLink>
      </div>
      <component
        :is="item.link ? 'a' : 'div'"
        v-for="item in items"
        :key="item.id"
        :href="item.link"
        :target="item.link ? '_blank' : undefined"
        :rel="item.link ? 'noopener noreferrer' : undefined"
        class="group w-[80vw] shrink-0 sm:w-[min(60vw,740px)]"
        :data-cursor="item.link ? 'View' : undefined"
      >
        <div class="card-img aspect-[16/10] overflow-hidden rounded-[3px] bg-[var(--color-tag)]">
          <img v-if="item.image" :src="item.image" alt="" loading="lazy" class="h-full w-full object-cover">
          <div v-else class="flex h-full w-full flex-col justify-between bg-[var(--color-accent)] p-[5%] text-[var(--color-on-accent)]">
            <span class="label !text-[var(--color-on-accent)]">{{ item.venue ? `${item.tools} · ${item.venue}` : item.label }}</span>
            <span class="disp text-[clamp(2rem,5vw,4.5rem)]" aria-hidden="true">{{ item.title }}</span>
          </div>
        </div>
        <span class="label mt-4 block">{{ item.label }}</span>
        <h3 class="disp mt-3 text-[clamp(1.6rem,3vw,2.6rem)] transition-colors group-hover:text-[var(--color-brand-teal)]" :lang="item.titleLang">{{ item.title }}</h3>
        <p class="mt-1.5 max-w-[50ch] leading-normal text-[var(--color-ink-muted)]">{{ item.description }}</p>
        <span v-if="item.link" class="sr-only"> (opens in new tab)</span>
      </component>
    </div>
  </section>
</template>
