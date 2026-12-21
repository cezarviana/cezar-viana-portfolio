export type Language = 'en' | 'pt-BR'

export interface TextPart {
  text: string
  emphasis?: boolean
}

export interface Messages {
  nav: {
    about: string
    projects: string
    skills: string
    contact: string
    resume: string
    flag: string
  }
  hero: {
    button1: string
    button2: string
    resume: string
  }
  about: {
    title: string
    paragraphs: TextPart[][]
  }
  projects: {
    title: string
    visitSite: string
    viewDetails: string
    closeDetails: string
    items: Record<
      string,
      {
        title: string
        description: string
        link: string
        image: string
        background?: string
      }
    >
  }
  skills: {
    title: string
    items: Record<
      string,
      {
        title: string
        description: string
        image: string
      }
    >
  }
  contact: {
    title: string
  },
}
