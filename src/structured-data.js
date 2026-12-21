import { siteUrl, siteDescription, pagePath, pageMetadata, studioSocialLinks } from './site.js'
import { agencyPartnership, serviceCatalog } from './services.js'
import { projectLabel, projectStatusLabel } from './projects.js'

const organizationId = `${siteUrl}/#studio`
const websiteId = `${siteUrl}/#website`
const reference = id => ({ '@id': id })

export function pageStructuredData({ lang, project }) {
  const language = lang === 'sr' ? 'sr-Latn' : 'en'
  const home = siteUrl + pagePath(lang)
  const url = siteUrl + pagePath(lang, project)
  const pageId = `${url}#page`
  const meta = pageMetadata({ lang, project })
  const organization = {
    '@type': 'Organization',
    '@id': organizationId,
    name: 'SkaleDigitals',
    url: `${siteUrl}/`,
    description: siteDescription[lang],
    logo: { '@type': 'ImageObject', url: `${siteUrl}/brand/sd-icon-512.png`, width: 512, height: 512 },
    email: 'skaledigitalss@gmail.com',
    sameAs: [studioSocialLinks.Instagram],
    areaServed: ['Serbia', 'Balkans', 'International'],
    contactPoint: { '@type': 'ContactPoint', contactType: 'sales inquiries', email: 'skaledigitalss@gmail.com', url: `${home}#contact`, availableLanguage: ['en', 'sr'] },
  }
  const website = {
    '@type': 'WebSite', '@id': websiteId, name: 'SkaleDigitals', url: `${siteUrl}/`,
    publisher: reference(organizationId), inLanguage: ['en', 'sr-Latn'],
  }
  const page = {
    '@type': 'WebPage', '@id': pageId, url, name: meta.title, description: meta.description,
    inLanguage: language, isPartOf: reference(websiteId), publisher: reference(organizationId),
    primaryImageOfPage: { '@type': 'ImageObject', url: siteUrl + meta.image.path, width: meta.image.width, height: meta.image.height },
  }
  const graph = [organization, website, page]

  if (project) {
    const caseId = `${url}#case-study`
    const breadcrumbId = `${url}#breadcrumb`
    page.mainEntity = reference(caseId)
    page.breadcrumb = reference(breadcrumbId)
    graph.push({
      '@type': 'CreativeWork', '@id': caseId, name: project.title,
      url, description: `${meta.description}${projectStatusLabel(project, lang) ? ` ${projectStatusLabel(project, lang)}.` : ''}`,
      genre: projectLabel(project, lang), inLanguage: language, keywords: project.technologies,
      publisher: reference(organizationId), mainEntityOfPage: reference(pageId), image: siteUrl + meta.image.path,
    }, {
      '@type': 'BreadcrumbList', '@id': breadcrumbId,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'SkaleDigitals', item: home },
        { '@type': 'ListItem', position: 2, name: project.title, item: url },
      ],
    })
  } else {
    const services = serviceCatalog.map(({ kind, [lang]: service }) => ({
      '@type': 'Service', '@id': `${siteUrl}/#service-${kind}`,
      name: service.title, serviceType: service.title, description: service.body,
      url: `${home}#service-${kind}`, provider: reference(organizationId),
    }))
    const agency = agencyPartnership[lang]
    services.push({
      '@type': 'Service', '@id': `${siteUrl}/#partners`, name: agency.title,
      serviceType: lang === 'sr' ? 'Razvoj softvera pod brendom agencije' : 'White-label software development',
      description: `${agency.body} ${agency.detail}`, url: `${home}#partners`, provider: reference(organizationId),
    })
    page.about = reference(organizationId)
    page.mainEntity = services.map(service => reference(service['@id']))
    graph.push(...services)
  }

  return { '@context': 'https://schema.org', '@graph': graph }
}
