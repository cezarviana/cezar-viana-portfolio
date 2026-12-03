export type NavLabel = 'about' | 'projects' | 'skills' | 'contact' | 'resume'

export interface NavLink {
  label: NavLabel
  href: string
}

export const navLinks: NavLink[] = [
  { label: 'about', href: '#about' },
  { label: 'projects', href: '#projects' },
  { label: 'skills', href: '#skills' },
  { label: 'contact', href: '#contact' },
  { label: 'resume', href: '#resume' },
]