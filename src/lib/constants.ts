export const INDUSTRIES = [
  { slug: 'aerospace-defense', name: 'Aerospace & Defense' },
  { slug: 'automotive', name: 'Automotive' },
  { slug: 'healthcare', name: 'Healthcare' },
  { slug: 'real-estate', name: 'Real Estate' },
  { slug: 'restaurants', name: 'Restaurants' },
] as const;

export type IndustrySlug = (typeof INDUSTRIES)[number]['slug'];
