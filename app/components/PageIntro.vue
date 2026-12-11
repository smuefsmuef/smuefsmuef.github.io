<script setup lang="ts">
withDefaults(
  defineProps<{
    eyebrow: string
    title: string
    level?: 'h1' | 'h2'
  }>(),
  { level: 'h1' }
)
</script>

<template>
  <div class="relative">
    <PetroglyphMotif variant="dots-a" />
    <div class="relative z-10">
      <p class="label mb-4">({{ eyebrow }})</p>
      <component :is="level" v-if="title" class="disp text-[clamp(3.6rem,11vw,9rem)]">{{ title }}</component>
      <p v-if="$slots.default" class="serif mt-6 max-w-[34ch] text-[clamp(1.5rem,2.8vw,2.4rem)] leading-[1.15]">
        <slot />
      </p>
    </div>
  </div>
</template>
