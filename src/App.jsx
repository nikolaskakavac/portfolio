import { useEffect, useState } from 'react'
import { HiChevronRight, HiEnvelope } from 'react-icons/hi2'
import CaseStudy from './components/CaseStudy'
import ArbexProof from './components/ArbexProof'
import PremiumNavbar from './components/PremiumNavbar'
import ProjectShowcase from './components/ProjectShowcase'
import TechStackStrip from './components/TechStackStrip'
import InquiryForm from './components/InquiryForm'
import { AgencyHandoff, ConnectedWorkflow, ServiceShowcases } from './components/StudioShowcase'
import { featuredProject, portfolioGroups, projectLabel } from './projects.js'
import { pagePath, siteDescription, siteUrl, socialPreview } from './site.js'
import './index.css'

const inquiryAccessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim()


const copy = {
  en: {
    nav: { work: 'Work', services: 'Services', process: 'Process', about: 'About', contact: 'Contact' },
    hero: { eyebrow: 'Independent software and automation studio', title: ['Digital systems built', 'around your business.'], body: 'We build custom software, websites and automations that simplify operations, connect your tools and help your business grow.', primary: 'Discuss your project', secondary: 'Explore our work', client: 'Client project', caseStudy: 'View case study', desktopAlt: 'AgentMasterclass homepage for desktop', mobileAlt: 'AgentMasterclass homepage on mobile' },
    groups: { client: 'Featured client work', lab: 'Engineering Lab', additional: 'Additional selected work' },
    partners: { title: 'Development for agencies', body: 'Engineering support for a defined project or an ongoing collaboration. We build frontends, full-stack applications and APIs for agencies in the Balkans and abroad.', detail: 'We agree on scope, handoff, testing and documentation up front. White-label delivery and confidentiality can be agreed for each engagement.', cta: 'Discuss an agency partnership' },
    work: { title: 'Selected work', view: 'View case study', desktop: 'desktop preview', mobile: 'mobile preview' },
    services: { title: 'What we build', body: 'Make sales easier, manage daily operations or connect the tools you already use.', scope: 'Explore four interface concepts.', items: [
      ['Websites & E-commerce', 'Make it easier for customers to understand your offer, book an appointment or buy online.', 'Web design and development · Landing pages · Online stores · Booking'],
      ['Custom Software & Business Systems', 'Manage customers, appointments and daily operations in one place, or turn a product idea into a working first version.', 'Custom CRM · Internal tools · Dashboards · Client portals · SaaS and MVP development'],
      ['AI & Workflow Automation', 'Reduce repetitive admin work by routing enquiries, extracting data from documents or adding an assistant to an existing app.', 'AI integration · AI assistants · Document retrieval · Workflow automation'],
      ['Payment Systems & Integrations', 'Connect checkout, incoming payment events and customer records so staff can follow transactions in one place.', 'Stripe and crypto integrations · Webhooks · Transaction records · Third-party APIs'],
    ] },
    systems: { title: 'One booking. Everything else happens automatically.', body: 'See how a connected booking, customer record, payment and reminder can save a service business repetitive administrative work.', steps: [
      ['Website', 'A visitor chooses a service.'], ['Booking', 'They select a time.'], ['Customer record', 'The booking updates the customer record.'], ['Operations', 'Staff see the next appointment.'], ['Payments', 'The payment is linked to the booking.'], ['Follow-up', 'A reminder goes out automatically.'],
    ] },
    process: { title: 'From first call to launch', steps: [['Discovery', 'We agree on the problem and who will use the solution.'], ['Proposal', 'We clarify the scope, budget and schedule.'], ['Design and build', 'You review the key screens and workflows as we build them.'], ['Test and launch', 'We test the main tasks, publish the work and show you how to use it.'], ['After launch', 'We agree on support and which improvements to tackle next.']] },
    about: { eyebrow: 'About the studio', title: 'Independent by design.', body: 'SkaleDigitals is an independent studio for software development and digital solutions. We take projects from the first brief through design, development and launch.', second: 'We agree on what the project needs to do, explain technical decisions in plain language and show you how to use what we build.' },
    contact: {
      eyebrow: 'Contact', title: 'Tell us what you need.',
      body: 'Tell us what you want to improve, what tools you use today and where you need help. You can also email the studio directly.',
      name: 'Name', email: 'Email', company: 'Company (optional)', type: 'What do you need?', details: 'Message',
      placeholder: 'What do you want to build or improve? What tools do you use today?',
      budget: 'Budget (optional)', timeline: 'Timeline (optional)', send: 'Send inquiry', sending: 'Sending…',
      assurance: 'No obligation. We usually reply within 24 hours.',
      success: 'Thanks — your message is on its way.',
      error: 'Your message could not be sent. Please try again or email',
      nextTitle: 'What happens next',
      nextSteps: ['We read your message and aim to reply within 24 hours.', 'A short call to clarify your goals and scope.', 'A written proposal with a fixed scope, price and timeline.'],
      types: [['Custom software', 'Custom software'], ['Payments & integrations', 'Payments & integrations'], ['AI & automation', 'AI & automation'], ['Website or online store', 'Website or online store'], ['agency', 'Agency / white-label'], ['Not sure yet', 'Not sure yet']],
      budgets: [['Under €1k', 'Under €1k'], ['€1–3k', '€1–3k'], ['€3–10k', '€3–10k'], ['€10k+', '€10k+'], ['Not sure', 'Not sure']],
      timelines: [['As soon as possible', 'As soon as possible'], ['1–3 months', '1–3 months'], ['Flexible', 'Flexible']],
      validation: { name: 'Please enter your name.', email: 'Please enter your email.', invalidEmail: 'Please enter a valid email address.', type: 'Please choose what you need.', message: 'Please tell us a little about your project.' },
    },
    case: { problem: 'Business problem', system: 'System', flow: 'Customer flow', engineering: 'Engineering', technology: 'Technology', capabilities: 'Project features' },
    footer: 'Independent software development studio',
  },
  sr: {
    nav: { work: 'Projekti', services: 'Usluge', process: 'Proces', about: 'O nama', contact: 'Kontakt' },
    hero: { eyebrow: 'Nezavisni studio za softver i automatizaciju', title: ['Digitalni sistemi za', 'vaše poslovanje.'], body: 'Izrađujemo softver po mjeri, sajtove i automatizacije koje olakšavaju svakodnevni rad, povezuju vaše alate i pomažu razvoju poslovanja.', primary: 'Razgovarajmo o projektu', secondary: 'Pogledajte radove', client: 'Projekat za klijenta', caseStudy: 'O projektu', desktopAlt: 'Naslovna strana sajta AgentMasterclass na računaru', mobileAlt: 'Naslovna strana sajta AgentMasterclass na telefonu' },
    groups: { client: 'Izdvojeni klijentski projekti', lab: 'Inženjerski projekti', additional: 'Ostali izdvojeni radovi' },
    partners: { title: 'Razvoj za digitalne agencije', body: 'Podrška za jedan projekat ili dugoročniju saradnju. Za agencije iz regiona i inostranstva razvijamo korisničke interfejse, kompletne aplikacije i API-je.', detail: 'Unaprijed dogovaramo obim posla, predaju, testiranje i dokumentaciju. Rad pod vašim brendom i povjerljivost uređujemo dogovorom.', cta: 'Razgovarajmo o saradnji' },
    work: { title: 'Izdvojeni projekti', view: 'Pogledajte projekat', desktop: 'prikaz na računaru', mobile: 'prikaz na telefonu' },
    services: { title: 'Šta izrađujemo', body: 'Olakšajte prodaju i svakodnevni rad ili povežite alate koje već koristite.', scope: 'Pogledajte kako takva rješenja mogu izgledati.', items: [
      ['Sajtovi i online prodavnice', 'Pomozite kupcima da brzo razumiju ponudu, rezervišu termin ili kupe proizvod preko sajta.', 'Dizajn i izrada sajtova · Stranice za kampanje · Online prodavnice · Rezervacije'],
      ['Softver po mjeri', 'Vodite klijente, termine i svakodnevne poslove na jednom mjestu ili razvijte prvu verziju novog proizvoda.', 'CRM · Interni alati · Poslovni pregledi · Portali za klijente · Aplikacije na pretplatu'],
      ['AI i automatizacija', 'Smanjite ručni rad: automatski proslijedite upite, preuzmite podatke iz dokumenata ili dodajte AI asistenta postojećoj aplikaciji.', 'Ugradnja AI funkcija · Asistenti i agenti za zadatke · Obrada dokumenata · Automatizacija poslovnih procesa'],
      ['Plaćanja i integracije', 'Povežite naplatu, obavještenja o uplatama i podatke o kupcima da biste mogli pratiti transakcije na jednom mjestu.', 'Stripe i kripto plaćanja · Webhook obavještenja · Evidencija transakcija · API integracije'],
    ] },
    systems: { title: 'Jedna rezervacija. Sve ostalo ide automatski.', body: 'Primjer kako povezivanje rezervacija, evidencije klijenata, uplata i podsjetnika može smanjiti svakodnevni administrativni posao.', steps: [
      ['Sajt', 'Posjetilac bira uslugu.'], ['Rezervacija', 'Bira slobodan termin.'], ['Evidencija klijenata', 'Rezervacija ažurira zapis o klijentu.'], ['Organizacija rada', 'Zaposleni vide naredni termin.'], ['Plaćanje', 'Uplata se povezuje sa rezervacijom.'], ['Podsjetnik', 'Klijent automatski dobija podsjetnik.'],
    ] },
    process: { title: 'Od prvog razgovora do objave', steps: [['Razgovor', 'Dogovaramo koji problem rješavamo i ko će koristiti rješenje.'], ['Ponuda', 'Utvrđujemo obim posla, budžet i rokove.'], ['Dizajn i izrada', 'Tokom izrade zajedno pregledamo ključne ekrane i korake.'], ['Provjera i objava', 'Testiramo glavne zadatke, objavljujemo projekat i pokazujemo vam kako se koristi.'], ['Poslije objave', 'Dogovaramo podršku i naredna unapređenja.']] },
    about: { eyebrow: 'O studiju', title: 'Nezavisan studio.', body: 'SkaleDigitals razvija softver i digitalna rješenja za poslovanje. Vodimo projekat od prvog razgovora do dizajna, izrade i objave.', second: 'Dogovaramo šta vam je potrebno, tehničke odluke objašnjavamo jednostavno i pokazujemo vam kako da koristite rješenje nakon objave.' },
    contact: {
      eyebrow: 'Kontakt', title: 'Recite nam šta vam treba.',
      body: 'Opišite šta želite da unaprijedite, koje alate već koristite i gdje vam treba pomoć. Možete nam pisati i direktno na imejl.',
      name: 'Ime', email: 'Imejl', company: 'Firma (opciono)', type: 'Šta vam je potrebno?', details: 'Poruka',
      placeholder: 'Šta želite da izradite ili unaprijedite? Koje alate već koristite?',
      budget: 'Budžet (opciono)', timeline: 'Rok (opciono)', send: 'Pošaljite upit', sending: 'Šalje se…',
      assurance: 'Bez obaveze. Obično odgovaramo u roku od 24 sata.',
      success: 'Hvala! Vaša poruka je poslata.',
      error: 'Poruka nije poslata. Pokušajte ponovo ili nam pišite na',
      nextTitle: 'Šta slijedi?',
      nextSteps: ['Pročitaćemo upit i nastojati da odgovorimo u roku od 24 sata.', 'Kratak razgovor da utvrdimo ciljeve i obim posla.', 'Pisana ponuda sa definisanim obimom, cijenom i rokom.'],
      types: [['Custom software', 'Softver po mjeri'], ['Payments & integrations', 'Plaćanja i integracije'], ['AI & automation', 'AI i automatizacija'], ['Website or online store', 'Sajt ili online prodavnica'], ['agency', 'Saradnja sa agencijom'], ['Not sure yet', 'Još niste sigurni']],
      budgets: [['Under €1k', 'Do 1.000 €'], ['€1–3k', '1.000–3.000 €'], ['€3–10k', '3.000–10.000 €'], ['€10k+', '10.000 €+'], ['Not sure', 'Još ne znate']],
      timelines: [['As soon as possible', 'Što prije'], ['1–3 months', '1–3 mjeseca'], ['Flexible', 'Fleksibilno']],
      validation: { name: 'Unesite svoje ime.', email: 'Unesite imejl adresu.', invalidEmail: 'Unesite ispravnu imejl adresu.', type: 'Izaberite šta vam je potrebno.', message: 'Ukratko opišite svoj projekat.' },
    },
    case: { problem: 'Poslovni problem', system: 'Rješenje', flow: 'Koraci za korisnika', engineering: 'Tehnička izvedba', technology: 'Tehnologije', capabilities: 'Mogućnosti projekta' },
    footer: 'Nezavisni studio za razvoj softvera',
  },
}

function ProjectGroup({ group, entries, lang, t, withBase, motionPaused }) {
  return <section className="portfolio-group" aria-labelledby={`work-${group}`}>
    <h3 id={`work-${group}`}>{t.groups[group]}</h3>
    <div className="project-list">
      {entries.map((project) => <article className={`project-feature project-${project.id}`} key={project.id}>
        <a className="project-preview" href={pagePath(lang, project)}>
          {project.desktop && <ProjectShowcase project={project} lang={lang} labels={t.work} asset={withBase} motionPaused={motionPaused} />}
          <div className="project-copy">
            <h4>{project.title}</h4>
            <p className="project-classification">{[projectLabel(project, lang), project.eyebrow[lang]].filter(Boolean).join(' · ')}</p>
            <p>{(project.previewSummary || project.summary)[lang]}</p>
            <span className="project-link">{t.work.view}<HiChevronRight aria-hidden="true" /></span>
          </div>
        </a>
      </article>)}
    </div>
  </section>
}

function App({ page }) {
  const { lang, project, notFound } = page
  const [motionPaused, setMotionPaused] = useState(false)
  const t = copy[lang]
  const withBase = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
  const home = pagePath(lang)
  const sectionRoot = project || notFound ? home : ''

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const revealDelays = new Map()
    let initialObservation = true
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        if (entry.target.hasAttribute('data-sequence')) {
          entry.target.classList.add('is-sequencing')
        } else if (!initialObservation) {
          entry.target.style.setProperty('--reveal-delay', `${revealDelays.get(entry.target)}ms`)
          entry.target.classList.add('is-revealed')
        }
        observer.unobserve(entry.target)
      }
      initialObservation = false
    }, { threshold: 0.25 })
    document.querySelectorAll('[data-sequence]').forEach(element => observer.observe(element))
    const revealGroups = window.matchMedia('(max-width: 960px)').matches ? [] : [
      '.section-heading', '.project-list > .project-feature', '.service-row > .service-copy',
      '.service-row > .interface-preview', '.process-list > li', '.agency-delivery',
      '.about-copy', '.contact-copy', '.project-form', '.case-story > section', '.case-visual',
    ]
    for (const selector of revealGroups) {
      document.querySelectorAll(selector).forEach((element, index) => {
        revealDelays.set(element, (index % 4) * 70)
        observer.observe(element)
      })
    }
    return () => observer.disconnect()
  }, [page])

  const structuredData = { '@context': 'https://schema.org', '@type': 'Organization', '@id': `${siteUrl}/#studio`, name: 'SkaleDigitals', description: siteDescription[lang], url: siteUrl + home, email: 'skaledigitalss@gmail.com', image: siteUrl + socialPreview[lang], sameAs: ['https://instagram.com/skaledigitals'] }

  return <div className="site-shell" data-motion-paused={motionPaused || undefined} style={{ '--brand-mark': `url("${withBase('brand/sd-monogram.png')}")` }}>
    {!project && !notFound && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />}
    <a className="skip-link" href="#main-content">{lang === 'sr' ? 'Pređi na sadržaj' : 'Skip to content'}</a>
    <PremiumNavbar lang={lang} project={project} home={home} sectionRoot={sectionRoot} labels={t.nav} />
    {project ? <CaseStudy project={project} lang={lang} t={t} home={home} asset={withBase} /> : notFound ? (
      <main className="case-page" id="main-content" tabIndex={-1}><div className="shell case-layout">
        <h1>{lang === 'sr' ? 'Stranica nije pronađena.' : 'Page not found.'}</h1>
        <a className="case-back" href={home}>{lang === 'sr' ? 'Na početnu' : 'Back to home'}</a>
      </div></main>
    ) : <main id="main-content" tabIndex={-1}>
      <section className="studio-hero" id="top" aria-labelledby="hero-title">
        <div className="shell hero-inner">
          <div className="hero-copy">
            <p className="hero-kicker">{t.hero.eyebrow}</p>
            <h1 id="hero-title"><span>{t.hero.title[0]}</span>{' '}<span>{t.hero.title[1]}</span></h1>
            <div className="hero-intro">
              <p className="hero-lede">{t.hero.body}</p>
              <div className="hero-actions">
                <a className="hero-contact" href="#contact">{t.hero.primary}<HiChevronRight aria-hidden="true" /></a>
                <a className="hero-work" href="#work">{t.hero.secondary}</a>
              </div>
            </div>
          </div>
          <a className="hero-product" href="https://aurea.skaledigitals.com/" target="_blank" rel="noreferrer" aria-label={lang === 'sr' ? 'Otvori AUREA Properties koncept' : 'Open AUREA Properties concept'}>
            <span className="hero-stack">
              <img className="hero-screen hero-screen-rear" src={withBase(featuredProject.desktop)} alt="" width={featuredProject.imageWidth} height={featuredProject.imageHeight} loading="lazy" decoding="async" />
              <img
                className="hero-screen hero-screen-front"
                src={withBase('work/aurea-hero-1440.webp')}
                srcSet={`${withBase('work/aurea-hero-720.webp')} 720w, ${withBase('work/aurea-hero-1440.webp')} 1440w`}
                sizes="(max-width: 960px) 92vw, 34vw"
                alt={lang === 'sr' ? 'AUREA Properties, koncept sajta za nekretnine' : 'AUREA Properties real estate website concept'}
                width={1440}
                height={900}
                decoding="async"
                fetchPriority="high"
              />
              <span className="hero-phone" aria-hidden="true">
                <img src={withBase(featuredProject.detailImage)} alt="" width={featuredProject.detailWidth} height={featuredProject.detailHeight} loading="lazy" decoding="async" />
              </span>
            </span>
            <span className="hero-product-caption"><strong>AUREA Properties · {lang === 'sr' ? 'Koncept' : 'Concept'}</strong><HiChevronRight aria-hidden="true" /></span>
          </a>
        </div>
      </section>

      <ArbexProof lang={lang} motionPaused={motionPaused} onToggleMotion={() => setMotionPaused(value => !value)} />

      <section className="section selected-work" id="work" aria-labelledby="work-title">
        <div className="shell">
          <header className="section-heading"><h2 id="work-title">{lang === 'sr' ? 'Klijentski projekti' : 'Selected client work'}</h2></header>
          {portfolioGroups.filter(([group]) => group === 'client').map(([group, entries]) => <ProjectGroup key={group} {...{ group, entries, lang, t, withBase, motionPaused }} />)}
        </div>
      </section>

      <section className="section services-section" id="services" aria-labelledby="services-title">
        <div className="shell services-inner">
          <header className="section-heading" id="problems">
            <h2 id="services-title">{t.services.title}</h2>
            <p>{t.services.body} {t.services.scope}</p>
          </header>
        </div>
        <ServiceShowcases items={t.services.items} lang={lang} motionPaused={motionPaused} />
      </section>

      <section className="section systems-section" aria-labelledby="systems-title">
        <div className="shell">
          <header className="section-heading"><h2 id="systems-title">{t.systems.title}</h2><p>{t.systems.body}</p></header>
          <ConnectedWorkflow steps={t.systems.steps} lang={lang} />
        </div>
      </section>

      <TechStackStrip lang={lang} motionPaused={motionPaused} onToggleMotion={() => setMotionPaused(value => !value)} />

      <section className="section engineering-lab" id="engineering-lab" aria-label={t.groups.lab}>
        <div className="shell lab-inner">
          <pre className="lab-code" aria-hidden="true">{`const [conversationItems, documentItems] = await Promise.all([\n  getConversations(),\n  getDocuments()\n])`}</pre>
          {portfolioGroups.filter(([group]) => group !== 'client').map(([group, entries]) => <ProjectGroup key={group} {...{ group, entries, lang, t, withBase, motionPaused }} />)}
        </div>
      </section>

      <section className="section partners-section" id="partners" aria-labelledby="partners-title">
        <div className="shell contact-inner">
          <header className="section-heading">
            <h2 id="partners-title">{t.partners.title}</h2>
            <p>{t.partners.body}</p>
            <p>{t.partners.detail}</p>
          </header>
          <div className="contact-copy partner-handoff">
            <AgencyHandoff lang={lang} />
            <div className="partner-actions">
              <a className="button button-primary" href={inquiryAccessKey ? '#contact' : 'mailto:skaledigitalss@gmail.com?subject=SkaleDigitals%20agency%20partnership'} onClick={() => {
                document.querySelector('#project-brief input[name="type"][value="agency"]')?.click()
              }}>{t.partners.cta}<HiChevronRight aria-hidden="true" /></a>
              <a className="case-back" href="#work">{t.hero.secondary}</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section process-section" id="process" aria-labelledby="process-title">
        <div className="shell process-inner">
          <header className="section-heading">
            <h2 id="process-title">{t.process.title}</h2>
          </header>
          <ol className="process-list">
            {t.process.steps.map(([title, body], index) => (
              <li key={title}>
                <span className="process-step" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <div><h3>{title}</h3><p>{body}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section about-section" id="about" aria-labelledby="about-title">
        <div className="shell about-inner">
          <div className="about-identity" aria-hidden="true"><span className="brand-symbol" /></div>
          <div className="about-copy">
            <p className="section-kicker">{t.about.eyebrow}</p>
            <h2 id="about-title">{t.about.title}</h2>
            <p>{t.about.body}</p>
            <p>{t.about.second}</p>
            <dl className="studio-stack">
              <div><dt>Frontend</dt><dd>React · TypeScript · Next.js</dd></div>
              <div><dt>Backend</dt><dd>ASP.NET Core · Node.js · Express</dd></div>
              <div><dt>{lang === 'sr' ? 'Podaci i infrastruktura' : 'Data and infrastructure'}</dt><dd>PostgreSQL · MongoDB · Redis · Docker</dd></div>
              <div><dt>{lang === 'sr' ? 'Plaćanja i AI' : 'Payments and AI'}</dt><dd>Stripe · NOWPayments · pgvector · RAG</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="section contact-section" id="contact" aria-labelledby="contact-title">
        <div className="shell contact-inner">
          <div className="contact-copy">
            <p className="section-kicker">{t.contact.eyebrow}</p>
            <h2 id="contact-title">{t.contact.title}</h2>
            <p>{t.contact.body}</p>
            <p>{lang === 'sr' ? 'Za digitalne i marketinške agencije dostupan je i razvoj pod vašim brendom.' : 'We also work with digital and marketing agencies as a white-label development partner.'}</p>
            <a className="direct-email" href="mailto:skaledigitalss@gmail.com"><HiEnvelope aria-hidden="true" />skaledigitalss@gmail.com</a>
            <div className="contact-next">
              <h3>{t.contact.nextTitle}</h3>
              <ol>{t.contact.nextSteps.map((step, index) => <li key={step}><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><p>{step}</p></li>)}</ol>
            </div>
            <a className="case-back" href="#partners">{t.partners.cta}</a>
          </div>
          {inquiryAccessKey && <InquiryForm copy={t.contact} accessKey={inquiryAccessKey} />}
          {!inquiryAccessKey && <div className="email-brief">
            <h3>{lang === 'sr' ? 'Šta da uključite u upit' : 'What to include in your brief'}</h3>
            <ul>{(lang === 'sr' ? ['Šta želite da izradite ili unaprijedite', 'Koje alate već koristite', 'Okvirni budžet i rok, ako ih znate'] : ['What you want to build or improve', 'The tools you already use', 'Approximate budget and timeline, if you know them']).map((item) => <li key={item}>{item}</li>)}</ul>
            <a className="button button-primary" href="mailto:skaledigitalss@gmail.com">{lang === 'sr' ? 'Napišite imejl' : 'Write an email'}<HiChevronRight aria-hidden="true" /></a>
          </div>}
        </div>
      </section>
    </main>}

    <footer className="site-footer">
      <div className="shell footer-inner">
        <div className="footer-top">
          <p>{t.footer}</p>
          <nav aria-label={lang === 'sr' ? 'Navigacija u podnožju' : 'Footer navigation'}>
            <a href={`${sectionRoot}#work`}>{t.nav.work}</a><a href={`${sectionRoot}#services`}>{t.nav.services}</a><a href={`${sectionRoot}#process`}>{t.nav.process}</a><a href={`${sectionRoot}#about`}>{t.nav.about}</a><a href={`${sectionRoot}#contact`}>{t.nav.contact}</a>
          </nav>
          <div className="footer-socials">
            <a href="https://instagram.com/skaledigitals" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://www.linkedin.com/in/nikolaskakavac" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://github.com/nikolaskakavac" target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>
        <a className="footer-brand" href={`${sectionRoot}#top`} aria-label={lang === 'sr' ? 'SkaleDigitals početna' : 'SkaleDigitals home'}>SkaleDigitals</a>
        <p className="copyright">© 2026 SkaleDigitals</p>
      </div>
    </footer>

  </div>
}

export default App
