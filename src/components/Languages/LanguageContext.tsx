import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'
import { translations } from './translations'
import type { Language, Messages } from './types'

type LanguageContextValue = {
  language: Language
  toggleLanguage: () => void
  translations: Messages
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en')

  const toggleLanguage = () => {
    setLanguage((current) => (current === 'en' ? 'pt-BR' : 'en'))
  }

  return (
    <LanguageContext.Provider
      value={{
        language,
        toggleLanguage,
        translations: translations[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => {
  const context = useContext(LanguageContext)

  if (!context) {
    throw new Error('useLanguage must be used inside LanguageProvider')
  }

  return context
}