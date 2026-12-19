import { styles } from '../../styles/styles'
import { MenuMobile } from '../MenuMobile'
import { ClosingTag } from '../SvgIcons'
import { navLinks } from './NavBar'
import { Languages, useLanguage } from '../Languages'

export const NavBar = () => {
  const { translations } = useLanguage()

  return (
    <>
      <nav className="flex items-center justify-between fixed z-20 py-4 px-10 b-4 bg-navbar h-20 w-full">
        <div>
          <a
            href="#"
            className="flex justify-center items-center gap-2 text-lg text-green-light hover:text-accent transition-transform duration-300 ease-in-out hover:scale-110 font-bold"
          >
            <ClosingTag />
            Cezar Viana
          </a>
        </div>
        <ul className="hidden md:flex justify-between gap-4 lg:gap-8 ">
          {navLinks.map((link) => (
            <a
              href={
                link.label === 'resume' ? translations.hero.resume : link.href
              }
              key={link.label}
              className={styles.navLinks}
              target={link.label === 'resume' ? '_blank' : undefined}
              rel={link.label === 'resume' ? 'noopener noreferrer' : undefined}
            >
              {translations.nav[link.label]}
            </a>
          ))}
          <Languages />
        </ul>
        <MenuMobile navLinks={navLinks} />
      </nav>
      <nav>
        <ul className="flex gap-4 md:gap-10 items-center">
          <li className="hidden lg:block">
            <a
              href={translations.hero.resume}
              target="_blank"
              rel="noopener noreferrer"
            >
              {translations.nav.resume}
            </a>
          </li>
        </ul>
      </nav>
    </>
  )
}
