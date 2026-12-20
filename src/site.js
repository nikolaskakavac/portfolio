import { projects } from './projects.js'

export const siteUrl = 'https://www.skaledigitals.com'
export const languages = ['en', 'sr']
export const siteTitle = {
  en: 'SkaleDigitals | Custom Software, Payments & Automation',
  sr: 'SkaleDigitals | Poslovni softver, plaćanja i automatizacija',
}
export const siteDescription = {
  en: 'Independent software studio for websites, e-commerce, custom web applications, AI automation and systems integration.',
  sr: 'Nezavisni studio za izradu sajtova, online prodavnica i poslovnog softvera po mjeri, uz AI automatizaciju i povezivanje sistema.',
}
export const socialPreview = {
  en: '/skaledigitals-social-preview.jpg',
  sr: '/skaledigitals-social-preview-sr.jpg',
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
  const projectImage = project?.socialImage ?? project?.desktop
  const title = notFound
    ? (lang === 'sr' ? 'Stranica nije pronađena | SkaleDigitals' : 'Page not found | SkaleDigitals')
    : project ? `${project.title} | SkaleDigitals` : siteTitle[lang]
  return {
    title,
    description: project ? project.summary[lang] : siteDescription[lang],
    image: projectImage ? {
      path: `/${projectImage}`,
      width: project.imageWidth,
      height: project.imageHeight,
      type: projectImage.endsWith('.jpg') ? 'image/jpeg' : projectImage.endsWith('.webp') ? 'image/webp' : 'image/png',
      alt: `${project.title}, ${lang === 'sr' ? 'prikaz projekta' : 'project preview'}`,
    } : {
      path: socialPreview[lang],
      width: 1200,
      height: 630,
      type: 'image/jpeg',
      alt: lang === 'sr' ? 'SkaleDigitals — digitalni sistemi za poslovanje' : 'SkaleDigitals — digital systems for businesses',
    },
  }
}
