export interface ArticleMetadata {
  titleTag: string
  metaDescription: string
  h1: string
  subtitle: string
  slug: string
  publishDate: string
  readingTimeMinutes: number
  primaryKeyword: string
  secondaryKeywords: string[]
  authorOrganization: string
  mechanismReferenceUrl: string
}

export const ARTICLE_META: ArticleMetadata = {
  titleTag: 'Cryogenic Feed Purification: How Molecular Sieves Protect Air Separation Cold Boxes',
  metaDescription:
    'Learn how front-end purification removes water vapor, carbon dioxide, and hydrocarbons upstream of a cryogenic air separation unit (ASU) cold box using a 1,020-frame anatomical breakdown.',
  h1: 'Why Cryogenic Air Separation Plants Freeze Without Front-End Feed Purification: A 1,020-Frame Anatomical Breakdown',
  subtitle:
    'Inside the upstream adsorbent vessels, mass transfer zones, and thermal regeneration loops that prevent solid H₂O and CO₂ deposition in cryogenic nitrogen plants.',
  slug: 'cryogenic-feed-purification-molecular-sieve-cold-box-anatomy',
  publishDate: 'October 22, 2026',
  readingTimeMinutes: 11,
  primaryKeyword: 'cryogenic feed purification',
  secondaryKeywords: [
    'front-end purification unit',
    'molecular sieve adsorption',
    'cryogenic air separation unit',
    'cold box freeze protection',
    'temperature swing adsorption regeneration',
    'brazed aluminum heat exchanger fouling',
  ],
  authorOrganization: 'Kinetic Gain LLC — Industrial Process & Systems Engineering',
  mechanismReferenceUrl:
    'https://www.airproducts.com/supply-modes/gen-gas-on-site/onsite-nitrogen-generation/cryogenic-nitrogen-plant',
}
