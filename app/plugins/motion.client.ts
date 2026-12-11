import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'

// Motion setup: GSAP (ScrollTrigger, SplitText) + Lenis smooth scrolling.
// Everything is bundled locally (no CDN). With prefers-reduced-motion there is
// no smooth scrolling and components skip their animations (see `reduced`).
export default defineNuxtPlugin((nuxtApp) => {
  gsap.registerPlugin(ScrollTrigger, SplitText)

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let lenis: Lenis | null = null

  if (!reduced) {
    lenis = new Lenis({ lerp: 0.09 })
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add((time) => lenis?.raf(time * 1000))
    gsap.ticker.lagSmoothing(0)
  }

  // New page: start at the top and let ScrollTrigger re-measure
  nuxtApp.hook('page:finish', () => {
    lenis?.scrollTo(0, { immediate: true, force: true })
    requestAnimationFrame(() => ScrollTrigger.refresh())
  })
  window.addEventListener('load', () => ScrollTrigger.refresh())

  function scrollToTarget(target: string | HTMLElement) {
    if (lenis) lenis.scrollTo(target, { offset: 0, duration: 1.4 })
    else {
      const el = typeof target === 'string' ? document.querySelector(target) : target
      el?.scrollIntoView({ behavior: 'auto' })
    }
  }

  return {
    provide: {
      motion: { gsap, ScrollTrigger, SplitText, reduced, lenis, scrollToTarget },
    },
  }
})
