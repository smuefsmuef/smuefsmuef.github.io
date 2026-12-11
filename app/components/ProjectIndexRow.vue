<script setup lang="ts">
// One line of the projects index. On fine pointers the parent shows a floating preview
// of the image (see ProjectHoverPreview.vue); on touch a small thumbnail sits in the row.
defineProps<{
  item: { title: string, image?: string, label: string, text: string, year: string, link?: string }
  number: number
}>()
const emit = defineEmits<{ preview: [image: string | null] }>()
</script>

<template>
  <li class="pr border-b border-[var(--color-line)]">
    <component
      :is="item.link ? 'a' : 'div'"
      :href="item.link"
      :target="item.link ? '_blank' : undefined"
      :rel="item.link ? 'noopener noreferrer' : undefined"
      class="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-x-4 py-6 sm:grid-cols-[3.5rem_1fr_auto_1.5rem] sm:gap-x-6 sm:py-7"
      :data-cursor="item.link ? 'View' : undefined"
      @mouseenter="emit('preview', item.image ?? null)"
      @mouseleave="emit('preview', null)"
    >
      <span class="label self-start pt-[0.55em]">({{ String(number).padStart(2, '0') }})</span>

      <span class="min-w-0">
        <h3 class="disp text-[clamp(1.6rem,3vw,2.6rem)] transition duration-300 group-hover:translate-x-3 group-hover:text-[var(--color-brand-teal)]">
          {{ item.title }}
        </h3>
        <span class="label mt-2 block sm:hidden">{{ item.label }}<template v-if="item.year"> · {{ item.year }}</template></span>
        <p class="mt-1.5 line-clamp-2 max-w-[70ch] text-sm leading-normal text-[var(--color-ink-muted)] transition duration-300 group-hover:translate-x-3 sm:line-clamp-1">{{ item.text }}</p>
      </span>

      <!-- Meta on wide screens, thumbnail on small ones -->
      <span class="label hidden text-right sm:block">{{ item.label }}<template v-if="item.year"><br>{{ item.year }}</template></span>
      <span class="h-14 w-14 overflow-hidden rounded-[3px] bg-[var(--color-tag)] sm:hidden">
        <img v-if="item.image" :src="item.image" alt="" loading="lazy" class="h-full w-full object-cover">
      </span>

      <span v-if="item.link" class="hidden text-[var(--color-ink-muted)] transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--color-brand-teal)] sm:block" aria-hidden="true">↗</span>
    </component>
  </li>
</template>
