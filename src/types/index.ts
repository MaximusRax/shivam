export type Theme = 'dark' | 'light'

export type TraitIcon = 'dna' | 'gamepad' | 'sparkles' | 'cpu'

export interface NavItem {
  id: string
  label: string
}

export interface Trait {
  label: string
  icon: TraitIcon
}

export interface PortraitConfig {
  /** Set this to a file in /public/images (for example "/images/profile.webp"). */
  src: string | null
  alt: string
  initials: string
  position: string
}

export interface Profile {
  name: string
  initials: string
  role: string
  tagline: string
  heroSupport: string
  intro: string
  bio: string[]
  location: string
  email: string
  currentExploration: string
  portrait: PortraitConfig
  traits: Trait[]
}

export type SocialIcon = 'instagram' | 'github' | 'discord' | 'linkedin'

export interface SocialLink {
  id: SocialIcon
  label: string
  handle?: string
  /** Leave empty to hide the link until it is ready. */
  url: string
}

export interface Interest {
  id: 'biology' | 'gaming'
  index: string
  kicker: string
  title: string
  description: string
  points: string[]
  visual: 'biology' | 'gaming'
}

export type ProjectVisual = 'molecule' | 'hud' | 'wave'

export interface Project {
  id: string
  index: string
  title: string
  description: string
  category: string
  tools: string[]
  visual: ProjectVisual
  /** Only rendered when a real URL is supplied. */
  href?: string
  isPlaceholder: boolean
}

export interface GamingProfile {
  tag: string
  platform: string
  genre: string
  playstyle: string
  favouriteGames: string[]
  setup: {
    src: string | null
    alt: string
  }
  note: string
}
