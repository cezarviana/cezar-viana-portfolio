import { styles } from '../../styles/styles'
import neuromancerImg from '../../assets/images/neuromancer.gif'
import neuromancerVisorImg from '../../assets/images/neuromancer-visor.gif'
import { useEffect, useRef, useState } from 'react'
import { Button } from '../Button'
import { motion } from 'motion/react'
import {
  motionListVariants,
  xMotionItemVariants,
} from '#/utils/motion-variants'
import { useLanguage } from '../Languages'

export const Projects = () => {
  const { translations } = useLanguage()

  const [hasEntered, setHasEntered] = useState(false)
  const [showProjects, setShowProjects] = useState(true)
  const [animationKey, setAnimationKey] = useState(0)
  const [openProjectId, setOpenProjectId] = useState<string | null>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const isInViewRef = useRef(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !isInViewRef.current) {
        isInViewRef.current = true
        setHasEntered(true)
        setShowProjects(false)
        setAnimationKey((key) => key + 1)
      } else if (!entry.isIntersecting) {
        isInViewRef.current = false
      }
    })

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <section
        ref={sectionRef}
        className={`${styles.sections} ${styles.neuromancerBg}`}
        id="projects"
      >
        <div className="flex items-center justify-start w-full p-10 snap-center">
          <h2 className={`${styles.titles} text-yellow-bright`}>
            {translations.projects.title}
          </h2>
        </div>
        <div className="relative flex items-start justify-center w-full min-h-screen px-10 py-6">
          {hasEntered && !showProjects && (
            <img
              key={animationKey}
              src={neuromancerImg}
              alt="Neuromancer style animation with a girl with cyberpunk visor"
              onAnimationEnd={() => setShowProjects(true)}
              className="absolute z-50 w-220 rounded-2xl object-contain neuromancer-intro "
            />
          )}

          {showProjects && (
            <div className="w-full px-10">
              <motion.ul
                className="flex flex-wrap items-center justify-around gap-6 lg:gap-14 w-full"
                variants={motionListVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.3 }}
              >
                {Object.entries(translations.projects.items).map(
                  ([projectId, site]) => {
                    const isOpen = openProjectId === projectId

                    return (
                      <motion.li
                        key={site.link}
                        variants={xMotionItemVariants}
                        className="bg-black group relative flex flex-col w-100 h-80 lg:h-70 mb-8 overflow-hidden rounded-2xl shadow-2xl shadow-black"
                        style={{ background: site.background }}
                      >
                        <img
                          src={site.image}
                          alt={site.title}
                          className={`h-full w-full object-contain transition-transform duration-300 ease-in-out group-hover:scale-105 p-2 ${
                            projectId === 'syntaxwear'
                              ? 'max-h-[40%] max-w-[60%] self-center'
                              : ''
                          }`}
                        />
                        <button
                          type="button"
                          className="absolute right-3 top-3 z-20 rounded bg-black/80 px-3 py-1 text-white lg:hidden opacity-50"
                          aria-expanded={isOpen}
                          aria-controls={`project-details-${projectId}`}
                          onClick={() =>
                            setOpenProjectId(isOpen ? null : projectId)
                          }
                        >
                          {isOpen
                            ? translations.projects.closeDetails
                            : translations.projects.viewDetails}
                        </button>
                        <div
                          id={`project-details-${projectId}`}
                          className={`absolute inset-0 z-10 flex flex-col justify-center gap-4 bg-black/85 p-6 text-center text-white transition-opacity duration-300 ${
                            isOpen
                              ? 'pointer-events-auto opacity-100'
                              : 'pointer-events-none opacity-0 md:group-hover:pointer-events-auto md:group-hover:opacity-100'
                          }`}
                        >
                          <h3 className={styles.subtitles}>{site.title}</h3>
                          <p className="line-clamp-6">{site.description}</p>
                          <div className="flex justify-center items-center">
                            <Button
                              variant="primary"
                              size="md"
                              href={site.link}
                            >
                              {translations.projects.visitSite} {'>'}
                            </Button>
                          </div>
                        </div>
                      </motion.li>
                    )
                  },
                )}
              </motion.ul>
            </div>
          )}
        </div>
        <div className="flex items-end justify-end w-full h-full py-4">
          <img
            src={neuromancerVisorImg}
            alt="Neuromancer"
            className="w-20 rounded-2xl object-contain m-4"
          />
        </div>
      </section>
    </>
  )
}
