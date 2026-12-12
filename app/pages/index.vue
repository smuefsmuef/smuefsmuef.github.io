<script setup lang="ts">
usePageSeo({
  title: 'Petra Kohler — Product Owner & Project Lead in Zurich',
  description: 'Petra Kohler is a Product Owner and Project Lead in Zurich: open-source Drupal relaunches, AI in editorial work, agile teams and hands-on development.',
  path: '/',
})

// Structured data: tells search engines who this site is about
const { social, skills } = useAppConfig()
useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Petra Kohler',
      url: SITE_URL,
      image: OG_IMAGE,
      jobTitle: 'Product Owner',
      worksFor: { '@type': 'Organization', name: 'Liip', url: 'https://www.liip.ch' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'FHNW University of Applied Sciences and Arts Northwestern Switzerland' },
      address: { '@type': 'PostalAddress', addressLocality: 'Zurich', addressCountry: 'CH' },
      knowsAbout: skills,
      sameAs: [social.linkedin, social.github],
    }),
  }],
})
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
