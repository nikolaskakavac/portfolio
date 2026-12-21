import { additionalEngineeringProjects, approvedEngineeringProjects } from './engineering-projects.js'

export const reviewPortfolio = import.meta.env.VITE_PORTFOLIO_REVIEW === '1'
const archivedConcepts = []

export const featuredProject = {
    services: { en: ['Website development'], sr: ['Izrada sajta'] },
    id: 'agentmasterclass', title: 'AgentMasterclass', classification: 'client', availability: 'unverified',
    originalUrl: 'https://agentmasterclass.rs', demoUrl: null, technologies: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Stripe'],
    eyebrow: { en: 'Real estate education', sr: 'Edukacija za agente nekretnina' },
    summary: { en: 'The ArbexFund client returned for a second engagement: course enrollment and payments for real estate agent training.', sr: 'Klijent sa projekta ArbexFund ponovo nas je angažovao za prijave i plaćanja za obuku agenata za nekretnine.' },
    previewSummary: { en: 'Course enrollment and payments for real estate agent training, built for a returning client.', sr: 'Prijave i plaćanja za obuku agenata za nekretnine, drugi projekat za istog klijenta.' },
    challenge: { en: 'Beginners and working agents need different information before choosing a training program.', sr: 'Početnicima i agentima koji već rade potrebne su različite informacije pre izbora programa obuke.' },
    solution: { en: 'The public pages separate the two audiences, present both programs, and show clear entry points to apply or continue to payment.', sr: 'Javne stranice razdvajaju dve grupe, predstavljaju oba programa i pokazuju jasne ulaze za prijavu ili nastavak plaćanja.' },
    capabilities: { en: ['Education website', 'Two program paths', 'Application entry', 'Mobile experience'], sr: ['Sajt za edukaciju', 'Dva programa', 'Prijava', 'Mobilno iskustvo'] },
    flow: { en: ['Visitor', 'Choose a path', 'Compare programs', 'View a program', 'Apply'], sr: ['Posetilac', 'Izbor puta', 'Poređenje programa', 'Pregled programa', 'Prijava'] },
    desktop: 'work/agentmasterclass-desktop.webp', socialImage: 'work/agentmasterclass-desktop.png', imageWidth: 1657, imageHeight: 821, mobile: 'work/agentmasterclass-mobile.webp', mobileWidth: 306, mobileHeight: 684,
    previewSmallImage: 'work/agentmasterclass-desktop-640.webp',
    detailImage: 'work/agentmasterclass-program-mobile.webp', detailWidth: 312, detailHeight: 695,
    detailSmallImage: 'work/agentmasterclass-program-mobile-200.webp',
    detailCaption: { en: 'Program selection on mobile', sr: 'Izbor programa na telefonu' },
    recording: null,
    engineering: { en: 'Enrollees could choose card payment or bank transfer. For card payments, the system verified Stripe webhook signatures before setting paid status. Idempotent updates handled repeat events without applying the same status change twice.', sr: 'Polaznici su mogli da plate karticom ili bankovnim transferom. Kod kartičnih uplata sistem je proveravao potpis Stripe obaveštenja pre označavanja uplate kao plaćene. Ponovljena obaveštenja nisu ponovo menjala status.' },
}

export const selectedProjects = [
  approvedEngineeringProjects[0],
  featuredProject,
  ...approvedEngineeringProjects.slice(1),
  ...(reviewPortfolio ? additionalEngineeringProjects : []),
]
export const projects = [...selectedProjects, ...archivedConcepts]
export const portfolioGroups = [
  ['client', selectedProjects.filter((project) => project.classification === 'client')],
  ['lab', selectedProjects.filter((project) => ['independent', 'university-team'].includes(project.classification))],
  ['additional', selectedProjects.filter((project) => project.classification === 'academic')],
].filter(([, entries]) => entries.length)

export function projectLabel(project, lang) {
  const labels = {
    client: { en: 'Paid client project', sr: 'Plaćeni klijentski projekat' },
    academic: { en: 'Academic project', sr: 'Akademski projekat' },
    concept: { en: 'Design concept', sr: 'Koncept dizajna' },
    review: { en: 'Engineering project', sr: 'Inženjerski projekat' },
    independent: { en: 'Independent / university project', sr: 'Samostalni / univerzitetski projekat' },
    'university-team': { en: 'University team project', sr: 'Timski univerzitetski projekat' },
  }
  return labels[project.classification]?.[lang]
}

export function isEngineeringProject(project) {
  return ['independent', 'university-team', 'academic'].includes(project.classification)
}

export function projectStatusLabel(project, lang) {
  if (project.availability === 'unverified') return lang === 'sr' ? 'Dostupnost originalnog sajta nije potvrđena' : 'Original website availability unverified'
  if (project.availability === 'portfolio-only' && ['independent', 'university-team'].includes(project.classification)) return lang === 'sr' ? 'Lokalni prikaz' : 'Local demonstration'
  return null
}

export function liveDestination(project) {
  const destinations = { original: project.originalUrl, demo: project.demoUrl }
  if (project.availability !== 'original' && project.availability !== 'demo') return null
  const url = destinations[project.availability]
  if (!url?.startsWith('https://') || !URL.canParse(url)) return null
  return { url, type: project.availability }
}
