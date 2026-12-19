import { About } from '#/components/About'
import { Hero } from '#/components/Hero'
import { Projects } from '#/components/Projects'
import { NavBar } from '#/components/NavBar'
import { createFileRoute } from '@tanstack/react-router'
import { Skills } from '#/components/Skills'
import { Contact } from '#/components/Contact'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <>
      <NavBar />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Contact />
    </>
  )
}
