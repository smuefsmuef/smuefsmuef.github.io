<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer class="flex flex-wrap justify-between gap-2 border-t border-[var(--color-line)] px-6 py-6 sm:px-10">
    <p class="label">© {{ year }} Petra Kohler</p>
    <p class="label">Zurich, CH</p>
  </footer>
</template>
