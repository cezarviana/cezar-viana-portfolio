import { useLanguage } from './LanguageContext'

export const LanguageSwitcher = () => {
  const { toggleLanguage, translations } = useLanguage()

  return (
    <button
      type="button"
      className="w-8 cursor-pointer transition-transform duration-300 ease-in-out hover:scale-105"
      onClick={toggleLanguage}
    >
      <img src={translations.nav.flag} alt="Mudar idioma" className="w-full" />
    </button>
  )
}