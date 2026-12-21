import { HiChevronRight } from 'react-icons/hi2'
import ServiceIllustration from './ServiceIllustrations'
import { projects, projectLabel } from '../projects.js'
import { pagePath } from '../site.js'
import { serviceCatalog } from '../services.js'
import './studio-showcase.css'

const examples = {
  en: {
    contact: 'Discuss this service',
    workflow: [['Service selected', 'Initial consultation'], ['Time reserved', 'Thursday · 09:30'], ['Record updated', 'Consultation added'], ['Schedule updated', 'New appointment'], ['Payment matched', 'Confirmation recorded'], ['Reminder queued', 'Wednesday · 09:30']],
  },
  sr: {
    contact: 'Pošaljite upit za ovu uslugu',
    workflow: [['Usluga izabrana', 'Prvi razgovor'], ['Termin rezervisan', 'Četvrtak · 09:30'], ['Evidencija ažurirana', 'Dodat prvi razgovor'], ['Raspored ažuriran', 'Novi termin'], ['Uplata povezana', 'Potvrda evidentirana'], ['Podsetnik zakazan', 'Sreda · 09:30']],
  },
}

export function AgencyHandoff({ lang }) {
  const sr = lang === 'sr'
  const rows = sr
    ? [['Dogovor o projektu', 'Obim posla, odgovornosti i način komunikacije.'], ['Razvoj i integracije', 'Frontend, aplikacije i API-ji u dogovorenom obimu.'], ['Provera i predaja', 'Provereni ključni tokovi, izvorni kod i uputstva za predaju.']]
    : [['Project brief', 'Scope, responsibilities and how we communicate.'], ['Build and integration', 'Frontend, applications and APIs within the agreed scope.'], ['Testing and handoff', 'Tested core workflows, source code and handoff notes.']]

  return <div className="agency-delivery">
    <h3>{sr ? 'Kako izgleda saradnja' : 'How we work together'}</h3>
    <dl>{rows.map(([title, detail]) => <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>)}</dl>
  </div>
}

export function ServiceShowcases({ lang, motionPaused }) {
  return <div className="service-showcases">
    {serviceCatalog.map(({ kind, caseId, [lang]: { title, body, details } }) => {
      const evidence = projects.find(project => project.id === caseId)
      return <article className={`service-showcase service-${kind}`} id={`service-${kind}`} key={kind}>
        <div className="shell service-row">
          <div className="service-copy">
            <h3>{title}</h3>
            <p>{body}</p>
            <p className="service-capabilities">{details}{evidence && <> · <a href={pagePath(lang, evidence)}>{evidence.title} ({projectLabel(evidence, lang)})</a></>}</p>
            <a className="project-link" href="#contact">{examples[lang].contact}<HiChevronRight aria-hidden="true" /></a>
          </div>
          <ServiceIllustration kind={kind} lang={lang} motionPaused={motionPaused} />
        </div>
      </article>
    })}
  </div>
}

export function ConnectedWorkflow({ steps, lang }) {
  const sr = lang === 'sr'
  const events = examples[lang].workflow

  return <figure className="connected-workflow" aria-label={sr ? 'Tok jedne rezervacije' : 'Booking workflow example'}>
    <div className="workflow-layout">
      <div className="workflow-booking">
        <div className="workflow-booking-header">
          <p>{sr ? 'Rezervacija' : 'Booking'}</p>
          <span className="workflow-reference">BK–014</span>
        </div>
        <h3>{events[0][1]}</h3>
        <p className="workflow-time">09:30</p>
        <p className="workflow-day">{sr ? 'Četvrtak' : 'Thursday'}</p>
        <dl>
          <div><dt>{sr ? 'Uplata' : 'Payment'}</dt><dd>{sr ? 'Povezana s rezervacijom' : 'Matched to booking'}</dd></div>
          <div><dt>{sr ? 'Podsetnik' : 'Reminder'}</dt><dd>{events[5][1]}</dd></div>
        </dl>
      </div>
      <div className="workflow-activity" data-sequence>
        <h3>{sr ? 'Tok rezervacije' : 'Booking activity'}</h3>
        <ol>
          {steps.map(([title, body], index) => <li key={title} style={{ '--sequence-order': index }}>
            <span className="workflow-dot" aria-hidden="true" />
            <div><h4>{events[index][0]}</h4><p>{body}</p></div>
            <span className="workflow-area">{title}</span>
          </li>)}
        </ol>
      </div>
    </div>
  </figure>
}
