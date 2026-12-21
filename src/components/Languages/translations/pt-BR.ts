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
        {
          text: ' em transição de carreira, especializado em criar interfaces responsivas, acessíveis e componentizadas com ',
        },
        {
          text: 'HTML5, CSS3, JavaScript, TypeScript, React e Tailwind CSS',
          emphasis: true,
        },
        { text: '.' },
      ],
      [
        {
          text: 'Antes de mergulhar no código, construí uma base sólida em comunicação, didática, disciplina, liderança e resolução de problemas atuando por 14 anos como Professor de Artes Marciais — competências que hoje levo diretamente para o trabalho em equipe e para a entrega de software. Como desenvolvedor autônomo, planejei e mantenho no ar o portal institucional da Genbukan Brasil Iaido, além de desenvolver projetos práticos de e-commerce e busca dinâmica de dados. Enquanto curso o ',
        },
        {
          text: 'Dev em Dobro (Full Stack) e o CS50 de Harvard',
          emphasis: true,
        },
        { text: '.' },
      ],
      [
        {
          text: 'Busco atuar como ',
        },
        {
          text: 'Desenvolvedor Front-End Júnior',
          emphasis: true,
        },
        {
          text: ' para escrever código limpo, evoluir tecnicamente ao lado do time e construir soluções web bem estruturadas. Quando não estou programando, provavelmente estou praticando artes marciais, jogando, lendo livros e quadrinhos ou assistindo a um bom filme.',
        },
      ],
    ],
  },
  projects: {
    title: 'Projetos',
    visitSite: 'Visitar site',
    viewDetails: 'Ver detalhes',
    closeDetails: 'X',
    items: {
      genbukan: {
        title: 'Genbukan Iaido',
        description:
          'Criei do zero — do design à programação — o portal oficial da organização no Brasil, estruturando layout responsivo, navegação e seções de notícias, artigos e pesquisas em HTML, CSS e JavaScript.',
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
          'Desenvolvi do zero o layout e toda a programação desta aplicação em React e TypeScript, integrando a API pública do Studio Ghibli para criar um catálogo moderno, responsivo e interativo.',
        link: 'https://cezarviana.github.io/studio-ghibli-api/',
        image: assets.projects.studioGhibli,
        background:
          'linear-gradient(to bottom, rgba(27, 160, 208, 1) 20%, rgba(133, 204, 50, 1) 100%)',
      },
      sistemaRPG: {
        title: 'Sistemas de RPG',
        description:
          'Concebi o design e escrevi todo o código desta enciclopédia interativa de RPG de mesa, estruturando dados em JSON, busca dinâmica e interface responsiva em HTML, CSS e JavaScript.',
        link: 'https://cezarviana.github.io/sistemas-de-rpg/',
        image: assets.projects.sistemasRpg,
        background: 'hsl(28, 33%, 61%)',
      },
      atletasParalimpicos: {
        title: 'Atletas Paralímpicos',
        description:
          'Criei e programei do zero este diretório interativo de atletas paralímpicos brasileiros em HTML, CSS e JavaScript, desenvolvendo toda a lógica de busca por nome, modalidade, cidade, conquistas e tags.',
        link: 'https://atletas-paralimpicos-phi.vercel.app/',
        image: assets.projects.atletasParalimpicos,
        background: 'hsl(212, 100%, 36%)',
      },
      Batlife: {
        title: 'Batlife',
        description:
          'Criei toda a lógica, mecânicas, pontuação e fluxo de jogo do zero em programação visual (Scratch) para este arcade 2D desenvolvido no Problem Set 0 do Harvard CS50.',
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
