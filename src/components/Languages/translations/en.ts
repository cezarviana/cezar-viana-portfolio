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
        { text: 'Hi! I am ' },
        { text: 'Cezar Viana', emphasis: true },
        { text: '.' },
      ],
      [
        { text: 'I am a ' },
        { text: 'Front End Developer', emphasis: true },
        { text: '.' },
      ],
      [
        {
          text: 'I have always been passionate and curious about technology. As this passion aligned with new opportunities, I decided to transition my career into software development and programming. I am really enjoying this new career path, and every step along the way has been deeply rewarding!',
        },
      ],
      [
        {
          text: 'I am fully dedicated to the web development field and have built projects using front-end technologies such as ',
        },
        {
          text: ' HTML, CSS, Tailwind, JavaScript, React and Clean Code practices',
          emphasis: true,
        },
        {
          text: '. My goal is to continuously expand my knowledge and apply it to create effective solutions and improvements, contributing positively to my team and the company while growing as a developer.',
        },
      ],
      [
        {
          text: 'I am looking to join a company that values innovation, collaboration, and continuous learning and am confident that my enthusiasm and drive will help me succeed in any role that leverages my passion for technology.',
        },
      ],
      [
        {
          text: 'I love watching movies and series, playing games, reading books and comics and practicing martial arts.',
        },
      ],
    ],
  },
  projects: {
    title: 'Projects',
    visitSite: 'Visit site',
    items: {
      genbukan: {
        title: 'Genbukan Iaido',
        description:
          'Genbukan is a real japanese martial arts organization of Iaido (traditional Japanese swordsmanship) in Brazil. News, research, articles and more.',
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
          'This project is a React + TypeScript application that consumes the public Studio Ghibli API to display a modern and interactive catalog of films.',
        link: 'https://cezarviana.github.io/studio-ghibli-api/',
        image: assets.projects.studioGhibli,
        background:
          'linear-gradient(to bottom, rgba(27, 160, 208, 1) 20%, rgba(133, 204, 50, 1) 100%)',
      },
      sistemaRPG: {
        title: 'Sistemas de RPG',
        description:
          'Sistemas de RPG is a front-end project built as an interactive encyclopedia for tabletop RPG (Role-Playing Game) systems.',
        link: 'https://cezarviana.github.io/sistemas-de-rpg/',
        image: assets.projects.sistemasRpg,
        background: 'hsl(28, 33%, 61%)',
      },
      atletasParalimpicos: {
        title: 'Atletas Paralímpicos',
        description:
          'This project is a repository of Brazilian Paralympic athletes allowing users to search by name, sport, birthplace, biography, achievements, and tags.',
        link: 'https://atletas-paralimpicos-phi.vercel.app/',
        image: assets.projects.atletasParalimpicos,
        background: 'hsl(212, 100%, 36%)',
      },
      Batlife: {
        title: 'Batlife',
        description:
          "Batlife is an interactive 2D arcade-style game built using block-based programming in Scratch, for Harvard's CS50 (Introduction to Computer Science) Problem Set 0. ",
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
