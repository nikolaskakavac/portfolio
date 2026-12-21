import { HiChevronRight, HiArrowTopRightOnSquare } from 'react-icons/hi2'
import { isEngineeringProject, liveDestination, projectLabel, projectStatusLabel } from '../projects.js'
import { projectImageAlt } from '../project-image-alt.js'

export default function CaseStudy({ project, lang, t, home, asset }) {
  const isSerbian = lang === 'sr'
  const isConcept = project.classification === 'concept'
  const engineering = isEngineeringProject(project)
  const workLink = `${home}#${engineering ? 'engineering-lab' : 'work'}`
  const workLabel = engineering ? (isSerbian ? 'Inženjerski projekti' : 'Engineering Lab') : isConcept ? (isSerbian ? 'Izdvojeni projekti' : 'Selected work') : (isSerbian ? 'Klijentski projekti' : 'Selected client work')
  const live = liveDestination(project)
  const imageSizes = '(max-width: 768px) 84vw, (max-width: 1440px) 85vw, 1480px'
  const media = [
    { path: project.mobile, width: project.mobileWidth, height: project.mobileHeight, caption: t.work.mobile },
    { path: project.detailImage, width: project.detailWidth, height: project.detailHeight, caption: project.detailCaption?.[lang] },
    ...(project.id === 'arbexfund' ? [{ path: 'work/arbex-original-dashboard-mobile.jpg', width: 390, height: 844, caption: isSerbian ? 'Korisnički nalog' : 'Customer account' }] : []),
    ...(project.id === 'cogniva' ? [{ path: 'work/cogniva-chat-mobile.jpg', width: 390, height: 844, caption: isSerbian ? 'Razgovor sa dokumentima' : 'Document conversation' }] : []),
    ...(project.id === 'tournament-ticketing' ? [{ path: 'work/tournament-ticket-mobile.jpg', width: 390, height: 844, caption: isSerbian ? 'Izbor ulaznica' : 'Ticket selection' }] : []),
  ].filter(({ path }) => path)

  return (
    <main className="case-page" id="main-content" tabIndex={-1}>
      <article className="shell case-layout">
        <header className="case-header">
          <a className="case-back" href={workLink}>{workLabel}</a>
          <p className="section-kicker">{[projectLabel(project, lang), project.eyebrow[lang], projectStatusLabel(project, lang)].filter(Boolean).join(' · ')}</p>
          <h1>{project.title}</h1>
          <p className="case-intro">{project.summary[lang]}</p>
          <p className="case-services">{project.services[lang].join(' · ')}</p>
          {project.technologies.length > 0 && <p className="muted case-stack">{project.technologies.join(' · ')}</p>}
          {live && <a className="project-link" href={live.url} target="_blank" rel="noreferrer">
            {live.type === 'demo' ? (isSerbian ? 'Otvori demo' : 'Live demo') : (isSerbian ? 'Otvori sajt' : 'Live website')}
            <HiArrowTopRightOnSquare aria-hidden="true" />
          </a>}
        </header>
        {project.outcomes && <dl className="case-outcomes" aria-label={isSerbian ? 'Istorijski rezultati projekta' : 'Historical project results'}>
          {project.outcomes[lang].map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>}
        {project.showcaseImage && <figure className="case-visual">
          <img src={asset(project.showcaseImage)} srcSet={project.showcaseSmallImage ? `${asset(project.showcaseSmallImage)} 720w, ${asset(project.showcaseImage)} ${project.showcaseWidth}w` : undefined} sizes={project.showcaseSmallImage ? imageSizes : undefined} alt={projectImageAlt(project.showcaseImage, lang, `${project.title}, ${project.showcaseNote[lang]}`)} width={project.showcaseWidth} height={project.showcaseHeight} fetchPriority="high" decoding="async" />
          <figcaption className="case-screenshot-note">{project.showcaseNote[lang]}</figcaption>
        </figure>}
        {project.desktop && <figure className="case-visual">
          <img src={asset(project.desktop)} srcSet={project.previewSmallImage ? `${asset(project.previewSmallImage)} 640w, ${asset(project.desktop)} ${project.imageWidth}w` : undefined} sizes={project.previewSmallImage ? imageSizes : undefined} alt={projectImageAlt(project.desktop, lang, `${project.title}, ${t.work.desktop}`)} width={project.imageWidth} height={project.imageHeight} fetchPriority={project.showcaseImage ? undefined : 'high'} loading={project.showcaseImage ? 'lazy' : undefined} decoding="async" />
          {project.screenshotNote && <figcaption className="case-screenshot-note">{project.screenshotNote[lang]}</figcaption>}
        </figure>}
        {project.id === 'tournament-ticketing' && <figure className="case-visual">
          <img src={asset('work/tournament-ticket-desktop.jpg')} alt={projectImageAlt('work/tournament-ticket-desktop.jpg', lang)} width={1440} height={960} loading="lazy" decoding="async" />
          <figcaption className="case-screenshot-note">{isSerbian ? 'Interfejs za kupovinu ulaznica' : 'Ticket purchase interface'}</figcaption>
        </figure>}
        {project.presentation && <section className="case-presentation" aria-labelledby="presentation-title">
          <header>
            <h2 id="presentation-title">{isSerbian ? 'Koncept prikaza aplikacije' : 'Application presentation concept'}</h2>
            <p>{isSerbian ? 'Redizajnirani ekrani zasnovani su na pregledanom kodu. Podaci su izmišljeni, a transakcije isključene.' : 'Redesigned screens based on the reviewed source. Records are synthetic and transactions are disabled.'}</p>
          </header>
          <div className="case-presentation-grid">
            {project.presentation.map(({ file, width, height, label }) => <figure key={file}>
              <img src={asset(file)} width={width} height={height} alt={label[lang]} loading="lazy" decoding="async" />
              <figcaption>{label[lang]}</figcaption>
            </figure>)}
          </div>
        </section>}
        <div className="case-story">
          <section><h2>{t.case.problem}</h2><p>{project.challenge[lang]}</p></section>
          <section><h2>{t.case.system}</h2><p>{project.solution[lang]}</p></section>
          <section>
            <h2>{isConcept ? (isSerbian ? 'Šta koncept prikazuje' : 'What the concept shows') : (isSerbian ? 'Šta je izrađeno' : 'Implemented functionality')}</h2>
            <ul>{project.capabilities[lang].map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
          <section>
            <h2>{isConcept ? (isSerbian ? 'Pristup dizajnu' : 'Design approach') : (isSerbian ? 'Tehnička izvedba' : 'Technical implementation')}</h2>
            <p>{project.engineering[lang]}</p>
            {project.evidence && <p>{project.evidence[lang]}</p>}
          </section>
        </div>
        {media.length > 0 && <div className="case-mobile-gallery">
          {media.map(({ path, width, height, caption }) => (
            <figure key={path}>
              <img src={asset(path)} alt={projectImageAlt(path, lang, `${project.title}, ${caption}`)} width={width} height={height} loading="lazy" decoding="async" />
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>}
        {project.id === 'agentmasterclass' && <section className="customer-flow case-payment-flow">
          <h2>{isSerbian ? 'Kako se potvrđuje kartična uplata' : 'How card payment is confirmed'}</h2>
          <ol>{(isSerbian
            ? ['Polaznik se prijavljuje', 'Plaća karticom', 'Stripe šalje potpisano obaveštenje', 'Sistem proverava potpis i evidentira uplatu']
            : ['Applicant enrols', 'Pays by card', 'Stripe sends a signed event', 'The system verifies the signature and records payment']
          ).map((step) => <li key={step}>{step}</li>)}</ol>
        </section>}
        <section className="customer-flow">
          <h2>{t.case.flow}</h2>
          <ol>{project.flow[lang].map((step) => <li key={step}>{step}</li>)}</ol>
        </section>
        {project.application && <section className="customer-flow">
          <h2>{isSerbian ? 'Primena u poslovanju' : 'Business applications'}</h2>
          <p>{project.application[lang]}</p>
        </section>}
        <div className="case-footer">
          <a className="button button-primary" href={`${home}#contact`}>{t.hero.primary}<HiChevronRight aria-hidden="true" /></a>
          <a className="case-back" href={workLink}>{workLabel}</a>
        </div>
      </article>
    </main>
  )
}
