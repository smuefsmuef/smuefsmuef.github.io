<script setup lang="ts">
// One role on the experience timeline. Grid columns are shared with ExperienceTimeline:
// mobile  = [line | content]  (period above the role)
// desktop = [period (sticky) | line | content]
const props = defineProps<{
  item: {
    role: string
    organization: string
    dateStart: string
    dateEnd?: string
    current?: boolean
    secondary?: boolean
    tag?: string
    location?: string
    summary: string
    highlights?: string[]
    link?: string
    relatedLink?: { label: string, url: string }
  }
}>()

const startYear = computed(() => props.item.dateStart.slice(0, 4))
const endYear = computed(() => (props.item.dateEnd ? props.item.dateEnd.slice(0, 4) : 'Now'))
const period = computed(() => (startYear.value === endYear.value ? startYear.value : `${startYear.value} — ${endYear.value}`))
const duration = computed(() => formatDuration(props.item.dateStart, props.item.dateEnd))
</script>

<template>
  <li class="tl-item grid grid-cols-[1.5rem_1fr] gap-x-4 pb-16 lg:grid-cols-[14rem_3rem_1fr] lg:gap-x-8">
    <!-- Period -->
    <div class="col-start-2 row-start-1 mb-3 self-start lg:sticky lg:top-28 lg:col-start-1 lg:mb-0">
      <p class="disp text-[clamp(1.6rem,2.6vw,2.4rem)]">{{ period }}</p>
      <p class="label mt-2">({{ duration }})<template v-if="item.location"> · {{ item.location }}</template></p>
    </div>

    <!-- Dot on the line -->
    <div class="col-start-1 row-start-1 flex justify-center pt-2 lg:col-start-2">
      <span class="tl-dot relative block h-3.5 w-3.5 rounded-full border-2" aria-hidden="true">
        <span v-if="item.current && !item.secondary" class="tl-pulse absolute inset-[-6px] rounded-full border border-[var(--color-brand-teal)]" />
      </span>
    </div>

    <!-- Content -->
    <article class="tl-body col-start-2 row-start-2 lg:col-start-3 lg:row-start-1">
      <p v-if="item.current && !item.secondary" class="label mb-2 !text-[var(--color-brand-teal)]">(Now)</p>
      <p v-if="item.secondary" class="label mb-2">({{ item.tag ?? 'Alongside' }})</p>
      <h3 class="disp text-[clamp(1.8rem,3.6vw,3.2rem)]">{{ item.role }}</h3>
      <p class="label mt-2">
        <a v-if="item.link" :href="item.link" target="_blank" rel="noopener noreferrer" class="underline-fade hover:!text-[var(--color-ink)]" data-cursor="Visit">{{ item.organization }} <span aria-hidden="true">↗</span><span class="sr-only"> (opens in new tab)</span></a>
        <span v-else>{{ item.organization }}</span>
      </p>

      <p class="serif mt-5 max-w-[46ch] leading-[1.25] text-[clamp(1.25rem,1.8vw,1.55rem)]">{{ item.summary }}</p>

      <ul v-if="item.highlights?.length" class="mt-5 max-w-[62ch] space-y-2.5">
        <li v-for="highlight in item.highlights" :key="highlight" class="grid grid-cols-[1.25rem_1fr] leading-relaxed text-[var(--color-ink-muted)]">
          <span class="text-[var(--color-brand-teal)]" aria-hidden="true">—</span>
          <span>{{ highlight }}</span>
        </li>
      </ul>

      <a
        v-if="item.relatedLink"
        :href="item.relatedLink.url"
        target="_blank"
        rel="noopener noreferrer"
        class="underline-fade mt-5 inline-block text-sm font-medium text-[var(--color-brand-teal)]"
        data-cursor="Read"
      >{{ item.relatedLink.label }} <span aria-hidden="true">↗</span><span class="sr-only"> (opens in new tab)</span></a>
    </article>
  </li>
</template>
