import { useEffect, useRef, useState } from 'react'
import {
  HiOutlineCalendarDays, HiOutlineCheck, HiOutlineCreditCard,
  HiOutlineDocumentText, HiOutlineLockClosed, HiOutlineShoppingBag,
  HiOutlineSquares2X2, HiOutlineUsers, HiOutlineChartBar, HiOutlineEnvelope,
  HiOutlineArrowDownTray, HiOutlineMagnifyingGlass, HiOutlineClock,
} from 'react-icons/hi2'
import './service-illustrations.css'

const furniture = import.meta.env.BASE_URL + 'services/furniture.webp'
const furnitureCatalog = import.meta.env.BASE_URL + 'services/furniture-catalog.webp'

const content = {
  en: {
    caption: 'Illustrative interface · sample data',
    operations: {
      workspace: 'Operations', menu: ['Overview', 'Customers', 'Schedule', 'Reports'], today: 'This week',
      heading: 'Business overview', overview: 'Weekly appointments', active: 'Open enquiries',
      appointment: 'Site consultation', customers: 'Recent customers', days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
      selected: 'Today’s schedule', all: 'All customers',
      names: ['North Studio', 'Orchard Works', 'Field Office'], jobs: ['Site consultation', 'New proposal', 'Maintenance'],
      states: ['Scheduled', 'In review', 'Complete'],
    },
    payment: {
      checkout: 'Checkout', order: 'Order #104', item: 'Project consultation', card: 'Payment method',
      expiry: 'Expiry date', security: 'Security code', pay: 'Pay €120.00',
      confirmed: 'Payment received', total: '€120.00', method: 'Card ending in 4242',
      processing: 'Processing payment', pending: 'Pending', confirmedStatus: 'Confirmed',
      activity: 'Recent transactions', status: 'Succeeded', management: 'Payments', today: 'Today',
      events: ['Card authorized', 'Order matched', 'Receipt issued'],
      ledger: [['#104', 'Consultation', '€120.00'], ['#103', 'Booking', '€85.00']],
    },
    ai: {
      title: 'Knowledge workspace', document: 'Booking guide.pdf', page: '2 of 4', chat: 'Assistant', sources: 'Source document',
      excerptTitle: 'Booking & confirmation', excerptIntro: 'When a customer selects a service, reserve the requested appointment in the calendar.', excerpt: 'Once payment is recorded, send a confirmation with the date, time and contact details.',
      question: 'What happens after a customer books?', answer: 'After payment is recorded, send the customer a confirmation including:', answerItems: ['Appointment date and time', 'Contact details for changes'],
      source: 'Booking guide · page 2', action: 'Workflow activity', events: ['Document indexed', 'Answer generated', 'Email draft ready'],
    },
    shop: {
      collection: 'Living collection', heading: 'Room to slow down.', bag: 'Bag (1)', products: 'New arrivals',
      chair: 'Walnut lounge chair', lamp: 'Ceramic table lamp', chairPrice: '€640', lampPrice: '€145',
      subtotal: 'Bag subtotal', total: '€640.00', photo: 'Walnut lounge chair with linen upholstery and olive ceramic table lamp in a warm interior',
    },
  },
  sr: {
    caption: 'Ilustracija interfejsa · primjeri podataka',
    operations: {
      workspace: 'Poslovanje', menu: ['Pregled', 'Klijenti', 'Raspored', 'Izvještaji'], today: 'Ove sedmice',
      heading: 'Pregled poslovanja', overview: 'Sedmični termini', active: 'Otvoreni upiti',
      appointment: 'Konsultacije na terenu', customers: 'Najnoviji klijenti', days: ['Pon', 'Uto', 'Sri', 'Čet', 'Pet'],
      selected: 'Današnji raspored', all: 'Svi klijenti',
      names: ['North Studio', 'Orchard Works', 'Field Office'], jobs: ['Konsultacije', 'Nova ponuda', 'Održavanje'],
      states: ['Zakazano', 'U pregledu', 'Završeno'],
    },
    payment: {
      checkout: 'Naplata', order: 'Narudžba #104', item: 'Konsultacije za projekat', card: 'Način plaćanja',
      expiry: 'Važi do', security: 'Sigurnosni kod', pay: 'Plati 120,00 €',
      confirmed: 'Uplata primljena', total: '120,00 €', method: 'Kartica završava sa 4242',
      processing: 'Obrada uplate', pending: 'Na čekanju', confirmedStatus: 'Potvrđeno',
      activity: 'Posljednje transakcije', status: 'Uspješna', management: 'Plaćanja', today: 'Danas',
      events: ['Kartica odobrena', 'Narudžba povezana', 'Potvrda poslata'],
      ledger: [['#104', 'Konsultacije', '120,00 €'], ['#103', 'Rezervacija', '85,00 €']],
    },
    ai: {
      title: 'Radni prostor za dokumente', document: 'Vodič za rezervacije.pdf', page: '2 od 4', chat: 'Asistent', sources: 'Izvorni dokument',
      excerptTitle: 'Rezervacija i potvrda', excerptIntro: 'Kada klijent odabere uslugu, upišite željeni termin u kalendar.', excerpt: 'Nakon uplate pošaljite potvrdu sa datumom, vremenom i kontakt podacima.',
      question: 'Šta slijedi kada klijent rezerviše termin?', answer: 'Nakon evidentirane uplate, klijentu pošaljite potvrdu sa:', answerItems: ['Datumom i vremenom termina', 'Kontaktom za izmjene'],
      source: 'Vodič za rezervacije · strana 2', action: 'Tok automatizacije', events: ['Dokument obrađen', 'Odgovor pripremljen', 'Nacrt imejla spreman'],
    },
    shop: {
      collection: 'Kolekcija za dnevni boravak', heading: 'Prostor za predah.', bag: 'Korpa (1)', products: 'Novo u ponudi',
      chair: 'Orahova fotelja', lamp: 'Keramička lampa', chairPrice: '640 €', lampPrice: '145 €',
      subtotal: 'Ukupno u korpi', total: '640,00 €', photo: 'Orahova fotelja sa lanenim presvlakama i maslinasto zelena keramička lampa u toplom enterijeru',
    },
  },
}

const workspaceIcons = [HiOutlineSquares2X2, HiOutlineUsers, HiOutlineCalendarDays, HiOutlineChartBar]
const initials = ['NS', 'OW', 'FO']
const weeklyAppointments = [3, 5, 4, 2, 4]
const workflowIcons = [HiOutlineDocumentText, HiOutlineCheck, HiOutlineEnvelope]

function OperationsPreview({ copy }) {
  return <div className="service-window operations-window">
    <aside className="operations-sidebar">
      <div className="operations-brand"><span className="operations-brand-icon"><HiOutlineSquares2X2 aria-hidden="true" /></span><strong>{copy.workspace}</strong></div>
      <ul>{copy.menu.map((label, index) => {
        const Icon = workspaceIcons[index]
        return <li key={label} className={index === 0 ? 'workspace-selected' : undefined}><Icon aria-hidden="true" /><span>{label}</span></li>
      })}</ul>
      <span className="operations-sidebar-user"><span className="workspace-avatar" aria-hidden="true">NS</span><span>North Studio</span></span>
    </aside>
    <div className="operations-main">
      <div className="service-window-heading operations-heading"><strong>{copy.heading}</strong><span><HiOutlineCalendarDays aria-hidden="true" />{copy.today}</span></div>
      <div className="operations-overview">
        <div className="operations-chart"><div className="chart-title"><span>{copy.overview}</span><strong>{weeklyAppointments.reduce((sum, count) => sum + count, 0)}</strong></div><div className="appointment-bars">{weeklyAppointments.map((count, index) => <div key={copy.days[index]} className={index === 3 ? 'bar-today' : ''}><span>{count}</span><i style={{ '--bar-height': count * 15 + 'px' }} aria-hidden="true" /><small>{copy.days[index]}</small></div>)}</div></div>
        <div className="operations-focus"><div className="focus-count"><span>{copy.active}</span><strong>3</strong></div><div className="focus-appointment"><span>{copy.selected}</span><time dateTime="09:30">09:30</time><strong>{copy.appointment}</strong><span>North Studio</span></div></div>
      </div>
      <div className="operations-records">
        <div className="records-heading"><strong className="preview-subheading">{copy.customers}</strong><span>{copy.all}</span></div>
        {copy.names.map((name, index) => <div className="operations-record" key={name}>
          <span className={`record-avatar record-${index}`} aria-hidden="true">{initials[index]}</span><span className="record-name"><strong>{name}</strong><small>{copy.jobs[index]}</small></span><span className={`record-state state-${index}`}>{copy.states[index]}</span>
        </div>)}
      </div>
    </div>
  </div>
}

function PaymentsPreview({ copy, motionPaused }) {
  const panelRef = useRef(null)
  const [pending, setPending] = useState(false)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionPaused || preference.matches || !('IntersectionObserver' in window)) return
    let timer = 0
    let visible = false
    const showState = (nextPending) => {
      setPending(nextPending)
      timer = window.setTimeout(() => showState(!nextPending), nextPending ? 1450 : 4400)
    }
    const update = () => {
      window.clearTimeout(timer)
      if (visible && !preference.matches) showState(true)
      else setPending(false)
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    }, { threshold: 0.3 })
    observer.observe(panelRef.current)
    preference.addEventListener('change', update)
    return () => {
      observer.disconnect()
      preference.removeEventListener('change', update)
      window.clearTimeout(timer)
    }
  }, [motionPaused])

  const processing = pending && !motionPaused
  return <div className="payments-composition">
    <div className="service-window checkout-window">
      <div className="checkout-header"><span>{copy.order}</span><HiOutlineLockClosed aria-hidden="true" /></div>
      <div className="checkout-order"><strong>{copy.checkout}</strong><b>{copy.total}</b><span>{copy.item}</span></div>
      <span className="preview-subheading">{copy.card}</span>
      <div className="checkout-field card-number"><HiOutlineCreditCard aria-hidden="true" /><span>•••• 4242</span></div>
      <div className="checkout-fields"><div><span>{copy.expiry}</span><div className="checkout-field">12/28</div></div><div><span>{copy.security}</span><div className="checkout-field">•••</div></div></div>
      <div className="checkout-payment">{copy.pay}</div>
    </div>
    <div className="service-window payment-console" ref={panelRef}>
      <div className="service-window-heading"><strong>{copy.management}</strong><span>{copy.today}</span></div>
      <div className={`payment-success${processing ? ' payment-processing' : ''}`}><span className="payment-check">{processing ? <HiOutlineClock aria-hidden="true" /> : <HiOutlineCheck aria-hidden="true" />}</span><div><span>{processing ? copy.processing : copy.confirmed}</span><strong>{copy.total}</strong><small>{copy.method}</small></div></div>
      <div className="payment-timeline">
        {copy.events.map((event,index) => <div key={event} className={processing && index > 0 ? 'event-pending' : undefined}><span>{processing && index > 0 ? <HiOutlineClock aria-hidden="true" /> : <HiOutlineCheck aria-hidden="true" />}</span><strong>{event}</strong><time>{['09:30','09:30','09:31'][index]}</time></div>)}
      </div>
      <div className="transaction-window"><strong className="preview-subheading">{copy.activity}</strong>
        {copy.ledger.map(([id, item, amount],index) => <div className="transaction-entry" key={id}><span className="transaction-check">{index === 0 && processing ? <HiOutlineClock aria-hidden="true" /> : <HiOutlineCheck aria-hidden="true" />}</span><span><strong>{item}</strong><small>{id} · <span className={index===0 && processing ? 'pending-status' : undefined}>{index === 0 ? (processing ? copy.pending : copy.confirmedStatus) : copy.status}</span></small></span><b>{amount}</b></div>)}
      </div>
    </div>
  </div>
}

function AssistantPreview({ copy }) {
  return <div className="service-window assistant-window">
    <div className="assistant-top"><span className="assistant-brand"><HiOutlineDocumentText aria-hidden="true" /><strong>{copy.title}</strong></span><span className="assistant-source-count">1 PDF</span></div>
    <div className="assistant-workspace">
      <div className="assistant-conversation"><strong className="assistant-tab">{copy.chat}</strong><p className="assistant-question">{copy.question}</p><div className="assistant-answer"><span className="assistant-mark" aria-hidden="true"><HiOutlineDocumentText /></span><div><p>{copy.answer}</p><ul>{copy.answerItems.map(item => <li key={item}>{item}</li>)}</ul></div></div><div className="assistant-citation"><span className="citation-marker">1</span><strong>{copy.source}</strong></div></div>
      <div className="document-pane"><div className="document-heading"><HiOutlineDocumentText aria-hidden="true" /><strong>{copy.document}</strong><HiOutlineArrowDownTray aria-hidden="true" /></div>
        <div className="document-page"><span>{copy.sources}</span><strong>{copy.excerptTitle}</strong><p>{copy.excerptIntro}</p><p className="document-excerpt">{copy.excerpt}<span className="citation-marker">1</span></p><div className="document-page-number">{copy.page}</div></div>
      </div>
    </div>
    <div className="assistant-activity" data-sequence><strong>{copy.action}</strong><div className="automation-chain">{copy.events.map((event,index) => { const Icon=workflowIcons[index]; return <div key={event} style={{ '--sequence-order': index }}><span><Icon aria-hidden="true" /></span><strong>{event}</strong></div> })}</div></div>
  </div>
}

function StorefrontPreview({ copy }) {
  return <div className="service-window storefront-window">
    <div className="storefront-top"><strong>FORM &amp; FIELD</strong><span><HiOutlineMagnifyingGlass aria-hidden="true" /><HiOutlineShoppingBag aria-hidden="true" />{copy.bag}</span></div>
    <div className="storefront-hero"><img src={furniture} width={1536} height={1024} loading="lazy" decoding="async" alt={copy.photo} /><div className="storefront-intro"><span>{copy.collection}</span><strong>{copy.heading}</strong></div></div>
    <div className="storefront-catalog"><strong>{copy.products}</strong><div className="storefront-products">
      <div className="storefront-product"><div className="storefront-thumbnail"><img src={furnitureCatalog} width={1536} height={1024} alt="" loading="lazy" decoding="async" /></div><div><strong>{copy.chair}</strong><span>{copy.chairPrice}</span></div></div>
      <div className="storefront-product"><div className="storefront-thumbnail thumbnail-lamp"><img src={furnitureCatalog} width={1536} height={1024} alt="" loading="lazy" decoding="async" /></div><div><strong>{copy.lamp}</strong><span>{copy.lampPrice}</span></div></div>
    </div></div>
    <div className="storefront-summary"><span><HiOutlineShoppingBag aria-hidden="true" />{copy.subtotal}</span><strong>{copy.total}</strong></div>
  </div>
}

const previews = {
  software: [OperationsPreview, 'operations'],
  payments: [PaymentsPreview, 'payment'],
  ai: [AssistantPreview, 'ai'],
  shop: [StorefrontPreview, 'shop'],
}

export default function ServiceIllustration({ kind, lang, motionPaused }) {
  const [Preview, key] = previews[kind]
  return <figure className={`interface-preview interface-${kind}`}>
    <div className="service-artwork"><Preview copy={content[lang][key]} motionPaused={motionPaused} /></div>
    <figcaption>{content[lang].caption}</figcaption>
  </figure>
}
