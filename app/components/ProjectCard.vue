<script setup lang="ts">
// Large highlight card, same anatomy as the cards in the home page rail (HomeWork.vue)
defineProps<{
  item: { title: string, titleLang?: string, image?: string, label: string, text: string, year: string, link?: string }
  wide?: boolean // full-width lead card: flatter image
}>()
</script>

<template>
  <component
    :is="item.link ? 'a' : 'div'"
    :href="item.link"
    :target="item.link ? '_blank' : undefined"
    :rel="item.link ? 'noopener noreferrer' : undefined"
    class="pc group block"
    :data-cursor="item.link ? 'View' : undefined"
  >
    <div class="card-img overflow-hidden rounded-[3px] bg-[var(--color-tag)]" :class="wide ? 'aspect-[16/10] sm:aspect-[21/9]' : 'aspect-[16/10]'">
      <img v-if="item.image" :src="item.image" alt="" loading="lazy" class="h-full w-full object-cover">
      <div v-else class="flex h-full w-full flex-col justify-between bg-[var(--color-accent)] p-[5%] text-[var(--color-on-accent)]">
        <span class="label !text-[var(--color-on-accent)]">{{ item.label }}</span>
        <span class="disp text-[clamp(2rem,4vw,3.6rem)]" aria-hidden="true">{{ item.title }}</span>
      </div>
    </div>
    <span class="label mt-4 block">{{ item.label }}<template v-if="item.year"> · {{ item.year }}</template></span>
    <h3 class="disp mt-3 text-[clamp(1.6rem,3vw,2.6rem)] transition-colors group-hover:text-[var(--color-brand-teal)]">
      <span :lang="item.titleLang">{{ item.title }}</span><span v-if="item.link" class="ml-2 inline-block text-[0.6em] align-[0.2em] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true">↗</span>
    </h3>
    <p class="mt-1.5 max-w-[56ch] leading-normal text-[var(--color-ink-muted)]">{{ item.text }}</p>
    <span v-if="item.link" class="sr-only"> (opens in new tab)</span>
  </component>
</template>
