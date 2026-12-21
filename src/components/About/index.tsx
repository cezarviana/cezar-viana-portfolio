import { styles } from '../../styles/styles'
import { UnicornOrigami } from '../UnicornOrigami'
import { useLanguage } from '../Languages'

export const About = () => {
  const { translations } = useLanguage()

  return (
    <>
      <section
        className={`${styles.sections} ${styles.bladeRunnerBg}`}
        id="about"
      >
        <div className="flex items-start w-full p-10 snap-center">
          <h2 className={`${styles.titles} text-orange-dark`}>
            {translations.about.title}
          </h2>
        </div>
        <div className="flex flex-col gap-4 w-[90vw] md:w-[70vw] p-10 md:text-[18px] bg-gray-very-dark/70 rounded-2xl shadow-lg shadow-replicant-eyes">
          <div className="flex flex-col gap-4 justify-center items-center indent-6 md:indent-8">
            {translations.about.paragraphs.map((paragraph, paragraphIndex) => (
              <p key={paragraphIndex}>
                {paragraph.map((part, partIndex) => (
                  <span
                    key={partIndex}
                    className={
                      part.emphasis ? 'font-bold text-orange-dark' : undefined
                    }
                  >
                    {part.text}
                  </span>
                ))}
              </p>
            ))}
            <p>🎥👾🎮📖📚🙇</p>
          </div>
        </div>
        <div className="flex items-end justify-center w-full snap-center">
          <UnicornOrigami />
        </div>
      </section>
    </>
  )
}
