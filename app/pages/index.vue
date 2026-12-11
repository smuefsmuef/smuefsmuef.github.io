<script setup lang="ts">
useSeoMeta({
  title: 'Petra Kohler — Product Owner',
  description: 'Petra Kohler leads and builds software projects in Zurich — Product Ownership, Project Leadership, Development and Design.',
})
useHead({ link: [{ rel: 'preload', as: 'image', href: '/images/hero-stones.jpg' }] })
</script>

<template>
  <div>
    <HomeHero />
    <HomeAbout />
    <HomeWork />
    <HomeExperience />
    <HomeContact />
  </div>
</template>
