import { projects } from './projects.js'

export const siteUrl = 'https://www.skaledigitals.com'
export const languages = ['en', 'sr']
export const siteTitle = {
  en: 'Custom Software, Payments & Automation | SkaleDigitals',
  sr: 'Softver po meri, plaćanja i automatizacija | SkaleDigitals',
}
export const siteDescription = {
  en: 'Independent software studio building custom business applications, payment integrations, AI automation, websites and online stores.',
  sr: 'Nezavisni studio za razvoj poslovnog softvera po meri, integracije plaćanja, AI automatizaciju, sajtove i online prodavnice.',
}
export const socialPreview = {
  en: '/skaledigitals-social-preview.jpg',
  sr: '/skaledigitals-social-preview-sr.jpg',
}

const caseMetadata = {
  arbexfund: {
    en: { title: 'Payment Integrations', description: 'Paid client case study of a funded-account platform with card and crypto checkout, customer accounts and administration. Original site archived.' },
    sr: { title: 'Integracije plaćanja', description: 'Klijentski projekat platforme sa kartičnim i kripto plaćanjem, korisničkim nalozima i administracijom. Originalni sajt je arhiviran.' },
  },
  agentmasterclass: {
    en: { title: 'Course Enrollment & Payments', description: 'Paid client case study of a real estate training website with course selection, enrollment and Stripe payment integration.' },
    sr: { title: 'Prijave i naplata obuke', description: 'Klijentski projekat sajta za obuku agenata za nekretnine, sa izborom programa, prijavama i integracijom Stripe plaćanja.' },
  },
  cogniva: {
    en: { title: 'AI Document Search', description: 'Independent university project for uploading documents, searching by meaning and asking AI questions with source citations.' },
    sr: { title: 'AI pretraga dokumenata', description: 'Samostalni univerzitetski projekat za otpremanje dokumenata, pretragu po značenju i AI odgovore sa citatima iz izvora.' },
  },
  'tournament-ticketing': {
    en: { title: 'Custom Ticketing Software', description: 'University team project for tournament ticket management, match scheduling, stadium capacity and operational reports.' },
    sr: { title: 'Softver za ulaznice', description: 'Timski univerzitetski projekat za upravljanje ulaznicama, rasporedom utakmica, kapacitetima stadiona i poslovnim izveštajima.' },
  },
}

export const studioSocialLinks = {
  Instagram: 'https://instagram.com/skaledigitals',
  LinkedIn: 'https://www.linkedin.com/in/nikolaskakavac',
  GitHub: 'https://github.com/nikolaskakavac',
}

export function pagePath(lang, project) {
  const prefix = lang === 'sr' ? '/sr' : ''
  return project ? `${prefix}/work/${project.id}/` : `${prefix}/`
}

export function resolvePage(pathname) {
  const path = pathname.replace(/\/index\.html$/, '/').replace(/\/$/, '')
  const lang = path === '/sr' || path.startsWith('/sr/') ? 'sr' : 'en'
  if (path === '' || path === '/sr') return { lang }
  const project = projects.find((entry) => pagePath(lang, entry) === `${path}/`)
  return project ? { lang, project } : { lang, notFound: true }
}

export function pageMetadata({ lang, project, notFound }) {
  const caseInfo = caseMetadata[project?.id]?.[lang]
  const title = notFound
    ? (lang === 'sr' ? 'Stranica nije pronađena | SkaleDigitals' : 'Page not found | SkaleDigitals')
    : project ? `${project.title} | ${caseInfo?.title ?? project.eyebrow[lang]} | SkaleDigitals` : siteTitle[lang]
  return {
    title,
    description: caseInfo?.description ?? (project ? project.summary[lang] : siteDescription[lang]),
    image: {
      path: caseInfo ? `/social/${project.id}-${lang}.jpg` : socialPreview[lang],
      width: 1200,
      height: 630,
      type: 'image/jpeg',
      alt: caseInfo ? `${project.title} · ${caseInfo.title} · SkaleDigitals` : siteTitle[lang],
    },
  }
}
