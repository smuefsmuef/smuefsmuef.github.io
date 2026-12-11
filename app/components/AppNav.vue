<script setup lang="ts">
const open = ref(false)
const route = useRoute()
const scrolled = ref(false)
// On the home page the bar floats transparent over the dark hero until you scroll
const overHero = computed(() => route.path === '/' && !scrolled.value && !open.value)
function onScroll() {
  scrolled.value = window.scrollY > window.innerHeight * 0.75
}
const toggleRef = useTemplateRef('toggleRef')
const firstMobileLinkRef = useTemplateRef('firstMobileLinkRef')

// "Home" is the name top left. Contact is a section on the home page, so it is a plain
// link (a router link to /#contact would count as "current page" on home).
const links = [
  { label: 'Experience', to: '/experience' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/#contact', section: true },
]

function close() {
  open.value = false
}

// Name (top left) and "Home" behave the same: on another page they navigate home,
// on the home page itself they scroll back to the top instead of doing nothing.
function onNavClick(event: MouseEvent, to: string) {
  close()
  // Only links to the home page itself or to a section on it are handled here
  if (!(to === '/' || to.startsWith('/#'))) return
  if (route.path !== '/') {
    // Section link from another page: client-side navigation, the motion plugin then scrolls to the anchor
    if (to.startsWith('/#')) {
      event.preventDefault()
      navigateTo(to)
    }
    return
  }
  event.preventDefault()
  const { $motion } = useNuxtApp()
  const hash = to.slice(1) // '' or '#contact'
  if (!hash) {
    if ($motion?.lenis) $motion.lenis.scrollTo(0, { duration: 1.2 })
    else window.scrollTo({ top: 0, behavior: 'auto' })
  }
  else $motion?.scrollToTarget(hash)
}

function toggle() {
  open.value = !open.value
  if (open.value) {
    nextTick(() => firstMobileLinkRef.value?.$el?.focus())
  }
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && open.value) {
    open.value = false
    toggleRef.value?.focus()
  }
}

onMounted(() => {
  document.addEventListener('keydown', onKeydown)
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})
onUnmounted(() => {
  document.removeEventListener('keydown', onKeydown)
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <nav
    class="fixed inset-x-0 top-0 z-40 transition-colors duration-300"
    :class="overHero ? 'nav-hero border-b border-transparent' : 'border-b border-[var(--color-line)] bg-[var(--color-bg)]/85 backdrop-blur-md'"
  >
    <div class="relative flex items-center justify-between px-6 py-5 sm:px-10">
      <NuxtLink to="/" class="label !text-[var(--color-ink)]" @click="onNavClick($event, '/')">Petra Kohler</NuxtLink>

      <div class="flex items-center gap-3 sm:hidden">
        <ThemeToggle />
        <button
          ref="toggleRef"
          class="text-[var(--color-ink)]"
          type="button"
          aria-label="Toggle navigation"
          :aria-expanded="open"
          aria-controls="mobile-menu"
          @click="toggle"
        >
          <svg class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      <ul class="hidden items-center gap-8 sm:flex">
        <li v-for="link in links" :key="link.to">
          <a
            v-if="link.section"
            :href="link.to"
            class="label underline-fade transition hover:!text-[var(--color-ink)]"
            @click="onNavClick($event, link.to)"
          >
            {{ link.label }}
          </a>
          <NuxtLink
            v-else
            :to="link.to"
            class="label underline-fade transition hover:!text-[var(--color-ink)]"
            @click="onNavClick($event, link.to)"
          >
            {{ link.label }}
          </NuxtLink>
        </li>
        <li>
          <ThemeToggle />
        </li>
      </ul>
    </div>

    <ul
      v-if="open"
      id="mobile-menu"
      class="flex flex-col gap-4 border-t border-[var(--color-line)] bg-[var(--color-bg)] px-6 pb-6 pt-4 sm:hidden"
    >
      <li v-for="(link, index) in links" :key="link.to">
        <a
          v-if="link.section"
          :href="link.to"
          class="text-[var(--color-ink)]"
          @click="onNavClick($event, link.to)"
        >
          {{ link.label }}
        </a>
        <NuxtLink
          v-else
          :ref="index === 0 ? 'firstMobileLinkRef' : undefined"
          :to="link.to"
          class="text-[var(--color-ink)]"
          active-class="text-[var(--color-brand-teal)] underline underline-offset-4"
          @click="onNavClick($event, link.to)"
        >
          {{ link.label }}
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
/* Light text while the bar sits over the dark hero photo */
.nav-hero { --color-ink: #f6f3ef; --color-ink-muted: #d6d3c4; --color-surface: rgba(255, 255, 255, 0.08); --color-line: rgba(246, 243, 239, 0.35); }
</style>
