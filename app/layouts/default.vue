<script setup lang="ts">
const route = useRoute()
</script>

<template>
  <div class="grain flex min-h-screen flex-col">
    <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-[var(--color-accent)] focus:px-4 focus:py-2 focus:text-[var(--color-on-accent)]">Skip to content</a>
    <AppNav />
    <!-- Home starts with a full-screen hero under the floating nav; other pages leave room for it -->
    <main id="main" class="flex-1 overflow-x-clip" :class="route.path === '/' ? '' : 'pt-20'">
      <slot />
    </main>
    <FooterSection />
    <CustomCursor />
  </div>
</template>
