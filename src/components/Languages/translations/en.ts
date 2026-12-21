import { assets } from './assets'
import type { Messages } from '../types'

export const en: Messages = {
  nav: {
    about: 'About',
    projects: 'Projects',
    skills: 'Skills',
    contact: 'Contact',
    resume: 'Resume',
    flag: assets.flags.brazil,
  },
  hero: {
    button1: 'Resume',
    button2: 'Projects',
    resume: assets.resumes.en,
  },
  about: {
    title: 'About',
    paragraphs: [
      [
        { text: "Hi! I'm " },
        { text: 'Cezar Viana', emphasis: true },
        { text: '.' },
      ],
      [
        { text: 'A ' },
        { text: 'Front-End Web Developer', emphasis: true },
        {
          text: ' focused on building responsive, accessible, and component-based interfaces with ',
        },
        {
          text: 'HTML5, CSS3, JavaScript, TypeScript, React and Tailwind CSS',
          emphasis: true,
        },
        { text: '.' },
      ],
      [
        {
          text: 'Before diving into code, I built a strong foundation in communication, teaching, discipline, leadership, and problem-solving during my 14 years as a martial arts instructor — skills I now bring directly to teamwork and software delivery. As an independent developer, I planned and maintain the official Genbukan Brasil Iaido website, in addition to building practical e-commerce and dynamic data search projects. While taking ',
        },
        {
          text: 'Dev em Dobro (Full Stack) and Harvard’s CS50 courses',
          emphasis: true,
        },
        { text: '.' },
      ],
      [
        {
          text: 'I am seeking a role as a ',
        },
        {
          text: 'Junior Front-End Developer',
          emphasis: true,
        },
        {
          text: ' to write clean code, grow technically alongside the team, and build well-structured web solutions. When I’m not coding, I’m probably practicing martial arts, playing games, reading books and comics, or watching a good movie.',
        },
      ],
    ],
  },
  projects: {
    title: 'Projects',
    visitSite: 'Visit site',
    viewDetails: 'View details',
    closeDetails: 'X',
    items: {
      genbukan: {
        title: 'Genbukan Iaido',
        description:
          'Designed and coded from scratch the official Brazilian portal for this Japanese martial arts organization, building responsive layouts and sections for news, articles, and research with HTML, CSS, and JavaScript.',
        link: 'https://genbukanbrasil.vercel.app/',
        image: assets.projects.genbukan,
      },
      syntaxwear: {
        title: 'SyntaxWear',
        description:
          'Built a responsive online storefront featuring a product catalog, category navigation, product detail views, and a shopping cart, applying componentization and static typing with TypeScript.',
        link: 'https://syntax-wear-app-black.vercel.app/',
        image: assets.projects.syntaxwear,
        background: `url("${assets.projects.sneakers}") center / cover no-repeat`,
      },
      ghibli: {
        title: 'Studio Ghibli',
        description:
          'Created the UI and wrote all the code from scratch for this React and TypeScript application, integrating the public Studio Ghibli API into a modern, responsive, and interactive film catalog.',
        link: 'https://cezarviana.github.io/studio-ghibli-api/',
        image: assets.projects.studioGhibli,
        background:
          'linear-gradient(to bottom, rgba(27, 160, 208, 1) 20%, rgba(133, 204, 50, 1) 100%)',
      },
      sistemaRPG: {
        title: 'Sistemas de RPG',
        description:
          'Designed and coded from scratch this interactive tabletop RPG encyclopedia, implementing JSON-driven data, dynamic filtering, and a responsive interface in HTML, CSS, and JavaScript.',
        link: 'https://cezarviana.github.io/sistemas-de-rpg/',
        image: assets.projects.sistemasRpg,
        background: 'hsl(28, 33%, 61%)',
      },
      atletasParalimpicos: {
        title: 'Atletas Paralímpicos',
        description:
          'Designed and programmed from scratch this interactive directory of Brazilian Paralympic athletes using HTML, CSS, and JavaScript, building the search logic by name, sport, hometown, achievements, and tags.',
        link: 'https://atletas-paralimpicos-phi.vercel.app/',
        image: assets.projects.atletasParalimpicos,
        background: 'hsl(212, 100%, 36%)',
      },
      Batlife: {
        title: 'Batlife',
        description:
          "Designed and built all game logic, mechanics, scoring, and state flow from scratch using visual block programming (Scratch) for this 2D arcade game created for Harvard CS50 Problem Set 0.",
        link: 'https://scratch.mit.edu/projects/1382953657/',
        image: assets.projects.batlife,
        background: 'hsl(191, 100%, 91%)',
      },
    },
  },
  skills: {
    title: 'Skills',
    items: {
      html: {
        title: 'HTML',
        description:
          'Hypertext Markup Language is the standard markup language for documents designed to be displayed in a web browser.',
        image: assets.skills.html,
      },
      css: {
        title: 'CSS',
        description:
          'Cascading Style Sheets is a style sheet language used for describing the presentation of a document written in a markup language like HTML.',
        image: assets.skills.css,
      },
      javascript: {
        title: 'JavaScript',
        description:
          'JavaScript is a programming language that conforms to the ECMAScript specification.',
        image: assets.skills.javascript,
      },
      react: {
        title: 'React',
        description:
          'React is a JavaScript library for building user interfaces.',
        image: assets.skills.react,
      },
      tailwind: {
        title: 'Tailwind CSS',
        description:
          'Tailwind CSS is a utility-first CSS framework for rapidly building custom user interfaces.',
        image: assets.skills.tailwind,
      },
      git: {
        title: 'Git',
        description:
          'Git is a distributed version control system for tracking changes in source code during software development.',
        image: assets.skills.git,
      },
    },
  },
  contact: {
    title: 'Contact',
  },
}
