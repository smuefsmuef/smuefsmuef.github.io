<script setup lang="ts">
// One line of the projects index: number, small image, title + text, meta, arrow.
// The image sits right after the number on wide screens and at the end of the row on small ones.
defineProps<{
  item: { title: string, titleLang?: string, image?: string, label: string, text: string, year: string, link?: string }
  number: number
}>()
</script>

<template>
  <li class="pr border-b border-[var(--color-line)]">
    <component
      :is="item.link ? 'a' : 'div'"
      :href="item.link"
      :target="item.link ? '_blank' : undefined"
      :rel="item.link ? 'noopener noreferrer' : undefined"
      class="group grid grid-cols-[2.5rem_1fr_4.5rem] items-center gap-x-4 py-6 sm:grid-cols-[3.5rem_9rem_1fr_1.5rem] lg:grid-cols-[3.5rem_10.5rem_1fr_auto_1.5rem] sm:gap-x-6 sm:py-7"
      :data-cursor="item.link ? 'View' : undefined"
    >
      <span class="label col-start-1 row-start-1 self-start pt-[0.55em]">({{ String(number).padStart(2, '0') }})</span>

      <span class="col-start-3 row-start-1 block aspect-square w-full overflow-hidden rounded-[3px] bg-[var(--color-tag)] sm:col-start-2 sm:aspect-[16/10]">
        <img
          v-if="item.image"
          :src="item.image"
          alt=""
          loading="lazy"
          class="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-[1.06]"
        >
      </span>

      <span class="col-start-2 row-start-1 min-w-0 sm:col-start-3">
        <h3 :lang="item.titleLang" class="disp text-[clamp(1.6rem,3vw,2.6rem)] transition duration-300 group-hover:translate-x-3 group-hover:text-[var(--color-brand-teal)]">
          {{ item.title }}
        </h3>
        <span class="label mt-2 block lg:hidden">{{ item.label }}<template v-if="item.year"> · {{ item.year }}</template></span>
        <p class="mt-1.5 line-clamp-2 max-w-[70ch] text-sm leading-normal text-[var(--color-ink-muted)] transition duration-300 group-hover:translate-x-3 sm:line-clamp-1">{{ item.text }}</p>
      </span>

      <span class="label col-start-4 row-start-1 hidden text-right lg:block">{{ item.label }}<template v-if="item.year"><br>{{ item.year }}</template></span>

      <span v-if="item.link" class="sr-only"> (opens in new tab)</span>
      <span v-if="item.link" class="row-start-1 hidden sm:col-start-4 lg:col-start-5 text-[var(--color-ink-muted)] transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--color-brand-teal)] sm:block" aria-hidden="true">↗</span>
    </component>
  </li>
</template>
