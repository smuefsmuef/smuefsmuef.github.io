import { categoryMeta } from '~/utils/categoryMeta'

/** "Liip · Writing · PM & Leadership" — where the work was done plus its categories. */
export function projectLabel(org: string | undefined, categories: readonly string[]) {
  return [org, ...categories.map((c) => categoryMeta[c as keyof typeof categoryMeta]?.label ?? c)].filter(Boolean).join(' · ')
}

/** Descriptions start with "2026 - …": split that leading year off (fallback: year of `date`). */
export function splitYear(description: string, date?: string) {
  const match = description.match(/^(\d{4})\s*-\s*/)
  return {
    year: match?.[1] ?? date?.slice(0, 4) ?? '',
    text: match ? description.slice(match[0].length) : description,
  }
}
