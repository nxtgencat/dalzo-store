export type Suggestion = { label: string; href: string }

/** Spelling-safe fallbacks: a miss returns nearby shelf names, never "did you mean". */
export function filterSuggestions(q: string): Suggestion[] {
  if (!q.trim()) {
    return [
      { label: 'All vegetables', href: '/c/vegetables' },
      { label: 'Staples', href: '/c/staples-grains' },
      { label: 'Offers', href: '/offers' },
    ]
  }
  return [
    { label: 'Vegetables', href: '/c/vegetables' },
    { label: 'Dairy and eggs', href: '/c/dairy-eggs' },
    { label: 'Staples', href: '/c/staples-grains' },
    { label: 'All offers', href: '/offers' },
  ]
}

export const NEED_HUES: Record<string, string> = {
  'Quick dinners': 'veg',
  'Healthy snacks': 'organic',
  'Weekly staples': 'pantry',
  Baby: 'baby',
  Organic: 'organic',
  Party: 'spice',
}
