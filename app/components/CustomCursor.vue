<script setup lang="ts">
// A small olive dot that follows the mouse and grows with a label on links
// marked with data-cursor="…". Only for fine pointers and without reduced motion.
const { $motion } = useNuxtApp()
const dot = useTemplateRef<HTMLElement>('dot')
const active = ref(false)
const text = ref('')
let cleanup: (() => void) | undefined

onMounted(() => {
  const fine = window.matchMedia('(pointer: fine)').matches
  if (!fine || $motion.reduced || !dot.value) return
  active.value = true
  document.documentElement.classList.add('has-cursor')
  const { gsap } = $motion
  const el = dot.value
  const x = gsap.quickTo(el, 'x', { duration: 0.25 })
  const y = gsap.quickTo(el, 'y', { duration: 0.25 })
  let current: Element | null = null

  const move = (e: MouseEvent) => { x(e.clientX); y(e.clientY) }
  const over = (e: MouseEvent) => {
    const target = (e.target as Element).closest('[data-cursor]')
    if (target === current) return
    current = target
    text.value = target?.getAttribute('data-cursor') ?? ''
    gsap.to(el, { width: target ? 72 : 14, height: target ? 72 : 14, duration: 0.3 })
  }
  const leave = () => gsap.to(el, { opacity: 0, duration: 0.2 })
  const enter = () => gsap.to(el, { opacity: 1, duration: 0.2 })

  window.addEventListener('mousemove', move)
  document.addEventListener('mouseover', over)
  document.documentElement.addEventListener('mouseleave', leave)
  document.documentElement.addEventListener('mouseenter', enter)
  cleanup = () => {
    window.removeEventListener('mousemove', move)
    document.removeEventListener('mouseover', over)
    document.documentElement.removeEventListener('mouseleave', leave)
    document.documentElement.removeEventListener('mouseenter', enter)
    document.documentElement.classList.remove('has-cursor')
  }
})

onBeforeUnmount(() => cleanup?.())
</script>

<template>
  <div
    v-show="active"
    ref="dot"
    aria-hidden="true"
    class="pointer-events-none fixed left-0 top-0 z-[200] grid h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[var(--color-accent)] text-[0.62rem] font-medium text-[var(--color-on-accent)]"
  >
    {{ text }}
  </div>
</template>
