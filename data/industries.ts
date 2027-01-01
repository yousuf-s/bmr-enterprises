// Industries served by BMR EnterPrises.
export interface Industry {
  slug: string
  name: string
  image: string
}

export const industries: Industry[] = [
  {
    slug: 'pharmaceuticals',
    name: 'Pharmaceuticals',
    image: '/images/industries/pharmaceuticals.webp'
  },
  {
    slug: 'biotechnology',
    name: 'Biotechnology',
    image: '/images/industries/biotechnology.webp'
  },
  {
    slug: 'healthcare',
    name: 'Healthcare',
    image: '/images/industries/healthcare.webp'
  },
  {
    slug: 'food-beverage',
    name: 'Food & Beverage',
    image: '/images/industries/food-beverage.webp'
  },
  {
    slug: 'micro-electronics',
    name: 'Micro-Electronics',
    image: '/images/industries/micro-electronics.webp'
  },
  {
    slug: 'automotive',
    name: 'Automotive',
    image: '/images/industries/automotive.webp'
  },
  {
    slug: 'hospitals-diagnostics',
    name: 'Hospitals & Diagnostics',
    image: '/images/industries/hospitals-diagnostics.webp'
  },
  {
    slug: 'research-labs',
    name: 'Research Laboratories',
    image: '/images/industries/research-labs.webp'
  }
]
