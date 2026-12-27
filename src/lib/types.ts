export type Lang = 'fr' | 'en'

export interface Localized {
  fr: string
  en: string
}

export interface ExternalLink {
  label: Localized
  href: string
}

export type TimelineType =
  | 'education'
  | 'project'
  | 'award'
  | 'leadership'
  | 'program'
  | 'certificate'

export interface TimelineItem {
  id: string
  year: string
  date: Localized
  type: TimelineType
  title: Localized
  desc: Localized
}

export interface Award {
  id: string
  year: string
  date?: Localized
  title: Localized
  place: Localized
  desc: Localized
  image?: string
  imageAlt?: Localized
  link?: ExternalLink
}

export interface SelectiveProgram {
  title: Localized
  org: Localized
  desc: Localized
}

export type CertificationCategory = 'cisco' | 'hp' | 'microsoft' | 'program'

export interface Certification {
  id: string
  file: string
  preview: string
  isPdf: boolean
  category: CertificationCategory
  title: Localized
  org: Localized
  date: Localized
  type: Localized
  /** intrinsic width / height of the document, used to keep its proportions */
  ratio: number
}

export interface Engagement {
  id: string
  org: Localized
  role: Localized
  period: Localized
  intro: Localized
  bullets: Localized[]
  images: { src: string; caption: Localized; alt: Localized }[]
  link?: { label: Localized; href: string }
  credit?: Localized
  closing?: Localized
}

export interface PressItem {
  id: string
  source: Localized
  kind: Localized
  date: Localized
  title: Localized
  desc: Localized
  href: string
  cta: Localized
}

export interface GalleryPhoto {
  id: string
  src: string
  alt: Localized
  caption: Localized
  group: 'awards' | 'agriflash' | 'qylc' | 'access' | 'leadership' | 'exchange'
  ratio: number
}
