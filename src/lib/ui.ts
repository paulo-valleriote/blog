import type { Locale } from './parity';

export const ui = {
  en: {
    lang: 'en', home: '/', about: 'About', experience: 'Experience', projects: 'Projects', articles: 'Articles',
    hello: "Hi! I'm",
    now: "I'm a backend engineer at", nowEnd: ', writing Go.',
    proof: '~3,000 requests per second across 25+ production environments.',
    cta: 'Read the articles', projectsTitle: 'Personal projects',
    noArticles: 'No articles published yet.',
    filter: 'Filter by tag', all: 'All', shown: 'Articles shown:', tags: 'Tags',
    minutes: 'min read', back: 'All articles', allArticles: 'See all articles', moreArticles: 'More articles', draft: 'Draft', project: 'Project', note: 'Note',
    ad: 'Advertisement',
    skip: 'Skip to content', switchTo: 'Português', switchLang: 'pt-BR', nav: 'Sections', contact: 'Contact',
    notFound: 'Page not found', notFoundText: 'This address does not exist or has moved.', goHome: 'Go to the home page',
    description: 'Paulo Valleriote on the projects they build and the technical subjects behind them.',
    pauseMotion: 'Pause the illustration motion', playMotion: 'Resume the illustration motion',
    illustrationAlt: '3D illustration of a developer sitting cross-legged with a laptop, with a floating terminal prompt, coffee mug, twenty-sided die and book.',
  },
  'pt-br': {
    lang: 'pt-BR', home: '/pt-br/', about: 'Sobre', experience: 'Experiência', projects: 'Projetos', articles: 'Artigos',
    hello: 'Oi! Eu sou',
    now: 'Sou engenheiro backend na', nowEnd: ', programando em Go.',
    proof: '~3.000 requisições por segundo em mais de 25 ambientes de produção.',
    cta: 'Ler os artigos', projectsTitle: 'Projetos pessoais',
    noArticles: 'Nenhum artigo publicado ainda.',
    filter: 'Filtrar por tag', all: 'Todos', shown: 'Artigos exibidos:', tags: 'Tags',
    minutes: 'min de leitura', back: 'Todos os artigos', allArticles: 'Ver todos os artigos', moreArticles: 'Mais artigos', draft: 'Rascunho', project: 'Projeto', note: 'Nota',
    ad: 'Publicidade',
    skip: 'Pular para o conteúdo', switchTo: 'English', switchLang: 'en', nav: 'Seções', contact: 'Contato',
    notFound: 'Página não encontrada', notFoundText: 'Este endereço não existe ou mudou.', goHome: 'Ir para a página inicial',
    description: 'Paulo Valleriote sobre os projetos que constrói e os assuntos técnicos por trás deles.',
    pauseMotion: 'Pausar o movimento da ilustração', playMotion: 'Retomar o movimento da ilustração',
    illustrationAlt: 'Ilustração 3D de uma pessoa programadora sentada de pernas cruzadas com um notebook, com um prompt de terminal, uma caneca de café, um dado de vinte faces e um livro flutuando ao redor.',
  },
} as const satisfies Record<Locale, Record<string, string>>;

export const formatDate = (date: Date, locale: Locale) =>
  new Intl.DateTimeFormat(ui[locale].lang, { dateStyle: 'long', timeZone: 'UTC' }).format(date);
