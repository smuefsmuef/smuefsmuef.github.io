// Title, description, canonical URL and social preview tags for one page.
export const SITE_URL = 'https://petrakohler.com'
export const OG_IMAGE = `${SITE_URL}/images/og-image.jpg`

export function usePageSeo({ title, description, path }: { title: string, description: string, path: string }) {
  // GitHub Pages serves pages with a trailing slash ("/projects/"), so canonical URLs use it too
  const url = `${SITE_URL}${path === '/' ? '/' : `${path.replace(/\/$/, '')}/`}`
  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogUrl: url,
    ogType: 'website',
    ogSiteName: 'Petra Kohler',
    ogLocale: 'en_US',
    ogImage: OG_IMAGE,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: 'Petra Kohler — Product Owner & Project Lead in Zurich',
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: OG_IMAGE,
  })
  useHead({ link: [{ rel: 'canonical', href: url }] })
}
