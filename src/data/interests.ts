import type { Interest } from '../types'

export const interests: Interest[] = [
  {
    id: 'biology',
    index: '01',
    kicker: 'LIFE SCIENCE',
    title: 'Biology',
    description:
      'From cells to systems, I am drawn to the quiet complexity of living things and the stories written in DNA.',
    points: [
      'Cell biology and genetics',
      'Molecular structures',
      'Scientific curiosity and research',
      'Biology-inspired visual experiments',
    ],
    visual: 'biology',
  },
  {
    id: 'gaming',
    index: '02',
    kicker: 'DIGITAL WORLDS',
    title: 'Gaming',
    description:
      'Games are where systems become play. I enjoy the challenge, the worlds, and the craft behind every interaction.',
    points: [
      'Competitive and casual play',
      'Favourite games and genres',
      'Gaming setup and gear',
      'Game-inspired creative work',
    ],
    visual: 'gaming',
  },
]
