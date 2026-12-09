import { faGithub, faLinkedinIn } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import type { Locale } from './parity';
import legnarisShot from '../assets/legnaris.png';
import sysboxShot from '../assets/sysbox.png';

// Facts only: LinkedIn, resume and public GitHub repositories.
type Job = { title: string; meta: string; points: string[] };
type Project = {
  title: string; meta: string; text: string; links: { label: string; href: string }[];
  image?: { src: ImageMetadata; alt: string };
};

export const experience: Record<Locale, Job[]> = {
  en: [
    { title: 'Pismo (Visa)', meta: 'Backend Software Engineer · Feb 2025 – present', points: [
      'Build and maintain Go APIs and workers, each with a single, well-defined responsibility, running across 25+ multi-tenant and single-tenant environments at ~3,000 requests per second.',
      'Design synchronous (HTTP) and event-driven integrations on AWS SQS/SNS, applying the transactional outbox pattern where database and messaging must stay consistent, and direct publishing where they don’t.',
      'Cut our applications’ share of platform-wide log volume from 4.5% to 3% (~33% relative reduction) through structured logging improvements.',
      'Improved production observability with OpenTelemetry, distributed tracing and structured logging.',
      'Expanded regression test coverage, reducing manual validation before deployments.',
    ] },
    { title: 'Infratoken', meta: 'Full Stack Software Engineer · Jul 2024 – Jan 2025', points: [
      'Built backend APIs in Node.js and TypeScript for the asset tokenization platform, supporting more than BRL 100K in tokenized assets.',
      'Delivered real-time tracking of asset distribution using WebSockets.',
      'Built white-label marketplace integrations for the platform.',
    ] },
    { title: 'SG Desenvolvimento', meta: 'Full Stack Software Engineer · Jul 2023 – Jun 2024', points: [
      'Built a unified payment gateway in Node.js that standardized provider integrations and halved the time to integrate a new payment provider.',
      'Reduced response times of legacy Java (Spring) systems by ~45% through query and algorithm optimization.',
    ] },
  ],
  'pt-br': [
    { title: 'Pismo (Visa)', meta: 'Engenheiro de Software Backend · fev. 2025 – atual', points: [
      'Construo e mantenho APIs e workers em Go, cada um com uma responsabilidade única e bem definida, em mais de 25 ambientes multi-tenant e single-tenant a ~3.000 requisições por segundo.',
      'Projeto integrações síncronas (HTTP) e orientadas a eventos com AWS SQS/SNS, aplicando o padrão transactional outbox onde banco de dados e mensageria precisam permanecer consistentes, e publicação direta onde não precisam.',
      'Reduzi a participação das nossas aplicações no volume total de logs da plataforma de 4,5% para 3% (redução relativa de ~33%) com melhorias em logging estruturado.',
      'Melhorei a observabilidade em produção com OpenTelemetry, tracing distribuído e logging estruturado.',
      'Ampliei a cobertura de testes de regressão, reduzindo a validação manual antes dos deploys.',
    ] },
    { title: 'Infratoken', meta: 'Engenheiro de Software Full Stack · jul. 2024 – jan. 2025', points: [
      'Construí APIs de backend em Node.js e TypeScript para a plataforma de tokenização de ativos, dando suporte a mais de R$ 100 mil em ativos tokenizados.',
      'Entreguei o acompanhamento em tempo real da distribuição de ativos usando WebSockets.',
      'Construí integrações de marketplaces white-label para a plataforma.',
    ] },
    { title: 'SG Desenvolvimento', meta: 'Engenheiro de Software Full Stack · jul. 2023 – jun. 2024', points: [
      'Construí um gateway de pagamentos unificado em Node.js que padronizou as integrações e reduziu à metade o tempo de integração de um novo provedor de pagamento.',
      'Reduzi em ~45% os tempos de resposta de sistemas legados em Java (Spring) com otimização de consultas e algoritmos.',
    ] },
  ],
};

const legnarisLinks = (site: string, code: string) => [
  { label: site, href: 'https://legnaris.paulovalleriote.io/' },
  { label: code, href: 'https://github.com/paulo-valleriote/legnaris' },
];
const bard = 'https://github.com/paulo-valleriote/meu-amigo-bardo';

export const projects: Record<Locale, Project[]> = {
  en: [
    { title: 'Legnaris', meta: 'Go · MongoDB · React', text: 'A living fifth-edition character sheet: change one value and the rest follows.', links: legnarisLinks('Visit', 'Code'),
      image: { src: legnarisShot, alt: 'Legnaris home page: the headline “Change one number. Watch the rest follow.” over a ruined castle above lava, with a live character sheet below.' } },
    { title: 'Sysbox', meta: 'TypeScript', text: 'An offline, local-only playground to build a system design from components and simulate how it behaves under pressure.', links: [{ label: 'Visit', href: 'https://sysbox.paulovalleriote.io/' }, { label: 'Code', href: 'https://github.com/paulo-valleriote/sysbox' }],
      image: { src: sysboxShot, alt: 'Sysbox home page: a simulated system design with a client, service, queue and database under load.' } },
    { title: 'Meu Amigo Bardo', meta: 'JavaScript', text: 'A chatbot with tabletop RPG features.', links: [{ label: 'Code', href: bard }] },
  ],
  'pt-br': [
    { title: 'Legnaris', meta: 'Go · MongoDB · React', text: 'Uma ficha viva de personagem da quinta edição: mude um valor e o resto acompanha.', links: legnarisLinks('Visitar', 'Código'),
      image: { src: legnarisShot, alt: 'Página inicial do Legnaris: o título “Change one number. Watch the rest follow.” sobre um castelo em ruínas e lava, com uma ficha de personagem ao vivo abaixo.' } },
    { title: 'Sysbox', meta: 'TypeScript', text: 'Um playground offline e local para montar um system design com componentes e simular como ele se comporta sob pressão.', links: [{ label: 'Visitar', href: 'https://sysbox.paulovalleriote.io/' }, { label: 'Código', href: 'https://github.com/paulo-valleriote/sysbox' }],
      image: { src: sysboxShot, alt: 'Página inicial do Sysbox: um system design simulado com cliente, serviço, fila e banco de dados sob carga.' } },
    { title: 'Meu Amigo Bardo', meta: 'JavaScript', text: 'Chatbot com funcionalidades de RPG de mesa.', links: [{ label: 'Código', href: bard }] },
  ],
};

export const socials = [
  { label: 'LinkedIn', icon: faLinkedinIn.icon, href: 'https://www.linkedin.com/in/paulovalleriote/' },
  { label: 'GitHub', icon: faGithub.icon, href: 'https://github.com/paulo-valleriote' },
  // Email is optional: set PUBLIC_CONTACT_EMAIL in .env and as a repository variable.
  ...(import.meta.env.PUBLIC_CONTACT_EMAIL ? [{ label: 'Email', icon: faEnvelope.icon, href: `mailto:${import.meta.env.PUBLIC_CONTACT_EMAIL}` }] : []),
];
