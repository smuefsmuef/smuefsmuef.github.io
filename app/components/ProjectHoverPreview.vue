<script setup lang="ts">
// Floating project image that follows the mouse over the projects index.
// Only for fine pointers and without reduced motion; otherwise renders nothing visible.
const props = defineProps<{ image: string | null }>()

const { $motion } = useNuxtApp()
const box = useTemplateRef<HTMLElement>('box')
const active = ref(false)
const shown = ref<string | null>(null)
let cleanup: (() => void) | undefined

onMounted(() => {
  if (!window.matchMedia('(pointer: fine)').matches || $motion.reduced || !box.value) return
  active.value = true
  const { gsap } = $motion
  const el = box.value
  gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0.85, autoAlpha: 0 })
  const x = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' })
  const y = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' })
  const move = (e: MouseEvent) => { x(e.clientX); y(e.clientY) }
  window.addEventListener('mousemove', move)
  cleanup = () => window.removeEventListener('mousemove', move)
})

watch(() => props.image, (image) => {
  if (!active.value || !box.value) return
  const { gsap } = $motion
  if (image) {
    const swap = shown.value && shown.value !== image
    shown.value = image
    gsap.to(box.value, { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'expo.out' })
    if (swap) gsap.fromTo(box.value.querySelector('img'), { scale: 1.12 }, { scale: 1, duration: 0.6, ease: 'expo.out' })
  }
  else {
    gsap.to(box.value, { autoAlpha: 0, scale: 0.85, duration: 0.3, ease: 'power2.out' })
  }
})

onBeforeUnmount(() => cleanup?.())
</script>

<template>
  <div
    v-show="active"
    ref="box"
    aria-hidden="true"
    class="pointer-events-none fixed left-0 top-0 z-[150] aspect-[16/10] w-[clamp(220px,24vw,340px)] overflow-hidden rounded-[4px] bg-[var(--color-tag)] opacity-0 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.45)]"
  >
    <img v-if="shown" :src="shown" alt="" class="h-full w-full object-cover">
  </div>
</template>
