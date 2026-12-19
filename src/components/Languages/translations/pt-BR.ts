import { assets } from './assets'
import type { Messages } from '../types'

export const ptBR: Messages = {
  nav: {
    about: 'Sobre',
    projects: 'Projetos',
    skills: 'Habilidades',
    contact: 'Contato',
    resume: 'Currículo',
    flag: assets.flags.unitedStates,
  },
  hero: {
    button1: 'Currículo',
    button2: 'Projetos',
    resume: assets.resumes.ptBR,
  },
  about: {
    title: 'Sobre',
    paragraphs: [
      [
        { text: 'Oi! Eu sou ' },
        { text: 'Cezar Viana', emphasis: true },
        { text: '.' },
      ],
      [
        { text: 'Sou ' },
        { text: 'Desenvolvedor Front End', emphasis: true },
        { text: '.' },
      ],
      [
        {
          text: 'Sempre fui apaixonado e curioso sobre a tecnologia. Como essa paixão se alinha com novas oportunidades, decidi transitar minha carreira para o desenvolvimento de software e programação. Estou realmente desfrutando dessa nova trajetória profissional, e cada passo ao longo do caminho tem sido profundamente recompensador!',
        },
      ],
      [
        {
          text: 'Sou totalmente dedicado à área de desenvolvimento web e já desenvolvi projetos utilizando tecnologias front-end como ',
        },
        {
          text: ' HTML, CSS, Tailwind, JavaScript, React e práticas de Clean Code',
          emphasis: true,
        },
        {
          text: '. Meu objetivo é expandir continuamente meus conhecimentos e aplicá-los na criação de soluções e melhorias eficazes, contribuindo positivamente com minha equipe e com a empresa enquanto cresço como desenvolvedor.',
        },
      ],
      [
        {
          text: 'Estou procurando entrar em uma empresa que valoriza inovação, colaboração e aprendizado contínuo e tenho confiança de que meu entusiasmo e minha motivação me ajudarão a ter sucesso em qualquer função que aproveite minha paixão pela tecnologia.',
        },
      ],
      [
        {
          text: 'Adoro assistir a filmes e séries, jogar games, ler livros e histórias em quadrinhos e praticar artes marciais.',
        },
      ],
    ],
  },
  projects: {
    title: 'Projetos',
    visitSite: 'Visitar site',
    items: {
      genbukan: {
        title: 'Genbukan Iaido',
        description:
          'A Genbukan é uma organização real de artes marciais japonesas, dedicada ao Iaido (esgrima tradicional japonesa), no Brasil. Notícias, pesquisas, artigos e muito mais.',
        link: 'https://genbukanbrasil.vercel.app/',
        image: assets.projects.genbukan,
      },
      syntaxwear: {
        title: 'SyntaxWear',
        description:
          'Construí uma vitrine virtual responsiva com catálogo de produtos, navegação por categorias, visualização de detalhes e carrinho de compras, aplicando componentização e tipagem estática com TypeScript.',
        link: 'https://syntax-wear-app-black.vercel.app/',
        image: assets.projects.syntaxwear,
        background: `url("${assets.projects.sneakers}") center / cover no-repeat`,
      },
      ghibli: {
        title: 'Studio Ghibli',
        description:
          'Este projeto é uma aplicação React + TypeScript que utiliza a API pública do Studio Ghibli para exibir um catálogo moderno e interativo de filmes.',
        link: 'https://cezarviana.github.io/studio-ghibli-api/',
        image: assets.projects.studioGhibli,
        background:
          'linear-gradient(to bottom, rgba(27, 160, 208, 1) 20%, rgba(133, 204, 50, 1) 100%)',
      },
      sistemaRPG: {
        title: 'Sistemas de RPG',
        description:
          'Sistemas de RPG é um projeto front-end desenvolvido como uma enciclopédia interativa de sistemas de RPG de mesa (Role-Playing Game).',
        link: 'https://cezarviana.github.io/sistemas-de-rpg/',
        image: assets.projects.sistemasRpg,
        background: 'hsl(28, 33%, 61%)',
      },
      atletasParalimpicos: {
        title: 'Atletas Paralímpicos',
        description:
          'Este projeto é um repositório de atletas paralímpicos brasileiros que permite pesquisar por nome, esporte, cidade natal, biografia, conquistas e tags.',
        link: 'https://atletas-paralimpicos-phi.vercel.app/',
        image: assets.projects.atletasParalimpicos,
        background: 'hsl(212, 100%, 36%)',
      },
      Batlife: {
        title: 'Batlife',
        description:
          'Batlife é um jogo interativo 2D estilo arcade desenvolvido com programação em blocos no Scratch para o Problem Set 0 do CS50 (Introdução à Ciência da Computação) de Harvard.',
        link: 'https://scratch.mit.edu/projects/1382953657/',
        image: assets.projects.batlife,
        background: 'hsl(191, 100%, 91%)',
      },
    },
  },
  skills: {
    title: 'Habilidades',
    items: {
      html: {
        title: 'HTML',
        description:
          'HTML (Hypertext Markup Language) é a linguagem de marcação padrão para documentos projetados para serem exibidos em navegadores web.',
        image: assets.skills.html,
      },
      css: {
        title: 'CSS',
        description:
          'CSS (Cascading Style Sheets) é uma linguagem de estilos usada para definir a apresentação de documentos escritos em uma linguagem de marcação como o HTML.',
        image: assets.skills.css,
      },
      javascript: {
        title: 'JavaScript',
        description:
          'JavaScript é uma linguagem de programação que segue a especificação ECMAScript.',
        image: assets.skills.javascript,
      },
      react: {
        title: 'React',
        description:
          'React é uma biblioteca JavaScript para construir interfaces de usuário.',
        image: assets.skills.react,
      },
      tailwind: {
        title: 'Tailwind CSS',
        description:
          'Tailwind CSS é um framework CSS baseado em classes utilitárias para criar interfaces personalizadas rapidamente.',
        image: assets.skills.tailwind,
      },
      git: {
        title: 'Git',
        description:
          'Git é um sistema distribuído de controle de versões para acompanhar alterações no código-fonte durante o desenvolvimento de software.',
        image: assets.skills.git,
      },
    },
  },
  contact: {
    title: 'Contato',
  },
}
