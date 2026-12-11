import { categoryMeta } from '~/utils/categoryMeta'

// The projects shown on the home page (in this order), merged from projects + publications.
const featuredTitles = [
  'KI-gestützte Redaktion mit Superblökkli',
  'Relaunch Stadt Winterthur',
  'Polybau gestaltet die Zukunft mit KI',
  'yappi — What do you think, dear developer?',
  'Who is the biggest beast?',
]

export async function useFeaturedProjects() {
  // Start both queries before awaiting, so the second call still has the Nuxt context
  const projectsReq = useAsyncData('featured-home-projects', () => queryCollection('projects').order('id', 'ASC').all())
  const publicationsReq = useAsyncData('featured-home-publications', () => queryCollection('publications').order('id', 'ASC').all())
  const [{ data: projects }, { data: publications }] = await Promise.all([projectsReq, publicationsReq])

  return computed(() => {
    const projectItems = (projects.value ?? []).map((p) => ({ ...p, categories: [p.category, ...(p.extraCategories ?? [])] as string[] }))
    const writingItems = (publications.value ?? []).map((pub) => ({
      id: pub.id,
      title: pub.title,
      image: pub.image,
      description: pub.description ?? pub.venue,
      tools: pub.type === 'blogpost' ? 'Blog Post' : 'Publication',
      venue: pub.venue,
      org: pub.org,
      categories: ['writing', ...(pub.extraCategories ?? [])] as string[],
      link: pub.link,
    }))
    const all = [...writingItems, ...projectItems]
    return featuredTitles
      .map((title) => all.find((item) => item.title === title))
      .filter((item): item is NonNullable<typeof item> => Boolean(item))
      .map((item) => ({
        ...item,
        label: [item.org, ...item.categories.map((c) => categoryMeta[c as keyof typeof categoryMeta]?.label ?? c)].filter(Boolean).join(' · '),
      }))
  })
}
