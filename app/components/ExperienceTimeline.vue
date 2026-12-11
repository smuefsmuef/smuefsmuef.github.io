<script setup lang="ts">
// Career as a timeline: an olive line fills while scrolling and lights up each role's dot.
// Without JS or with reduced motion the line is simply full and all dots are lit.
const props = withDefaults(
  defineProps<{
    category?: 'pm' | 'dev' | 'design'
    limit?: number
  }>(),
  { category: undefined, limit: undefined }
)

const { data: allExperience } = await useAsyncData(
  `experience-${props.category ?? 'all'}`,
  () => queryCollection('experience').order('dateStart', 'DESC').all()
)

const items = computed(() => {
  const filtered = props.category
    ? (allExperience.value ?? []).filter((item) => item.categories.includes(props.category))
    : (allExperience.value ?? [])
  return props.limit ? filtered.slice(0, props.limit) : filtered
})

const showContinuation = computed(() => !props.category && !props.limit)

const { $motion } = useNuxtApp()
const root = useTemplateRef<HTMLElement>('root')
const animated = ref(false)
let ctx: gsap.Context | undefined

onMounted(async () => {
  if ($motion.reduced || !root.value) return
  await document.fonts.ready
  animated.value = true
  await nextTick()
  const { gsap } = $motion
  ctx = gsap.context(() => {
    const track = root.value!.querySelector<HTMLElement>('.tl-track')!
    const items = gsap.utils.toArray<HTMLElement>('.tl-item')
    // Light each dot as soon as the olive fill reaches it
    const light = (progress: number) => {
      const t = track.getBoundingClientRect()
      const fillY = t.top + t.height * progress
      items.forEach((item) => {
        const dot = item.querySelector('.tl-dot')!.getBoundingClientRect()
        item.classList.toggle('is-on', dot.top + dot.height / 2 <= fillY + 1)
      })
    }
    gsap.fromTo('.tl-fill', { scaleY: 0 }, {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: track,
        start: 'clamp(top 55%)',
        end: 'clamp(bottom 55%)',
        scrub: 0.4,
        onUpdate: (self) => light(self.progress),
        onRefresh: (self) => light(self.progress),
      },
    })
    items.forEach((item) => {
      gsap.from(item.querySelectorAll('.tl-body, .tl-item > div:first-child'), { y: 60, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: item, start: 'top 85%' } })
    })
  }, root.value)
})

onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <div ref="root" class="relative" :class="{ 'tl-animated': animated }">
    <!-- The line: grey track + olive fill (column 1 on mobile, column 2 on desktop) -->
    <div class="tl-track pointer-events-none absolute bottom-0 top-2 left-[0.75rem] w-px -translate-x-1/2 lg:left-[17.5rem]" aria-hidden="true">
      <div class="absolute inset-0 bg-[var(--color-line)]" />
      <div class="tl-fill absolute inset-0 origin-top bg-[var(--color-brand-teal)]" />
    </div>

    <ol class="relative">
      <ExperienceItem v-for="item in items" :key="item.id" :item="item" />

      <li v-if="showContinuation" class="tl-item grid grid-cols-[1.5rem_1fr] gap-x-4 lg:grid-cols-[14rem_3rem_1fr] lg:gap-x-8">
        <p class="label col-start-2 row-start-1 mb-2 lg:col-start-1 lg:mb-0 lg:pt-1">2001 — 2004</p>
        <div class="col-start-1 row-start-1 flex justify-center pt-1.5 lg:col-start-2">
          <span class="tl-dot block h-2.5 w-2.5 rounded-full border-2" aria-hidden="true" />
        </div>
        <p class="tl-body col-start-2 row-start-2 max-w-[52ch] text-[var(--color-ink-muted)] lg:col-start-3 lg:row-start-1">
          …and where it started: a commercial apprenticeship (Kauffrau EFZ) at an architecture office.
        </p>
      </li>
    </ol>
  </div>
</template>

<style>
/* Dots: lit by default (no JS / reduced motion); when animated, lit once the line reaches them */
.tl-dot { border-color: var(--color-brand-teal); background: var(--color-brand-teal); transition: background-color 0.3s, border-color 0.3s; }
.tl-animated .tl-dot { border-color: var(--color-line); background: var(--color-bg); }
.tl-animated .tl-item.is-on .tl-dot { border-color: var(--color-brand-teal); background: var(--color-brand-teal); }
.tl-pulse { animation: tl-pulse 2.2s ease-out infinite; }
@keyframes tl-pulse { 0% { transform: scale(0.6); opacity: 0.9; } 100% { transform: scale(1.6); opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .tl-pulse { animation: none; opacity: 0; } }
</style>
