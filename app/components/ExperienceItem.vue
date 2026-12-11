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
  <li class="tl-item grid grid-cols-[1.5rem_1fr] gap-x-4 pb-16 lg:grid-cols-[14rem_3rem_1fr] lg:gap-x-8" :class="item.secondary ? 'pb-14' : ''">
    <!-- Period -->
    <div class="col-start-2 row-start-1 mb-3 self-start lg:sticky lg:top-28 lg:col-start-1 lg:mb-0">
      <template v-if="!item.secondary">
        <p class="disp text-[clamp(1.6rem,2.6vw,2.4rem)]">{{ period }}</p>
        <p class="label mt-2">({{ duration }})<template v-if="item.location"> · {{ item.location }}</template></p>
      </template>
      <p v-else class="label lg:pt-1">{{ period }} · ({{ duration }})</p>
    </div>

    <!-- Dot on the line -->
    <div class="col-start-1 row-start-1 flex justify-center pt-2 lg:col-start-2">
      <span class="tl-dot relative block rounded-full border-2" :class="item.secondary ? 'h-2.5 w-2.5' : 'h-3.5 w-3.5'" aria-hidden="true">
        <span v-if="item.current && !item.secondary" class="tl-pulse absolute inset-[-6px] rounded-full border border-[var(--color-brand-teal)]" />
      </span>
    </div>

    <!-- Content -->
    <article class="tl-body col-start-2 row-start-2 lg:col-start-3 lg:row-start-1">
      <p v-if="item.current && !item.secondary" class="label mb-2 !text-[var(--color-brand-teal)]">(Now)</p>
      <p v-if="item.secondary" class="label mb-2">(Alongside)</p>
      <h3 class="disp" :class="item.secondary ? 'text-[clamp(1.3rem,2.2vw,1.9rem)]' : 'text-[clamp(1.8rem,3.6vw,3.2rem)]'">{{ item.role }}</h3>
      <p class="label mt-2">
        <a v-if="item.link" :href="item.link" target="_blank" rel="noopener noreferrer" class="underline-fade hover:!text-[var(--color-ink)]" data-cursor="Visit">{{ item.organization }} ↗</a>
        <span v-else>{{ item.organization }}</span>
      </p>

      <p class="serif mt-5 max-w-[46ch] leading-[1.25]" :class="item.secondary ? 'text-[1.15rem]' : 'text-[clamp(1.25rem,1.8vw,1.55rem)]'">{{ item.summary }}</p>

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
      >{{ item.relatedLink.label }} ↗</a>
    </article>
  </li>
</template>
