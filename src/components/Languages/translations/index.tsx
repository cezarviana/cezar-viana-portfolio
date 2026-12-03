import type { Language, Messages } from '../types'
import { en } from './en'
import { ptBR } from './pt-BR'

export const translations: Record<Language, Messages> = {
  en,
  'pt-BR': ptBR,
}